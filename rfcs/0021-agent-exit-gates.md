# RFC 0021: Agent Step Exit Gates

- **Status:** Draft
- **Author(s):** Charlie Holland
- **Created:** 2026-12-01
- **Updated:** 2026-12-01
- **Discussion:** [RFC Comments](https://github.com/AltairaLabs/promptpack-spec/discussions/categories/rfc-comments)
- **Related Issues:** —

## Summary

Add an optional `gate` to an `agent` step's `termination`. When the model tries to finish, the runtime calls the gate tool and checks its output against a predicate. If the check passes, the step ends. If it fails, the gate's output goes back to the model and the loop continues. Runtime limits ([RFC 0020](./0020-runtime-resource-policy.md)) bound a gate that never passes.

## Motivation

An `agent` step ends when the model stops calling tools or calls `tool_called`. Both are the model's decision. For a code-generation step, the model can call `submit` while the tests are still failing, and the composition accepts the result.

The alternatives available today are worse:

- **Several agent rounds joined by `branch`.** The number of rounds is fixed when the pack is written, and each round starts without the earlier conversation.
- **A loop over steps.** The step graph must be acyclic (RFC 0010).

A gate is a deterministic check outside the model on when the step may finish, which is what makes the loop useful rather than merely bounded.

### Goals

- Let a pack require a deterministic check before an `agent` step ends.
- Feed a failed check back into the same loop.

### Non-Goals

- Judge gates, where an LLM decides whether the step passes. See Future Considerations.
- A gate-failure limit. A loop that keeps failing its gate is bounded like any other loop (RFC 0020).
- `while` or `refine` over steps.

## Detailed Design

### `termination.gate`

| Field | Required | Meaning |
|---|---|---|
| `tool` | Yes | Key in the pack's `tools`. The runtime calls it directly, as for a `tool` step. |
| `args` | No | Argument bindings, as in a `tool` step. They may also reference `${candidate.X}`. |
| `pass` | No | An RFC 0010 `Predicate`. It may reference `${gate.output.X}`. |

`${candidate}` is the output the step would return if it ended now. When the step has an `output_schema`, that output conforms to it.

### Rules

1. **When the gate runs.** A gate runs each time the step would end: when the model returns a response with no tool calls, or when it successfully calls `tool_called`.
2. **Pass.** The gate passes if the tool call succeeds and `pass` evaluates true. If `pass` is absent, a successful call is a pass. On a pass, the step ends with the candidate as its output.
3. **Fail.** On a fail, the step does not end. The runtime gives the gate's output to the model, and the loop continues. How the output is presented to the model is runtime-defined.
4. **Error.** If the gate tool errors, the step fails. `retry` applies as for any failure. A broken test runner is not feedback for the model.
5. **Limits.** Gate calls count against the step's runtime limits. A step stopped by a limit fails as `budget_exhausted`. A runtime SHOULD include the last gate output in that failure.
6. **Visibility.** The runtime MUST NOT offer the gate tool to the model unless it is in the step's `tools`. A runtime SHOULD record gate calls separately from the model's tool calls.

The gate tool may also be one of the agent's `tools`. A model that runs the tests itself before finishing is fine. The gate does not rely on it having done so.

### Schema Changes

```json
{
  "TerminationPredicate": {
    "properties": {
      "gate": { "$ref": "#/$defs/ExitGate" }
    }
  },
  "ExitGate": {
    "type": "object",
    "additionalProperties": false,
    "properties": {
      "tool": { "type": "string" },
      "args": { "type": "object", "additionalProperties": true },
      "pass": { "$ref": "#/$defs/Predicate" }
    },
    "required": ["tool"]
  }
}
```

### Specification Impact

- `schema-guide.md`: add exit gates to the composition section.
- RFC 0010: add a Revision History line recording that "goal-met" termination is defined here.

### Validation Rules

1. `gate.tool` MUST resolve to a key in `tools`.
2. `pass` and `args` MAY reference `${gate.output.X}` (`pass` only), `${candidate.X}`, `${input.X}` and prior steps' outputs.
3. A `${candidate.X}` path MUST exist in the step's `output_schema` when one is declared.

### Runtime Support Levels

- **Level 0 (Ignore):** Reject a pack whose `agent` step has a `gate`. A gate that is ignored would silently accept unchecked output.
- **Level 1 (Validate):** Apply the validation rules.
- **Level 2 (Execute):** Apply rules 1 to 6.

## Examples

> YAML shown for readability (per [RFC 0002](./0002-yaml-format.md)). Equally valid as JSON.

### Example 1: Tests must pass

```yaml
- id: build
  kind: agent
  prompt_task: coder              # tools: write_file, run_tests, submit
  output_schema: schemas/change.json
  termination:
    tool_called: submit
    gate:
      tool: run_tests
      args: { workdir: "${candidate.workdir}" }
      pass: { path: "${gate.output.failed}", op: equals, value: 0 }
```

When `submit` is called, the runtime runs `run_tests`. If any test fails, the model sees the test output and continues. If the step hits a runtime limit, it fails as `budget_exhausted`, with the last test output attached.

### Example 2: Pass on success

```yaml
termination:
  gate: { tool: lint }
```

The step ends once the model stops calling tools and `lint` succeeds.

## Drawbacks

- **A wrong gate wastes the whole budget.** A gate that can never pass, such as a flaky test, runs the step to its limit. `budget_exhausted` with the last gate output makes the cause visible, but the cost is already spent.
- **Feedback presentation varies.** Rule 3 leaves it to the runtime, so the same pack may converge at different speeds on different runtimes.

## Alternatives

### Alternative 1: Gate on an eval (RFC 0006)

**Rejected:** evals measure and do not enforce ([RFC 0015](./0015-deprecate-fail-on-violation.md)). How eval thresholds bind is also unsettled.

### Alternative 2: A gate-failure limit in the pack

**Rejected:** it is a spend cap, which RFC 0020 makes runtime policy.

### Alternative 3: `while`/`refine` over steps

**Rejected for this use case:** each iteration would lose the loop's conversation, and it needs cycles in the graph. It is still open for loops over steps that are not agents.

## Adoption Strategy

`gate` is optional. Packs add it to `agent` steps where a deterministic check exists.

### Backward Compatibility

- [x] Fully backward compatible
- [ ] Requires migration (describe migration path)
- [ ] Breaking change (describe impact and migration)

### Migration Path

None.

## Unresolved Questions

1. Should a gate also run when the step ends on `tool_called` only, or on any end? This draft says any end.
2. Should `${candidate}` be available when the step has no `output_schema`, for example as the final text?

## Future Considerations

### Judge gates

A `prompt_task` gate whose structured output feeds `pass`. Same rules, but not deterministic.

---

## Revision History

- **2026-12-01:** Initial draft.
- **2026-12-02:** Added rule 6: the gate tool is hidden from the model unless listed in `tools`.

## References

- [RFC 0010: Workflow Composition Extension](./0010-workflow-composition.md)
- [RFC 0015: Deprecate `fail_on_violation`](./0015-deprecate-fail-on-violation.md)
- [RFC 0020: Resource Limits Are Runtime Policy](./0020-runtime-resource-policy.md)
