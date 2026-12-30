---
title: "Specification Versions"
sidebar:
  order: 0
---

The PromptPack specification evolves over time. This page helps you find the right version of the spec for your needs.

## Current Version: v1.12.0

**Status:** current
**Released:** December 2026
**Schema:** `https://promptpack.org/schema/v1.12.0/promptpack.schema.json`

### What's New in v1.12.0

- **Step input fills prompt variables** ([RFC-0023](/docs/rfcs/step-prompt-binding)) — when a `prompt` or `agent` step's `input` is written as an object, its keys fill the variables its prompt declares. Other keys, and string inputs, go in the user message
- **A step's `tools` list decides** — an `agent` step with a `tools` list gets exactly those tools, whether or not its prompt lists them. Without a list it gets its prompt's tools, and `tools: []` means none. `tool_policy` still applies
- **`{{input}}` is an ordinary placeholder** — published examples used it without declaring it. They no longer do
- **Exit gates** ([RFC-0021](/docs/rfcs/agent-exit-gates)) — `termination.gate` names a tool and a predicate. The runtime calls the tool each time an `agent` step would end. If the check fails, the tool's output goes back to the model and the loop continues
- **What an `agent` step outputs** — the model's final reply, never tool arguments or results
- **`team` step** ([RFC-0022](/docs/rfcs/team-step)) — gives a goal to several agents, which split the work through a shared board that only they can use. A lead, or the whole team, proposes the result, and an optional gate checks it

