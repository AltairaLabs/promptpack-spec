# RFC 0020: Resource Limits Are Runtime Policy

- **Status:** Implemented
- **Author(s):** Charlie Holland
- **Created:** 2026-12-01
- **Updated:** 2026-12-02
- **Discussion:** [RFC Comments](https://github.com/AltairaLabs/promptpack-spec/discussions/categories/rfc-comments)
- **Related Issues:** —

## Summary

Deprecate the pack fields that cap spend: `WorkflowBudget`, `tool_policy.max_rounds`, `tool_policy.max_tool_calls_per_turn`, `TerminationPredicate.max_steps` and `retry.max_attempts`. Withdraw `budget` from RFC 0010's reserved modifiers. Runtimes instead MUST bound every loop and report a stop at a limit as `budget_exhausted`. The fields are deprecated in v1.10.0 and removed in v2.0.0, no earlier than 2027-12-01.

## Motivation

A cap like `max_rounds: 5` does not describe behavior. It says how much one deployment will spend. The right number depends on the model, the deployment and the workload. The pack author knows none of these, and the operator knows all three.

The current numbers are not portable either. The schema defaults `max_rounds` to 5, while PromptKit uses 50 when a pack sets nothing. For agent steps that do real work, such as writing code and running tests, a step cap in the pack is either too low to finish or too high to mean anything.

[RFC 0009](./0009-agent-loops.md) rejected leaving loop bounding to runtimes, on portability grounds. That still holds for the guarantee that loops end, and for how the end is reported. It does not hold for the numbers. This RFC keeps the first two in the spec and moves the numbers out.

### Goals

- Remove numeric spend caps from the pack.
- Require runtimes to bound every loop and to report a stop at a limit in the same way.

### Non-Goals

- Limits that carry authored behavior stay:
  - `max_visits` with `on_max_visits`
  - `timeout` with `on_timeout` ([RFC 0019](./0019-durable-compositions.md))
  - `max_tokens`
  - media limits
  - `max_items` ([RFC 0018](./0018-foreach.md))
- How runtimes configure, count or enforce limits.
- Branching on `budget_exhausted`. That waits for `on_error`.

## Detailed Design

### Runtime rules

1. A runtime MUST bound every loop it executes: tool loops, `agent` steps, workflow cycles and step retries. The pack does not set the limits. The bound applies even where the pack sets `max_visits`, which limits only its own state.
2. When a loop ends because a runtime limit on what it consumes was reached (iterations, calls, attempts, tokens, cost or elapsed time), the runtime MUST report error kind `budget_exhausted`. This applies to a turn, a composition step (recorded as failed, RFC 0019 G2) and a workflow (RFC 0009's budget-exhausted status). The string is normative; how it is exposed is runtime-defined. Other stops are not `budget_exhausted`: authored limits (`timeout`, `max_visits`), cancellation, idle timeouts and stall detection. A limit that refuses a call but lets the loop continue is not a stop.
3. A loop MUST NOT overrun a limit by more than one model round-trip or tool call.
4. A runtime MUST NOT use a deprecated field as a limit, unless an operator setting tells it to.
5. A runtime MUST NOT retry an attempt that failed as `budget_exhausted`.

### `agent` termination

`termination` becomes optional. `termination: {}` is the same as no `termination`. Without it, the step ends when the model returns a response with no tool calls. `tool_called` is unchanged.

### `retry`

`retry` stays, and declares that a step may be retried. The number of attempts is runtime policy. `retry: {}` is valid.

### Schema Changes

```json
{
  "ToolPolicy": {
    "properties": {
      "max_rounds": { "type": "integer", "minimum": 1, "deprecated": true },
      "max_tool_calls_per_turn": { "type": "integer", "minimum": 1, "deprecated": true }
    }
  },
  "WorkflowBudget": { "deprecated": true },
  "TerminationPredicate": {
    "properties": {
      "max_steps": { "type": "integer", "minimum": 1, "deprecated": true },
      "tool_called": { "type": "string" }
    }
  },
  "StepModifiers": {
    "properties": {
      "retry": {
        "type": "object",
        "properties": {
          "max_attempts": { "type": "integer", "minimum": 1, "deprecated": true }
        }
      }
    }
  }
}
```

Other schema changes:

- The `max_rounds` and `max_tool_calls_per_turn` defaults are removed.
- `termination` leaves `AgentStep.required`.
- `TerminationPredicate` drops its `anyOf`.
- Each deprecated field's description names RFC 0020.

### Specification Impact

- `structure.md` and `schema-guide.md`: deprecations, the runtime rules, and the ToolPolicy defaults removed.
- `versions.md`: deprecation rows.
- RFC 0009, RFC 0010 and RFC 0013: Revision History lines. RFC 0013's "autonomy budget" moves to runtime policy.
- RFC 0019: updated in this PR (`retry: {}`, `budget` no longer reserved).

### Validation Rules

1. The deprecated fields stay valid through v1.x.
2. Tooling SHOULD warn when one is present.
3. An `agent` step without `termination` is valid.
4. From v2.0.0, the fields are removed. `engine` stays open, so `engine.budget` remains valid but has no spec meaning.

### Runtime Support Levels

- **Level 0 (Ignore):** Discard the deprecated fields.
- **Level 1 (Validate):** Also warn on the deprecated fields, and accept `agent` steps without `termination`.
- **Level 2 (Execute):** Also apply runtime rules 1 to 3 and 5.

## Examples

> YAML shown for readability (per [RFC 0002](./0002-yaml-format.md)). Equally valid as JSON.

### Example 1: Tool policy

```yaml
# Before
tool_policy:
  tool_choice: auto
  max_rounds: 5
  max_tool_calls_per_turn: 3
  blocklist: [delete_account]

# After
tool_policy:
  tool_choice: auto
  blocklist: [delete_account]
```

### Example 2: Agent step

```yaml
- id: build
  kind: agent
  prompt_task: coder          # tools: write_file, run_tests, submit
  termination: { tool_called: submit }
  modifiers:
    retry: {}
```

How long `build` may run is set in runtime configuration. If it hits that limit, it fails as `budget_exhausted`.

## Drawbacks

- **Governance loses visibility.** Pack review no longer shows numeric autonomy limits. They are reviewed in deployment configuration instead, as RFC 0016 already does for approvers.
- **Authors lose a binding cap.** The nearest replacement is a test that asserts on round counts.
- **Behavior can change.** On a runtime that enforced `max_rounds`, a pack now runs to the runtime's limit, which may be higher.

## Alternatives

### Alternative 1: Keep the fields as hints

**Rejected:** this is the status quo. Authors cannot tell whether their number binds anything.

### Alternative 2: A `budget` modifier the operator can override

**Rejected:** a value the operator can always override is a hint by another name.

### Alternative 3: Drop the fields with no runtime rules

**Rejected:** packs need a guarantee that loops end, and a portable way to see that they hit a limit (RFC 0009).

## Adoption Strategy

Nothing breaks in v1.10.0. Before adopting a runtime that implements this RFC, operators set limits in runtime configuration. Test tools such as PromptArena keep their limits in scenario configuration.

### Backward Compatibility

- [x] Fully backward compatible
- [ ] Requires migration (describe migration path)
- [ ] Breaking change (describe impact and migration)

The only changes are new annotations, two removed defaults and one relaxed `required`. Removing the fields in v2.0.0 is the breaking change.

### Migration Path

1. Delete the deprecated fields.
2. Where `termination` held only `max_steps`, delete `termination`.
3. Where `retry` held only `max_attempts`, use `retry: {}`.
4. Move the numbers to runtime configuration.

## Unresolved Questions

1. Should a pack be able to declare a minimum ("needs at least N tool calls"), so operators can spot limits that will always cut it off?
2. Does any pack use a cap as behavior (for example, `max_rounds: 1` meaning "one tool round, then answer")? None is known.

## Future Considerations

### Exit gates on `agent` steps

A tool or eval that runs when the model tries to finish, and that sends its failure back into the loop. This RFC's runtime rules bound the case where the gate keeps failing.

---

## Revision History

- **2026-12-01:** Initial draft.
- **2026-12-02:** Clarified from PromptKit implementation: scope of `budget_exhausted` (rule 2), runtime bound alongside `max_visits` (rule 1), no retry of `budget_exhausted` (rule 5, resolving the former Unresolved Question 1), `termination: {}`.
- **2026-12-02:** Implemented in spec v1.10.0. Status → Implemented.

## References

- [RFC 0009: Agent Loop Extension](./0009-agent-loops.md)
- [RFC 0010: Workflow Composition Extension](./0010-workflow-composition.md)
- [RFC 0013: Governance Declarations](./0013-governance-declarations.md)
- [RFC 0015: Deprecate `fail_on_violation`](./0015-deprecate-fail-on-violation.md)
- [RFC 0019: Durable Compositions](./0019-durable-compositions.md)
- [Versioning policy](https://promptpack.org/docs/processes/versioning)
