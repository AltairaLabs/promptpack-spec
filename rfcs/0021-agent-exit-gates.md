# RFC 0021: Agent Step Exit Gates

- **Status:** Draft
- **Author(s):** Charlie Holland
- **Created:** 2026-12-01
- **Updated:** 2026-12-28
- **Discussion:** [RFC Comments](https://github.com/AltairaLabs/promptpack-spec/discussions/categories/rfc-comments)
- **Related Issues:** —

## Summary

Add an optional `gate` to an `agent` step's `termination`. When the model tries to finish, the runtime calls the gate tool and checks its output against a predicate. If the check passes, the step ends. If it fails, the gate's output goes back to the model and the loop continues. Runtime limits ([RFC 0020](./0020-runtime-resource-policy.md)) bound a gate that never passes.

It also defines what an `agent` step outputs when it ends on `tool_called`, which RFC 0010 left open and a gate depends on.

## Motivation

An `agent` step ends when the model stops calling tools or calls `tool_called`. Both are the model's decision. For a code-generation step, the model can call `submit` while the tests are still failing, and the composition accepts the result.

The alternatives available today are worse:

- **Several agent rounds joined by `branch`.** The number of rounds is fixed when the pack is written, and each round starts without the earlier conversation.
- **A loop over steps.** The step graph must be acyclic (RFC 0010).

A gate is a deterministic check outside the model on when the step may finish, which is what makes the loop useful rather than merely bounded.

### Goals

- Let a pack require a deterministic check before an `agent` step ends.
- Feed a failed check back into the same loop.
- Define the output of an `agent` step that ends on `tool_called`.

### Non-Goals

- Judge gates, where an LLM decides whether the step passes. See Future Considerations.
- A gate-failure limit. A loop that keeps failing its gate is bounded like any other loop (RFC 0020).
- `while` or `refine` over steps.

## Detailed Design

### Agent step output

This applies to every `agent` step, gated or not. It amends RFC 0010.

| The step ends because | `output_schema` | Output |
|---|---|---|
| The model called `tool_called` | Yes | The arguments of that call |
| The model called `tool_called` | No | The text of the model's last reply, which is often empty |
| The model returned a response with no tool calls | Yes | The response, parsed as JSON |
| The model returned a response with no tool calls | No | The response text |

If one response calls the `tool_called` tool more than once, the last successful call counts.

### `termination.gate`

| Field | Required | Meaning |
|---|---|---|
| `tool` | Yes | Key in the pack's `tools`. The runtime calls it directly, as for a `tool` step. |
| `args` | No | Argument bindings, as in a `tool` step. They may also reference `${candidate}` and `${candidate.X}`. |
| `pass` | Yes | An RFC 0010 `Predicate`. It may also reference `${gate.output.X}` and `${candidate.X}`. |

`${candidate}` is the output the step would have if it ended now, as defined above. If the step has an `output_schema` and the candidate does not conform to it, the gate does not run, and the runtime handles the mismatch as it would without a gate.

### Rules

1. **When the gate runs.** A gate runs each time the step would end: when the model returns a response with no tool calls, or when it successfully calls `tool_called`.
2. **Pass.** The gate passes if the tool call succeeds and `pass` evaluates true. The step ends with the candidate as its output.
3. **Fail.** The gate fails if the tool call succeeds and `pass` evaluates false. The step does not end. The runtime gives the gate's output to the model, and the loop continues. How the output is presented to the model is runtime-defined.
4. **Error.** If the gate tool errors, or `pass` compares a value the output does not have, the step fails. `retry` applies as for any failure. A broken test runner is not feedback for the model.
5. **Limits.** Gate calls count against the step's runtime limits. A step stopped by a limit fails as `budget_exhausted`. A runtime SHOULD include the last gate output in that failure.
6. **Visibility.** The runtime MUST NOT offer the gate tool to the model unless it is in the step's `tools`. A runtime SHOULD record gate calls separately from the model's tool calls.
7. **Waiting.** A host may hold a gate call, and the step then waits as RFC 0019 defines. If the call is denied, the gate has not passed: the step fails, the failure says that the call was denied, and the runtime does not retry it. A step's `timeout` includes the time its gate takes.
8. **Keys.** One attempt can call the gate several times, and each call checks different work. The runtime MUST make a key available to the gate tool that is different for each gate call, derived from the step's dispatch key (RFC 0019, G3). Otherwise a tool that deduplicates on the dispatch key would keep returning the first result.

The gate tool may also be one of the agent's `tools`. A model that runs the tests itself before finishing is fine. The gate does not rely on it having done so.

**`tool_called` runs before the gate.** The gate sees the finishing call only after it succeeded, and the model may make that call again after each failed gate. The finishing tool should therefore have no lasting effect: use a `submit` tool, not `open_pr`. Do the lasting work in a later step.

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
    "required": ["tool", "pass"]
  }
}
```

### Specification Impact

- `schema-guide.md`: add agent step output and exit gates to the composition section.
- RFC 0010: a Revision History line recording that "goal-met" termination and agent step output are defined here.

### Validation Rules

1. `gate.tool` MUST resolve to a key in `tools`.
2. `args` and `pass` MAY reference `${candidate}`, `${input.X}`, prior steps' outputs and, inside a `foreach`, its `as` binding. Only `pass` MAY reference `${gate.output.X}`.
3. A `${candidate.X}` path MUST exist in the step's `output_schema`. Without an `output_schema`, only `${candidate}` is valid, because the candidate is text.
4. In a composition with a gate, no step ID and no `foreach` `as` may be `gate` or `candidate`. `${gate.output.X}` would otherwise already mean the output of a step called `gate`.
5. Validators SHOULD warn when a step has both `output_schema` and `tool_called`, and the `parameters` of the `tool_called` tool do not match that schema.

### Runtime Support Levels

- **Level 1 (Validate):** Apply the validation rules.
- **Level 2 (Execute):** Apply the output definition and rules 1 to 8. A runtime that executes compositions but does not implement gates MUST reject a composition that uses one, at load time.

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

### Example 2: Gate on the final text

```yaml
- id: summary
  kind: agent
  prompt_task: writer
  termination:
    gate:
      tool: check_style
      args: { text: "${candidate}" }
      pass: { path: "${gate.output.violations}", op: equals, value: 0 }
