# RFC 0020: Resource Limits Are Runtime Policy

- **Status:** Draft
- **Author(s):** Charlie Holland
- **Created:** 2026-12-01
- **Updated:** 2026-12-01
- **Discussion:** [RFC Comments](https://github.com/AltairaLabs/promptpack-spec/discussions/categories/rfc-comments)
- **Related Issues:** —

## Summary

A pack describes behavior. How much a runtime lets that behavior spend is up to whoever operates the runtime. This includes tokens, wall-clock time, tool calls, loop iterations and retry attempts. This RFC deprecates the pack fields that set such numbers purely as safety caps: `WorkflowBudget`, `tool_policy.max_rounds`, `tool_policy.max_tool_calls_per_turn`, `TerminationPredicate.max_steps` and `retry.max_attempts`. It also withdraws `budget` from RFC 0010's reserved modifiers. In their place it adds two runtime obligations. A runtime MUST bound every loop it executes. When a limit stops execution, it MUST report the stop as `budget_exhausted`, separately from other failures. The fields are deprecated in v1.10.0 and removed in v2.0.0, no earlier than 2027-12-01.

## Motivation

### The numbers are not the pack author's to choose

A limit like `max_rounds: 5` says nothing about what the prompt does. It says how much one deployment is willing to spend on it. The right number depends on things the pack author does not know and cannot know:

- **The model.** A small model and a frontier model need very different numbers of rounds to reach the same outcome.
- **The deployment.** A test run, a free tier and an enterprise tenant all have different cost ceilings.
- **The workload.** A code-generation loop can usefully run for hundreds of tool calls. A support classifier should never need more than one.

Only the operator knows these. Putting the number in the pack makes it either too low for some deployments, cutting off useful work, or so high that it limits nothing. Neither helps.

### The numbers in the spec are already not portable

The schema gives `max_rounds` a default of 5. The PromptKit reference runtime uses 50 when a pack sets nothing (`DefaultMaxRounds`). Two conformant readings of the same pack already loop different amounts. The schema default is a number the reference runtime does not follow, as was the case for `fail_on_violation` before [RFC 0015](./0015-deprecate-fail-on-violation.md).

### Agent loops make the problem sharper

RFC 0010 requires every `agent` step to declare a termination predicate, and `max_steps` is one of the two forms. For agent loops that do real work, such as writing code, running tests and fixing failures, a step cap written into the pack is the wrong tool. Set low, it stops working loops. Set high, it is a cost guard in disguise, and the operator cannot change it without editing the pack.

### What RFC 0009 got right, and what this RFC keeps

[RFC 0009](./0009-agent-loops.md) rejected leaving loop management entirely to runtimes (its Alternative 3), on the grounds that "termination, bounding, and working memory are universal concerns" and that runtime-specific vocabularies would hurt portability. That reasoning still holds. Every loop must end, and authors must be able to rely on that. What is portable is the **guarantee** and the **outcome**: the loop ends, and the end is reported the same way everywhere. The **number** is not portable. This RFC keeps the guarantee and the outcome in the spec and moves the numbers to the operator.

RFC 0009's `max_visits` and `terminal` are unaffected. They describe the control flow the author designed, as explained under Non-Goals.

### Goals

- Remove numbers from the pack that exist only to cap spend or stop runaway execution.
- Replace them with a portable runtime obligation: every loop is bounded, and the stop is reported as `budget_exhausted`.
- Keep every limit that carries authored behavior.
- Follow the deprecation process. Nothing breaks in v1.x.

### Non-Goals

- **Limits that change behavior.** `max_visits` with `on_max_visits` routes to another state ("after three attempts, hand off to review"), which is control flow. [RFC 0019](./0019-durable-compositions.md)'s `timeout` with `on_timeout` is a business deadline. `parameters.max_tokens` shapes the response. The media limits (`max_size_mb`, `max_pages` and so on) describe what the pack accepts. RFC 0018's `max_items` is a contract on the step's input. All of these stay.
- **Descriptive metadata.** `cost_estimate` and `tested_models[].avg_cost` describe the pack. They limit nothing.
- **How runtimes configure or enforce limits.** Configuration keys, defaults, accounting and enforcement points are runtime concerns.
- **Error handling in compositions.** Branching on a `budget_exhausted` step waits for the reserved `on_error` modifier. This RFC only makes the outcome distinguishable.

## Detailed Design

### Runtime obligations

These apply from v1.10.0, whether or not a pack carries the deprecated fields.

**R1. Every loop is bounded.** A runtime MUST stop every loop it executes after a finite amount of resource. That covers the tool loop within a turn, an `agent` step, a workflow whose states form a cycle, and retries of a failed step. The spec does not say which resources are limited, what the limits are, or where they are configured. A runtime MUST NOT treat the absence of a limit in the pack as a license to run without one.

**R2. A stop at a limit is `budget_exhausted`.** When a runtime stops execution because a limit was reached, it MUST report the stop as `budget_exhausted`, distinct from any other failure:

- A **workflow** ends with the budget-exhausted status RFC 0009 already defines.
- A **composition step** is recorded as failed ([RFC 0019](./0019-durable-compositions.md) G2) with error kind `budget_exhausted`.
- A **turn** whose tool loop is stopped ends with error kind `budget_exhausted`.

A runtime MAY attach which limit was reached and how much was used. The kind itself is fixed, so packs, tests and dashboards can rely on it on every runtime.

**R3. A limit is checked at least once per model round-trip or tool call.** A runtime MUST NOT let a loop overrun a limit by more than one model round-trip or one tool call. This rules out checking only between workflow states, which would let a single long `agent` step overrun without bound. How the runtime counts is runtime-defined.

### Deprecated fields

| Field | Schema location | Replacement |
|---|---|---|
| `engine.budget` | `Workflow.engine.budget`, `$defs/WorkflowBudget` | Runtime configuration (R1, R2). |
| `max_rounds` | `$defs/ToolPolicy` | Runtime configuration. |
| `max_tool_calls_per_turn` | `$defs/ToolPolicy` | Runtime configuration. |
| `max_steps` | `$defs/TerminationPredicate` | Runtime configuration; the step ends on its own (below). |
| `max_attempts` | `$defs/StepModifiers.retry` | Runtime configuration; `retry` itself stays (below). |

The two schema defaults (`max_rounds: 5`, `max_tool_calls_per_turn: 10`) are removed in v1.10.0. `default` is an annotation, so removing it changes no validation outcome. It stops the schema from asserting a value that no conformant runtime has to use.

`engine` itself is unchanged. It remains an opaque escape hatch, so a runtime that wants to read a budget hint from `engine` may still do so. What goes away is the spec's standardized `budget` shape inside it.

### `agent` termination without `max_steps`

`termination` becomes optional on `agent` steps. Without it, the step ends when the model returns a response with no tool calls. With `termination.tool_called`, the step ends when the model successfully calls that tool. Either way, the runtime's limits apply (R1), and a step stopped by them fails as `budget_exhausted` (R2).

This relaxes a validation rule, so every pack that validated before still validates.

### `retry` without `max_attempts`

Whether a step may be retried is the author's call. They know whether the step's tools are safe to run twice. RFC 0019 already relies on this: without `retry`, a lost executor fails the step. So `retry` stays, as a declaration that the step may be retried. How many attempts the runtime makes is runtime policy. From v1.10.0, `retry: {}` is valid and means "retryable".

### Withdrawn reservation

`budget` is removed from RFC 0010's list of reserved modifiers. RFC 0019's Future Considerations entry for `budget` is withdrawn with it.

### Schema Changes

```json
{
  "ToolPolicy": {
    "properties": {
      "max_rounds": {
        "type": "integer",
        "minimum": 1,
        "deprecated": true,
        "description": "DEPRECATED (v1.10.0), removed in v2.0.0. Ignored. Round limits are runtime policy; a turn stopped by one ends with error kind 'budget_exhausted'. See RFC 0020."
      },
      "max_tool_calls_per_turn": {
        "type": "integer",
        "minimum": 1,
        "deprecated": true,
        "description": "DEPRECATED (v1.10.0), removed in v2.0.0. Ignored. Tool-call limits are runtime policy. See RFC 0020."
      }
    }
  },
  "WorkflowBudget": {
    "deprecated": true,
    "description": "DEPRECATED (v1.10.0), removed in v2.0.0. Ignored. Workflow budgets are runtime policy; a workflow stopped by one ends with the budget-exhausted status. See RFC 0020."
  },
  "TerminationPredicate": {
    "properties": {
      "max_steps": {
        "type": "integer",
        "minimum": 1,
        "deprecated": true,
        "description": "DEPRECATED (v1.10.0), removed in v2.0.0. Ignored. Step limits are runtime policy. See RFC 0020."
      },
      "tool_called": { "type": "string" }
    }
  },
  "StepModifiers": {
    "properties": {
      "retry": {
        "type": "object",
        "description": "Declares the step retryable. The number of attempts is runtime policy.",
        "properties": {
          "max_attempts": {
            "type": "integer",
            "minimum": 1,
            "deprecated": true,
            "description": "DEPRECATED (v1.10.0), removed in v2.0.0. Ignored. See RFC 0020."
          }
        }
      }
    }
  }
}
```

In `AgentStep`, `termination` leaves `required`, and `TerminationPredicate` drops its `anyOf`.

### "Ignored" means ignored

The deprecated fields follow the RFC 0015 rule: a runtime MUST NOT use them as its limit. A runtime that went on honoring `max_rounds: 3` would keep a per-pack spend cap alive under another name, and the same pack would behave differently on runtimes that dropped it.

A runtime MAY offer an operator setting that tells it to read these fields as hints during migration. The operator chooses that, not the pack.

### Specification Impact

- `docs/spec/structure.md`: mark the fields deprecated. Remove the `ToolPolicy` defaults.
- `docs/spec/schema-guide.md`: state R1 to R3 in the tool-policy, workflow and composition sections.
- `docs/spec/versions.md`: add deprecation rows with the v2.0.0 removal target.
- RFC 0009, RFC 0010 and RFC 0013: add Revision History lines pointing here. RFC 0013 lists `max_rounds` and `max_tool_calls_per_turn` as the pack's "autonomy budget". That sentence moves to runtime policy (see Drawbacks).
- RFC 0019, still in Draft, has two dependencies: its example uses `retry: { max_attempts: 2 }`, and its Future Considerations keep `budget` reserved. Both are updated in that RFC's own PR.

### Validation Rules

1. The deprecated fields stay schema-valid through v1.x. Their presence MUST NOT fail validation before v2.0.0.
2. A runtime MUST NOT use a deprecated field as a limit, except where an operator setting tells it to.
3. Validation tooling SHOULD warn when a deprecated field is present and name runtime configuration as the replacement.
4. An `agent` step without `termination` is valid.
5. From v2.0.0, the fields are removed. Their presence is a validation error wherever the enclosing object has `additionalProperties: false` (`ToolPolicy`, `TerminationPredicate`). `engine` stays open, so an `engine.budget` key remains valid but has no spec meaning.

### Runtime Support Levels

- **Level 0 (Ignore).** Parse and discard the deprecated fields. Because the specified behavior is now to ignore them, this is conformant for the fields themselves. R1 to R3 still apply to any runtime that executes loops.
- **Level 1 (Validate).** Also warn on deprecated fields and accept `agent` steps without `termination`.
- **Level 2 (Execute).** Enforce limits from runtime configuration (R1), report `budget_exhausted` (R2), and check limits at least once per model round-trip or tool call (R3).

## Examples

> YAML shown for readability (per [RFC 0002](./0002-yaml-format.md)). Equally valid as JSON.

### Example 1: Tool policy

```yaml
# Before (v1.9.0)
prompts:
  support:
    tool_policy:
      tool_choice: auto
      max_rounds: 5
      max_tool_calls_per_turn: 3
      blocklist: [delete_account]

# After (v1.10.0): the caps move to runtime configuration
prompts:
  support:
    tool_policy:
      tool_choice: auto
      blocklist: [delete_account]
```

`tool_choice` and `blocklist` stay. They say which tools the prompt may use and whether it must use one, which is behavior.

### Example 2: A code-generation agent step

```yaml
compositions:
  implement:
    version: 1
    steps:
      - id: build
        kind: agent
        prompt_task: coder        # tools: write_file, run_tests, submit
        termination:
          tool_called: submit
        modifiers:
          retry: {}
```

The pack says what the step does and how it signals completion. It also says the step is safe to retry. How long it may run is the operator's decision: a test runtime might allow 200 tool calls and ten minutes, and production might allow 2,000 tool calls and an hour. If the step reaches either limit, it fails as `budget_exhausted`. A dashboard or test can tell that apart from a crash, and a later `on_error` can route it to a person.

### Example 3: A workflow cycle

```yaml
workflow:
  version: 1
  entry: draft
  states:
    draft:
      prompt_task: writer
      on_event: { submitted: review }
    review:
      prompt_task: reviewer
      max_visits: 3
      on_max_visits: escalate     # authored behavior: stays
      on_event: { rejected: draft, approved: done }
    escalate: { prompt_task: handoff, terminal: true }
    done:     { prompt_task: publish, terminal: true }
  # engine.budget removed: the runtime bounds the run (R1)
```

`max_visits: 3` with `on_max_visits: escalate` is part of the design: three review rounds, then a person. It stays. The workflow-wide `engine.budget` was only a safety net, so it goes.

## Drawbacks

- **Pack review no longer covers numeric autonomy limits.** RFC 0013 treated `max_rounds` and `max_tool_calls_per_turn` as part of what a pack declares about its autonomy. After this RFC, a governance reviewer reading the pack sees `autonomy_level` and the tool scope, but not the caps. The caps live in deployment configuration and need their own review. This matches how RFC 0016 binds approvers from deployment configuration, but it is still one fewer thing visible in the pack.
- **Authors lose a tuning knob.** An author who knows a prompt should never need more than two rounds can no longer say so in a way that binds the runtime. The closest replacement is a test that asserts on round counts, which catches the regression without capping production.
- **Behavior changes on runtimes that honored the fields.** A pack with `max_rounds: 3` on a runtime that enforced it will, after the runtime adopts this RFC, run until the runtime's own limit. That limit may be higher. Operators need to set their limits before they upgrade.
- **The schema documents dead fields for a year.**

## Alternatives

### Alternative 1: Keep the fields as hints

Keep the fields, but make them advisory: a runtime may use them, combine them with its own limits, or ignore them.

**Rejected:** this is the current situation in practice (schema default 5, reference runtime 50), and it is the worst version of it. Authors cannot tell whether their number binds anything, and operators cannot tell whether a pack will override their configuration.

### Alternative 2: A `budget` modifier with runtime-overridable defaults

Define the reserved `budget` modifier and let the operator override it.

**Rejected:** a value the operator can always override is a hint by another name, which brings back Alternative 1. It also asks authors to guess numbers for deployments they cannot see.

### Alternative 3: Move limits to runtime configuration without spec obligations

Delete the fields and say nothing about how loops end.

**Rejected:** for the reason RFC 0009 gave. Authors need to know that every loop ends and how the end is reported, or no pack is portable. R1 and R2 are the parts of loop bounding that do belong in the spec.

## Adoption Strategy

Nothing breaks in v1.10.0. Packs keep validating, and authors see deprecation warnings.

- **Pack authors.** Delete the fields when convenient. If a number encoded a behavior rather than a cap, raise it in this RFC's discussion. See Unresolved Question 1.
- **Operators.** Before adopting a runtime that implements this RFC, set limits in runtime configuration. A pack that relied on `max_rounds: 3` gets the runtime's limit instead.
- **Runtimes.** Implement R1 to R3. Most already enforce their own limits. R2 may need a new error kind, and R3 may need an extra check inside the agent loop.
- **Test tools.** Limits for test runs move to the test tool's own configuration. PromptArena already sets `tool_policy` on scenarios, which is that kind of configuration.

### Backward Compatibility

- [x] Fully backward compatible
- [ ] Requires migration (describe migration path)
- [ ] Breaking change (describe impact and migration)

v1.10.0 only adds `deprecated` annotations, removes two `default` annotations and relaxes one `required`, so every pack that validated before still validates. Removal in v2.0.0 is the breaking change, scheduled under the versioning policy's twelve-month minimum.

### Migration Path

1. Delete `max_rounds`, `max_tool_calls_per_turn`, `engine.budget`, `termination.max_steps` and `retry.max_attempts`.
2. If an `agent` step's `termination` held only `max_steps`, delete `termination`. The step now ends when the model stops calling tools.
3. If `retry` held only `max_attempts`, replace it with `retry: {}`.
4. Move the numbers to runtime or test-tool configuration.

## Unresolved Questions

1. **Is "one round, then answer" a behavior?** A pack could use `max_rounds: 1` to mean "call tools in one batch, then respond without more tools". That would be behavior, not a cap. No such pack is known. The only `max_rounds: 1` in the AltairaLabs examples is a PromptArena scenario that hits the cap on purpose to test the limit, which is test configuration. If a real case appears, does it need a behavioral field (for example a `tool_choice` mode), or can it be an `agent` step with `tool_called`?
2. **Should a `budget_exhausted` failure be retried?** Retrying usually just spends the budget again. Should the spec say a runtime SHOULD NOT retry a `budget_exhausted` attempt, or leave it to runtime policy like the attempt count?
3. **Can a pack declare a *minimum*?** Some loops cannot do useful work below a certain size. A floor ("this step needs at least 50 tool calls to be useful") would let operators spot packs their limits will always cut off, without the pack setting a cap. Worth adding, or another number authors cannot know?

## Implementation Plan

1. **Spec v1.10.0.** Schema annotations, the relaxed `termination`, and docs, all in one implementation PR per the release runbook.
2. **PromptKit.** Stop reading the deprecated fields, report `budget_exhausted` as a distinct kind, and check limits per round-trip inside agent steps.
3. **PromptArena.** Move per-scenario limits into arena configuration. Update examples.
4. **Downstream runtimes.** Map existing limit errors (for example Omnia's `MAX_ROUNDS_EXCEEDED`) to `budget_exhausted`.

## Testing Strategy

### Validation Tests

- A pack with every deprecated field still validates in v1.10.0, with warnings.
- An `agent` step without `termination` validates.
- `retry: {}` validates.

### Conformance Tests

- An `agent` step whose model never stops calling tools ends as `budget_exhausted` under a runtime limit, overrunning it by at most one round-trip.
- A pack with `max_rounds: 1` runs past one round on a runtime with a higher configured limit.
- A cyclic workflow without `engine.budget` still ends, with the budget-exhausted status.

## Documentation Impact

- [ ] `structure.md` and `schema-guide.md` updated as above
- [ ] `versions.md` deprecation rows
- [ ] Examples in the docs site drop the deprecated fields

## Future Considerations

### Exit gates on `agent` steps

An `agent` step that ends on `tool_called: submit` trusts the model to call `submit` only when the work is done. A follow-up RFC can add a gate: a tool or eval that runs when the model tries to finish, and that sends its failure back into the loop when it fails. The gate's own runaway case, a loop that keeps failing it, is bounded by R1 and reported by R2. This RFC is the groundwork for that.

---

## Revision History

- **2026-12-01:** Initial draft.

## References

- [RFC 0009: Agent Loop Extension](./0009-agent-loops.md): `max_visits`, `terminal`, `WorkflowBudget`, budget-exhausted status
- [RFC 0010: Workflow Composition Extension](./0010-workflow-composition.md): `agent` steps, `TerminationPredicate`, reserved modifiers
- [RFC 0013: Governance Declarations](./0013-governance-declarations.md): the "autonomy budget" this RFC moves out of the pack
- [RFC 0015: Deprecate `fail_on_violation`](./0015-deprecate-fail-on-violation.md): the deprecation pattern followed here
- [RFC 0019: Durable Compositions](./0019-durable-compositions.md): recorded outcomes, `retry`, `timeout`
- [Versioning policy](https://promptpack.org/docs/processes/versioning): twelve-month deprecation minimum