`gate` and the `team` step kind are the only schema additions, and both are optional: every v1.11.x pack is a valid v1.12.0 pack. Some can behave differently; see the [migration notes](#migration-from-v1110-to-v1120).

### Also in v1.11 (v1.11.0)

- **`foreach` step** ([RFC-0018](/docs/rfcs/foreach)) — runs one inner step per element of a list resolved at run time, with optional `key` and `max_items`. Each iteration has a stable identity, such as `builds[api]`
- **Merge order is normative** — `parallel` merges in branch order and `foreach` in item order, never completion order. `append` gives one element per output and does not splice arrays; `replace` takes the last position. This binds every runtime that executes compositions
- **`await_event` step** ([RFC-0019](/docs/rfcs/durable-compositions)) — waits for a named external event and outputs its payload. It replaces the `pause` kind RFC 0010 reserved
- **`timeout` modifier** — a deadline on a top-level step, waiting included, with a required `on_timeout` step to run if it is missed. Plain time limits stay runtime policy
- **`durable: true`** — the run must survive runtime restarts. A runtime that cannot guarantee that (below the new Level 4) MUST reject the pack at load time
- **Run guarantees** — for every composition: stable step identities, final outputs, at most one live execution per identity, and no definition change mid-run. A step whose call the host holds for approval waits instead of failing

All additions are optional: every v1.10.x pack is a valid v1.11.0 pack.

### Also in v1.10 (v1.10.0)

- **Resource Limits Are Runtime Policy** ([RFC-0020](/docs/rfcs/runtime-resource-policy)) — the pack fields that cap spend are deprecated: `WorkflowBudget` (`engine.budget`), `tool_policy.max_rounds`, `tool_policy.max_tool_calls_per_turn`, `TerminationPredicate.max_steps` and `retry.max_attempts`. The right number depends on the model, the deployment and the workload, which the operator knows and the pack author does not
- **Runtime rules** — a runtime MUST bound every loop it executes (tool loops, `agent` steps, workflow cycles, step retries), MUST report a stop at a limit as error kind `budget_exhausted`, MUST NOT overrun a limit by more than one model round-trip or tool call, MUST NOT use a deprecated field as a limit unless an operator setting says to, and MUST NOT retry an attempt that failed as `budget_exhausted`
- **`termination` is optional on `agent` steps** — without it, or with `termination: {}`, the step ends when the model responds without tool calls. `tool_called` is unchanged
- **`retry: {}` is valid** — `retry` declares that a step may be retried; the number of attempts is runtime policy
- **Defaults removed** — `max_rounds` no longer defaults to 5, nor `max_tool_calls_per_turn` to 10
- **`budget` withdrawn** from RFC 0010's reserved step modifiers

Nothing breaks: every v1.9.x pack is a valid v1.10.0 pack. Limits that carry authored behavior — `max_visits` with `on_max_visits`, `max_tokens`, media limits — are unchanged.

### Also in v1.9 (v1.9.0)

- **Provider References** ([RFC-0017](/docs/rfcs/provider-references)) — an optional `provider` on a prompt, and on composition `prompt` and `agent` steps, naming the `requires.providers` key that runs that call. Absent means `default`, which is what every call used before
- **Inheritance, not new state properties** — workflow states, in-process agent members and states exposed as agents use the `provider` of the prompt they run; a composition step may override its prompt's provider for that step only
- **Load-time serving check** — a runtime rejects the pack before serving a request when a referenced key is undeclared, unbound, or bound to a provider that cannot serve the call site
- **Non-LLM providers for structured steps** — a `prompt` step with an `output_schema` whose leaves are choices, bounded numbers or booleans may be served by a classifier or other typed-decision provider. `PromptStep` is now described as a one-shot *model* invocation

All additions are optional. Packs written against v1.8.x remain valid and behave identically.

### Also in v1.8 (v1.8.1)

- **`reviews[].cadence` pattern rewritten without lookaheads.** The v1.8.0 pattern used `(?!$)` and `(?=\d)`. JSON Schema patterns are ECMA-262, but Go's `regexp` (RE2) supports neither, and a Go validator refuses to load a schema containing one — so on v1.8.0 every pack failed validation in PromptKit. The new pattern accepts and rejects exactly the same durations.
- **A CI check now rejects schema patterns that RE2 cannot compile** (lookaround, backreferences, atomic groups, possessive quantifiers).

Patch release: no field changes, and every pack valid against v1.8.0 is valid against v1.8.1. The spec docs are unchanged, so v1.8.0 has no separate archive.

### Also in v1.8 (v1.8.0)

- **Governance Obligations, Vocabulary and Policy Annotation** ([RFC-0016](/docs/rfcs/governance-and-policy-annotation)) — three optional additions to `governance`, all declarations:
  - **`obligations`** — the duty a declared capability, data class or classification triggers, and the controls that discharge it: a governance `field`, a `validator`, an `eval`, or an `external` control. Every form except `external` must resolve against the pack, so an obligation can't be discharged by naming something that doesn't exist
  - **`reviews`** — recurring obligations, with an ISO 8601 `cadence` and an owning team. Completion records stay out of the pack; runtimes key them by `reviews[].id`
  - **`independent_of`** — a reviewing agent must not share the listed `axes` (`model`, `provider`, `tools`, `prompts`, `accountable_owner`) with whatever produces its input. Naming `accountable_owner` is how a pack expresses segregation of duties
- **`Validator.id`** — optional, so an obligation control can name the guardrail that enforces it. Unique across the pack where declared
- **Policy annotation** — an opaque `extensions` slot on `Prompt`, `Validator`, `Eval`, `AgentDef`, `WorkflowState` and `Composition`, under a stated rule: a definition gets one if a runtime policy makes a decision at it and it occurs as one of many
- **Well-known vocabulary prefixes** — `pd`, `risk`, `tech`, `legal-eu-gdpr`, `legal-us` and the `sector-*` extensions from the W3C Data Privacy Vocabulary, plus two minted namespaces, `hipaa:` and `pp:`
- **Vendor step kinds** ([#91](https://github.com/AltairaLabs/promptpack-spec/issues/91)) — a composition step may use a vendor-namespaced `kind` written `vendor.kind` (e.g. `omnia.judge`). RFC 0010 and the schema description always allowed these, but the schema rejected them. An unnamespaced kind outside the v1 five remains invalid, which keeps future specification kinds clear of vendor ones
- **`control` default clarified** ([#79](https://github.com/AltairaLabs/promptpack-spec/issues/79)) — the `control` description no longer claims `user` was every state's behavior before v1.7.0. The specification never said who holds the turn after a transition, and implementations differed

All additions are optional. Packs written against v1.7.x remain valid and behave identically.

### Also in v1.7 (v1.7.0)

- **Workflow State Control** ([RFC-0014](/docs/rfcs/workflow-state-control)) — an optional `control` property on each workflow state declaring who holds the next turn after entering it: `user` (default) or `agent`
- **`control: "agent"`** — the state runs another agent round instead of yielding, so transient decision points and iterative loops can be modelled as real states rather than collapsed into one to avoid dead user turns. Bounded by terminal states, `max_visits` and `engine.budget` — no new limits
- **Orthogonal to `orchestration`** — `orchestration` declares who *initiates* a transition, `control` who holds the turn *after* one. `control` is inert on states reached via `external` orchestration
- **`Validator.fail_on_violation` deprecated** ([RFC-0015](/docs/rfcs/deprecate-fail-on-violation)) — the specification's first deprecation. Validators always enforce; the property is ignored, remains schema-valid through v1.x, and is removed in v2.0.0. Use `enabled: false` to disable a validator, or declare an eval for observation without enforcement

All additions are optional. Packs written against v1.6.x remain valid, including packs still carrying `fail_on_violation`.

### Deprecations

| Property | Deprecated | Removed | Replacement |
|---|---|---|---|
| `Validator.fail_on_violation` | v1.7.0 | v2.0.0 (no earlier than 2027-08-31) | `enabled: false` to disable; `evals` for observation |
| `WorkflowBudget` (`workflow.engine.budget`) | v1.10.0 | v2.0.0 (no earlier than 2027-12-01) | Runtime configuration |
| `ToolPolicy.max_rounds` | v1.10.0 | v2.0.0 (no earlier than 2027-12-01) | Runtime configuration |
| `ToolPolicy.max_tool_calls_per_turn` | v1.10.0 | v2.0.0 (no earlier than 2027-12-01) | Runtime configuration |
| `TerminationPredicate.max_steps` | v1.10.0 | v2.0.0 (no earlier than 2027-12-01) | Runtime configuration; omit `termination` if it held only `max_steps` |
| `StepModifiers.retry.max_attempts` | v1.10.0 | v2.0.0 (no earlier than 2027-12-01) | Runtime configuration; `retry: {}` |

### Also in v1.6 (v1.6.0)

- **Governance Declarations** ([RFC-0013](/docs/rfcs/governance-declarations)) — an optional `metadata.governance` block records what an agent is for, what it must not be used for, how far it acts without a human, who is accountable, how it is classified, and which environments it is cleared to run in
- **`Tool.action_scope`** — a companion block on each tool declaring what it can affect: `effect` (read / write / external), `reversibility` (reversible / compensable / irreversible) and the `data_classes` it touches. Lets a policy act on consequence instead of enumerating tool names, so "approve anything irreversible" stays correct when the next irreversible tool is added
- **`AgentDef.governance`** — overrides `metadata.governance` for one agent, by per-field replacement
- **Extension points** — `extensions` bags on `governance`, on `action_scope` and on `Tool`, never interpreted by this specification
- **Vocabulary terms** — open-list values may be a CURIE (`eu-aiact:AIDeployer`) or an absolute IRI, with `vocabularies` mapping prefixes. DPV is recommended, never required; a value that is not a CURIE remains a valid free string

All fields are optional and additive. Packs written against v1.5.x remain valid and behave identically.

### Also in v1.5 (v1.5.1)

- **Provider Requirements** ([RFC-0012](/docs/rfcs/provider-requirements)) — An optional top-level `requires.providers` block lets a pack declare, runtime-agnostically, the model providers it needs to run
- **Logical `ProviderRequirement`** — each entry has a `key` (e.g. `default`, `embeddings`, `judge`), a `role` (open set: `llm`, `embedding`, `tts`, `stt`, `image`, `inference`, …), optional `required` (default `true`), and a human `description`
- **Advisory `ProviderCapabilities`** — an open object with well-known hints (`modalities`, `min_context_tokens`, `tool_use`, `structured_output`, `embedding_dimensions`) plus namespaced custom keys for matching
- **String shorthand** — a bare key expands to a required `llm` requirement; `default` is reserved for the primary LLM
- Patch release — the block is optional and advisory (no runtime behavior change); packs without it are unaffected

### Also in v1.5 (v1.5.0)

- **Workflow Composition** ([RFC-0010](/docs/rfcs/workflow-composition)) — A workflow state can drive its work with a declarative step graph instead of a single prompt
- **`composition` orchestration mode** — A fourth value on `WorkflowState.orchestration` (alongside `internal` / `external` / `hybrid`) that delegates the state's full orchestration to a composition
- **Top-level `compositions` map** — Named step graphs over the pack's prompts, tools, and evals; reached only through a workflow state
- **Five step kinds** — `prompt`, `agent` (bounded LLM-tool loop, requires `termination`), `tool`, `branch` (constrained predicate → then/else), `parallel` (≥2 branches + `reduce`)
- **Constrained predicate language** — compare ops, exists, and `all_of`/`any_of`/`not` combinators; no expression evaluation
- **Reducers & modifiers** — `append`/`replace`/`barrier` reducers; `retry` and `eval` step modifiers
- **`prompt_task` is now optional** — required for non-composition states, omitted in `composition` mode
- Fully backward compatible — packs that don't use `compositions` are unaffected

[View v1.12.0 Spec →](./overview)

---

## Previous Versions

### v1.11.0

**Status:** stable
**Released:** December 2026
**Schema:** `https://promptpack.org/schema/v1.11.0/promptpack.schema.json`

- `foreach` steps, normative merge order, and durable compositions (`await_event`, `timeout`, `durable`)

[View v1.11.0 Spec →](./v1.11.0/overview)

### v1.10.0

**Status:** stable
**Released:** December 2026
**Schema:** `https://promptpack.org/schema/v1.10.0/promptpack.schema.json`

- Resource limits are runtime policy: spend-cap fields deprecated; runtimes bound every loop and report `budget_exhausted`

[View v1.10.0 Spec →](./v1.10.0/overview)

### v1.9.0

**Status:** stable
**Released:** October 2026
**Schema:** `https://promptpack.org/schema/v1.9.0/promptpack.schema.json`

- Provider references: `provider` on prompts and composition `prompt`/`agent` steps

[View v1.9.0 Spec →](./v1.9.0/overview)

### v1.8.1

**Status:** stable
**Released:** October 2026
**Schema:** `https://promptpack.org/schema/v1.8.1/promptpack.schema.json`

- Governance `obligations`, recurring `reviews` and `independent_of` requirements; policy-annotation `extensions`; vendor step kinds (v1.8.0)
- `reviews[].cadence` pattern made RE2-compatible, so Go validators can load the schema (v1.8.1)

[View v1.8.1 Spec →](./v1.8.1/overview)

### v1.7.0

**Status:** stable
**Released:** August 2026
**Schema:** `https://promptpack.org/schema/v1.7.0/promptpack.schema.json`

- Workflow State Control — an optional `control` on each workflow state declaring who holds the next turn after entering it
- `Validator.fail_on_violation` deprecated — validators always enforce; removed in v2.0.0

[View v1.7.0 Spec →](./v1.7.0/overview)

### v1.6.0

**Status:** stable
**Released:** August 2026
**Schema:** `https://promptpack.org/schema/v1.6.0/promptpack.schema.json`

- Governance Declarations — an optional `metadata.governance` block recording purpose, prohibited uses, autonomy level, accountability and approved environments
- `Tool.action_scope` — per-tool effect, reversibility and data classes, so policy can act on consequence rather than tool names
- `AgentDef.governance` overrides, `extensions` bags, and CURIE/IRI vocabulary terms

[View v1.6.0 Spec →](./v1.6.0/overview)

### v1.5.1

**Status:** stable
**Released:** June 2026
**Schema:** `https://promptpack.org/schema/v1.5.1/promptpack.schema.json`

- Provider Requirements — an optional top-level `requires.providers` block lets a pack declare, runtime-agnostically, the model providers it needs to run
- String shorthand for a plain `llm` requirement; `default` reserved for the primary LLM
- Advisory `ProviderCapabilities` hints for automatic matching

[View v1.5.1 Spec →](./v1.5.1/overview)

### v1.5.0

**Status:** stable
**Released:** June 2026
**Schema:** `https://promptpack.org/schema/v1.5.0/promptpack.schema.json`

- Workflow Composition — a `composition` orchestration mode on a workflow state, driven by a declarative step graph of LLM calls, tool invocations, conditionals and parallel fan-out
- New top-level `compositions` map, bringing procedural flows into the spec while keeping the workflow state machine as the universal orchestration primitive

[View v1.5.0 Spec →](./v1.5.0/overview)

### v1.4.1

**Status:** stable
**Released:** June 2026
**Schema:** `https://promptpack.org/schema/v1.4.1/promptpack.schema.json`

- Workflow States as Agents — an agent can be backed by a workflow state (`AgentDef.state`) instead of a single prompt
- Expose stateful, looping specialist behavior as an A2A agent

[View v1.4.1 Spec →](./v1.4.1/overview)

---

### v1.4.0

**Status:** stable
**Released:** April 2026
**Schema:** `https://promptpack.org/schema/v1.4.0/promptpack.schema.json`

- Agent Loops — terminal states, per-state `max_visits` guards, artifacts, engine budgets
- Replayable execution traces via artifacts captured at every transition

[View v1.4.0 Spec →](./v1.4.0/overview)

---

### v1.3.1

**Status:** stable
**Released:** February 2026
**Schema:** `https://promptpack.org/schema/v1.3.1/promptpack.schema.json`

- Skills Extension - Progressive-disclosure knowledge loading via the AgentSkills.io standard
- Top-level `skills` array - File paths, package references, or inline definitions
- SkillPathSource with optional `preload` flag for eager loading
- InlineSkill with `name`, `description`, and `instructions`
- WorkflowState `skills` field for directory-scoped filtering

[View v1.3.1 Spec →](./v1.3.1/overview)

---

### v1.3

**Status:** stable
**Released:** February 2026
**Schema:** `https://promptpack.org/schema/v1.3/promptpack.schema.json`

- Workflow Orchestration - State-machine workflows over prompts with event-driven transitions
- Agent Definitions - A2A-compatible agent cards for multi-agent orchestration
- WorkflowState - Per-state persistence and orchestration modes
- AgentDef - Discovery tags, input/output MIME types

[View v1.3 Spec →](./v1.3/overview)

---

### v1.2

**Status:** stable
**Released:** February 2026
**Schema:** `https://promptpack.org/schema/v1.2/promptpack.schema.json`

- Evals Extension - Declare automated quality checks (evals) alongside prompts
- Pack-level and prompt-level evals with Prometheus-style metrics
- Flexible eval types and triggers

[View v1.2 Spec →](./v1.2/overview)

---

### v1.1

**Status:** stable
**Released:** November 2024
**Schema:** `https://promptpack.org/schema/v1.1/promptpack.schema.json`

- Multimodal Support - Image, audio, video, and document content
- Extensible Media Types - Custom media types (3D models, archives, etc.)
- GenericMediaTypeConfig - Flexible validation for custom media

[View v1.1 Spec →](./v1.1/overview)

---

### v1.0

**Status:** stable
**Released:** October 2024
**Schema:** `https://promptpack.org/schema/v1.0/promptpack.schema.json`

The foundational release of PromptPack.

**Key Features:**
- Core JSON schema structure
- Multi-prompt packaging
- YAML authoring format
- Template variable system
- Tool and fragment sharing
- Testing metadata

[View v1.0 Spec →](./v1.0/overview) | [Migration Guide →](#migration-from-v10-to-v11)

---

## Version Support Policy

| Version | Status | Support Level | End of Life |
|---------|--------|---------------|-------------|
| v1.12.0 | current | Full support | - |
| v1.11.0 | stable | Security fixes only | TBD |
| v1.10.0 | stable | Security fixes only | TBD |
| v1.9.0 | stable | Security fixes only | TBD |
| v1.8.1 | stable | Security fixes only | TBD |
| v1.8.0 | superseded | Upgrade to v1.8.1 | - |
| v1.7.0 | stable | Security fixes only | TBD |
| v1.6.0 | stable | Security fixes only | TBD |
| v1.5.1 | stable | Security fixes only | TBD |
| v1.5.0 | stable | Security fixes only | TBD |
| v1.4.1 | stable | Security fixes only | TBD |
| v1.4.0 | stable | Security fixes only | TBD |
| v1.3.1 | stable | Security fixes only | TBD |
| v1.3 | stable | Security fixes only | TBD |
| v1.2 | stable | Security fixes only | TBD |
| v1.1 | stable | Security fixes only | TBD |
| v1.0 | stable | Security fixes only | TBD |

- **Full Support**: New features, bug fixes, and security updates
- **Security Fixes Only**: Critical security patches only
- **End of Life**: No further updates

---

## Migration from v1.11.0 to v1.12.0

No pack becomes invalid, but check packs with compositions:

1. **Object `input`.** If a key matches a variable the prompt declares, its value now goes in the template, not the user message. Rename one of them to keep it in the user message.
2. **`tools` on `agent` steps.** A step now gets every tool it lists, even one its prompt does not list. A step with no list gets its prompt's tools. Remove a tool from the list, or use `tools: []`, to withhold it.
3. **`{{input}}`.** Replace it with declared variables, or remove it where the input is the user message.

**Runtimes that execute compositions** should run exit gates and `team` steps, or reject a composition that uses one at load time. The tool prefix `team__` is reserved: a pack may not define such a tool alongside a `team` step.

See [How a step uses its prompt](./schema-guide#how-a-step-uses-its-prompt-v1120) and [RFC-0023](/docs/rfcs/step-prompt-binding).

## Migration from v1.10.0 to v1.11.0

**No migration required for packs.** You may replace a fan-out unrolled into a fixed `parallel` with a `foreach`, and fold a pipeline split across workflow states to wait for approval into one composition.

**Runtimes that execute compositions** should check that they:

1. Merge in position order, with `append` giving one element per output and `replace` taking the last position.
2. Execute `foreach`, `await_event` and `timeout`, or reject packs that use them at load time.
3. Reject `durable: true` at load time unless runs survive restarts.
4. Meet run guarantees G1 to G4, and let a step wait on a held call or refuse the call.

See [Run guarantees](./schema-guide#run-guarantees-v1110), [RFC-0018](/docs/rfcs/foreach) and [RFC-0019](/docs/rfcs/durable-compositions).

## Migration from v1.9.0 to v1.10.0

**No migration required.** The deprecated fields stay valid through v1.x, and a v1.9.x pack is a valid v1.10.0 pack. Tooling may warn on them. On a runtime that implements RFC 0020, a pack runs to the runtime's limit rather than its own `max_rounds`, which may be higher.

To clear the warnings:

1. Delete `engine.budget`, `tool_policy.max_rounds` and `tool_policy.max_tool_calls_per_turn`.
2. Where `termination` held only `max_steps`, delete `termination`. Otherwise delete `max_steps`.
3. Where `retry` held only `max_attempts`, use `retry: {}`.
4. Move the numbers to runtime configuration. Test tools such as PromptArena keep theirs in scenario configuration.

See [Resource limits are runtime policy](./schema-guide#resource-limits-are-runtime-policy-v1100) and [RFC-0020](/docs/rfcs/runtime-resource-policy).

## Migration from v1.8.1 to v1.9.0

**No migration required.** `provider` is optional, its absence means `default`, and a v1.8.x pack is a valid v1.9.0 pack that behaves identically.

To route calls to different providers:

1. Declare each provider under `requires.providers` with a `key` and `role` (unchanged since v1.5.1).
2. Set `provider: <key>` on the prompts that should use it. Workflow states and agent members follow their prompt.
3. Optionally set `provider` on a composition `prompt` or `agent` step to override its prompt for that step only.
4. Bind each key in the host runtime. A runtime that does not yet support provider references runs every call on the primary model; the pack stays valid.

See [Provider references](./schema-guide#provider-references-v190) and [RFC-0017](/docs/rfcs/provider-references).

## Migration from v1.8.0 to v1.8.1

**No migration required.** Only the `reviews[].cadence` pattern changed, and it accepts the same values. If your validator is written in Go, or any other RE2-based engine, v1.8.1 is the first v1.8 schema it can load.

## Migration from v1.7.0 to v1.8.0

**No migration required.** Every addition is optional, and a v1.7.x pack is a valid v1.8.0 pack that behaves identically. The one schema change that is not an addition is a widening: a composition step whose `kind` is `vendor.kind` used to fail validation and now passes.

To adopt the new fields, follow the order they deliver value in:

1. **Use well-known prefixes in the fields you already declare** — `operator_role: dpv:DataController` instead of a free string. Free strings stay valid indefinitely; there is no cutover.
2. **Add `obligations` and `reviews`** where a regulated reader asks for them. Give each validator an `id` that a control will name. A half-filled `obligations` block is worse than none, because the reference rules make every control resolve.
3. **Add `independent_of`** to reviewing agents once your runtime enforces it.

If your runtime previously continued into the destination state after a transition, read the clarified `control` note in [Turn Control](./structure#turn-control-v17) before honouring the default.

## Migration from v1.6.0 to v1.7.0

**No migration required to remain valid.** `control` is optional, and `fail_on_violation` stays schema-valid for the whole v1.x series. A v1.6.x pack is a valid v1.7.0 pack.

There is one behavior change to be aware of, and it affects a specific population:

- **Packs using `fail_on_violation: false`.** That validator now enforces. If you were relying on it to observe without blocking, move the rule to `evals` and assert on the score in your test scenarios before upgrading a runtime that implements RFC 0015. Scan your packs for the literal `fail_on_violation: false` to find them.
- **Packs using `fail_on_violation: true`, or omitting it.** Nothing changes. Delete the line when convenient.

To adopt `control`, look for states that always transition again immediately — routing states and processing steps in a loop — and mark them `control: "agent"`. States you had collapsed into one to avoid dead user turns can be split back apart, which restores state-level assertions on the intermediate steps.

## Migration from v1.5.1 to v1.6.0

**No migration required.** Every field added in v1.6.0 is optional and additive; a v1.5.x pack is a valid v1.6.0 pack and behaves identically.

To adopt governance declarations, add what you can state truthfully and leave the rest out — an omitted field means *undeclared*, which is a different claim from a default.

```yaml
metadata:
  governance:
    intended_purpose: >
      Answers cardholder questions about settled transactions.
    autonomy_level: acts_with_approval
    accountable_owner: payments-risk
    approved_environments: [staging, production]

tools:
  issue_refund:
    description: Issue a refund against a settled transaction
    action_scope:
      effect: external
      reversibility: compensable
```

A sensible order of adoption, each step useful on its own:

1. **`action_scope` on tools that obviously warrant it** — anything `external` or `irreversible`. Immediately useful for policy and telemetry, independent of any governance block.
2. **`intended_purpose`, `foreseeable_misuse`, `autonomy_level`** — useful for registries and listings before any compliance consumer exists.
3. **`accountable_owner` and `approved_environments`** — the point at which admission control becomes possible.
4. **The legal classifications** (`operator_role`, `risk_classification`, `intended_deployment_contexts`, `capabilities`), moved to vocabulary terms where a term exists. Free strings stay valid indefinitely.

Nothing in v1.6.0 changes how a pack executes. A runtime that ignores both blocks runs the pack identically.

---

## Migration from v1.5.0 to v1.5.1

v1.5.1 is **fully backward compatible** with v1.5.0. No breaking changes — provider requirements are purely additive and advisory.

### Upgrade Steps

1. **Update schema version** in your PromptPack:
 ```json
 {
 "$schema": "https://promptpack.org/schema/v1.5.1/promptpack.schema.json",
 "version": "1.5.1"
 }
 ```

2. **(Optional) Declare the providers your pack needs** so deployers can check coverage and bind them:
 ```json
 {
 "requires": {
 "providers": [
 "default",
 { "key": "embeddings", "role": "embedding", "capabilities": { "embedding_dimensions": 1536 } },
 { "key": "judge", "role": "llm", "required": false, "description": "Optional eval judge." }
 ]
 }
 }
 ```

3. **Test and validate** — v1.5.0 packs continue to work without changes.

### New Features You Can Use

- Add a top-level `requires.providers` array listing the logical model providers the pack needs
- Use string shorthand (a bare key → required `llm`) or full `ProviderRequirement` objects with `key`, `role`, `required`, `description`, and `capabilities`
- Reserve `default` for the primary LLM; distinguish multiple same-role models by `key`
- Attach advisory `capabilities` (`modalities`, `min_context_tokens`, `tool_use`, `structured_output`, `embedding_dimensions`) for automatic matching, plus namespaced custom keys

See [RFC-0012: Provider Requirements](/docs/rfcs/provider-requirements) for the full design.

---

## Migration from v1.4.1 to v1.5.0

v1.5.0 is **fully backward compatible** with v1.4.1. No breaking changes — composition is purely additive. Existing packs (including every v1.4.x workflow, agent-loop, and agent definition) are unaffected; no migration is required.

### Upgrade Steps

1. **Update schema version** in your PromptPack:
 ```json
 {
 "$schema": "https://promptpack.org/schema/v1.5.0/promptpack.schema.json",
 "version": "1.5.0"
 }
 ```

2. **(Optional) Add a composition** for a procedural flow. Define a one-state terminal workflow whose state is in composition mode, and a `compositions` entry with the step graph:
 ```json
 {
 "workflow": {
 "version": 1,
 "entry": "main",
 "states": {
 "main": { "orchestration": "composition", "composition": "analyze_document", "terminal": true }
 }
 },
 "compositions": {
 "analyze_document": {
 "version": 1,
 "steps": [
 { "id": "classify", "kind": "prompt", "prompt_task": "doc_classifier", "input": "${input.text}" },
 {
 "id": "route", "kind": "branch",
 "predicate": { "path": "${classify.output.type}", "op": "equals", "value": "research_paper" },
 "then": "extract_paper", "else": "extract_general"
 },
 { "id": "extract_paper", "kind": "prompt", "prompt_task": "research_paper_extractor", "input": "${input.text}" },
 { "id": "extract_general", "kind": "prompt", "prompt_task": "general_doc_extractor", "input": "${input.text}" }
 ]
 }
 }
 }
 ```

3. **Test and validate** — v1.4.1 packs continue to work without changes.

### New Features You Can Use

- Set `orchestration: composition` on a `WorkflowState` and point its `composition` field at a `compositions` entry
- Build step graphs from `prompt`, `agent`, `tool`, `branch`, and `parallel` steps
- Gate flow with a constrained predicate language (compare ops, `exists`, `all_of`/`any_of`/`not`) — no expressions
- Fan out with `parallel` (≥2 branches) and merge with an `append` / `replace` / `barrier` reducer
- Wire steps together with `${input.X}` and `${stepId.output.X}` bindings
- Attach `retry` and `eval` modifiers to any step
- Omit `prompt_task` on composition-mode states (it stays required everywhere else)

See [RFC-0010: Workflow Composition](/docs/rfcs/workflow-composition) for the full design.

---

## Migration from v1.4.0 to v1.4.1

v1.4.1 is **fully backward compatible** with v1.4.0. No breaking changes.

### Upgrade Steps

1. **Update schema version** in your PromptPack:
 ```json
 {
 "$schema": "https://promptpack.org/schema/v1.4.1/promptpack.schema.json",
 "version": "1.4.1"
 }
 ```

2. **(Optional) Back an agent with a workflow state** — point an agent member at a state in your single `workflow`, so invoking it runs that state's transitions/loop instead of a single prompt:
 ```json
 {
 "agents": {
 "entry": "triage",
 "members": {
 "triage": { "state": "triage", "tags": ["triage"] },
 "analyst": { "tags": ["analysis"] }
 }
 }
 }
 ```

3. **Test and validate** — v1.4.0 packs continue to work without changes

### New Features You Can Use

- Add `state` to an `agents.members` entry to back that agent with a `workflow.states` state
- Expose stateful, looping specialist behavior as an A2A agent (the workflow drives it)
- Agents without `state` are unchanged — single-prompt agents as before

See [RFC-0011: Workflow States as Agents](/docs/rfcs/workflow-states-as-agents) for the full design.

---

## Migration from v1.3.1 to v1.4

v1.4 is **fully backward compatible** with v1.3.1. No breaking changes.

### Upgrade Steps

1. **Update schema version** in your PromptPack:
 ```json
 {
 "$schema": "https://promptpack.org/schema/v1.4.0/promptpack.schema.json",
 "version": "1.4.0"
 }
 ```

2. **(Optional) Add agent-loop guardrails** to workflow states:
 ```json
 {
 "workflow": {
 "entry": "plan",
 "states": {
 "plan": { "prompt_task": "plan", "on_event": { "PlanReady": "implement" } },
 "implement": {
 "prompt_task": "implement",
 "max_visits": 5,
 "on_max_visits": "review",
 "artifacts": {
 "commit_sha": { "type": "text/plain", "description": "Latest generated commit" },
 "test_report": { "type": "application/json", "description": "Test runner summary" }
 },
 "on_event": { "CodeReady": "test" }
 },
 "test": { "prompt_task": "test", "on_event": { "TestsFailed": "implement", "TestsPassed": "done" } },
 "review": { "prompt_task": "review", "terminal": true },
 "done": { "prompt_task": "review", "terminal": true }
 },
 "engine": {
 "budget": { "max_total_visits": 50, "max_tool_calls": 200, "max_wall_time_sec": 600 }
 }
 }
 }
 ```

3. **Test and validate** — v1.3.1 packs continue to work without changes

### New Features You Can Use

- Mark workflow exit points with `terminal: true`
- Cap individual loops with per-state `max_visits` plus optional `on_max_visits` redirect
- Flow structured results across visits with named `artifacts` slots (`replace` or `append`)
- Reference artifacts from prompt templates as `{{artifacts.<name>}}`
- Add a global `engine.budget` for total visits, tool calls, and wall time
- Get replayable execution traces for free — artifacts are captured at every transition

See [RFC-0009: Agent Loop Extension](/docs/rfcs/agent-loops) for the full design.

---

## Migration from v1.3 to v1.3.1

v1.3.1 is **fully backward compatible** with v1.3. No breaking changes.

### Upgrade Steps

1. **Update schema version** in your PromptPack:
 ```json
 {
 "$schema": "https://promptpack.org/schema/v1.3.1/promptpack.schema.json",
 "version": "1.3.1"
 }
 ```

2. **(Optional) Add skills** for progressive-disclosure knowledge loading:
 ```json
 {
 "skills": [
 "./skills/billing",
 { "path": "./skills/compliance", "preload": true },
 {
 "name": "escalation-protocol",
 "description": "Steps for escalating unresolved issues",
 "instructions": "When an issue cannot be resolved:\n1. Collect details\n2. Create ticket\n3. Set expectations"
 }
 ]
 }
 ```

3. **(Optional) Add skills to workflow states** for context-scoped filtering:
 ```json
 {
 "workflow": {
 "states": {
 "billing_state": {
 "prompt_task": "billing",
 "on_event": { "resolved": "closing" },
 "skills": "./skills/billing"
 },
 "closing": {
 "prompt_task": "closing",
 "on_event": {},
 "skills": "none"
 }
 }
 }
 }
 ```

4. **Test and validate** - v1.3 packs continue to work without changes

### New Features You Can Use

- Add `skills` array at pack level to declare knowledge sources
- Use string paths, `SkillPathSource` objects, or `InlineSkill` objects
- Set `preload: true` on `SkillPathSource` for eager loading
- Add `skills` field to `WorkflowState` to scope which skills are available per state
- Use `"none"` to disable skills in specific workflow states

See [RFC-0008: Skills Extension](/docs/rfcs/skills-extension) for details.

---

## Migration from v1.2 to v1.3

v1.3 is **fully backward compatible** with v1.2. No breaking changes.

### Upgrade Steps

1. **Update schema version** in your PromptPack:
 ```json
 {
 "$schema": "https://promptpack.org/schema/v1.3/promptpack.schema.json",
 "version": "1.3.0"
 }
 ```

2. **(Optional) Add workflow** to orchestrate transitions between prompts:
 ```json
 {
 "workflow": {
 "version": 1,
 "entry": "triage",
 "states": {
 "triage": {
 "prompt_task": "triage",
 "on_event": { "billing": "billing_support", "technical": "tech_support" }
 }
 }
 }
 }
 ```

3. **(Optional) Add agents** for A2A protocol interoperability:
 ```json
 {
 "agents": {
 "entry": "triage",
 "members": {
 "triage": {
 "description": "Routes requests to specialists",
 "tags": ["router"]
 }
 }
 }
 }
 ```

4. **Test and validate** - v1.2 packs continue to work without changes

### New Features You Can Use

- Add `workflow` object to define state-machine orchestration over prompts
- Each state references a prompt key and declares event-driven transitions
- Control context persistence per state (`transient` or `persistent`)
- Choose orchestration mode per state (`internal`, `external`, `hybrid`)
- Add `agents` object to publish A2A Agent Cards for each prompt
- Define discovery tags and supported MIME types per agent

See [RFC-0005: Workflow Extension](/docs/rfcs/workflow-extension) and [RFC-0007: Agents Extension](/docs/rfcs/agents-extension) for details.

---

## Migration from v1.1 to v1.2

v1.2 is **fully backward compatible** with v1.1. No breaking changes.

### Upgrade Steps

1. **Update schema version** in your PromptPack:
 ```json
 {
 "$schema": "https://promptpack.org/schema/v1.2/promptpack.schema.json",
 "version": "1.2.0"
 }
 ```

2. **(Optional) Add evals** at the pack level or prompt level:
 ```json
 {
 "evals": [
 {
 "id": "json_format",
 "type": "json_valid",
 "trigger": "every_turn",
 "metric": {
 "name": "promptpack_json_valid",
 "type": "boolean"
 }
 }
 ]
 }
 ```

3. **Test and validate** - v1.1 packs continue to work without changes

### New Features You Can Use

- Add `evals` array at pack level for cross-cutting quality checks
- Add `evals` array at prompt level for prompt-specific checks
- Prompt-level evals override pack-level evals by `id`
- Attach Prometheus-style `metric` declarations to evals
- Use `trigger` to control when evals fire (`every_turn`, `on_session_complete`, `sample_turns`, `sample_sessions`)

See [RFC-0006: Evals Extension](/docs/rfcs/evals-extension) for details.

---

## Migration from v1.0 to v1.1

v1.1 is **fully backward compatible** with v1.0. No breaking changes.

### Upgrade Steps

1. **Update schema version** in your PromptPack:
 ```json
 {
 "$schema": "https://promptpack.org/schema/v1.1/promptpack.schema.json",
 "version": "1.1.0"
 }
 ```

2. **(Optional) Add multimodal support**:
 ```json
 {
 "prompts": {
 "my-prompt": {
 "media": {
 "enabled": true,
 "supported_types": ["image"]
 }
 }
 }
 }
 ```

3. **Test and validate** - v1.0 packs continue to work without changes

### New Features You Can Use

- Add `media` field to prompts for multimodal content
- Use `image`, `audio`, `video`, `document` media types
- Define custom media types with `GenericMediaTypeConfig`

See [RFC-0004: Multimodal Support](/docs/rfcs/multimodal-support) for details.

---

## Choosing a Version

### Use v1.10.0 if:
- Building new PromptPacks
- Want spend limits set by the operator in runtime configuration, with a portable `budget_exhausted` report when a loop hits one
- Want different prompts or composition steps to run on different providers — a classifier, a cheap model, the primary model — without naming a vendor in the pack
- Want to declare the model providers a pack needs to run (`requires.providers`) for coverage checks, auto-binding, and test/deploy parity
- Need procedural, Function-style flows expressed as declarative step graphs (composition)
- Want classify → branch → extract or parallel fan-out → synthesize pipelines in the spec
- Want to expose a stateful/looping behavior as an A2A agent (back an agent with a workflow state)
- Building autonomous agents with iterative loops (plan/implement/test patterns)
- Need terminal states, visit guards, or artifacts
- Need progressive-disclosure knowledge loading (skills)
- Need workflow orchestration between prompts
- Want A2A protocol interoperability for multi-agent systems
- Want latest features

### Stay on v1.4.1 if:
- Existing packs work fine
- Your flows are conversational/event-driven and don't need procedural step graphs
- Prefer maximum stability

**Recommendation:** Use v1.12.0 for all new projects. It defines how composition steps use their prompts and adds exit gates and teams, on top of v1.11 `foreach` and durable compositions, v1.10 runtime resource policy, v1.9 provider references, v1.8 governance obligations, recurring reviews and independence requirements, v1.7.0 workflow state `control`, v1.6.0 governance declarations, v1.5.x provider requirements and workflow composition, and the full v1.4 workflow, agent-loop, and agent model. Note the [deprecations](#deprecations).

---

## Version History

| Version | Release Date | Highlights |
|---------|--------------|------------|
| v1.12.0 | Dec 2026 | How a composition step uses its prompt: object `input` fills declared variables, and an `agent` step's `tools` list replaces its prompt's. Exit gates (`termination.gate`) and the `team` step |
| v1.11.0 | Dec 2026 | `foreach` steps, normative merge order, and durable compositions: `await_event`, `timeout`, `durable` |
| v1.10.0 | Dec 2026 | Resource limits are runtime policy: spend-cap fields deprecated, `budget_exhausted` runtime rules, optional `agent` `termination` |
| v1.9.0 | Oct 2026 | Provider references: `provider` on prompts and composition `prompt`/`agent` steps |
| v1.8.1 | Oct 2026 | `reviews[].cadence` pattern made RE2-compatible (Go validators can load the schema) |
| v1.8.0 | Oct 2026 | Governance `obligations`, `reviews` and `independent_of`; policy-annotation `extensions`; vendor step kinds |
| v1.7.0 | Aug 2026 | Workflow state `control`; `Validator.fail_on_violation` deprecated |
| v1.6.0 | Aug 2026 | Governance declarations: `metadata.governance` and per-tool `action_scope` |
| v1.5.1 | Jun 2026 | Provider requirements: optional `requires.providers` block declaring a pack's model-provider needs |
| v1.5.0 | Jun 2026 | Workflow composition: `composition` orchestration mode + step-graph `compositions` |
| v1.4.1 | Jun 2026 | Workflow states as agents (`AgentDef.state`) |
| v1.4.0 | Apr 2026 | Agent loops: terminal states, visit guards, artifacts, engine budgets |
| v1.3.1 | Feb 2026 | Skills: progressive-disclosure knowledge loading |
| v1.3 | Feb 2026 | Workflow orchestration, A2A agent definitions |
| v1.2 | Feb 2026 | Evals extension: pack/prompt-level evals, Prometheus metrics |
| v1.1 | Nov 2024 | Multimodal support, extensible media types |
| v1.0 | Oct 2024 | Initial release: core schema, YAML format, templates |

See [Changelog](https://github.com/altairalabs/promptpack-spec/blob/main/CHANGELOG.md) for complete version history.