```

There is no `tool_called` and no `output_schema`, so the candidate is the model's final text.

## Drawbacks

- **A wrong gate wastes the whole budget.** A gate that can never pass, such as a flaky test, runs the step to its limit. `budget_exhausted` with the last gate output makes the cause visible, but the cost is already spent.
- **Feedback presentation varies.** Rule 3 leaves it to the runtime, so the same pack may converge at different speeds on different runtimes.
- **An older runtime ignores a gate silently.** `TerminationPredicate` accepts unknown fields, so a runtime that predates this RFC loads the pack and accepts unchecked output. Rejection is only guaranteed on runtimes that know the field.
- **Two names are reserved** in compositions that use a gate.

## Alternatives

### Alternative 1: Gate on an eval (RFC 0006)

**Rejected:** evals measure and do not enforce ([RFC 0015](./0015-deprecate-fail-on-violation.md)). How eval thresholds bind is also unsettled.

### Alternative 2: A gate-failure limit in the pack

**Rejected:** it is a spend cap, which RFC 0020 makes runtime policy.

### Alternative 3: `while`/`refine` over steps

**Rejected for this use case:** each iteration would lose the loop's conversation, and it needs cycles in the graph. It is still open for loops over steps that are not agents.

### Alternative 4: Make `pass` optional

**Rejected:** with no predicate, a successful call passes and an error fails the step, so nothing is ever sent back to the model. That is a `tool` step after the agent, not a gate.

### Alternative 5: The tool's result as the output on `tool_called`

**Rejected:** the arguments are what the model submitted, and a finishing tool often returns only an acknowledgement.

## Adoption Strategy

`gate` is optional. Packs add it to `agent` steps where a deterministic check exists.

### Backward Compatibility

- [x] Fully backward compatible
- [ ] Requires migration (describe migration path)
- [ ] Breaking change (describe impact and migration)

`gate` changes nothing for existing packs. The output definition can: a runtime that returned the last reply for a step with both `output_schema` and `tool_called` now returns the call's arguments. That reply is usually empty in this case, so such steps rarely produced usable output. Steps without an `output_schema` are unchanged.

### Migration Path

A pack whose agent writes its JSON as text in the same response as the finishing call should put it in that call's arguments instead.

## Unresolved Questions

1. Should a runtime reject a finishing call whose arguments do not conform to `output_schema`, and let the model try again, rather than leaving that runtime-defined?

## Implementation Plan

1. **Spec (the implementation PR)**
   - [ ] `ExitGate` and `TerminationPredicate.gate` in the schema, with a minor version bump.
   - [ ] Cross-language fixtures, spec docs and the RFC 0010 line.
2. **Conformance**
   - [ ] Fixtures in `conformance/`, with a scripted sequence of model attempts and gate results.

## Testing Strategy

- **Valid:** Examples 1 and 2.
- **Invalid:** `gate` without `tool`; `gate` without `pass`; an unknown field in `gate`.
- **Validator:** an unresolved `gate.tool`; `${gate.output.X}` in `args`; `${candidate.X}` without an `output_schema`; a step called `gate`.

| Behavioral case | Expectation |
|---|---|
| Gate fails, then passes | Loop continues; output is the second candidate |
| Step ends without `tool_called` | Gate runs |
| Gate tool errors, or the compared value is missing | Step fails; nothing is sent to the model |
| Gate never passes | Step fails as `budget_exhausted` |
| Gate call held, then approved | Step waits, then continues |
| Gate call denied | Step fails and is not retried |
| Two gate calls in one attempt | Different keys |
| `tool_called` with `output_schema`, no gate | Output is the call's arguments |

## Future Considerations

### Judge gates

A `prompt_task` gate whose structured output feeds `pass`. Same rules, but not deterministic.

---

## Revision History

- **2026-12-01:** Initial draft.
- **2026-12-02:** Added rule 6: the gate tool is hidden from the model unless listed in `tools`.
- **2026-12-28:** Revised after review against spec v1.11.0. `pass` is required, because a gate without it could never send feedback. Defined agent step output. Reserved `gate` and `candidate`. Added held, denied and `timeout` behavior and per-call keys (RFC 0019). Runtimes that do not implement gates reject them at load. Added testing. Closed both open questions: a gate runs on any end, and `${candidate}` is the final text when there is no `output_schema`.

## References

- [RFC 0010: Workflow Composition Extension](./0010-workflow-composition.md)
- [RFC 0015: Deprecate `fail_on_violation`](./0015-deprecate-fail-on-violation.md)
- [RFC 0018: `foreach` Composition Step](./0018-foreach.md)
- [RFC 0019: Durable Compositions](./0019-durable-compositions.md)
- [RFC 0020: Resource Limits Are Runtime Policy](./0020-runtime-resource-policy.md)
