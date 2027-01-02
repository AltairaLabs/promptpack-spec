# RFC 0019: Durable Compositions

- **Status:** Implemented
- **Author(s):** Charlie Holland
- **Created:** 2026-11-29
- **Updated:** 2027-01-01
- **Discussion:** [RFC Comments](https://github.com/AltairaLabs/promptpack-spec/discussions/categories/rfc-comments)
- **Related Issues:** TBD

## Summary

An [RFC 0010](./0010-workflow-composition.md) composition runs start to finish in one invocation. That cannot express a pipeline that waits a day for an approval, and nothing says what happens to such a run when the runtime restarts.

This RFC adds:

| Addition | What it does | Applies to |
|---|---|---|
| Run guarantees G1 to G4 | Steps have stable identities, outputs are recorded once, a step never runs twice at once, and a run keeps the definition it started with. | Every composition |
| Waiting steps | A step that is waiting is pending, not failed. | Every composition |
| `await_event` step | Waits for a named external event and outputs its payload. | Every composition |
| `timeout` modifier | Runs another step instead when a step misses its deadline. | Every top-level step |
| `durable: true` | The run survives runtime restarts (G5). | Compositions that set it |
| Level 4 | Conformance level for runtimes that provide G5. | Runtimes |

The spec states what a runtime guarantees, not how. A journal, a database, a workflow engine and a single long-lived process are all valid implementations.

## Motivation

The motivating case is a release pipeline:

```mermaid
flowchart LR
  builds["builds<br/>one builder agent per service<br/>(foreach, RFC 0018)"] --> review
  subgraph review["review (parallel)"]
    critic
    challenger
  end
  review --> approval["approval<br/>a person signs off<br/>(await_event)"]
  approval --> merge["merge<br/>open the PR"]
```

Builds take tens of minutes, and the approval can take a day. Today a composition cannot:

- **wait for an event**, such as a person's approval, and pass its payload to the next step;
- **wait on a host hold**: if host policy holds `merge`'s pull request for approval, the step fails;
- **limit a wait**, so that an approval that never comes fails the run or escalates;
- **survive a restart**: a deploy during the day must not lose the run, or rebuild twenty finished services.

Runtimes can do all of this through conventions outside the pack. Then the pack cannot say it needs durability, a test harness cannot see where it waits, and two runtimes can disagree about what a restart does to the result.

RFC 0010 reserved "Durable Mode" (position-stable step IDs, `await_event`, `compensate`) until a concrete use case emerged. This is that use case.

### Goals

- Guarantees about step identity and execution that hold on every runtime.
- Steps that can wait, without failing, for an event the pack declares or a decision the host imposes.
- A per-step deadline with an authored alternative.
- A pack-level declaration that a run must survive restarts, which runtimes that cannot honour it reject.
- Full backward compatibility for packs.

### Non-Goals

- **How events and decisions are delivered.** HTTP, a queue, a console and a test script are all fine.
- **Which calls a host holds.** Approval policy and client-executed tools are host configuration.
- **Where a step runs.** Harness, image, sandbox and worker pool are host configuration.
- **Persistence, scheduling, leases and journals.** These stay with the runtime, as in RFC 0010.
- **Compensation.** `compensate` stays reserved. A durable run resumes; it never rolls back. Budgets are runtime policy ([RFC 0020](./0020-runtime-resource-policy.md)), not a modifier.
- **Run management.** Cancelling, listing and inspecting runs are runtime-defined.

## Detailed Design

### Terms

- A **step execution** is one attempt at one step, or at one iteration of a `foreach`.
- Its **identity** is its step path plus its attempt number. The step path is the step's `id`, extended inside a `foreach` by the [RFC 0018](./0018-foreach.md) iteration identity. Attempts start at 1, and each further attempt the runtime makes under `retry` adds one.
- The **orchestrator** holds the run's state and decides what runs next.
- An **executor** carries out a step execution: an in-process call, a sub-session, a pool worker or a remote agent. In a single process the orchestrator and executors are one process. In a distributed runtime either can fail without the other.

| Step | Step path | First attempt | After one retry |
|---|---|---|---|
| Top-level step `review` | `review` | `review`, attempt 1 | `review`, attempt 2 |
| `foreach` `builds`, item keyed `api` | `builds[api]` | `builds[api]`, attempt 1 | `builds[api]`, attempt 2 |
| Branch `test` of a `parallel` inside `foreach` `per_service` | `per_service[api].test` | attempt 1 | attempt 2 |

### Run Guarantees

| | Guarantee | Applies to |
|---|---|---|
| G1 | Identity is position-stable | Every composition |
| G2 | Recorded outputs are final | Every composition |
| G3 | At most one live execution per identity | Every composition |
| G4 | A run keeps the definition it started with | Every composition |
| G5 | The run survives orchestrator restarts | `durable: true` only |

A runtime that keeps a run in one process gets G1 to G4 almost for free. G5 needs storage that outlives the process, and keeps step outputs (which may include personal data) for the life of the run, so a composition asks for it explicitly.

None of this asks anything of the author. Durable execution engines usually require deterministic code, but a composition has no code: no expressions, clock or randomness (RFC 0010, Alternative 2). Its control flow depends only on its input and step outputs, so recorded outputs are always enough to work out where a run had got to.

**G1. Identity is position-stable.** A step execution's identity MUST be derived only from the composition definition and recorded values (such as the resolved `items` and keys). It MUST NOT depend on scheduling order, completion order, time, process identity or run-time counters.

**G2. Recorded outputs are final.** When a step execution ends, the orchestrator records its outcome: an output or a failure. After that, the step execution MUST NOT run again in that run, and every read of its output MUST return the recorded value. Values derived from recorded outputs, such as a `foreach`'s list or a `branch`'s decision, are fixed too. A runtime MAY checkpoint inside a step (for example, between an agent's model calls), provided the recorded output is one the step could have produced without interruption.

**G3. At most one live execution per identity.** A step execution is live from when it is dispatched to an executor until it ends. At most one execution of an identity MUST be live at a time. The runtime sends a **dispatch key**, derived from the run and the identity, with every dispatch, and sends the same key again whenever it re-dispatches that step execution. A dispatch whose key is already live MUST attach to the live execution rather than start a new one. A dispatch whose key has already ended MUST return the recorded outcome. Each attempt, and each run, has its own key. The runtime MUST make the key available to tool implementations the step calls. Key format and routing are runtime-defined.

Every tool call in one step execution shares its dispatch key, so the runtime MUST also give each call a **call key**: derived from the dispatch key, different for each call, and the same if that call is sent again, for example after a hold. A call key MUST NOT be reused for a different call: if part of an attempt is run again, for example after a provider error, and the model makes a different call in the same place, that call gets a new key. Tool implementations MUST be able to read it. A tool that deduplicates should use the call key.

A key can contain run data, such as a `foreach` item key that is a customer's email. A runtime MAY give tools a hash of either key instead, and SHOULD NOT send a raw key that contains run data to a remote tool. A plain hash hides that data only if the rest of the key, such as the run's ID, cannot be guessed.

**G4. A run keeps the definition it started with.** A run MUST NOT continue under a different composition definition from the one it started with. When a pack changes under an in-flight run, a runtime either keeps the old version for that run or fails the run with an explicit error. Which one is runtime-defined.

**G5. The run survives orchestrator restarts.** For a composition with `durable: true`, an orchestrator restart MUST NOT fail the run or change its result. After the restart, recorded steps are not repeated (G2), live steps are re-dispatched with the same key and so attach (G3), and waits and timeouts resume. A restart includes a crash, a redeploy or a move between replicas. It does not include loss of the runtime's own storage. Without `durable: true`, a restart may end the run.

### Lost Executions

An executor can be lost on its own, for example when a worker crashes mid-step. Then there is nothing to attach to, and nobody knows which of its side effects happened. This applies to every composition.

A runtime that detects a lost execution MUST record the attempt as failed, with an error saying it was interrupted. It MUST NOT silently start the same attempt again. Then, as for any failure, `retry` decides: if the step declares it, the runtime may start another attempt with a new key (how many attempts it makes is runtime policy, per RFC 0020); otherwise the step fails.

```mermaid
sequenceDiagram
  participant O as Orchestrator
  participant E as Executor
  O->>E: builds[web] attempt 1, key K2
  Note over O: orchestrator restarts (durable run)
  O->>E: builds[web] attempt 1, key K2 again
  Note over E: K2 is live: attach (G3)
  E-->>O: output (recorded)
  O->>E: builds[db] attempt 1, key K3
  Note over E: executor lost
  Note over O: attempt 1 recorded as failed (interrupted)
  O->>E: builds[db] attempt 2, key K4, only because retry allows it
  E-->>O: output (recorded)
```

A tool call that was in flight when its executor was lost may or may not have taken effect. If the step retries, the effect can happen twice. Keys do not prevent that, because each attempt has its own. A tool that must act only once needs to recognize the work from its arguments, such as a release ID. The spec cannot require that, because a pack ships tool definitions, not implementations.

### `durable`

```yaml
compositions:
  release:
    version: 1
    durable: true
    steps:
      - id: build
        kind: agent
        prompt_task: builder
        input: "${input.service}"
```

`durable` is a boolean that defaults to `false`. It means one thing: the run must survive orchestrator restarts (G5).

It is a requirement, not a hint. A runtime that cannot provide G5 MUST reject the composition at load time, with an error that names the composition. It MUST NOT run it non-durably, by default, as a fallback, or under any flag or operator setting.

### Suspension

A runtime MAY suspend a run between step executions, freeing whatever process was carrying it, and resume it later. Suspension never shows in the result.

A step is **ready** when every step it depends on has a recorded outcome and it has not been dispatched. **Before suspending a run, a runtime MUST dispatch every ready step.** Dispatched steps can still queue behind host capacity limits. The rule stops a runtime from advancing a thirty-way `foreach` one step per wake-up.

### Waiting Steps

A step execution can wait for something outside the run in two ways:

- **Declared by the pack:** an [`await_event`](#await_event-step) step.
- **Imposed by the host:** while the step runs, the host holds one of its calls, such as a tool call referred for approval or a tool executed by a client. The pack does not declare these and cannot see them.

Both follow the same rules:

1. **A waiting step is pending, not failed.** It is live, and the run may suspend while it waits.
2. **What limits a wait.** The step's `timeout` includes waiting time. A runtime MAY also limit how long a step waits; that limit is runtime policy (RFC 0020), and a step it stops fails as `budget_exhausted`. A host may expire the holds it imposes, with whatever outcome its mechanism defines, such as denying the call. Without any of these, a wait has no limit.
3. **A wait lasts as long as the run.** It survives restarts only in a durable composition.
4. **A runtime that cannot keep a run waiting must say no.** If it cannot keep a held call pending, it MUST refuse the call (for example, answer it as denied). It MUST NOT run the call without a decision, and MUST NOT fail the step as an ordinary error. A runtime that cannot deliver events MUST reject compositions that contain `await_event`, at load time.
5. **Resuming does not change the result.** The step's output is one it could have produced had the answer arrived at once.

**Which to use.** Use `await_event` when the approval is part of the pipeline and later steps read its payload, such as who approved. That also lets a test harness script it. Use host policy for a rule about a kind of action, such as "every pull request needs sign-off". A pack can say it expects host gates with RFC 0013's `autonomy_level: acts_with_approval`.

### `await_event` Step

Waits until a named event is delivered to the run. The step's output is the event's payload.

```yaml
- id: approval
  kind: await_event
  depends_on: [review]
  event: release_approved
  payload_schema: schemas/approval.json
```

| Field | Required | Meaning |
|---|---|---|
| `event` | Yes | Name of the event to wait for. |
| `payload_schema` | Yes | JSON Schema the payload must conform to, so later reads such as `${approval.output.approver}` can be checked. |

It also takes the common step fields. `await_event` is valid in any composition. Validators SHOULD warn when a composition without `durable: true` contains one, because a wait for a person usually outlasts a deploy.

`await_event` replaces the `pause` step that RFC 0010 reserved. A person's approval is an event like any other, so `pause` is removed from the reserved list.

#### Delivering an event

The delivery mechanism is runtime-defined. A delivery names a run and an event, and carries a payload and a **delivery ID** chosen by the sender. The runtime answers accepted or rejected.

```mermaid
sequenceDiagram
  participant S as Sender
  participant R as Run
  S->>R: release_approved, d1 (reviewers still running)
  R-->>S: rejected: nothing is waiting
  Note over R: approval step starts waiting
  S->>R: release_approved, d2, payload fails the schema
  R-->>S: rejected: step keeps waiting
  S->>R: release_approved, d3, valid payload
  R-->>S: accepted: payload is the step's output
  S->>R: release_approved, d3 again (answer was lost)
  R-->>S: accepted: no further effect
  S->>R: release_approved, d4
  R-->>S: rejected: step already completed
```

1. **Matching.** A delivery matches a waiting `await_event` step execution in the run whose `event` equals the delivery's event name. If several step executions wait on the same name, whether `foreach` iterations or `parallel` branches, the delivery MUST name the step path (such as `approvals[api]`, or the branch's `id`); one that does not matches nothing.
2. **Validation.** A payload that fails `payload_schema` is rejected, and the step keeps waiting.
3. **Acceptance.** An accepted payload is recorded as the step's output (G2), and the step completes.
4. **Repeats.** A delivery with the ID of one already accepted for that step execution is answered "accepted" and does nothing else, so senders can retry safely.
5. **No match.** Any other delivery that matches no waiting step is rejected: too early, too late, or for a step that does not exist. Nothing is buffered or silently dropped.

Rejecting early deliveries keeps results independent of timing. See [Alternative 3](#alternative-3-buffer-early-events).

### `timeout` Modifier

Sets a deadline for a step, waiting included, and names the step to run if it is missed. Valid on any top-level step in any composition.

`on_timeout` is required because the deadline is there to change what the pipeline does. A limit that only stops a step is a spend cap, which is runtime policy ([RFC 0020](./0020-runtime-resource-policy.md)).

| Field | Required | Meaning |
|---|---|---|
| `seconds` | Yes | Positive integer, counted from dispatch of the step's first attempt. |
| `on_timeout` | Yes | ID of a step to run instead. |

```yaml
- id: approval
  kind: await_event
  event: release_approved
  payload_schema: schemas/approval.json
  modifiers:
    timeout: { seconds: 86400, on_timeout: escalate }  # run 'escalate' on expiry

- id: escalate
  kind: tool
  tool: notify_escalation
```

```mermaid
flowchart LR
  approval -->|accepted| merge
  approval -.->|timed out| escalate
  escalate --> escalated["escalated_approval"]
  escalated --> merge
```

1. **One clock per step.** It covers every `retry` attempt; a retry does not reset it.
2. **Expiry.** If the step has no recorded outcome when time runs out, it is recorded as timed out and any live execution is abandoned. Cancelling that execution is best-effort. If it finishes later, its output is discarded (G2).
3. **The handler.** The step named by `on_timeout` is a **timeout handler**. It runs only when the timeout expires and is otherwise skipped, like a `branch` target not taken. On expiry the timed-out step has no output, and the handler is ready; the expiry satisfies the handler's dependency on the timed-out step. Other dependents of the timed-out step treat it as skipped. A step that runs after either path lists both in `depends_on`. A runtime SHOULD record a timeout distinctly from other outcomes.
4. **Restarts.** In a durable composition the clock keeps running across restarts. A timeout that expired while the orchestrator was down applies when it returns.
5. **`foreach` and `parallel`.** A `timeout` on the step covers the whole fan-out. It is not allowed on an inner step or a branch, which has nothing to route to.
6. **Runtime limits.** A step stopped by a runtime limit before its `timeout` expires fails as `budget_exhausted`. The handler does not run.

### Schema Changes

#### `Composition`: new property

```json
{
  "durable": {
    "type": "boolean",
    "default": false,
    "description": "When true, the run must survive orchestrator restarts, and a runtime that cannot guarantee that rejects the composition (RFC 0019)."
  }
}
```

#### New definition: `AwaitEventStep`

```json
{
  "AwaitEventStep": {
    "description": "Step kind 'await_event': waits until a named external event is delivered to the run, and outputs its payload (RFC 0019).",
    "properties": {
      "kind": { "const": "await_event" },
      "event": {
        "type": "string",
        "pattern": "^[a-zA-Z_][a-zA-Z0-9_.-]*$",
        "description": "Name of the event the step waits for."
      },
      "payload_schema": {
        "type": "string",
        "description": "Reference to a JSON Schema the event payload must conform to. A non-conforming delivery is rejected and the step keeps waiting."
      }
    },
    "required": ["kind", "event", "payload_schema"]
  }
}
```

`Step.oneOf` and RFC 0018's `ForeachInnerStep.oneOf` gain `{ "$ref": "#/$defs/AwaitEventStep" }`, and the description of `Step.kind` adds `'await_event'`.

#### `StepModifiers`: new property

```json
{
  "timeout": {
    "type": "object",
    "additionalProperties": false,
    "required": ["seconds", "on_timeout"],
    "properties": {
      "seconds": {
        "type": "integer",
        "minimum": 1,
        "description": "Time limit for the step, all retry attempts and any waiting included, measured from dispatch of the first attempt."
      },
      "on_timeout": {
        "type": "string",
        "pattern": "^[a-zA-Z_][a-zA-Z0-9_]*$",
        "description": "ID of a step that runs only if the timeout expires (RFC 0019)."
      }
    }
  }
}
```

The `StepModifiers` description changes from "Semantics are runtime-defined" to "Semantics of `retry` and `eval` are runtime-defined; `timeout` is defined by RFC 0019."

### Specification Impact

- `docs/spec/schema-guide.md`: a section on run guarantees, lost executions, waiting, `durable`, suspension, `await_event` delivery and `timeout`.
- `docs/spec/structure.md`: `durable`, `await_event` and `timeout` in their tables.
- `docs/spec/architecture-patterns.md`: the release pipeline (Example 1), escalation (Example 2), and choosing between `await_event` and host approval.
- RFC 0010: a Revision History line saying that `pause`, `await_event`, `timeout` and Durable Mode have left Future Considerations, while `compensate` remains. (RFC 0020 withdraws `budget`.)
- RFC 0013: `acts_with_approval` points to [Waiting Steps](#waiting-steps).

### Validation Rules

1. `on_timeout` MUST name a step that appears later in the same composition's `steps[]`.
2. `timeout` is allowed only on top-level steps. Inside a `parallel` branch or `foreach` there is nothing to route to.
3. A step named by `on_timeout` MUST NOT also be a `branch` target, or the `on_timeout` of another step.
4. A step named by `on_timeout` MUST NOT reference the timed-out step's output.
5. `payload_schema` MUST resolve, like any schema reference.
6. Validators SHOULD warn when a composition without `durable: true` contains an `await_event` step.

### Runtime Support Levels

RFC 0010 defines Levels 0 to 3. This RFC changes them as follows.

| Level | Change |
|---|---|
| Level 2 (execute) | Adds G1 to G4, lost executions, waiting steps, suspension, `timeout` and `await_event`. A runtime that does not implement `timeout`, or cannot deliver events, MUST reject compositions that use them at load time. |
| **Level 4 (durable)**, new | Adds G5. Requires Level 2, not Level 3: the numbers are not a ladder. |

**A runtime below Level 4 MUST reject any composition with `durable: true` at load time.** No flag, test mode or operator setting changes this.

A single-process runtime, such as a test harness, can be at Level 2. It meets G1 to G4, waits in process, takes events from a script, and rejects `durable: true`. To test a durable pack as written, a harness reaches Level 4, for example by running a durable executor and injecting restarts. That harness is also where G5 crash tests run.

## Examples

> YAML shown for readability (per [RFC 0002](./0002-yaml-format.md)). Equally valid as JSON.

### Example 1: Build, Review, Approve, Merge

The pipeline from the Motivation, as one composition.

```yaml
workflow:
  version: 1
  entry: release
  states:
    release:
      orchestration: composition
      composition: release
      terminal: true

compositions:
  release:
    version: 1
    durable: true
    input_schema: schemas/release.json
    output_schema: schemas/release-result.json
    steps:
      - id: builds
        kind: foreach
        items: "${input.services}"
        as: service
        key: "${service.name}"
        max_items: 32
        step:
          kind: agent
          prompt_task: builder
          input: "${service}"
          output_schema: schemas/build-report.json
          modifiers:
            retry: {}
        reduce: { strategy: append, into: reports }

      - id: review
        kind: parallel
        depends_on: [builds]
        branches:
          - id: critic
            kind: agent
            prompt_task: critic
            input: "${builds.output.reports}"
          - id: challenger
            kind: agent
            prompt_task: challenger
            input: "${builds.output.reports}"
        reduce: { strategy: barrier, into: verdicts }

      - id: approval
        kind: await_event
        depends_on: [review]
        event: release_approved
        payload_schema: schemas/approval.json

      - id: merge
        kind: agent
        prompt_task: merger
        depends_on: [approval]
        input:
          verdicts: "${review.output.verdicts}"
          approver: "${approval.output.approver}"
        termination: { tool_called: open_pr }
```

- **Fan-out.** Every `builds[...]` is dispatched before the run suspends.
- **Orchestrator restart.** If eighteen of twenty builds are recorded, they are not rebuilt. The two live builds are re-dispatched with the same keys and attach.
- **Lost builder.** If the worker running `builds[db]` dies, attempt 1 fails as interrupted and `retry` starts attempt 2. Without `retry`, `builds` fails.
- **Declared wait.** `approval` waits across restarts, until the event arrives or the operator's limit on waiting is reached. Early or invalid deliveries are rejected.
- **Host wait.** If host policy holds `open_pr` for approval, `merge` waits in the same way.
- **A runtime below Level 4** rejects this pack at load time because of `durable: true`.

### Example 2: Escalate Instead of Failing

Wait a day for approval. If none comes, notify an escalation channel and wait for a second approver.

```yaml
- id: approval
  kind: await_event
  event: release_approved
  payload_schema: schemas/approval.json
  modifiers:
    timeout: { seconds: 86400, on_timeout: escalate }

- id: escalate
  kind: tool
  tool: notify_escalation
  args: { release: "${input.release_id}" }

- id: escalated_approval
  kind: await_event
  depends_on: [escalate]
  event: release_approved_escalated
  payload_schema: schemas/approval.json

- id: merge
  kind: agent
  prompt_task: merger
  depends_on: [approval, escalated_approval]
  input: "${review.output.verdicts}"
  termination: { tool_called: open_pr }
```

- **Approved in time:** `escalate` and `escalated_approval` are skipped, then `merge` runs.
- **Timed out:** `escalate` runs, `escalated_approval` waits, then `merge` runs.

`merge` depends on both waits so it runs after either path. It reads neither payload, because only one will exist.

### Example 3: One Approval per Service

```yaml
- id: approvals
  kind: foreach
  items: "${input.services}"
  as: service
  key: "${service.name}"
  step:
    kind: await_event
    event: service_approved
    payload_schema: schemas/approval.json
  reduce: { strategy: barrier, into: by_service }
```

Each `service_approved` delivery names its iteration, such as `approvals[api]`. `${approvals.output.by_service}` maps each service name to its approval.

## Drawbacks

- **G5 cannot be tested by spec fixtures.** A fixture cannot crash a runtime, so Level 4 conformance rests on each runtime's own crash tests.
- **A lost executor fails the step unless the author set `retry`.** That is deliberate, because a lost attempt's side effects are unknown.
- **An in-flight tool call can still take effect twice** if its executor is lost and the step retries, unless the tool recognizes the repeated work from its arguments.
- **Host waits are invisible in the pack.** `timeout` can bound them, but reading the pack does not show where a run may wait.
- **A pack cannot say "fail after a week" on its own.** It names a step to run, or leaves the limit to the operator.
- **G4 costs something for long runs.** A runtime keeps old pack versions until their runs finish, or fails those runs on upgrade.
- **Level 2 runtimes gain obligations.** They must attach re-dispatches, let steps wait, and not reload packs into running runs.
- **Senders must retry early events.** Easy for a UI or script; awkward for fire-and-forget integrations.
- **Testing a durable pack needs a Level 4 harness.** A copy without `durable` is a different pack, so it does not count as testing the one that ships.
- **`on_timeout` is a second way to skip a step**, alongside `branch`.
- **Level 4 does not include Level 3**, which readers may not expect.

## Alternatives

### Alternative 1: Specify a journal

Define the stored records and replay algorithm, and make conformance mean implementing them.

**Rejected:** a single process, a database journal and an external workflow engine all meet the guarantees in different ways. Specifying one would rule out the others without changing anything an author or test can observe.

### Alternative 2: Durability as a runtime setting

Leave `durable` out of the pack and let each deployment decide.

**Rejected:** whether a run must survive restarts depends on what the composition does. If the pack cannot say so, a runtime cannot reject a pack that needs durability.

### Alternative 3: Buffer early events

Hold deliveries that arrive before their step waits, and hand them over when it starts.

**Rejected:** results would depend on timing and on how long the runtime keeps its buffer, so runtimes would disagree and tests would not match production. A client library can retry until the delivery is accepted.

### Alternative 4: Keep `pause` separate from `await_event`

**Rejected:** both wait for a typed value from outside. Who sends it is not the composition's concern, and two kinds would need identical delivery rules.

### Alternative 5: `timeout` only in durable compositions

**Rejected:** falling back from a slow tool call is just as useful in a short composition.

### Alternative 6: Make every composition durable

**Rejected:** every runtime would need persistent storage, even for two-second compositions, and every step output, including personal data, would be kept for the life of every run. The cheap guarantees (G1 to G4) and waiting apply everywhere instead; only restart survival is opt-in.

### Alternative 7: Durability as an enum

Values such as `none`, `restart` and `replicated`.

**Rejected:** restart survival is the only difference an author can observe. Zone failover and replication are hosting service levels and belong in host configuration. If a second observable level appears, a later RFC can widen the field to accept a string.

### Alternative 8: Re-run lost executions and rely on tools to deduplicate

**Rejected:** the pack cannot make a tool honour the key, so a tool that ignores it would double its side effects silently. Recording the attempt as interrupted leaves the choice to the author, through `retry`.

### Alternative 9: `await_event` only in durable compositions

**Rejected:** hosts impose waits on non-durable compositions anyway, and the spec has to define those. It would also leave test harnesses below Level 4 unable to run any declared wait. A validator warning is enough.

### Alternative 10: Allow non-durable execution of `durable: true` under an opt-in

Reject `durable: true` by default, but let an operator enable non-durable execution, for example for tests.

**Rejected:** an opt-in available for tests is also available in production, and the pack cannot tell the difference. The failure it allows is a day-long run that silently vanishes on a restart. `durable: true` only means something if every runtime that accepts the pack honours it.

### Alternative 11: `timeout` without `on_timeout`

Let a pack set a limit that simply fails the step, on any step, including `foreach` inner steps.

**Rejected:** how long a step should be allowed to run depends on the model, the deployment and the load, so it is a spend cap in the sense of RFC 0020. A deadline with an authored alternative is different: it changes what the pipeline does. `on_timeout` can become optional later without breaking a pack; making it required later could not.

## Adoption Strategy

### Backward Compatibility

- [x] Fully backward compatible
- [ ] Requires migration
- [ ] Breaking change

`durable` defaults to `false`, and `await_event` and `timeout` are new, so no existing pack changes meaning. A step that hits a host hold now waits instead of failing. That is a change in behaviour, but every result it can produce was already possible if the hold had been decided at once.

### Migration Path

Packs: none. A pack that split a pipeline across workflow states to wait for approval may fold it into one composition.

Runtimes:

1. **Level 2:** meet G1 to G4, record lost executions as interrupted, let steps wait (or refuse holds they cannot keep), follow the suspension rule, and implement or reject `timeout` and `await_event`.
2. **Level 4:** also meet G5.
3. **Below Level 4:** reject `durable: true` at load time.

## Unresolved Questions

1. **Should `seconds` have a maximum?** No limit is proposed.
2. **Keyed event names in `foreach`.** Should `event` accept a reference, such as `"${service.name}.approved"`, instead of deliveries naming the iteration?
3. **Tools that declare deduplication.** If a tool could declare that it deduplicates on the call key, a runtime could re-run a lost attempt that only called such tools without spending a retry. That would be a tool-level field for a separate RFC.

## Implementation Plan

1. **Spec (the implementation PR, after RFC 0018's)**
   - [x] `Composition.durable`, `AwaitEventStep` and `StepModifiers.timeout` in the schema, with a minor version bump.
   - [x] Cross-language fixtures for the new shapes.
   - [x] Behavioural fixtures (below), added after v1.11.0.
   - [x] Spec docs, and the RFC 0010 and RFC 0013 updates.
2. **Reference runtime (informational)**
   - [x] Executors can report "not finished yet", and the engine dispatches every ready step before suspending.
   - [x] Composition steps wait on held tool calls instead of failing.
   - [x] An in-memory executor with scripted events and holds.
   - [x] A conformance kit with orchestrator-crash and executor-loss cases for durable executors. This is where G5 is tested. PromptKit's kit crashes both together, so a host whose executors outlive the orchestrator must test attaching to a live execution (G3) itself.

## Testing Strategy

### Validation Tests

- **Valid:** Examples 1 to 3; `timeout` in a non-durable composition; `await_event` in a non-durable composition.
- **Invalid:** `await_event` without `payload_schema`; `timeout` without `seconds`; `timeout` without `on_timeout`; `seconds: 0`; `timeout` with an unknown field; `durable: "yes"`.
- **Validator:** `on_timeout` naming an earlier step; `timeout` in a `parallel` branch or a `foreach` inner step; a step that is both an `on_timeout` and a `branch` target; a handler reading the timed-out step's output; a warning for `await_event` without `durable`.

### Behavioural Conformance Fixtures

The fixtures are in [`conformance/durable-compositions/`](https://github.com/AltairaLabs/promptpack-spec/tree/main/conformance/durable-compositions). They use the RFC 0018 format, extended with scripted events, holds, executor loss and a fake clock; [`conformance/README.md`](https://github.com/AltairaLabs/promptpack-spec/blob/main/conformance/README.md) defines it. Each scripted item names the step it applies to, so fixtures do not depend on timing. Every fixture except the `durable: true` rejection uses a composition without `durable: true`, so any Level 2 runtime can run it.

```yaml
description: A payload that fails payload_schema is rejected, and the step keeps waiting.
pack: pack-events.yaml
composition: approval
input: { change: c1 }
outputs: { review: reviewed, merge: merged }
events:
  - when_waiting: approval
    event: release_approved
    delivery_id: d1
    payload: { approver: 42 }
    expect: rejected
  - when_waiting: approval
    event: release_approved
    delivery_id: d2
    payload: { approver: sam }
    expect: accepted
expect:
  status: succeeded
  started: [review, approval, merge]
  step_output: { review: reviewed, approval: { approver: sam }, merge: merged }
  step_input: { merge: sam }
```

| Fixture | Expectation |
|---|---|
| Valid payload | Accepted; becomes the step's output |
| Invalid payload, then valid | First rejected, step keeps waiting; second accepted |
| Same delivery ID after acceptance | Accepted, no further effect |
| Different delivery after acceptance | Rejected |
| Delivery before the step waits | Rejected |
| Delivery with another event name | Rejected, step keeps waiting |
| Delivery after the step timed out | Rejected |
| `foreach` of `await_event`, delivery naming no iteration | Rejected |
| Two `parallel` branches waiting on one event name, delivery naming no branch | Rejected |
| `foreach` of `await_event`, deliveries in reverse order | All accepted; `barrier` output keyed correctly |
| Host hold, approved | Step waits, then completes; not recorded as failed |
| Host hold longer than the step's `timeout` | Step times out; handler runs |
| Wait longer than the runtime's limit on waiting | Step fails as `budget_exhausted`; handler does not run |
| Host hold the runtime cannot keep | Call refused; step does not fail as an ordinary error |
| Executor lost, no `retry` | Attempt 1 interrupted; step fails |
| Executor lost, `retry: {}` | Attempt 1 interrupted; attempt 2 runs with a new key |
| Re-dispatch of a live execution | Attaches; step runs once |
| `timeout` expires | Handler runs; dependents of the timed-out step skipped; join runs |
| `timeout` does not expire | Handler skipped |
| `timeout` with `retry`, every attempt slow | One expiry for the step |
| Ready steps at suspension | Every `builds[*]` dispatched before the run reports waiting |
| Two steps ready at once, the first held | Both dispatched before the run reports waiting |
| A `parallel` branch that depends on a held step outside it | Starts only after that step completes; its sibling branch does not wait |
| Identity | Trace identities match G1 (`builds[api]`, attempts 1 and 2) |
| Dispatch key | Distinct per attempt, the same across re-dispatches, passed to the tool |
| Call key | Distinct per tool call in an attempt, the same if the call is sent again, never reused for a different call, passed to the tool |
| `durable: true` on a runtime below Level 4 | Rejected at load; no step runs |
| `await_event` or `timeout` on a runtime without it | Rejected at load; no step runs |

Timeout fixtures use a fake clock advanced by the runner. How a runtime exposes one is runtime-defined.

### Compatibility Tests

- Every existing composition fixture produces the same result.
- A runtime that lacks `timeout` or event delivery rejects compositions that use them, at load time.
- A runtime below Level 4 rejects `durable: true` at load time, whatever its settings.

## Documentation Impact

- [x] Schema guide section as listed under [Specification Impact](#specification-impact), including what the spec does not promise (a tool call cut off in a lost attempt)
- [x] `await_event` delivery rules from the sender's side
- [x] Level 4, noting that levels are not cumulative
- [x] Schema reference regenerated

## Future Considerations

### `compensate`

Saga-style undo stays reserved. It needs the guarantees defined here, plus a definition of "a later step failed" across a fan-out.

### Event buffering

If senders that cannot retry turn out to be common, a later RFC could define an opt-in buffer with explicit rules for which early delivery wins.

---

## Revision History

- **2026-11-29:** Initial draft.
- **2026-11-30:** G1 to G4 and waiting apply to every composition; `durable: true` means restart survival only. Host-imposed holds are waiting steps. G3 attaches re-dispatches to the live execution. A lost executor is an interrupted attempt governed by `retry`. Deliveries carry IDs. `await_event` is allowed without `durable`. Runtimes below Level 4 reject `durable: true`, with no opt-in.
- **2026-12-01:** Rewritten for clarity and length. No change in substance.
- **2026-12-01:** Aligned with RFC 0020: `retry` declares a step retryable and the attempt count is runtime policy; `budget` is no longer reserved.
- **2026-12-02:** Durable packs are tested on a Level 4 harness, not as a copy without `durable`.
- **2026-12-27:** Accepted. Schema and docs shipped in spec v1.11.0. Status stays Accepted until a runtime supports it. A delivery must name the step path whenever several step executions wait on the same event, so `parallel` branches are covered as well as `foreach` iterations. `on_timeout` is required and `timeout` is top-level only, because a plain time limit is runtime policy (RFC 0020); runtimes may limit waits. Examples no longer use the deprecated `max_steps`. Behavioural conformance fixtures are not part of this release; they follow separately in `conformance/`.
- **2026-12-28:** The build examples end on the agent's reply, not on `submit_build`, because later steps read the reply as the step's output. No change to the design.
- **2026-12-28:** Behavioural conformance fixtures added in `conformance/durable-compositions/`. No change to the design.
- **2026-12-30:** Each tool call gets its own call key, because calls in one attempt share the dispatch key and a tool deduplicating on it could skip a different call. Corrected the claim that deduplicating on the dispatch key prevents a double effect on retry: each attempt has its own key.
- **2026-12-30:** A call key is never reused for a different call, so a key made only from the call's position is not enough.
- **2026-12-30:** A runtime may give tools a hash of a key, and should not send raw keys that contain run data to remote tools.
- **2027-01-01:** Implemented. [PromptKit v2.30.0](https://github.com/AltairaLabs/PromptKit/releases/tag/v2.30.0) supports waits, `await_event`, `on_timeout` and durable compositions. Durable runs need a host that keeps a journal. [PromptKit v2.31.0](https://github.com/AltairaLabs/PromptKit/releases/tag/v2.31.0) also sends call keys to tools outside the process ([PromptKit#3247](https://github.com/AltairaLabs/PromptKit/pull/3247)) and passes all 27 conformance fixtures. No change to the design.

## References

- [RFC 0002: YAML Format](./0002-yaml-format.md)
- [RFC 0005: Workflow Specification Extension](./0005-workflow-extension.md)
- [RFC 0010: Workflow Composition Extension](./0010-workflow-composition.md)
- [RFC 0013: Governance Declarations](./0013-governance-declarations.md)
- [RFC 0016: Governance Obligations, Vocabulary and Policy Annotation](./0016-governance-and-policy-annotation.md)
- [RFC 0018: `foreach` Composition Step](./0018-foreach.md)
