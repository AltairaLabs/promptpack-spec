# RFC 0019: Durable Compositions

- **Status:** Draft
- **Author(s):** Charlie Holland
- **Created:** 2026-11-29
- **Updated:** 2026-11-30
- **Discussion:** [RFC Comments](https://github.com/AltairaLabs/promptpack-spec/discussions/categories/rfc-comments)
- **Related Issues:** TBD

## Summary

Define what a composition run ([RFC 0010](./0010-workflow-composition.md)) guarantees about its steps, and add `durable: true` for runs that must outlive the process that started them.

Every composition run gains four guarantees, all cheap to provide in a single process: every step attempt has a stable identity, a recorded step output is never recomputed, whatever executes a step receives an idempotency key, and a run stays on the definition it started with. `durable: true` adds one more: the run survives runtime restarts. The spec states these as observable guarantees. How a runtime meets them (a journal, a database, a workflow engine, or one long-lived process) is its own business.

Two pieces of vocabulary come with it:

- an **`await_event`** step kind, which waits for a named external event and outputs the event's payload, validated against a schema. It covers the human-in-the-loop case RFC 0010 reserved as `pause` with `resume_schema`;
- a **`timeout`** modifier on any step, which fails the step or routes to another step when time runs out.

This RFC also adds a fourth composition conformance level, Level 4 (durable).

## Motivation

RFC 0010's composition is a request/response unit: input in, step graph run, output out, in one invocation. Its non-goals hand durability to the runtime, and its Future Considerations reserve a "Durable Mode" (position-stable step IDs, `await_event`, `compensate`) "until a concrete use case emerges".

The use case is multi-agent pipelines that run for hours or days. A representative one:

1. For each service in a release, a builder agent builds it (a `foreach`, RFC 0018). Each build takes tens of minutes.
2. Two reviewer agents check the combined result (a `parallel`).
3. A person approves the release. This can take a day.
4. A final agent opens the pull request.

Three things about this pipeline are outside what a v1 composition can express or rely on:

- **It outlives the process.** A run that takes a day will see deploys, node drains and crashes. If a restart throws away twenty finished builds, or worse, runs them again and pays for them twice, the composition is unusable.
- **It waits for the outside world.** Step 3 is not a model call or a tool call; it is an event the composition has to wait for, with a typed payload the next step reads.
- **Waits need limits.** An approval that never comes should fail the run, or route it somewhere, rather than hold it open indefinitely.

Runtimes can provide all of this today, but only by convention outside the pack. The pack then cannot say that it needs durability, a test harness cannot know which step is a wait, and two runtimes can disagree about what a restart means for the result. The point of putting it in the spec is that one pack describes the whole pipeline, including its waits, and every conformant runtime gives the same answer for it. A test harness runs the pack with scripted events, and a production runtime runs the same pack across restarts.

### Goals

- Give every composition run stable step identities, record-once outputs, idempotency keys and a fixed definition, so traces, tests and side-effecting tools can rely on them whichever runtime runs the pack.
- Let a composition declare that its run must also survive runtime restarts, and make that the only thing the declaration means.
- Leave the mechanism to the runtime, consistent with RFC 0010's non-goals.
- Provide a typed wait for an external event, usable for human approval and for any other external signal.
- Provide a per-step time limit that works in any composition, durable or not.
- Make sure a runtime that suspends a run does not serialise a fan-out.
- Remain fully backward compatible.

### Non-Goals

- **Defining how events are delivered.** An HTTP API, a message queue, an operator console and a test script are all fine. The spec defines what a delivered event does, not how it arrives.
- **Persistence, storage, scheduling, leases, journals.** Runtime concerns, as in RFC 0010.
- **Compensation and sagas.** `compensate` stays reserved. Durability here is forward-only: a run resumes, it does not roll back.
- **Budgets.** The `budget` modifier stays reserved.
- **Run management.** Cancelling, listing or inspecting runs is runtime-defined.
- **Where a step runs.** Which harness, image, sandbox or worker pool executes a given step is host configuration. It never appears in a pack.
- **Proving restart behaviour with spec fixtures.** A spec fixture can state what the result must be. It cannot crash a runtime. See [Testing Strategy](#testing-strategy).

## Detailed Design

### Core Concept

A composition run is a sequence of **step executions**. Each one is a single attempt at a single step, or at a single iteration of a `foreach`. This RFC makes five promises about step executions:

- each has an identity that does not depend on when or where it ran;
- once its output is recorded, it is never run again;
- whatever executes it is handed a key that a side-effecting tool can use to deduplicate;
- the run never switches to a different composition definition partway through;
- in a durable composition only, a restart of the runtime does not end the run or change its result.

The first four hold for every composition. A runtime that keeps a run in one process gets them almost for free, and they are what make a run traceable and safe to retry. The fifth is the expensive one: it needs storage that outlives the process, and it keeps step outputs (model responses, tool results, possibly personal data) for as long as the run lasts. That is a cost a two-second classification in a request path should not pay, so a composition opts into it with `durable: true`.

Nothing in a composition makes these promises hard to keep. A composition has no expression language, no clock, no random source and no imperative code (RFC 0010, Alternative 2). Its control flow is a function of its input and its step outputs. So once a runtime has recorded the step outputs, it can always rebuild where the run had got to. Durable execution engines usually require authors to write deterministic code. A composition has no code to write, so authors take on no such constraint.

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

`durable` is a boolean that defaults to `false`. It means exactly one thing: the run must survive runtime restarts (G5). Because waiting for an external event can take days, it is also what allows `await_event` steps.

### Guarantees

G1 to G4 are normative for every runtime that executes compositions, for every composition. G5 is normative for compositions with `durable: true`.

#### G1. Position-stable identity

Every step execution has an identity made of:

- the **step path**: the step's `id`, plus the RFC 0018 iteration identity when the step is inside a `foreach` (`builds[api]`, `per_service[api].test`);
- the **attempt number**, starting at 1, incremented by each retry the `retry` modifier allows.

Identity is derived from the composition definition and from recorded values (the resolved `items` list and keys) only. It MUST NOT depend on scheduling order, completion order, wall-clock time, process identity, or any counter assigned during the run. Re-evaluating the same run after a restart yields the same identities.

#### G2. Recorded outputs are final

When a step execution completes, the runtime records its outcome: an output, or a failure. Once an outcome is recorded:

- the runtime MUST NOT execute that step execution again within the run;
- every later read of that step's output within the run MUST return the recorded value.

In particular, a model call whose output was recorded is never made again, and a tool step whose output was recorded is never invoked again. Values the run derives from recorded outputs (a `foreach`'s resolved list and keys, a `branch`'s decision) are therefore also fixed for the run.

#### G3. Idempotency key

For every step execution, the runtime MUST derive an **idempotency key** that is:

- the same every time that step execution is dispatched, including re-dispatch after a restart;
- different for every other step execution, including another attempt at the same step, and the same step in another run.

The runtime MUST make the key available to whatever executes the step: a tool implementation, a sub-session, a remote agent. The key's format and how it is passed are runtime-defined.

The key exists because G2 has a gap that no runtime can close by itself. If a durable runtime stops after dispatching a step but before recording its outcome, it cannot know whether the step ran. On restart it dispatches again. Dispatch is therefore at-least-once, and recording is exactly-once. A tool with external side effects uses the key to make the second dispatch a no-op. This is the same contract that payment and messaging APIs offer, and for the same reason.

#### G4. A run is bound to its definition

A run MUST continue under the composition definition it started with. For a run that lives in one process this only rules out reloading a pack into a run in flight. For a durable run, which can span a deploy, it is a real constraint. A runtime MUST NOT resume a run against a changed definition: step identities from one definition do not have to mean anything in another. Whether the runtime keeps the old pack version available for in-flight runs, or fails them with an explicit error when the pack changes, is runtime-defined. Silently resuming against the new definition is not allowed.

#### G5. Restart survival

A restart of the runtime, at any point in a run, MUST NOT by itself fail the run or change its result. After a restart, the run continues from its recorded state. Step executions with a recorded outcome are not repeated (G2). Step executions that were in flight are dispatched again with the same identity and key (G3). Waits and timers resume (see [`await_event`](#await_event-step-kind) and [`timeout`](#timeout-modifier)).

"Restart" covers process crashes, redeploys, and the run moving between runtime replicas. It does not cover loss of the runtime's own storage, which is an operational failure outside the spec.

### Suspension and Ready Steps

A run, durable or not, will often be waiting: for a long agent step, an event, or a timer. A runtime MAY suspend a run between step executions, releasing whatever process or request was carrying it, and resume it later. Suspension is not visible in the composition's result.

One rule constrains it. A step is **ready** when every step it depends on has a recorded outcome and it has not itself been dispatched. Before suspending a run, a runtime MUST have dispatched every ready step.

"Dispatched" means handed to whatever will execute it. That may be a queue subject to the host's capacity limits, so the rule does not require that every ready step is running. What it rules out is a runtime that advances a fan-out one step per wake, which would turn a thirty-way `foreach` into thirty sequential suspensions. Without the rule, a conformant runtime could be correct and unusably slow, and its traces would differ from a single-process runtime's for no reason in the pack.

### `await_event` Step Kind

An `await_event` step waits until an event with a given name is delivered to the run, then outputs the event's payload.

```yaml
- id: approval
  kind: await_event
  depends_on: [review]
  event: release_approved
  payload_schema: schemas/approval.json
  modifiers:
    timeout: { seconds: 604800 }
```

| Field | Required | Meaning |
|---|---|---|
| `event` | Yes | The event name the step waits for. |
| `payload_schema` | Yes | Reference to a JSON Schema the payload must conform to. |

Plus the common step fields. A later step reads the payload as `${approval.output}`, or `${approval.output.field}`.

`payload_schema` is required because the step's whole purpose is to bring an outside value into the composition, where later steps reference its fields. An untyped payload would make every such reference unverifiable.

#### Delivery semantics

How an event reaches a run is runtime-defined. Whatever the mechanism, a delivery names a run and an event, carries a payload, and gets an answer: accepted or rejected. The rules:

1. **Matching.** A delivery matches a step execution of an `await_event` that is currently waiting in that run, whose `event` equals the delivery's event name. Inside a `foreach`, several iterations may wait on the same name; there, the delivery MUST also name the iteration identity (`approve[api]`), and a delivery that names none matches nothing.
2. **Validation.** A payload that does not conform to `payload_schema` is rejected. The step keeps waiting. A bad payload is the sender's error, not the run's.
3. **Acceptance.** An accepted payload becomes the step's recorded output (G2). The step completes.
4. **No match.** A delivery that matches no waiting step, because the step has not started yet, has already completed, or does not exist, is rejected. It is not buffered and not silently dropped. The sender learns that it was not consumed.
5. **Once.** A step execution accepts at most one delivery. A second delivery for it is rejected under rule 4.

Rule 4 trades convenience for determinism. Buffering early events would make a run's result depend on whether a sender raced ahead of the graph, and on how long a runtime keeps buffers. See [Alternative 3](#alternative-3-buffer-events-that-arrive-early).

#### Relationship to `pause`

RFC 0010 reserved a `pause` step with a `resume_schema` for human-in-the-loop suspension. An `await_event` whose event a person's action produces is that step. This RFC does not define `pause`, and removes it from the reserved list. Human approval is an event like any other; the spec does not need to know a person sent it.

#### Only in durable compositions

`await_event` is valid only in a composition with `durable: true`. A wait may last days, and a non-durable run that a deploy can end does not have days. Making the combination invalid means an author finds out at validation time instead of when the first deploy loses an approval.

### `timeout` Modifier

`timeout` bounds how long a step may take. It is valid on any step, in any composition, durable or not.

```yaml
- id: scan
  kind: tool
  tool: security_scan
  modifiers:
    timeout: { seconds: 3600 }                         # fails the step on expiry

- id: approval
  kind: await_event
  event: release_approved
  payload_schema: schemas/approval.json
  modifiers:
    timeout: { seconds: 86400, on_timeout: escalate }  # runs 'escalate' on expiry

- id: escalate
  kind: tool
  tool: notify_escalation
```

| Field | Required | Meaning |
|---|---|---|
| `seconds` | Yes | Positive integer. Measured from when the step's first attempt is dispatched. |
| `on_timeout` | No | The ID of a step to run instead. Absent means the step fails. |

Semantics:

1. **One clock for the step.** The timeout covers every attempt the `retry` modifier allows. A retry does not reset it.
2. **Expiry.** When the time is up and the step has no recorded outcome, the runtime records the step as timed out and abandons any attempt in flight. Whether the abandoned attempt is cancelled is best-effort and runtime-defined. If it completes later, its output is discarded; the timed-out outcome is already recorded (G2).
3. **Without `on_timeout`.** A timed-out step has failed, with an error a runtime SHOULD distinguish from other failures. The usual failure propagation applies.
4. **With `on_timeout`.** The named step is a **timeout handler**. It runs only if the timeout expires. Otherwise it is skipped, just like a `branch` target that was not taken. When the timeout expires, the timed-out step produces no output and the handler becomes ready; the expiry satisfies the handler's own dependency on the timed-out step, including the implicit sequential one when the handler directly follows it. Other steps that depend on the timed-out step treat it as skipped, under the same rule RFC 0010 runtimes apply after a `branch`. A join that should run after either path lists both in `depends_on`.
5. **In durable compositions,** the clock survives restarts (G5). A restart does not reset it, and a timeout that expired while the runtime was down is applied when it comes back.
6. **On a `foreach` step** (RFC 0018), `timeout` bounds the whole fan-out. On its inner step, it bounds each iteration.

The shape is a small change from the draft that motivated this RFC, which wrote `on_timeout: fail | <step-id>`. The `fail` keyword is the default, so writing it restates the absent case. It would also collide with a step named `fail`. `on_timeout` therefore takes only a step ID, and its absence means fail.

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

`Step.oneOf` and RFC 0018's `ForeachInnerStep.oneOf` both gain `{ "$ref": "#/$defs/AwaitEventStep" }`. `Step.kind`'s description adds `'await_event'`.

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

- `docs/spec/schema-guide.md`: a "Run guarantees and durable compositions" section (G1 to G4 for every composition, G5 for durable ones, suspension, `await_event` delivery, `timeout`).
- `docs/spec/structure.md`: `durable` on the composition table; `await_event` in the step tables; `timeout` in the modifier table.
- `docs/spec/architecture-patterns.md`: the long-running pipeline in Example 1, and the escalation pattern in Example 2.
- RFC 0010 gets a Revision History line noting that `pause`, `await_event`, `timeout` and "Durable Mode" have moved out of its Future Considerations, and that `compensate` and `budget` remain reserved there.

### Validation Rules

1. An `await_event` step, anywhere in a composition (top level, a `parallel` branch, a `foreach` inner step), requires the composition to have `durable: true`.
2. `on_timeout` MUST name a step in the same composition that appears later in `steps[]` than the step whose timeout names it. The graph stays acyclic.
3. `on_timeout` is allowed only on top-level steps of a composition. Inside a `parallel` branch or a `foreach` inner step there is no sibling to route to, so only failure is meaningful.
4. A step named by `on_timeout` MUST NOT also be the `then` or `else` target of a `branch`, or the `on_timeout` target of another step. One step, one reason to be skipped.
5. A step named by `on_timeout` MUST NOT reference the output of the step that timed out.
6. `payload_schema` must resolve, like any other schema reference.

Rule 1 is not expressible in JSON Schema without duplicating the step tree. Validators enforce it, as they enforce RFC 0010's reference rules.

### Runtime Support Levels

RFC 0010 defines Levels 0 to 3 for compositions. This RFC places its pieces as follows.

- **G1 to G4 and the suspension rule** join Level 2. Every runtime that executes compositions meets them, from the spec version that ships this RFC.
- **`timeout`** joins the Level 2 vocabulary. A runtime that executes compositions but does not implement `timeout` MUST reject a composition that uses it at load time. An author who wrote a time limit has asked for one, and ignoring it is the kind of silent fallback the spec does not allow.
- **Level 4 (durable).** The runtime executes compositions with `durable: true`, meeting G5, and executes `await_event` with the delivery semantics above.

Level 4 requires Level 2. It does not require Level 3: vendor extension kinds and durability are independent, and the numbering records the order they were defined, not a ladder.

A runtime below Level 4 that loads a composition with `durable: true` MUST NOT run it as if it were durable. Whether it MUST refuse it, or MAY run it non-durably under an explicit opt-in, is [Unresolved Question 1](#unresolved-questions).

#### Single-process runtimes

A runtime that keeps a run in one process for its whole life is at Level 2, so it already meets G1 to G4. The only thing it cannot offer a durable composition is G5, which is the reason Unresolved Question 1 exists. A test harness that runs durable compositions in memory, with events supplied by a script, is the main case. It exercises every observable part of this RFC except a real restart.

## Examples

> YAML shown for readability (per [RFC 0002](./0002-yaml-format.md)). Equally valid as JSON.

### Example 1: Build, Review, Approve, Merge

The pipeline from the Motivation, as one composition in one pack.

```mermaid
flowchart LR
  builds["builds<br/>foreach service"] --> review
  subgraph review["review (parallel)"]
    critic
    challenger
  end
  review --> approval["approval<br/>await_event"]
  approval --> merge
```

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

What the guarantees mean here:

- When `builds` starts, all of `builds[api]`, `builds[web]`, ... are dispatched before the run suspends. They may still queue behind the host's capacity.
- If the runtime restarts after eighteen of twenty builds have recorded outputs, those eighteen are not rebuilt. The two in flight are dispatched again with the same idempotency keys, so `submit_build` can recognise a repeat.
- `approval` waits up to a week, across any number of restarts. A delivery of `release_approved` with a payload that fails `schemas/approval.json` is rejected and the step keeps waiting. A delivery that arrives while the reviewers are still running is rejected, because nothing is waiting yet.
- Nothing in the pack says which harness, machine or pool runs `builder` or `critic`. That is host configuration.

### Example 2: Escalate Instead of Failing

Wait a day for an approval. If none comes, notify an escalation channel, then wait for the escalated approval.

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

If `approval` is accepted, `escalate` and, by skip propagation, `escalated_approval` are skipped, and `merge` runs. If it times out, `escalate` runs, then `escalated_approval` waits. `merge` lists both waits so that it runs after whichever path was taken. Neither path's payload is referenced in `merge`'s input, because only one of them will exist. A pack that needs the approver from either path would branch on which one completed.

### Example 3: One Approval per Service

`await_event` as a `foreach` inner step. Each service owner approves their own service.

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

Every delivery of `service_approved` must name its iteration, `approvals[api]` or `approvals[web]`. `${approvals.output.by_service}` is a map from service name to its approval.

## Drawbacks

- **Guarantees without mechanism are harder to check.** The spec says a restart must not change a result, but a fixture cannot cause a restart. Conformance to G5 is established by each runtime's own test suite, not by the spec's. That is honest, but it means "Level 4" is partly a claim.
- **Idempotency is only as good as the tools.** G3 hands a key to the tool. A tool that ignores it can still double-charge on a re-dispatch after a crash. The spec cannot reach into tool implementations, and a pack ships only tool definitions.
- **Pinning runs to definitions has an operational cost.** For durable runs, G4 means a runtime either keeps old pack versions available until their runs drain, or fails in-flight runs on upgrade. Both are real costs for long-running runs.
- **New obligations for existing runtimes.** G1 to G4 apply to every composition, so a Level 2 runtime that does not yet pass an idempotency key to tools, or that reloads a pack into a run in flight, has work to do before it conforms to the spec version that ships this RFC. For a single-process runtime the work is small, but it is not zero.
- **Rejecting early events pushes work to senders.** A sender that may race ahead of the graph has to retry until the step is waiting. That is easy for a script and an approval UI, and annoying for fire-and-forget integrations.
- **`on_timeout` adds a second way to skip a step.** Its skip rule mirrors `branch`, but authors now have two constructs that make a step conditional.
- **The level numbering is not a ladder.** Level 4 does not include Level 3. A reader who assumes otherwise will be misled, and the docs will have to say so.

## Alternatives

### Alternative 1: Specify a journal

Define the durable state a runtime keeps (per-step records, their fields, and the replay algorithm) and make durability conformance a matter of implementing it.

**Why not chosen:** RFC 0010 assigns persistence and scheduling to the runtime, and runtimes have very different ways to meet the guarantees: a single process that never restarts, a database journal with replay, or an external workflow engine. Specifying the journal would make two of those non-conformant without changing anything an author or a test can observe. The guarantees are what matters to the pack. The journal is one way to provide them.

### Alternative 2: Durability as a runtime setting, not a pack field

Leave `durable` out of the pack. Let the host decide per deployment whether a composition runs durably.

**Why not chosen:** Whether a composition needs to survive a restart is a property of what it does: a day-long approval wait does need to, and a two-second classification does not. If the pack cannot say so, a runtime cannot reject `await_event` in a composition that will not survive the wait, and a test harness cannot tell a pack that needs durability from one that does not. The host still chooses *how* to be durable. The pack says *that* it must be.

### Alternative 3: Buffer events that arrive early

Accept a delivery before its step is waiting, and consume it when the step starts.

**Why not chosen:** The run's result would then depend on timing outside the graph: whether a sender raced ahead, how long a runtime keeps a buffer, and which of two early deliveries it keeps. Two conformant runtimes would disagree, and a scripted test would not reproduce production. Rejection gives the sender a definite answer it can retry on. A runtime that wants buffering can offer it in front of the spec's delivery, for example as a client library that retries until accepted.

### Alternative 4: Keep `pause` separate from `await_event`

Define `pause` for human input and `await_event` for system events, as RFC 0010's reserved list implied.

**Why not chosen:** From the composition's point of view they are the same thing: wait for a typed value from outside, with an optional time limit. Who or what produced the value is a fact about the sender. Two kinds would need two sets of delivery rules that are identical.

### Alternative 5: `timeout` only in durable compositions

**Why not chosen:** A time limit on a slow tool call is just as useful in a two-second, non-durable composition. RFC 0010 reserved `timeout` as a general modifier, and nothing about it needs durability, except that its clock survives a restart when the run does.

### Alternative 6: Make every composition durable

Drop the flag. Every composition survives restarts.

**Why not chosen:** Restart survival needs storage that outlives the process. Every runtime that executes compositions would need it, including one that only serves short request/response compositions, where a crash is handled by the caller retrying. It would also keep every step output, model responses and possibly personal data included, for the life of every run, which matters for packs that make governance declarations ([RFC 0013](./0013-governance-declarations.md), [RFC 0016](./0016-governance-and-policy-annotation.md)). What this RFC takes from the idea is that the cheap guarantees (G1 to G4) apply to every composition, and only the expensive one is opt-in.

### Alternative 7: Durability levels as an enum

Make `durable` a string enum with several levels instead of a boolean, for example `none`, `restart`, `replicated`.

**Why not chosen:** Once G1 to G4 apply to every composition, an author can observe exactly one difference: whether the run survives a restart. Further levels (surviving a zone outage, replication, retention periods) are operational service levels. They belong in host configuration alongside the rest of the deployment, and putting them in the pack would tie a portable artifact to a hosting topology. If a second level that an author can observe ever appears, a later RFC can widen the field to accept a string alongside `true` and `false`, so a boolean now does not block that.

## Adoption Strategy

### Backward Compatibility

- [x] Fully backward compatible
- [ ] Requires migration
- [ ] Breaking change

`durable` defaults to `false`. `await_event` and `timeout` are new. No existing pack changes meaning. G1 to G4 add obligations to Level 2 runtimes (see Drawbacks), but no result a pack could previously get becomes invalid.

### Migration Path

None for packs. Packs that implemented approvals by splitting a pipeline across workflow states with `orchestration: external` may fold them into one durable composition.

Runtimes:

1. **To stay at Level 2**: meet G1 to G4 and the suspension rule, and implement `timeout` or reject compositions that use it.
2. **To reach Level 4**: meet G5 and `await_event` delivery, and provide some way to deliver events.
3. **Below Level 4**: handle `durable: true` according to the outcome of Unresolved Question 1.

## Unresolved Questions

1. **What does a runtime below Level 4 do with `durable: true`?** This is the decision this RFC leaves open. There are two positions:
   - **Refuse, always.** The runtime rejects the composition at load time. The pack declared that it needs restart survival, and a runtime that cannot provide it says so. The cost: a single-process test harness cannot run the pack at all, so a durable pipeline cannot be tested locally end to end, which is much of the reason to put the whole pipeline in one pack.
   - **Refuse by default, with an explicit opt-in.** The runtime rejects the composition unless its operator has explicitly asked for non-durable execution (a test-mode flag, for instance). Under the opt-in it runs the composition as it runs any other (G1 to G4 hold, since they hold for every composition), runs `await_event` with whatever event source it has, and reports that G5 is not provided. A local test run then works, and production never silently loses durability, because the opt-in is a deliberate act of the operator, not something the runtime falls back to.

   The requester recommends the second, on the grounds that capabilities must never silently degrade and the opt-in is not silent. The question for review is whether a spec-level opt-in invites production misuse that outweighs local testability, and if it is allowed, whether the spec should name it or leave its form to each runtime.
2. **Should `seconds` have a maximum?** Week-long waits are plausible. Year-long ones are probably mistakes. No limit is proposed.
3. **Event names inside `foreach`.** The delivery names the iteration identity. Should `await_event` instead allow the event name itself to be keyed (`event: ${service.name}.approved`)? That would put a reference in a field that is currently a literal.
4. **Recording failed attempts.** G2 records failures as well as outputs, so a failed attempt is not retried beyond `max_attempts` across a restart. Is it enough to say that, or should the spec say what a runtime does with a failed attempt's partial output (nothing, currently)?

## Implementation Plan

1. **Spec (the implementation PR for this RFC, after RFC 0018's)**
   - [ ] `Composition.durable`, `AwaitEventStep`, `StepModifiers.timeout` in `schema/promptpack.schema.json`; minor version bump.
   - [ ] Cross-language fixtures for the new shapes.
   - [ ] Behavioural conformance fixtures (below), in the format RFC 0018 proposes, extended with scripted events.
   - [ ] Spec docs, and the RFC 0010 Revision History line.
2. **Reference runtime (informational, outside this spec)**
   - [ ] An executor interface that lets a step report "not finished yet", and an engine that dispatches every ready step before suspending.
   - [ ] An in-memory executor with scripted events, for test harnesses.
   - [ ] An executor conformance kit, including crash-and-replay cases, that any durable executor runs against itself. This, not the spec's fixtures, is where G5 is proved.

## Testing Strategy

### Validation Tests

Cross-language schema fixtures:

- valid: Examples 1 to 3; `timeout` on a non-durable `prompt` step.
- invalid: `await_event` without `payload_schema`; `timeout` without `seconds`; `seconds: 0`; `timeout` with an unknown field; `durable: "yes"`.

Validator fixtures: `await_event` in a non-durable composition, including inside a `foreach` and a `parallel`; `on_timeout` naming an earlier step; `on_timeout` inside a `parallel` branch; a step that is both an `on_timeout` target and a `branch` target; a timeout handler referencing the timed-out step's output.

### Behavioural Conformance Fixtures

The RFC 0018 fixture format, plus a script of events. Each event names the step identity it expects to be waiting, so a fixture is independent of timing:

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
| Valid payload | Accepted; becomes the step's output |
| Invalid payload, then valid | First rejected, step keeps waiting; second accepted |
| Delivery before the step is waiting | Rejected |
| Second delivery after acceptance | Rejected |
| `foreach` of `await_event`, delivery without iteration | Rejected |
| `foreach` of `await_event`, deliveries in reverse item order | Accepted; `barrier` output keyed correctly |
| `timeout` expiry, no `on_timeout` | Step fails with a timeout error |
| `timeout` expiry with `on_timeout` | Handler runs; dependents of the timed-out step are skipped; join runs |
| No expiry with `on_timeout` | Handler is skipped |
| `timeout` with `retry`, every attempt slow | One expiry for the step, not one per attempt |
| Ready steps at suspension | In a trace, every `builds[*]` is dispatched before the run reports waiting |
| Identity | Trace identities match G1 (`builds[api]`, attempt 1, 2) |
| Idempotency key | Distinct per attempt; reported to the scripted tool |

Timeout fixtures use a fake clock, which the fixture runner advances. How a runtime exposes one to a test is the runtime's choice.

These fixtures can be run by a single-process runtime. They test everything in this RFC that is observable from outside, except restart survival. G5 is tested by each runtime's own crash-and-replay suite.

### Compatibility Tests

- Every existing composition fixture produces the same result.
- A composition with `timeout` is rejected at load by a runtime that does not implement it.

## Documentation Impact

- [ ] "Durable compositions" in the schema guide: what each guarantee means for an author, and what it does not promise (tools that ignore idempotency keys)
- [ ] `await_event` delivery rules, with the sender's view
- [ ] `timeout` and the escalation pattern
- [ ] Level 4, and a note that levels are not cumulative
- [ ] Schema reference regenerated

## Future Considerations

### `compensate`

Saga-style undo for steps whose effects should be reversed when a later step fails. Still reserved. It needs the identity and record-once guarantees here, and a definition of what "later step fails" means across a fan-out.

### `budget`

A per-step limit on tokens, cost or steps. Still reserved, per RFC 0010.

### Event Buffering

If senders that cannot retry turn out to be common, a later RFC could define an opt-in buffer with explicit rules for which early delivery wins.

---

## Revision History

- **2026-11-29:** Initial draft.
- **2026-11-30:** Identity, record-once outputs, idempotency keys and definition binding (G1 to G4) now apply to every composition, as part of Level 2. `durable: true` means restart survival (G5) only. Added alternatives for making every composition durable and for a durability enum.

## References

- [RFC 0002: YAML Format](./0002-yaml-format.md)
- [RFC 0005: Workflow Specification Extension](./0005-workflow-extension.md)
- [RFC 0010: Workflow Composition Extension](./0010-workflow-composition.md)
- [RFC 0018: `foreach` Composition Step](./0018-foreach.md)
