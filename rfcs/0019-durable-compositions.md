# RFC 0019: Durable Compositions

- **Status:** Draft
- **Author(s):** Charlie Holland
- **Created:** 2026-11-29
- **Updated:** 2026-11-30
- **Discussion:** [RFC Comments](https://github.com/AltairaLabs/promptpack-spec/discussions/categories/rfc-comments)
- **Related Issues:** TBD

## Summary

[RFC 0010](./0010-workflow-composition.md) compositions run in a single invocation: input in, steps run, output out. That works for a two-second classification. It does not work for a pipeline that runs for a day, because the pipeline has to wait (for a person, for an approval the host requires, for another system), and a deploy or crash during the run must not lose it.

This RFC adds:

| Addition | What it is | Where it applies |
|---|---|---|
| **Run guarantees** | Each step attempt has a stable identity. Its recorded output is never recomputed. It is never running twice at once. The run never switches definition partway through. | Every composition |
| **Waiting** | A step may wait, either for an event the pack asked for or for a decision the host imposes. A waiting step is pending, not failed. | Every composition |
| **`await_event`** step | Wait for a named external event and output its typed payload. | Every composition |
| **`timeout`** modifier | Fail a step, or route to another step, when it takes too long. | Any step |
| **`durable: true`** | The run survives runtime restarts. | Compositions that opt in |

The spec states what a runtime guarantees, not how it achieves it. A journal, a database, a workflow engine and a single long-lived process are all valid implementations.

This RFC also adds composition conformance Level 4 (durable).

## Motivation

The motivating case is a multi-agent release pipeline:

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

Each build takes tens of minutes. The approval can take a day. Several things about this pipeline are outside what a composition can express or rely on today:

- **It waits for the outside world.** The approval is neither a model call nor a tool call. It is an event the composition waits for, carrying a typed payload that the next step reads.
- **The host can make it wait too.** A host policy may require approval before `merge` opens a pull request, or before any tool with a given consequence runs. The pack does not see that policy, but the run still has to wait for the decision. Today a composition step that hits such a hold can only fail.
- **Waits need limits.** An approval that never comes should fail the run, or route it somewhere else, rather than hold it open forever.
- **It outlives the process.** A day-long run will see deploys, node drains and crashes. If a restart throws away twenty finished builds, or runs them again and pays for them twice, the composition is unusable.

Runtimes can provide all of this today, but only through conventions outside the pack. The pack then cannot say that it needs durability. A test harness cannot tell which step is a wait. And two runtimes can disagree about what a restart means for the result. With this RFC, one pack describes the whole pipeline, including its waits. A test harness runs it in memory with scripted events, a production runtime runs it across restarts, and both give the same answer.

RFC 0010 anticipated this. Its Future Considerations reserve a "Durable Mode" (position-stable step IDs, `await_event`, `compensate`) "until a concrete use case emerges". This is that use case.

### Goals

- Give every composition run stable step identities, record-once outputs, at most one live execution per step attempt, and a fixed definition, so that traces, tests and hosts can rely on them whichever runtime runs the pack.
- Let a step wait, for an event the pack declares or a decision the host imposes, without failing.
- Let a composition declare that its run must also survive restarts, and make that the only thing the declaration means.
- Leave the mechanism to the runtime, consistent with RFC 0010's non-goals.
- Provide a per-step time limit for any composition.
- Make sure a runtime that suspends a run does not serialise a fan-out.
- Remain fully backward compatible for packs.

### Non-Goals

- **How events and decisions are delivered.** An HTTP API, a queue, a referral service, an operator console and a test script are all fine. The spec defines what a delivery does, not how it arrives.
- **Which calls the host holds.** Approval policy, referral routing and client-executed tools are host configuration. The pack can say it expects human gates (`autonomy_level`, [RFC 0013](./0013-governance-declarations.md)); it never says which call is held.
- **Persistence, storage, scheduling, leases, journals.** These are runtime concerns, as in RFC 0010.
- **Compensation and sagas.** `compensate` stays reserved. Durability here is forward-only: a run resumes, it does not roll back.
- **Budgets.** The `budget` modifier stays reserved.
- **Run management.** Cancelling, listing and inspecting runs are runtime-defined.
- **Where a step runs.** Which harness, image, sandbox or worker pool executes a step is host configuration. It never appears in a pack.
- **Proving restart behaviour with spec fixtures.** A fixture can state the expected result, but it cannot crash a runtime. See [Testing Strategy](#testing-strategy).

## Detailed Design

### Step Executions and Their Identity

A run is made of **step executions**. A step execution is one attempt at one step, or at one iteration of a `foreach`. Each has an identity made of two parts:

- the **step path**: the step's `id`, extended by the [RFC 0018](./0018-foreach.md) iteration identity inside a `foreach`;
- the **attempt number**: starting at 1, and increased by each retry the `retry` modifier allows.

| Step | Step path | First attempt | After one retry |
|---|---|---|---|
| Top-level step `review` | `review` | `review`, attempt 1 | `review`, attempt 2 |
| `foreach` `builds`, element keyed `api` | `builds[api]` | `builds[api]`, attempt 1 | `builds[api]`, attempt 2 |
| Branch `test` of a `parallel` inside `foreach` `per_service` | `per_service[api].test` | attempt 1 | attempt 2 |

Two parts of a runtime are involved in a run, and the guarantees below keep them apart:

- the **orchestrator** is whatever holds the run's state and decides which step runs next;
- an **executor** is whatever carries out one step execution: an in-process call, a sub-session, a worker in a pool, a remote agent.

In a single-process runtime they are the same process. In a distributed runtime they are not, and either can fail without the other.

### Run Guarantees

| | Guarantee | Applies to | Why an author cares |
|---|---|---|---|
| G1 | Identity is position-stable | Every composition | Traces, evals and events can name a step execution, and the name means the same thing on every runtime. |
| G2 | Recorded outputs are final | Every composition | A model call is never paid for twice, and a decision once made stays made. |
| G3 | At most one live execution per identity | Every composition | A step is never running twice at once, so its side effects happen once per attempt. |
| G4 | A run keeps the definition it started with | Every composition | A deploy never changes a run's graph partway through. |
| G5 | The run survives orchestrator restarts | `durable: true` only | Long runs are not lost to deploys and crashes. |

G1 to G4 are cheap: a runtime that keeps a run in one process gets them almost for free. G5 is the expensive one. It needs storage that outlives the process, and it keeps step outputs (model responses, tool results, possibly personal data) for as long as the run lasts. A short request/response composition should not pay that cost, so a composition opts in to G5 with `durable: true`.

None of these guarantees ask anything of the author. Durable execution engines usually require authors to write deterministic code. A composition contains no code: there is no expression language, no clock, no random source and no imperative logic (RFC 0010, Alternative 2). Its control flow depends only on its input and its step outputs. So once a runtime has recorded the outputs, it can always work out where the run had got to.

#### G1. Identity is position-stable

A step execution's identity MUST be derived only from the composition definition and from recorded values (the resolved `items` list and keys). It MUST NOT depend on scheduling order, completion order, wall-clock time, process identity, or any counter assigned during the run. Re-evaluating the same run, for example after a restart, yields the same identities.

#### G2. Recorded outputs are final

When a step execution completes, the orchestrator records its outcome, either an output or a failure. Once an outcome is recorded:

- the step execution MUST NOT be executed again within the run;
- every later read of the step's output within the run MUST return the recorded value.

So a recorded model call is never made again, and a recorded tool call is never invoked again. Anything the run derives from recorded outputs is also fixed: a `foreach`'s resolved list and keys, and a `branch`'s decision.

G2 is stated at step granularity. An `agent` step makes several model and tool calls on the way to its output. A runtime MAY checkpoint inside a step and resume from that checkpoint, provided the step's recorded output is one the step could have produced without the interruption.

#### G3. At most one live execution per identity

At any moment, there MUST be at most one live execution of a given step execution. A live execution is one that has been dispatched to an executor and has not ended.

The runtime derives a **dispatch key** from the run and the step execution's identity, and sends it with every dispatch. Each time it dispatches a step execution, including after a restart, it sends the same key. If a dispatch carries a key whose step execution is already live, it MUST attach to that live execution instead of starting another. If the key's step execution has already ended, the dispatch MUST return the recorded outcome. Each attempt has its own key, and so does the same step in another run. The key's format, and how dispatches are routed to the live execution, are runtime-defined.

The runtime MUST also make the key available to whatever the step calls, such as a tool implementation. A tool that deduplicates on it gains extra protection; see [Lost executions](#lost-executions). The spec does not require tools to use it.

#### G4. A run keeps the definition it started with

A run MUST continue under the composition definition it started with, because step identities from one definition need not mean anything in another. For a run that lives in one process, this only rules out reloading a pack into a run that is in flight. For a durable run, which can span a deploy, it is a real constraint. A runtime may keep the old pack version available for in-flight runs, or it may fail them with an explicit error when the pack changes; that choice is runtime-defined. It MUST NOT silently resume a run against the new definition.

#### G5. The run survives orchestrator restarts

For a composition with `durable: true`, a restart of the orchestrator at any point in a run MUST NOT, by itself, fail the run or change its result. After a restart:

- step executions with a recorded outcome are not repeated (G2);
- step executions that were live are dispatched again with the same key, which attaches to them (G3);
- waits and timers resume (see [Waiting Steps](#waiting-steps) and [`timeout`](#timeout-modifier)).

"Restart" covers process crashes, redeploys, and a run moving between orchestrator replicas. It does not cover loss of the runtime's own storage, which is an operational failure outside the spec.

For a composition without `durable: true`, an orchestrator restart may end the run. That is what non-durable means.

#### Lost executions

An executor can be lost on its own, for example when a worker crashes partway through a step. When an executor is lost, there is no live execution left to attach to, and nobody can know which of its side effects took place. This applies to every composition, durable or not.

A runtime that detects a lost execution MUST record that attempt as failed, with an error that says it was interrupted. It MUST NOT silently start the same attempt again. The `retry` modifier then decides what happens, as it does for any other failure: another attempt, with a new identity and key, or no retry and a failed step. A step runs again after its executor is lost only if the author asked for retries.

```mermaid
sequenceDiagram
  participant O as Orchestrator
  participant E as Executor
  O->>E: builds[web] attempt 1, key K2
  Note over O: orchestrator restarts (durable run)
  O->>E: builds[web] attempt 1, key K2 again
  Note over E: K2 is live, so attach instead of starting again (G3)
  E-->>O: output (recorded)
  O->>E: builds[db] attempt 1, key K3
  Note over E: executor lost
  Note over O: attempt 1 recorded as failed (interrupted)
  O->>E: builds[db] attempt 2, key K4 (only because retry allows it)
  E-->>O: output (recorded)
```

What no runtime can rule out is a tool call cut off inside a lost attempt: the request went out, and the attempt ended before its result came back. That is the same risk any tool call carries today. A tool that deduplicates on the key closes it. The spec cannot require tools to, because a pack ships only tool definitions.

### `durable` on a Composition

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
        termination: { tool_called: submit_build }
```

`durable` is a boolean, and it defaults to `false`. It means exactly one thing: the run must survive orchestrator restarts (G5). Everything else in this RFC, waiting included, applies to every composition.

`durable: true` is a requirement, not a hint. A runtime that cannot provide G5 MUST reject the composition at load time, with an error that names the composition and says durability is unsupported. It MUST NOT run the composition non-durably, whether by default, as a fallback, or under an operator setting. See [Runtime Support Levels](#runtime-support-levels).

### Suspension and Ready Steps

A run often has nothing to do but wait: for a long agent step, for an event, or for a decision. A runtime MAY suspend a run between step executions, releasing whatever process or request was carrying it, and resume it later. Suspension never shows in the composition's result.

One rule constrains it. A step is **ready** when every step it depends on has a recorded outcome and the step itself has not been dispatched. **Before suspending a run, a runtime MUST have dispatched every ready step.**

"Dispatched" means handed to an executor. That can be a queue subject to the host's capacity limits, so the rule does not require every ready step to be running. What it rules out is a runtime that advances a fan-out one step per wake, which would turn a thirty-way `foreach` into thirty sequential suspensions. Such a runtime would produce correct results, but it would be unusably slow, and its traces would differ from a single-process runtime's for no reason found in the pack.

### Waiting Steps

A step execution may have to wait for something outside the run. There are two cases, and the spec treats them the same way:

- **A wait the pack declares.** An [`await_event`](#await_event-step-kind) step waits for a named event.
- **A wait the host imposes.** While a step runs, the host may hold one of its calls: a tool call referred for approval by host policy, or a tool the host routes to a client to execute. The pack cannot see these holds, and does not declare them.

The rules:

1. **Waiting is not failing.** A waiting step execution is live and pending. It MUST NOT be recorded as failed because it is waiting. The run may suspend while it waits, under the suspension rule above.
2. **Waits are bounded only by `timeout`.** A `timeout` on the step covers the time spent waiting. Without one, the spec sets no limit, although a host may apply its own expiry to the waits it imposes. When that expiry passes, the step continues as the host's mechanism defines, for example with the held call denied.
3. **A wait lasts only as long as the run.** In a non-durable composition, an orchestrator restart may end the run, and so its waits. In a durable composition, waits survive restarts (G5).
4. **A runtime that cannot keep a run waiting MUST NOT start the wait.** If the host would hold a call but the runtime has no way to keep the run until the decision arrives, it MUST refuse the held call (for example, by answering it as denied), rather than run it without the decision or fail the step in a way that looks like an ordinary error. For an `await_event` step, a runtime that has no way to deliver events MUST reject the composition at load time.
5. **Resumption is invisible in the result.** When the wait ends, the step execution continues. Its recorded output is one it could have produced had the answer arrived at once.

The pack can declare that it expects host-imposed gates through RFC 0013's `autonomy_level: acts_with_approval`. Which calls the host holds, who decides them and how long they may wait all stay host configuration.

**Choosing between the two.** If the approval is part of what the composition does, and its payload (who approved, what they said) feeds later steps, the pack declares it with `await_event`, and a test harness can exercise it with scripted events. If the approval is a host rule about a kind of action, such as "any pull request needs sign-off", it belongs in host policy, which applies to every pack the host runs. The two can apply to the same run.

### `await_event` Step Kind

An `await_event` step waits until an event with a given name is delivered to the run. Its output is the event's payload.

```yaml
- id: approval
  kind: await_event
  depends_on: [review]
  event: release_approved
  payload_schema: schemas/approval.json
  modifiers:
    timeout: { seconds: 604800 }   # one week
```

| Field | Required | Meaning |
|---|---|---|
| `event` | Yes | The name of the event the step waits for. |
| `payload_schema` | Yes | A reference to a JSON Schema that the payload must conform to. |

It also takes the common step fields. A later step reads the payload as `${approval.output}` or `${approval.output.field}`.

`payload_schema` is required because the step exists to bring an outside value into the composition, where later steps read its fields. Without a schema, none of those reads could be checked.

`await_event` is valid in any composition. In a non-durable one, the wait lasts only as long as the orchestrator does (rule 3). Validators SHOULD warn when a non-durable composition contains an `await_event`, since a wait long enough to need a person is usually long enough to see a deploy.

#### Delivering an event

How an event reaches a run is runtime-defined. Whatever the mechanism, a delivery names a run and an event, carries a **delivery ID** chosen by the sender and a payload, and gets an answer back: accepted or rejected.

```mermaid
sequenceDiagram
  participant S as Sender
  participant R as Run
  S->>R: release_approved, d1 (reviewers still running)
  R-->>S: rejected, nothing is waiting yet
  Note over R: approval step starts waiting
  S->>R: release_approved, d2, payload fails the schema
  R-->>S: rejected, step keeps waiting
  S->>R: release_approved, d3, valid payload
  R-->>S: accepted, payload is the step output
  S->>R: release_approved, d3 again (answer was lost)
  R-->>S: accepted, no further effect
  S->>R: release_approved, d4
  R-->>S: rejected, step already completed
```

The rules:

1. **Matching.** A delivery matches an `await_event` step execution that is currently waiting in that run and whose `event` equals the delivery's event name. Inside a `foreach`, several iterations may wait on the same name. In that case the delivery MUST also name the iteration (`approvals[api]`), and a delivery that names no iteration matches nothing.
2. **Validation.** A payload that does not conform to `payload_schema` is rejected, and the step keeps waiting. A bad payload is the sender's error, not the run's.
3. **Acceptance.** An accepted payload becomes the step's recorded output (G2), and the step completes.
4. **Repeats.** A delivery with the same delivery ID as one already accepted for that step execution is answered "accepted" and has no further effect. A sender that lost the answer can therefore retry safely.
5. **No match.** Any other delivery that matches no waiting step is rejected, whether the step has not started yet, has already completed, or does not exist. It is neither buffered nor silently dropped, so the sender always learns whether it was consumed.

Rule 5 favours determinism over convenience. If early events were buffered, a run's result would depend on whether a sender raced ahead of the graph and on how long the runtime kept its buffer. See [Alternative 3](#alternative-3-buffer-events-that-arrive-early).

#### Relationship to `pause`

RFC 0010 reserved a `pause` step with a `resume_schema` for human-in-the-loop suspension. An `await_event` whose event comes from a person's action is that step. Human approval is an event like any other, and the composition does not need to know who sent it. This RFC therefore does not define `pause`, and removes it from the reserved list.

### `timeout` Modifier

`timeout` limits how long a step may take, including any time it spends waiting. It is valid on any step, in any composition, durable or not.

| Field | Required | Meaning |
|---|---|---|
| `seconds` | Yes | A positive integer, measured from when the step's first attempt is dispatched. |
| `on_timeout` | No | The ID of a step to run instead. When absent, the step fails. |

Two uses:

```yaml
- id: scan
  kind: tool
  tool: security_scan
  modifiers:
    timeout: { seconds: 3600 }                         # fail the step on expiry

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

With `on_timeout`, the run takes one of two paths:

```mermaid
flowchart LR
  approval -->|accepted| merge
  approval -.->|timed out| escalate
  escalate --> escalated["escalated_approval"]
  escalated --> merge
```

The rules:

1. **One clock per step.** The timeout covers every attempt that `retry` allows. A retry does not reset it.
2. **Expiry.** When the time is up and the step has no recorded outcome, the orchestrator records the step as timed out and abandons any live execution. Cancelling the abandoned execution is best-effort and runtime-defined. If it completes later, its output is discarded, because the timed-out outcome is already recorded (G2).
3. **Without `on_timeout`.** A timed-out step has failed. A runtime SHOULD report it with an error distinct from other failures. Failure then propagates as usual.
4. **With `on_timeout`.** The named step is a **timeout handler**:
   - it runs only if the timeout expires; otherwise it is skipped, just like a `branch` target that was not taken;
   - when the timeout expires, the timed-out step produces no output and the handler becomes ready. The expiry satisfies the handler's own dependency on the timed-out step, including the implicit sequential one when the handler directly follows it;
   - other steps that depend on the timed-out step treat it as skipped, by the same rule RFC 0010 runtimes apply after a `branch`. A step that should run after either path lists both in `depends_on`.
5. **Across restarts.** In a durable composition the clock survives restarts (G5). A restart does not reset it, and a timeout that expired while the orchestrator was down is applied when it comes back.
6. **On a `foreach`** (RFC 0018), a `timeout` on the `foreach` step limits the whole fan-out. A `timeout` on its inner step limits each iteration.

The draft that motivated this RFC wrote `on_timeout: fail | <step-id>`. This RFC drops the `fail` keyword: failing is already what happens when `on_timeout` is absent, and the keyword would clash with a step whose ID is `fail`.

### Schema Changes

#### Amendment to `Composition`

```json
{
  "durable": {
    "type": "boolean",
    "default": false,
    "description": "When true, the run must survive orchestrator restarts (RFC 0019). Step identity, record-once outputs, single live execution and waiting apply to every composition; this flag adds restart survival only."
  }
}
```

#### New Definition: `AwaitEventStep`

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

`Step.oneOf` and RFC 0018's `ForeachInnerStep.oneOf` both gain `{ "$ref": "#/$defs/AwaitEventStep" }`. The description of `Step.kind` adds `'await_event'`.

#### Amendment to `StepModifiers`

```json
{
  "timeout": {
    "type": "object",
    "additionalProperties": false,
    "required": ["seconds"],
    "properties": {
      "seconds": {
        "type": "integer",
        "minimum": 1,
        "description": "Time limit for the step, all retry attempts and any waiting included, measured from dispatch of the first attempt."
      },
      "on_timeout": {
        "type": "string",
        "pattern": "^[a-zA-Z_][a-zA-Z0-9_]*$",
        "description": "ID of a step that runs only if the timeout expires. Absent means the step fails on expiry (RFC 0019)."
      }
    }
  }
}
```

The `StepModifiers` description changes from "Semantics are runtime-defined" to "Semantics of `retry` and `eval` are runtime-defined; `timeout` is defined by RFC 0019."

### Specification Impact

- `docs/spec/schema-guide.md`: a "Run guarantees, waiting and durable compositions" section covering G1 to G4 and lost executions for every composition, waiting steps, G5 for durable ones, suspension, `await_event` delivery, and `timeout`.
- `docs/spec/structure.md`: `durable` in the composition table, `await_event` in the step tables, `timeout` in the modifier table.
- `docs/spec/architecture-patterns.md`: the release pipeline from Example 1, the escalation pattern from Example 2, and choosing between `await_event` and a host-imposed approval.
- RFC 0010 gets a Revision History line noting that `pause`, `await_event`, `timeout` and "Durable Mode" have moved out of its Future Considerations, while `compensate` and `budget` remain reserved there.
- RFC 0013's description of `acts_with_approval` gains a pointer to [Waiting Steps](#waiting-steps), which says what a host-imposed gate does to a composition.

### Validation Rules

1. `on_timeout` MUST name a step in the same composition that appears later in `steps[]` than the step whose timeout names it, so the graph stays acyclic.
2. `on_timeout` is allowed only on top-level steps. Inside a `parallel` branch or a `foreach` inner step there is no sibling to route to, so the only possible outcome is failure.
3. A step named by `on_timeout` MUST NOT also be the `then` or `else` target of a `branch`, or the `on_timeout` target of another step. Each step has at most one reason to be skipped.
4. A step named by `on_timeout` MUST NOT reference the output of the step that timed out.
5. `payload_schema` MUST resolve, like any other schema reference.
6. Validators SHOULD warn when a composition without `durable: true` contains an `await_event` step, anywhere in it.

### Runtime Support Levels

RFC 0010 defines Levels 0 to 3 for compositions. This RFC adds to them as follows.

| Level | What this RFC adds |
|---|---|
| Level 2 (execute) | G1 to G4, lost executions, waiting steps, the suspension rule, `timeout`, and `await_event` with the delivery rules above. A runtime that executes compositions but does not implement `timeout`, or has no way to deliver events, MUST reject a composition that uses `timeout` or `await_event` at load time. Silently ignoring either is not allowed. |
| **Level 4 (durable)**, new | G5 for compositions with `durable: true`. |

Level 4 requires Level 2 but not Level 3. Vendor extension kinds (Level 3) and durability are independent. The numbers record the order in which the levels were defined; they are not a ladder.

A runtime below Level 4 MUST reject, at load time, any composition with `durable: true`. There is no opt-in: no flag, test mode or operator setting lets a runtime below Level 4 run such a composition. A pack that declares it needs restart survival either gets it or does not run.

**Single-process runtimes.** A runtime that keeps each run in one process for its whole life can be at Level 2. It meets G1 to G4, can wait in process, and can take events from a script. The only guarantee it cannot give is G5, so it rejects `durable: true` compositions like any other runtime below Level 4. The main case is a test harness. It exercises everything in this RFC except an actual restart, using compositions that do not set `durable`.

## Examples

> YAML shown for readability (per [RFC 0002](./0002-yaml-format.md)). Equally valid as JSON.

### Example 1: Build, Review, Approve, Merge

The pipeline from the Motivation, written as one composition in one pack.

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
          termination: { tool_called: submit_build }
          modifiers:
            retry: { max_attempts: 2 }
            timeout: { seconds: 5400 }
        reduce: { strategy: append, into: reports }

      - id: review
        kind: parallel
        depends_on: [builds]
        branches:
          - id: critic
            kind: agent
            prompt_task: critic
            input: "${builds.output.reports}"
            termination: { max_steps: 40 }
          - id: challenger
            kind: agent
            prompt_task: challenger
            input: "${builds.output.reports}"
            termination: { max_steps: 40 }
        reduce: { strategy: barrier, into: verdicts }

      - id: approval
        kind: await_event
        depends_on: [review]
        event: release_approved
        payload_schema: schemas/approval.json
        modifiers:
          timeout: { seconds: 604800 }

      - id: merge
        kind: agent
        prompt_task: merger
        depends_on: [approval]
        input:
          verdicts: "${review.output.verdicts}"
          approver: "${approval.output.approver}"
        termination: { tool_called: open_pr }
        modifiers:
          timeout: { seconds: 172800 }
```

What the guarantees mean for this run:

- **Fan-out.** When `builds` starts, every `builds[api]`, `builds[web]`, and so on is dispatched before the run suspends. They may still queue behind the host's capacity.
- **Orchestrator restart mid-build.** If the orchestrator restarts after eighteen of twenty builds have recorded outputs, those eighteen are not rebuilt. The two that were live are dispatched again with the same keys and attach to the builds already running.
- **A lost builder.** If the worker running `builds[db]` crashes, attempt 1 is recorded as interrupted. Because the inner step has `retry: { max_attempts: 2 }`, attempt 2 starts with a new key. Without `retry`, `builds` would fail.
- **The declared wait.** `approval` waits up to a week, across any number of restarts. A `release_approved` delivery whose payload fails `schemas/approval.json` is rejected, and the step keeps waiting. A delivery that arrives while the reviewers are still running is rejected, because nothing is waiting yet.
- **A host-imposed wait.** If host policy refers `open_pr` for approval, `merge` waits, pending, for the decision. Its `timeout` of two days covers that wait. The pack does not mention the policy.
- **Placement.** Nothing in the pack says which harness, machine or pool runs `builder` or `critic`. That is host configuration.

### Example 2: Escalate Instead of Failing

Wait a day for an approval. If none arrives, notify an escalation channel, then wait two more days for the escalated approval. This is the path shown in the [`timeout` diagram](#timeout-modifier).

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
  modifiers:
    timeout: { seconds: 172800 }

- id: merge
  kind: agent
  prompt_task: merger
  depends_on: [approval, escalated_approval]
  input: "${review.output.verdicts}"
  termination: { tool_called: open_pr }
```

- **Approved in time:** `escalate` is skipped, `escalated_approval` is skipped because its only dependency was skipped, and `merge` runs.
- **Timed out:** `escalate` runs, then `escalated_approval` waits, then `merge` runs.

`merge` lists both waits in `depends_on` so that it runs after whichever path was taken. It does not read either payload, because only one of them will exist. A pack that needs the approver from either path would add a `branch` on which one completed.

### Example 3: One Approval per Service

An `await_event` as a `foreach` inner step, so that each service owner approves their own service.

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

Each delivery of `service_approved` must name its iteration, for example `approvals[api]` or `approvals[web]`. `${approvals.output.by_service}` is a map from service name to that service's approval.

## Drawbacks

- **Guarantees without a mechanism are harder to check.** The spec says a restart must not change a result, but a fixture cannot cause a restart. Conformance to G5 is established by each runtime's own test suite, not the spec's, so "Level 4" is partly a claim.
- **Lost executions fail unless the author asked for retries.** An author who wants a crashed builder to start again has to say so with `retry`. That is deliberate (nobody knows which of a lost attempt's side effects took place), but it means a step without `retry` fails on infrastructure loss that a more trusting design would have papered over.
- **A cut-off tool call remains a risk.** G3 prevents a step from running twice at once. It cannot tell whether a tool call that was cut off when its executor was lost took effect. Only a tool that deduplicates on the key closes that, and the spec cannot require it.
- **Host-imposed waits are invisible to the pack.** A composition can wait on a hold its author never sees. `timeout` bounds it, and RFC 0013's `autonomy_level` lets the author say gates are expected, but reading the pack alone does not tell you where a run may wait.
- **Pinning runs to definitions has an operational cost.** For durable runs, G4 means a runtime either keeps old pack versions available until their runs drain, or fails in-flight runs on upgrade. Both cost something for long runs.
- **Existing runtimes take on new obligations.** G1 to G4, lost executions, waiting and `await_event` join Level 2. A Level 2 runtime that cannot attach a re-dispatch to a live execution, cannot wait, or reloads a pack into a run in flight has work to do before it conforms to the spec version that ships this RFC. For a single-process runtime the work is small, but not zero.
- **Rejecting early events pushes work onto senders.** A sender that can race ahead of the graph has to retry until the step is waiting. That is easy for a script or an approval UI, and awkward for fire-and-forget integrations.
- **`on_timeout` is a second way to skip a step.** Its skip rule mirrors `branch`, but authors now have two constructs that make a step conditional.
- **A test harness cannot run a durable pack as written.** A runtime below Level 4 rejects `durable: true`, so a single-process harness tests a durable composition through a copy with `durable` removed, or the runtime under test has to reach Level 4. That is the price of never running a durability requirement without durability.
- **The level numbers are not a ladder.** Level 4 does not include Level 3. Readers who assume it does will be misled, so the docs have to say so.

## Alternatives

### Alternative 1: Specify a journal

Define the state a durable runtime keeps (per-step records, their fields, and the replay algorithm), and make durability conformance a matter of implementing it.

**Why not chosen:** RFC 0010 assigns persistence and scheduling to the runtime, and runtimes meet the guarantees in very different ways: a single process that never restarts, a database journal with replay, or an external workflow engine. Specifying the journal would make two of those non-conformant without changing anything an author or a test can observe. What the pack depends on is the guarantees, and a journal is only one way to provide them.

### Alternative 2: Durability as a runtime setting, not a pack field

Leave `durable` out of the pack, and let the host decide per deployment whether a composition runs durably.

**Why not chosen:** Whether a composition must survive a restart depends on what it does. A day-long approval wait must, and a two-second classification need not. If the pack cannot say so, a runtime cannot refuse a pack that needs durability, and a test harness cannot tell a pack that needs it from one that does not. The host still chooses *how* to be durable; the pack says *that* it must be.

### Alternative 3: Buffer events that arrive early

Accept a delivery before its step is waiting, and hand it to the step when the step starts.

**Why not chosen:** The run's result would then depend on timing outside the graph: whether a sender raced ahead, how long the runtime kept its buffer, and which of two early deliveries it kept. Two conformant runtimes would disagree, and a scripted test would not reproduce production. Rejecting gives the sender a definite answer it can retry on. A runtime that wants buffering can offer it in front of the spec's delivery, for example as a client library that retries until the delivery is accepted.

### Alternative 4: Keep `pause` separate from `await_event`

Define `pause` for human input and `await_event` for system events, as RFC 0010's reserved list implied.

**Why not chosen:** To the composition they are the same thing: wait for a typed value from outside, with an optional time limit. Whether a person or a system produced the value is a fact about the sender. Two step kinds would need two identical sets of delivery rules.

### Alternative 5: `timeout` only in durable compositions

Allow `timeout` only where `durable: true` is set.

**Why not chosen:** A time limit on a slow tool call is just as useful in a two-second, non-durable composition. RFC 0010 reserved `timeout` as a general modifier. The only thing about it that involves durability is that its clock survives a restart when the run does.

### Alternative 6: Make every composition durable

Drop the flag, so that every composition survives restarts.

**Why not chosen:** Restart survival needs storage that outlives the process. Every runtime that executes compositions would need that storage, even one that only serves short request/response compositions, where the caller handles a crash by retrying. It would also keep every step output, including model responses and possibly personal data, for the life of every run, which matters for packs that make governance declarations ([RFC 0013](./0013-governance-declarations.md), [RFC 0016](./0016-governance-and-policy-annotation.md)). This RFC keeps the useful half of the idea: the cheap guarantees (G1 to G4) and waiting apply to every composition, and only the expensive guarantee is opt-in.

### Alternative 7: Durability levels as an enum

Make durability a string enum with several levels, such as `none`, `restart` and `replicated`, instead of a boolean.

**Why not chosen:** Once G1 to G4 apply to every composition, there is exactly one difference an author can observe: whether the run survives a restart. Further levels (surviving a zone outage, replication, retention periods) are operational service levels. They belong in host configuration with the rest of the deployment, and putting them in the pack would tie a portable artifact to a hosting topology. If a second level that authors can observe ever appears, a later RFC can widen the field to accept a string as well as `true` and `false`. A boolean now does not prevent that. The strongest case for an enum is that it avoids that later widening, and leaves room for a level such as "survives a graceful drain but not a crash", if that distinction turns out to matter.

### Alternative 8: Re-run a lost execution and rely on tools to deduplicate

When an executor is lost, dispatch the same attempt again with the same key, and require side-effecting tools to deduplicate on it.

**Why not chosen:** It puts the guarantee in the one place the spec cannot reach. A pack ships tool definitions, not implementations, so nothing in the pack can make a tool honour the key, and a tool that ignores it would double its side effects silently. Recording the attempt as interrupted and letting `retry` decide keeps the choice with the author, who can see the tools the step calls. It also matches how hosts already treat a worker that dies mid-invocation.

### Alternative 9: Allow `await_event` only in durable compositions

Make `await_event` invalid unless `durable: true` is set, on the grounds that waits are long.

**Why not chosen:** Hosts already impose waits on compositions the author marked non-durable, and the spec has to define those anyway. Treating a declared wait more strictly than an imposed one would be inconsistent, and, because a runtime below Level 4 rejects `durable: true`, it would stop a single-process test harness from running any declared wait at all. A validator warning keeps the useful part of the rule.

### Alternative 10: Let a runtime below Level 4 run `durable: true` under an explicit opt-in

Reject `durable: true` by default, but let an operator ask for non-durable execution, for example with a test-mode flag, so that a single-process harness can run the production pack as written.

**Why not chosen:** An opt-in that exists for testing also exists in production, and the pack cannot tell which environment it is in. The failure it permits is the worst kind for this feature: a run that waits for a day, loses its state on a restart, and reports nothing until someone notices it never finished. `durable: true` is only worth declaring if every runtime that accepts the pack honours it. A harness pays a small, visible cost instead: it tests a copy without `durable`, or the runtime reaches Level 4.

## Adoption Strategy

### Backward Compatibility

- [x] Fully backward compatible
- [ ] Requires migration
- [ ] Breaking change

`durable` defaults to `false`, and `await_event` and `timeout` are new, so no existing pack changes meaning. A step that hits a host-imposed hold now waits instead of failing, which is a change in behaviour, but one in which every result the step can produce was already a result it could produce when the hold was decided at once. G1 to G4, lost executions and waiting add obligations to Level 2 runtimes (see Drawbacks).

### Migration Path

None for packs. A pack that implemented approvals by splitting a pipeline across workflow states with `orchestration: external` may fold the pipeline into one composition.

Runtimes:

1. **To stay at Level 2:** meet G1 to G4, record lost executions as interrupted, let steps wait (or refuse holds they cannot keep), meet the suspension rule, and either implement `timeout` and `await_event` or reject compositions that use them.
2. **To reach Level 4:** meet G5.
3. **Below Level 4:** reject any composition with `durable: true` at load time.

## Unresolved Questions

1. **Should `seconds` have a maximum?** Week-long waits are plausible, and year-long ones are probably mistakes. No limit is proposed.
2. **Event names inside `foreach`.** Today the delivery names the iteration. Should `await_event` instead allow a keyed event name, such as `event: "${service.name}.approved"`? That would put a reference in a field that is currently a literal.
3. **Should a tool be able to declare that it deduplicates on the key?** If it could, a runtime could safely re-run a lost attempt that only called such tools, without spending one of the author's retries. That would be a tool-level field, perhaps alongside RFC 0013's `action_scope`, and belongs in its own RFC if there is demand.

## Implementation Plan

1. **Spec (the implementation PR for this RFC, after RFC 0018's)**
   - [ ] `Composition.durable`, `AwaitEventStep` and `StepModifiers.timeout` in `schema/promptpack.schema.json`, with a minor version bump.
   - [ ] Cross-language fixtures for the new shapes.
   - [ ] Behavioural conformance fixtures (below), in the format RFC 0018 proposes, extended with scripted events, scripted holds and scripted executor loss.
   - [ ] Spec docs, the RFC 0010 Revision History line, and the RFC 0013 pointer.
2. **Reference runtime (informational, outside this spec)**
   - [ ] An executor interface that lets a step report "not finished yet", and an engine that dispatches every ready step before suspending.
   - [ ] Composition steps that wait on a held tool call instead of failing.
   - [ ] An in-memory executor with scripted events and holds, for test harnesses.
   - [ ] An executor conformance kit, including orchestrator crash-and-replay and executor-loss cases, that any durable executor runs against itself. This kit, not the spec's fixtures, is where G5 is proved.

## Testing Strategy

### Validation Tests

Cross-language schema fixtures:

- **Valid:** Examples 1 to 3; `timeout` on a `prompt` step in a non-durable composition; `await_event` in a non-durable composition.
- **Invalid:** `await_event` without `payload_schema`; `timeout` without `seconds`; `seconds: 0`; `timeout` with an unknown field; `durable: "yes"`.

Validator fixtures: `on_timeout` naming an earlier step; `on_timeout` inside a `parallel` branch; a step that is both an `on_timeout` target and a `branch` target; a timeout handler that references the timed-out step's output; a warning (not an error) for `await_event` in a non-durable composition.

### Behavioural Conformance Fixtures

These use the RFC 0018 fixture format plus scripts of events, holds and executor loss. Each scripted item names the step it applies to, so the fixture does not depend on timing:

```yaml
composition: release
input: { services: [{ name: api }] }
outputs:
  "builds[api]": { service: api, ok: true }
  critic: { pass: true }
  challenger: { pass: true }
  merge: { pr: 123 }
events:
  - when_waiting: approval
    event: release_approved
    delivery_id: d1
    payload: { approver: 42 }            # fails schemas/approval.json (approver: string)
    expect: rejected
  - when_waiting: approval
    event: release_approved
    delivery_id: d2
    payload: { approver: "sam" }
    expect: accepted
  - after: approval
    event: release_approved
    delivery_id: d2                      # the same delivery, retried
    payload: { approver: "sam" }
    expect: accepted
holds:
  - step: merge                          # a host-imposed hold on a call merge makes
    decide_after_seconds: 3600
    decision: approved
expect:
  step_output:
    approval: { approver: "sam" }
```

Cases:

| Fixture | Expectation |
|---|---|
| Valid payload | Accepted, and becomes the step's output |
| Invalid payload, then a valid one | First rejected while the step keeps waiting; second accepted |
| Same delivery ID repeated after acceptance | Accepted again, with no further effect |
| Different delivery after acceptance | Rejected |
| Delivery before the step is waiting | Rejected |
| `foreach` of `await_event`, delivery naming no iteration | Rejected |
| `foreach` of `await_event`, deliveries in reverse item order | All accepted; `barrier` output keyed correctly |
| Host hold on a step's call, decided approved | Step waits, pending, then completes; not recorded as failed |
| Host hold that outlasts the step's `timeout` | Step times out |
| Host hold the runtime cannot keep | The held call is refused; the step does not fail as an ordinary error |
| Executor lost, no `retry` | Attempt 1 recorded as interrupted; step fails |
| Executor lost, `retry: { max_attempts: 2 }` | Attempt 1 interrupted; attempt 2 runs with a new key |
| Re-dispatch of a live execution | Attaches; the step runs once |
| `timeout` expires, no `on_timeout` | Step fails with a timeout error |
| `timeout` expires, with `on_timeout` | Handler runs; dependents of the timed-out step are skipped; the join runs |
| `timeout` does not expire, with `on_timeout` | Handler is skipped |
| `timeout` with `retry`, every attempt slow | One expiry for the step, not one per attempt |
| Ready steps at suspension | Trace shows every `builds[*]` dispatched before the run reports waiting |
| Identity | Trace identities match G1 (`builds[api]`, attempts 1 and 2) |
| Dispatch key | Distinct per attempt, identical across re-dispatches of one attempt, and passed to the scripted tool |

Timeout fixtures use a fake clock, which the fixture runner advances. How a runtime exposes a fake clock to a test is up to the runtime.

Shared fixtures that test Level 2 behaviour run against compositions without `durable: true` (for the fixture above, Example 1 with `durable` removed), so a single-process runtime can run all of them. Together they cover everything in this RFC that is observable from outside, except an orchestrator restart. G5 is tested by each runtime's own crash-and-replay suite. One further fixture checks the rejection: a runtime below Level 4 that is given a composition with `durable: true` fails at load, and runs no step.

### Compatibility Tests

- Every existing composition fixture produces the same result.
- A runtime that does not implement `timeout`, or cannot deliver events, rejects a composition that uses them, at load time.
- A runtime below Level 4 rejects a composition with `durable: true` at load time, with or without any runtime-specific setting.

## Documentation Impact

- [ ] "Run guarantees, waiting and durable compositions" in the schema guide: what each guarantee means for an author, what lost executions do, and what the spec does not promise (a cut-off tool call inside a lost attempt)
- [ ] Waiting steps, and choosing between `await_event` and a host-imposed approval
- [ ] `await_event` delivery rules, from the sender's side, including delivery IDs
- [ ] `timeout`, and the escalation pattern
- [ ] Level 4, with a note that the levels are not cumulative
- [ ] Schema reference regenerated

## Future Considerations

### `compensate`

Saga-style undo for steps whose effects should be reversed when a later step fails. It stays reserved. It needs the identity and record-once guarantees defined here, plus a definition of what "a later step fails" means across a fan-out.

### `budget`

A per-step limit on tokens, cost or steps. It stays reserved, per RFC 0010.

### Tools That Deduplicate

See Unresolved Question 3.

### Event Buffering

If senders that cannot retry turn out to be common, a later RFC could define an opt-in buffer, with explicit rules for which early delivery wins.

---

## Revision History

- **2026-11-29:** Initial draft.
- **2026-11-30:** Identity, record-once outputs, idempotency keys and definition binding (G1 to G4) now apply to every composition, as part of Level 2. `durable: true` means restart survival (G5) only. Added alternatives for making every composition durable and for a durability enum. Restructured for readability: a summary table, diagrams for the pipeline, restarts, event delivery and timeouts, and identity defined before the guarantees that use it.
- **2026-11-30:** Reconciled with host-imposed waits (tool calls held for approval or for a client). Added Waiting Steps: a waiting step is pending, not failed, and a runtime that cannot keep a run waiting refuses the hold. G3 is now "at most one live execution per identity": a re-dispatch attaches to the live execution. Separated orchestrator restart (G5, durable only) from executor loss (an interrupted attempt, which `retry` governs, for every composition). Event deliveries carry a delivery ID, so a retried accepted delivery is answered "accepted". `await_event` is allowed in any composition, with a validator warning when it is not durable.
- **2026-11-30:** Resolved the former Unresolved Question 1: a runtime below Level 4 MUST reject `durable: true` at load time, with no opt-in. Added Alternative 10 (run non-durably under an opt-in), a drawback for test harnesses, and a rejection fixture. Renumbered the remaining unresolved questions.

## References

- [RFC 0002: YAML Format](./0002-yaml-format.md)
- [RFC 0005: Workflow Specification Extension](./0005-workflow-extension.md)
- [RFC 0010: Workflow Composition Extension](./0010-workflow-composition.md)
- [RFC 0013: Governance Declarations](./0013-governance-declarations.md)
- [RFC 0016: Governance Obligations, Vocabulary and Policy Annotation](./0016-governance-and-policy-annotation.md)
- [RFC 0018: `foreach` Composition Step](./0018-foreach.md)
