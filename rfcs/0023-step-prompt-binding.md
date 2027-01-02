# RFC 0023: How a Composition Step Uses Its Prompt

- **Status:** Implemented
- **Author(s):** Charlie Holland
- **Created:** 2026-12-29
- **Updated:** 2027-01-01
- **Discussion:** [RFC Comments](https://github.com/AltairaLabs/promptpack-spec/discussions/categories/rfc-comments)
- **Related Issues:** —

## Summary

Define two things [RFC 0010](./0010-workflow-composition.md) left open about `prompt` and `agent` steps. First, when a step's `input` is an object, its keys fill the prompt's declared `variables`. Second, when an `agent` step has a `tools` list, that list decides which tools the step gets, whether or not the prompt lists them. No new fields.

## Motivation

A step names a prompt with `prompt_task`, but the spec does not say how the two fit together.

- **Input.** Templates have `{{name}}` placeholders, filled from declared `variables` ([RFC 0003](./0003-template-variables.md)). Steps have `input`. Nothing connects them. Published examples use an undeclared `{{input}}`, which the spec never defines and which fails to render in PromptKit. PromptKit sent the whole input as the user message before v2.31.0.
- **Tools.** `AgentStep.tools` is a "subset of the pack's tools". `Prompt.tools` is the list the prompt "is allowed to use". When a step lists a tool that its prompt does not, the first says the step gets it and the second says it does not.

### Goals

- Let a step fill its prompt's placeholders.
- Give `AgentStep.tools` one meaning.

### Non-Goals

- Artifacts. `{{artifacts.<name>}}` carries values between workflow states ([RFC 0009](./0009-agent-loops.md)). Steps already pass data with `${stepId.output}`.
- Expressions in templates or references.

## Detailed Design

### Input

These rules apply to `prompt` and `agent` steps, including `parallel` branches and the inner step of a `foreach`. References in `input` are resolved first.

1. **Object input fills variables.** If `input` is written as an object in the pack, each top-level key that names a variable declared by the step's prompt gives that variable its value.
2. **The rest is the user message.** Keys that name no declared variable are sent together as one JSON object in the user message. If there are none, `input` adds no user message, and how the runtime starts the model's turn is runtime-defined. Some models refuse a request with no user message, so a runtime may need to send a short opening message of its own.
3. **String input is the user message.** This holds even if the reference resolves to an object. Which variables a step fills is therefore visible in the pack, and never depends on the keys in run-time data.
4. **The step wins.** A value from `input` replaces one the runtime would otherwise supply, such as a `binding` or a `default`.
5. **RFC 0003 still applies.** Values are checked against the variable's `type` and `validation`. If a value does not conform, or a required variable has no value, the step fails before the model is called. An empty string is a value, so it satisfies `required`. A prompt that needs text can reject it with `validation`.
6. **Rendering.** A string is inserted as is. Any other value is inserted as JSON. A runtime MUST NOT fill placeholders inside an inserted value: otherwise run-time data containing `{{name}}` could read the prompt's other variables.

`{{input}}` has no special meaning. It is a placeholder like any other, and needs a declared variable called `input`.

### Tools

1. **Step list present.** The step gets exactly the tools in `AgentStep.tools`. The prompt does not need to list them. An empty list means no tools, so a tool that rewrites a pack MUST keep `tools: []` and not drop it as empty.
2. **Step list absent.** The step gets the tools in `Prompt.tools`.
3. **Policy still applies.** The prompt's `tool_policy`, including its `blocklist`, and any host policy apply in both cases.

`Prompt.tools` is unchanged wherever a prompt runs outside a composition step.

### Schema Changes

Descriptions only:

- `PromptStep.input` and `AgentStep.input`: an object's keys fill the prompt's declared variables; anything else is the user message.
- `AgentStep.tools`: the tools this step gets. Overrides the prompt's `tools`; absent means the prompt's `tools`.
- `Prompt.tools`: the tools this prompt may use, unless a composition step gives its own list.

### Specification Impact

- RFC 0010 gets a Revision History line.
- `{{input}}` in the published examples (RFC 0017, the schema guide, the examples page and the composition guide) and in `conformance/foreach/pack.yaml` is replaced with declared variables, or removed where the input is the user message.

### Validation Rules

1. Every name in `AgentStep.tools` MUST resolve to a key in the pack's `tools`, as today. Validators MUST NOT require the prompt to list it.
2. Validators SHOULD warn when a prompt used by a step has a placeholder with no declared variable. `{{artifacts.<name>}}` is exempt.
3. Validators SHOULD warn when a tool in `AgentStep.tools` is on the prompt's `blocklist`.

### Runtime Support Levels

- **Level 0 (ignore):** The runtime ignores `compositions`. Nothing changes.
- **Level 1 (validate):** The runtime applies the validation rules.
- **Level 2 (execute):** The runtime also applies the input and tools rules.

## Examples

> YAML shown for readability (per [RFC 0002](./0002-yaml-format.md)). Equally valid as JSON.

### Example 1: Input Fills Variables

```yaml
prompts:
  merger:
    id: merger
    name: Merger
    version: 1.0.0
    variables:
      - { name: verdicts, type: object, required: true }
      - { name: approver, type: string, required: true }
    system_template: |
      Open the release pull request.
      Reviews: {{verdicts}}
      Approved by: {{approver}}

compositions:
  release:
    version: 1
    steps:
      # ... review and approval steps ...
      - id: merge
        kind: agent
        prompt_task: merger
        tools: [open_pr]
        input:
          verdicts: "${review.output.verdicts}"
          approver: "${approval.output.approver}"
```

Both keys name declared variables, so both go into the template. `merge` gets `open_pr` although `merger` does not list it.

### Example 2: Input Is the User Message

```yaml
prompts:
  critic:
    id: critic
    name: Critic
    version: 1.0.0
    system_template: "Find problems in the build reports you are given."

compositions:
  review:
    version: 1
    steps:
      - { id: critic, kind: agent, prompt_task: critic, input: "${input.reports}" }
```

The reports are sent as the user message.

## Drawbacks

- Filling a variable puts step data into the system prompt, where text from an earlier step or an outside caller carries more weight with the model. Untrusted text is better sent as the user message.
- A step can now give a prompt a tool that the prompt's author did not list. `blocklist` is how a prompt refuses one.

## Alternatives

### Alternative 1: Define `{{input}}`

Make `{{input}}` the step's whole input. Rejected: it adds a second, undeclared kind of variable next to the declared ones, contrary to RFC 0003, and it cannot name the parts of an input.

### Alternative 2: Fill Variables From Any Input That Resolves to an Object

Rejected: the keys of run-time data would then decide what goes into the system prompt, and a validator could not tell which variables a step fills.

### Alternative 3: A Tool Must Be in Both Lists

PromptKit did this before v2.30.0. Rejected: the step's list could then only narrow the prompt's, so a prompt shared by several steps would have to list every tool any of them needs.

## Adoption Strategy

### Backward Compatibility

- [ ] Fully backward compatible
- [x] Requires migration (describe migration path)
- [ ] Breaking change (describe impact and migration)

No pack becomes invalid. Two kinds of pack can behave differently:

- A step whose object `input` has a key matching a declared variable: that key moves from the user message to the template.
- An `agent` step that lists a tool its prompt does not: on a runtime that required both, the step now gets the tool.

### Migration Path

To keep an input in the user message, rename the key or the variable. To keep a tool from a step, remove it from the step's `tools`. Replace `{{input}}` with declared variables.

## Unresolved Questions

None.

## Implementation Plan

1. **Spec (the implementation PR)**
   - [x] Schema descriptions, with a minor version bump.
   - [x] Spec docs, the RFC 0010 line and the `{{input}}` examples.
2. **Conformance**
   - [x] Fixtures in `conformance/step-prompts/`. `expect.model_calls` states the rendered prompt, the user message and the tools offered.

## Testing Strategy

| Behavioral case | Expectation |
|---|---|
| Object input, every key declared | Template filled; no user message from `input` |
| Object input, some keys declared | Declared keys in the template; the rest in the user message |
| String input resolving to an object with a matching key | User message; the variable is not filled |
| A value contains another variable's placeholder | Inserted as is, not filled |
| Key matches a variable that has a `default` | The step's value is used |
| Required variable not filled, or value of the wrong type | Step fails; the model is not called |
| Required variable filled with an empty string | The step runs, unless `validation` rejects it |
| Step lists a tool its prompt does not | The step gets the tool |
| Step has no `tools` | The step gets the prompt's tools |
| Step has `tools: []` | The step gets no tools, including after the pack is loaded and written out again |
| Step lists a tool on the prompt's `blocklist` | The step does not get the tool |

---

## Revision History

- **2026-12-29:** Initial draft.
- **2026-12-30:** An empty string is a value. `tools: []` must survive a rewrite of the pack. Updated what PromptKit does.
- **2026-12-30:** Accepted. No change to the design. The schema descriptions, docs and examples follow in the implementation PR.
- **2026-12-30:** Schema descriptions, docs, examples and conformance fixtures shipped in spec v1.12.0. Status stays Accepted until a runtime supports it.
- **2026-12-30:** From the first implementation, in PromptKit: placeholders inside an inserted value are never filled, and a runtime may need to send an opening message when `input` adds none.
- **2027-01-01:** Implemented. [PromptKit v2.31.0](https://github.com/AltairaLabs/PromptKit/releases/tag/v2.31.0) fills a step's prompt from its input ([PromptKit#3256](https://github.com/AltairaLabs/PromptKit/pull/3256)) and passes all 19 conformance fixtures. No change to the design.

## References

- [RFC 0003: Template Variable System](./0003-template-variables.md)
- [RFC 0009: Agent Loop Extension](./0009-agent-loops.md)
- [RFC 0010: Workflow Composition Extension](./0010-workflow-composition.md)
- [RFC 0018: `foreach` Composition Step](./0018-foreach.md)
