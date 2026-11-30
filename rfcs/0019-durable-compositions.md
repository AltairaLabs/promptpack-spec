# RFC 0019: Durable Compositions

- **Status:** Draft
- **Author(s):** Charlie Holland
- **Created:** 2026-11-29
- **Updated:** 2026-11-30
- **Discussion:** [RFC Comments](https://github.com/AltairaLabs/promptpack-spec/discussions/categories/rfc-comments)
- **Related Issues:** TBD

## Summary

[RFC 0010](./0010-workflow-composition.md) compositions run in a single invocation: input in, steps run, output out. That works for a two-second classification. It does not work for a pipeline that runs for a day, because a deploy or crash partway through loses the run, and the pipeline cannot wait for a person to approve something.

This RFC adds three things:

| Addition | What it is | Where it applies |
|---|---|---|
| **Run guarantees** | Every step attempt has a stable identity. Its recorded output is never recomputed. Whatever runs it gets an idempotency key. The run never switches definition partway through. | Every composition |
| **`durable: true`** | The run survives runtime restarts. | Compositions that opt in |
| **`await_event`** step | Wait for a named external event, such as an approval, and output its typed payload. | Durable compositions only |
| **`timeout`** modifier | Fail a step, or route to another step, when it takes too long. | Any step |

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

Each build takes tens of minutes. The approval can take a day. Three things about this pipeline are outside what a composition can express today:

- **It outlives the process.** A day-long run will see deploys, node drains and crashes. If a restart throws away twenty finished builds, or runs them again and pays for them twice, the composition is unusable.
- **It waits for the outside world.** The approval is neither a model call nor a tool call. It is an event the composition waits for, carrying a typed payload that the next step reads.
- **Waits need limits.** An approval that never comes should fail the run, or route it somewhere else, rather than hold it open forever.

Runtimes can provide all of this today, but only through conventions outside the pack. The pack then cannot say that it needs durability. A test harness cannot tell which step is a wait. And two runtimes can disagree about what a restart means for the result. With this RFC, one pack describes the whole pipeline, including its waits. A test harness runs it in memory with scripted events, a production runtime runs it across restarts, and both give the same answer.

RFC 0010 anticipated this. Its Future Considerations reserve a "Durable Mode" (position-stable step IDs, `await_event`, `compensate`) "until a concrete use case emerges". This is that use case.

### Goals

- Give every composition run stable step identities, record-once outputs, idempotency keys and a fixed definition, so that traces, tests and side-effecting tools can rely on them whichever runtime runs the pack.
- Let a composition declare that its run must also survive restarts, and make that the only thing the declaration means.
- Leave the mechanism to the runtime, consistent with RFC 0010's non-goals.
- Provide a typed wait for an external event, for human approval and any other external signal.
- Provide a per-step time limit for any composition.
- Make sure a runtime that suspends a run does not serialise a fan-out.
- Remain fully backward compatible for packs.

### Non-Goals

- **How events are delivered.** An HTTP API, a queue, an operator console and a test script are all fine. The spec defines what a delivery does, not how it arrives.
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

Every guarantee below is stated in terms of these identities.

### Run Guarantees

| | Guarantee | Applies to | Why an author cares |
|---|---|---|---|
| G1 | Identity is position-stable | Every composition | Traces, evals and events can name a step execution, and the name means the same thing on every runtime. |
| G2 | Recorded outputs are final | Every composition | A model call is never paid for twice, and a decision once made stays made. |
| G3 | Every step execution gets an idempotency key | Every composition | A side-effecting tool can tell a repeat from a new request. |
| G4 | A run keeps the definition it started with | Every composition | A deploy never changes a run's graph partway through. |
| G5 | The run survives restarts | `durable: true` only | Long runs are not lost to deploys and crashes. |

G1 to G4 are cheap: a runtime that keeps a run in one process gets them almost for free. G5 is the expensive one. It needs storage that outlives the process, and it keeps step outputs (model responses, tool results, possibly personal data) for as long as the run lasts. A short request/response composition should not pay that cost, so a composition opts in to G5 with `durable: true`.

None of these guarantees ask anything of the author. Durable execution engines usually require authors to write deterministic code. A composition contains no code: there is no expression language, no clock, no random source and no imperative logic (RFC 0010, Alternative 2). Its control flow depends only on its input and its step outputs. So once a runtime has recorded the outputs, it can always work out where the run had got to.

#### G1. Identity is position-stable

A step execution's identity MUST be derived only from the composition definition and from recorded values (the resolved `items` list and keys). It MUST NOT depend on scheduling order, completion order, wall-clock time, process identity, or any counter assigned during the run. Re-evaluating the same run, for example after a restart, yields the same identities.

#### G2. Recorded outputs are final

When a step execution completes, the runtime records its outcome, either an output or a failure. Once an outcome is recorded:

- the runtime MUST NOT execute that step execution again within the run;
- every later read of the step's output within the run MUST return the recorded value.

So a recorded model call is never made again, and a recorded tool call is never invoked again. Anything the run derives from recorded outputs is also fixed: a `foreach`'s resolved list and keys, and a `branch`'s decision.

#### G3. Every step execution gets an idempotency key

For every step execution, the runtime MUST derive an **idempotency key** that is:

- the same every time that step execution is dispatched, including after a restart;
- different from the key of every other step execution, including another attempt at the same step, and the same step in another run.

The runtime MUST make the key available to whatever executes the step, such as a tool implementation, a sub-session or a remote agent. The key's format and how it is passed are runtime-defined.

The key closes a gap that G2 cannot close on its own. Suppose a runtime dispatches a step and then crashes before recording the outcome. When it comes back, it cannot know whether the step ran, so it has to dispatch it again. Dispatch is therefore at-least-once, while recording is exactly-once. A tool with external side effects uses the key to make the second dispatch a no-op, which is the same contract payment and messaging APIs offer, for the same reason.

#### G4. A run keeps the definition it started with

A run MUST continue under the composition definition it started with, because step identities from one definition need not mean anything in another. For a run that lives in one process, this only rules out reloading a pack into a run that is in flight. For a durable run, which can span a deploy, it is a real constraint. A runtime may keep the old pack version available for in-flight runs, or it may fail them with an explicit error when the pack changes; that choice is runtime-defined. It MUST NOT silently resume a run against the new definition.

#### G5. The run survives restarts

For a composition with `durable: true`, a restart of the runtime at any point in a run MUST NOT, by itself, fail the run or change its result.

```mermaid
sequenceDiagram
  participant R as Runtime
  participant T as submit_build tool
  R->>T: builds[api] attempt 1, key K1
  T-->>R: output (recorded)
  R->>T: builds[web] attempt 1, key K2
  Note over R: crash, then restart
  Note over R: builds[api] has a recorded output, so it is not run again (G2)
  R->>T: builds[web] attempt 1, key K2 again (G3)
  Note over T: K2 already seen, so return the first result
  T-->>R: output (recorded)
```

After a restart:

- step executions with a recorded outcome are not repeated (G2);
- step executions that were in flight are dispatched again, with the same identity and key (G3);
- waits and timers resume (see [`await_event`](#await_event-step-kind) and [`timeout`](#timeout-modifier)).

"Restart" covers process crashes, redeploys, and a run moving between runtime replicas. It does not cover loss of the runtime's own storage, which is an operational failure outside the spec.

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

`durable` is a boolean, and it defaults to `false`. It means exactly one thing: the run must survive restarts (G5). Because a wait for an external event can last days, `durable: true` is also what allows `await_event` steps.

### Suspension and Ready Steps

A run often has nothing to do but wait: for a long agent step, for an event, or for a timer. A runtime MAY suspend a run between step executions, releasing whatever process or request was carrying it, and resume it later. Suspension never shows in the composition's result.

One rule constrains it. A step is **ready** when every step it depends on has a recorded outcome and the step itself has not been dispatched. **Before suspending a run, a runtime MUST have dispatched every ready step.**

"Dispatched" means handed to whatever will execute it. That can be a queue subject to the host's capacity limits, so the rule does not require every ready step to be running. What it rules out is a runtime that advances a fan-out one step per wake, which would turn a thirty-way `foreach` into thirty sequential suspensions. Such a runtime would produce correct results, but it would be unusably slow, and its traces would differ from a single-process runtime's for no reason found in the pack.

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

#### Delivering an event

How an event reaches a run is runtime-defined. Whatever the mechanism, a delivery names a run and an event, carries a payload, and gets an answer back: accepted or rejected.

```mermaid
sequenceDiagram
  participant S as Sender
  participant R as Run
  S->>R: release_approved (reviewers still running)
  R-->>S: rejected, nothing is waiting yet
  Note over R: approval step starts waiting
  S->>R: release_approved, payload fails the schema
  R-->>S: rejected, step keeps waiting
  S->>R: release_approved, valid payload
  R-->>S: accepted, payload is the step output
  S->>R: release_approved again
  R-->>S: rejected, step already completed
```

The rules:

1. **Matching.** A delivery matches an `await_event` step execution that is currently waiting in that run and whose `event` equals the delivery's event name. Inside a `foreach`, several iterations may wait on the same name. In that case the delivery MUST also name the iteration (`approvals[api]`), and a delivery that names no iteration matches nothing.
2. **Validation.** A payload that does not conform to `payload_schema` is rejected, and the step keeps waiting. A bad payload is the sender's error, not the run's.
3. **Acceptance.** An accepted payload becomes the step's recorded output (G2), and the step completes.
4. **No match.** A delivery that matches no waiting step is rejected, whether the step has not started yet, has already completed, or does not exist. It is neither buffered nor silently dropped, so the sender always learns whether it was consumed.
5. **Once.** A step execution accepts at most one delivery. A second delivery is rejected under rule 4.

Rule 4 favours determinism over convenience. If early events were buffered, a run's result would depend on whether a sender raced ahead of the graph and on how long the runtime kept its buffer. See [Alternative 3](#alternative-3-buffer-events-that-arrive-early).

#### Relationship to `pause`

RFC 0010 reserved a `pause` step with a `resume_schema` for human-in-the-loop suspension. An `await_event` whose event comes from a person's action is that step. Human approval is an event like any other, and the composition does not need to know who sent it. This RFC therefore does not define `pause`, and removes it from the reserved list.

#### Only in durable compositions

`await_event` is valid only in a composition with `durable: true`. A wait can last days, and a non-durable run can be ended by any deploy, so it cannot be relied on to last that long. Making the combination invalid means an author finds out at validation time, not when the first deploy loses an approval.

### `timeout` Modifier

`timeout` limits how long a step may take. It is valid on any step, in any composition, durable or not.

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
2. **Expiry.** When the time is up and the step has no recorded outcome, the runtime records the step as timed out and abandons any attempt in flight. Cancelling the abandoned attempt is best-effort and runtime-defined. If the attempt completes later, its output is discarded, because the timed-out outcome is already recorded (G2).
3. **Without `on_timeout`.** A timed-out step has failed. A runtime SHOULD report it with an error distinct from other failures. Failure then propagates as usual.
4. **With `on_timeout`.** The named step is a **timeout handler**:
   - it runs only if the timeout expires; otherwise it is skipped, just like a `branch` target that was not taken;
   - when the timeout expires, the timed-out step produces no output and the handler becomes ready. The expiry satisfies the handler's own dependency on the timed-out step, including the implicit sequential one when the handler directly follows it;
   - other steps that depend on the timed-out step treat it as skipped, by the same rule RFC 0010 runtimes apply after a `branch`. A step that should run after either path lists both in `depends_on`.
5. **Across restarts.** In a durable composition the clock survives restarts (G5). A restart does not reset it, and a timeout that expired while the runtime was down is applied when it comes back.
6. **On a `foreach`** (RFC 0018), a `timeout` on the `foreach` step limits the whole fan-out. A `timeout` on its inner step limits each iteration.

The draft that motivated this RFC wrote `on_timeout: fail | <step-id>`. This RFC drops the `fail` keyword: failing is already what happens when `on_timeout` is absent, and the keyword would clash with a step whose ID is `fail`.

### Schema Changes

#### Amendment to `Composition`

```json
{
  "durable": {
    "type": "boolean",
    "default": false,
    "description": "When true, the run must survive runtime restarts (RFC 0019). Step identity, record-once outputs and idempotency keys apply to every composition; this flag adds restart survival only. Required for compositions containing 'await_event' steps."
  }
}
```

#### New Definition: `AwaitEventStep`

```json
{
  "AwaitEventStep": {
    "description": "Step kind 'await_event': waits until a named external event is delivered to the run, and outputs its payload. Valid only in a composition with durable: true (RFC 0019).",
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
        "description": "Time limit for the step, all retry attempts included, measured from dispatch of the first attempt."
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

- `docs/spec/schema-guide.md`: a "Run guarantees and durable compositions" section covering G1 to G4 for every composition, G5 for durable ones, suspension, `await_event` delivery, and `timeout`.
- `docs/spec/structure.md`: `durable` in the composition table, `await_event` in the step tables, `timeout` in the modifier table.
- `docs/spec/architecture-patterns.md`: the release pipeline from Example 1, and the escalation pattern from Example 2.
- RFC 0010 gets a Revision History line noting that `pause`, `await_event`, `timeout` and "Durable Mode" have moved out of its Future Considerations, while `compensate` and `budget` remain reserved there.

### Validation Rules

1. An `await_event` step anywhere in a composition (top level, a `parallel` branch, a `foreach` inner step) requires the composition to have `durable: true`.
2. `on_timeout` MUST name a step in the same composition that appears later in `steps[]` than the step whose timeout names it, so the graph stays acyclic.
3. `on_timeout` is allowed only on top-level steps. Inside a `parallel` branch or a `foreach` inner step there is no sibling to route to, so the only possible outcome is failure.
4. A step named by `on_timeout` MUST NOT also be the `then` or `else` target of a `branch`, or the `on_timeout` target of another step. Each step has at most one reason to be skipped.
5. A step named by `on_timeout` MUST NOT reference the output of the step that timed out.
6. `payload_schema` MUST resolve, like any other schema reference.

JSON Schema cannot express rule 1 without duplicating the step tree. Validators enforce it, as they enforce RFC 0010's reference rules.

### Runtime Support Levels

RFC 0010 defines Levels 0 to 3 for compositions. This RFC adds to them as follows.

| Level | What this RFC adds |
|---|---|
| Level 2 (execute) | G1 to G4, the suspension rule, and `timeout`. A runtime that executes compositions but does not implement `timeout` MUST reject a composition that uses it at load time. An author who wrote a time limit asked for one, and silently ignoring it is not allowed. |
| **Level 4 (durable)**, new | G5 for compositions with `durable: true`, and `await_event` with the delivery rules above. |

Level 4 requires Level 2 but not Level 3. Vendor extension kinds (Level 3) and durability are independent. The numbers record the order in which the levels were defined; they are not a ladder.

A runtime below Level 4 that loads a composition with `durable: true` MUST NOT run it as though it were durable. Whether it MUST refuse the composition, or MAY run it non-durably under an explicit opt-in, is [Unresolved Question 1](#unresolved-questions).

**Single-process runtimes.** A runtime that keeps each run in one process for its whole life can be at Level 2, so it meets G1 to G4. The only guarantee it cannot give a durable composition is G5, which is why Unresolved Question 1 exists. The main case is a test harness that runs durable compositions in memory with scripted events. It exercises everything this RFC defines except an actual restart.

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
```

What the guarantees mean for this run:

- **Fan-out.** When `builds` starts, every `builds[api]`, `builds[web]`, and so on is dispatched before the run suspends. They may still queue behind the host's capacity.
- **Restart mid-build.** If the runtime restarts after eighteen of twenty builds have recorded outputs, those eighteen are not rebuilt. The two that were in flight are dispatched again with the same idempotency keys, so `submit_build` can recognise the repeats.
- **The wait.** `approval` waits up to a week, across any number of restarts. A `release_approved` delivery whose payload fails `schemas/approval.json` is rejected, and the step keeps waiting. A delivery that arrives while the reviewers are still running is rejected, because nothing is waiting yet.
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
- **Idempotency is only as good as the tools.** G3 hands a key to the tool. A tool that ignores the key can still double-charge on a re-dispatch after a crash. The spec cannot reach into tool implementations, and a pack ships only tool definitions.
- **Pinning runs to definitions has an operational cost.** For durable runs, G4 means a runtime either keeps old pack versions available until their runs drain, or fails in-flight runs on upgrade. Both cost something for long runs.
- **Existing runtimes take on new obligations.** G1 to G4 apply to every composition. A Level 2 runtime that does not yet pass an idempotency key to tools, or that reloads a pack into a run in flight, has work to do before it conforms to the spec version that ships this RFC. For a single-process runtime the work is small, but not zero.
- **Rejecting early events pushes work onto senders.** A sender that can race ahead of the graph has to retry until the step is waiting. That is easy for a script or an approval UI, and awkward for fire-and-forget integrations.
- **`on_timeout` is a second way to skip a step.** Its skip rule mirrors `branch`, but authors now have two constructs that make a step conditional.
- **The level numbers are not a ladder.** Level 4 does not include Level 3. Readers who assume it does will be misled, so the docs have to say so.

## Alternatives

### Alternative 1: Specify a journal

Define the state a durable runtime keeps (per-step records, their fields, and the replay algorithm), and make durability conformance a matter of implementing it.

**Why not chosen:** RFC 0010 assigns persistence and scheduling to the runtime, and runtimes meet the guarantees in very different ways: a single process that never restarts, a database journal with replay, or an external workflow engine. Specifying the journal would make two of those non-conformant without changing anything an author or a test can observe. What the pack depends on is the guarantees, and a journal is only one way to provide them.

### Alternative 2: Durability as a runtime setting, not a pack field

Leave `durable` out of the pack, and let the host decide per deployment whether a composition runs durably.

**Why not chosen:** Whether a composition must survive a restart depends on what it does. A day-long approval wait must, and a two-second classification need not. If the pack cannot say so, a runtime cannot reject an `await_event` in a composition that will not survive the wait, and a test harness cannot tell a pack that needs durability from one that does not. The host still chooses *how* to be durable; the pack says *that* it must be.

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

**Why not chosen:** Restart survival needs storage that outlives the process. Every runtime that executes compositions would need that storage, even one that only serves short request/response compositions, where the caller handles a crash by retrying. It would also keep every step output, including model responses and possibly personal data, for the life of every run, which matters for packs that make governance declarations ([RFC 0013](./0013-governance-declarations.md), [RFC 0016](./0016-governance-and-policy-annotation.md)). This RFC keeps the useful half of the idea: the cheap guarantees (G1 to G4) apply to every composition, and only the expensive one is opt-in.

### Alternative 7: Durability levels as an enum

Make durability a string enum with several levels, such as `none`, `restart` and `replicated`, instead of a boolean.

**Why not chosen:** Once G1 to G4 apply to every composition, there is exactly one difference an author can observe: whether the run survives a restart. Further levels (surviving a zone outage, replication, retention periods) are operational service levels. They belong in host configuration with the rest of the deployment, and putting them in the pack would tie a portable artifact to a hosting topology. If a second level that authors can observe ever appears, a later RFC can widen the field to accept a string as well as `true` and `false`. A boolean now does not prevent that. The strongest case for an enum is that it avoids that later widening, and leaves room for a level such as "survives a graceful drain but not a crash", if that distinction turns out to matter.

## Adoption Strategy

### Backward Compatibility

- [x] Fully backward compatible
- [ ] Requires migration
- [ ] Breaking change

`durable` defaults to `false`, and `await_event` and `timeout` are new, so no existing pack changes meaning. G1 to G4 add obligations to Level 2 runtimes (see Drawbacks), but no result that a pack could previously get becomes invalid.

### Migration Path

None for packs. A pack that implemented approvals by splitting a pipeline across workflow states with `orchestration: external` may fold the pipeline into one durable composition.

Runtimes:

1. **To stay at Level 2:** meet G1 to G4 and the suspension rule, and either implement `timeout` or reject compositions that use it.
2. **To reach Level 4:** meet G5, implement `await_event` delivery, and provide some way to deliver events.
3. **Below Level 4:** handle `durable: true` according to the outcome of Unresolved Question 1.

## Unresolved Questions

1. **What should a runtime below Level 4 do with `durable: true`?** This RFC leaves the decision open. There are two positions:
   - **Always refuse.** The runtime rejects the composition at load time: the pack declared that it needs restart survival, and the runtime cannot provide it. The cost is that a single-process test harness cannot run the pack at all, so a durable pipeline cannot be tested end to end locally, and that is much of the reason for putting the whole pipeline in one pack.
   - **Refuse by default, with an explicit opt-in.** The runtime rejects the composition unless its operator has explicitly asked for non-durable execution, for example with a test-mode flag. Under the opt-in, it runs the composition like any other (G1 to G4 still hold, since they hold for every composition), runs `await_event` with whatever event source it has, and reports that G5 is not provided. Local test runs then work, and production never silently loses durability, because the opt-in is a deliberate act by the operator, not a fallback the runtime chooses.

   The requester recommends the second position, on the grounds that a capability must never degrade silently, and an explicit opt-in is not silent. The question for review is whether a spec-level opt-in invites misuse in production that outweighs the benefit to local testing. If an opt-in is allowed, should the spec name it, or leave its form to each runtime?
2. **Should `seconds` have a maximum?** Week-long waits are plausible, and year-long ones are probably mistakes. No limit is proposed.
3. **Event names inside `foreach`.** Today the delivery names the iteration. Should `await_event` instead allow a keyed event name, such as `event: "${service.name}.approved"`? That would put a reference in a field that is currently a literal.
4. **Failed attempts.** G2 records failures as well as outputs, so a failed attempt counts towards `max_attempts` even across a restart. Is that enough, or should the spec also say what happens to a failed attempt's partial output (currently, nothing)?

## Implementation Plan

1. **Spec (the implementation PR for this RFC, after RFC 0018's)**
   - [ ] `Composition.durable`, `AwaitEventStep` and `StepModifiers.timeout` in `schema/promptpack.schema.json`, with a minor version bump.
   - [ ] Cross-language fixtures for the new shapes.
   - [ ] Behavioural conformance fixtures (below), in the format RFC 0018 proposes, extended with scripted events.
   - [ ] Spec docs, and the RFC 0010 Revision History line.
2. **Reference runtime (informational, outside this spec)**
   - [ ] An executor interface that lets a step report "not finished yet", and an engine that dispatches every ready step before suspending.
   - [ ] An in-memory executor with scripted events, for test harnesses.
   - [ ] An executor conformance kit, including crash-and-replay cases, that any durable executor runs against itself. This kit, not the spec's fixtures, is where G5 is proved.

## Testing Strategy

### Validation Tests

Cross-language schema fixtures:

- **Valid:** Examples 1 to 3; `timeout` on a `prompt` step in a non-durable composition.
- **Invalid:** `await_event` without `payload_schema`; `timeout` without `seconds`; `seconds: 0`; `timeout` with an unknown field; `durable: "yes"`.

Validator fixtures: `await_event` in a non-durable composition, including inside a `foreach` and inside a `parallel`; `on_timeout` naming an earlier step; `on_timeout` inside a `parallel` branch; a step that is both an `on_timeout` target and a `branch` target; a timeout handler that references the timed-out step's output.

### Behavioural Conformance Fixtures

These use the RFC 0018 fixture format plus a script of events. Each event names the step it expects to be waiting, so the fixture does not depend on timing:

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
    payload: { approver: 42 }            # fails schemas/approval.json (approver: string)
    expect: rejected
  - when_waiting: approval
    event: release_approved
    payload: { approver: "sam" }
    expect: accepted
expect:
  step_output:
    approval: { approver: "sam" }
```

Cases:

| Fixture | Expectation |
|---|---|
| Valid payload | Accepted, and becomes the step's output |
| Invalid payload, then a valid one | First rejected while the step keeps waiting; second accepted |
| Delivery before the step is waiting | Rejected |
| Second delivery after acceptance | Rejected |
| `foreach` of `await_event`, delivery naming no iteration | Rejected |
| `foreach` of `await_event`, deliveries in reverse item order | All accepted; `barrier` output keyed correctly |
| `timeout` expires, no `on_timeout` | Step fails with a timeout error |
| `timeout` expires, with `on_timeout` | Handler runs; dependents of the timed-out step are skipped; the join runs |
| `timeout` does not expire, with `on_timeout` | Handler is skipped |
| `timeout` with `retry`, every attempt slow | One expiry for the step, not one per attempt |
| Ready steps at suspension | Trace shows every `builds[*]` dispatched before the run reports waiting |
| Identity | Trace identities match G1 (`builds[api]`, attempts 1 and 2) |
| Idempotency key | Distinct per attempt, and passed to the scripted tool |

Timeout fixtures use a fake clock, which the fixture runner advances. How a runtime exposes a fake clock to a test is up to the runtime.

A single-process runtime can run all of these fixtures. Together they cover everything in this RFC that is observable from outside, except restart survival. G5 is tested by each runtime's own crash-and-replay suite.

### Compatibility Tests

- Every existing composition fixture produces the same result.
- A runtime that does not implement `timeout` rejects a composition that uses it, at load time.

## Documentation Impact

- [ ] "Run guarantees and durable compositions" in the schema guide: what each guarantee means for an author, and what it does not promise (for example, tools that ignore idempotency keys)
- [ ] `await_event` delivery rules, from the sender's side
- [ ] `timeout`, and the escalation pattern
- [ ] Level 4, with a note that the levels are not cumulative
- [ ] Schema reference regenerated

## Future Considerations

### `compensate`

Saga-style undo for steps whose effects should be reversed when a later step fails. It stays reserved. It needs the identity and record-once guarantees defined here, plus a definition of what "a later step fails" means across a fan-out.

### `budget`

A per-step limit on tokens, cost or steps. It stays reserved, per RFC 0010.

### Event Buffering

If senders that cannot retry turn out to be common, a later RFC could define an opt-in buffer, with explicit rules for which early delivery wins.

---

## Revision History

- **2026-11-29:** Initial draft.
- **2026-11-30:** Identity, record-once outputs, idempotency keys and definition binding (G1 to G4) now apply to every composition, as part of Level 2. `durable: true` means restart survival (G5) only. Added alternatives for making every composition durable and for a durability enum. Restructured for readability: a summary table, diagrams for the pipeline, restarts, event delivery and timeouts, and identity defined before the guarantees that use it.

## References

- [RFC 0002: YAML Format](./0002-yaml-format.md)
- [RFC 0005: Workflow Specification Extension](./0005-workflow-extension.md)
- [RFC 0010: Workflow Composition Extension](./0010-workflow-composition.md)
- [RFC 0013: Governance Declarations](./0013-governance-declarations.md)
- [RFC 0016: Governance Obligations, Vocabulary and Policy Annotation](./0016-governance-and-policy-annotation.md)
- [RFC 0018: `foreach` Composition Step](./0018-foreach.md)
