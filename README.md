# PromptPack Specification

[![Spec Version](https://img.shields.io/badge/Spec-v1.12.0-blue)](https://promptpack.org/docs/spec/overview)
[![Documentation](https://img.shields.io/badge/Documentation-promptpack.org-green)](https://promptpack.org)
[![GitHub Pages](https://github.com/altairalabs/promptpack-spec/actions/workflows/deploy.yml/badge.svg)](https://github.com/altairalabs/promptpack-spec/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

> **Stop scattering prompts across files, repos, and providers. Package them once, run them anywhere.**

Production AI systems need more than a single prompt — they need specialized prompts, shared tools, reusable fragments, safety guardrails, and version control. PromptPack is a JSON-based spec that bundles all of that into one portable file that works across providers.

**Want to use it, not just read about it?** [**PromptKit**](https://github.com/AltairaLabs/PromptKit) is the open-source reference toolkit — install it with `npm install -g @altairalabs/promptarena @altairalabs/packc` to test, validate, and run packs in production.

## Why PromptPack?

**The problem:** As AI applications grow, prompt management becomes a mess — dozens of prompts scattered across codebases, duplicated tool definitions, no versioning, no testing, and tight coupling to a single provider.

**The solution:** A single `.promptpack.json` file that contains:

- **Multiple specialized prompts** that outperform one-size-fits-all approaches
- **Shared tools and fragments** — define once, reuse everywhere
- **Multimodal support** — text, images, audio, and structured content in prompt templates
- **Evals** — automated quality checks with Prometheus metric export, shipped alongside your prompts
- **Workflows** — state-machine orchestration over prompts with event-driven transitions
- **Agents** — A2A-compatible agent definitions for multi-agent orchestration
- **Skills** — progressive-disclosure knowledge loading with file, package, and inline sources
- **Built-in testing metadata** to track model performance across providers
- **Portable format** that works with OpenAI, Anthropic, Google, and local models

## Quick Start

```json
{
  "$schema": "https://promptpack.org/schema/latest/promptpack.schema.json",
  "id": "customer-support",
  "name": "Customer Support Pack",
  "version": "1.0.0",
  "template_engine": {
    "version": "v1",
    "syntax": "{{variable}}"
  },
  "tools": {
    "lookup_order": {
      "name": "lookup_order",
      "description": "Look up a customer order by ID",
      "parameters": {
        "type": "object",
        "properties": {
          "order_id": { "type": "string" }
        },
        "required": ["order_id"]
      }
    }
  },
  "fragments": {
    "brand_voice": "Always respond in a friendly, professional tone. Use the customer's first name."
  },
  "prompts": {
    "support": {
      "id": "support",
      "name": "Customer Support",
      "version": "1.0.0",
      "system_template": "You are a {{role}} for {{company}}. {{fragments.brand_voice}}",
      "tools": ["lookup_order"],
      "variables": [
        { "name": "role", "type": "string", "required": true },
        { "name": "company", "type": "string", "required": true }
      ]
    }
  },
  "evals": [
    {
      "id": "tone-check",
      "type": "llm_judge",
      "trigger": "sample_turns",
      "sample_percentage": 10,
      "params": {
        "judge_prompt": "Rate the response tone 1-5 for professionalism.",
        "passing_score": 4
      },
      "metric": {
        "name": "promptpack_tone_score",
        "type": "gauge",
        "range": { "min": 1, "max": 5 }
      }
    }
  ]
}
```

**Learn more:** [Getting Started Guide](https://promptpack.org/docs/getting-started)

### Run a pack

Once you've authored a pack, install [PromptKit](https://github.com/AltairaLabs/PromptKit) and try it:

```bash
npm install -g @altairalabs/promptarena @altairalabs/packc

promptarena init my-project --template iot-maintenance-demo
cd my-project
promptarena run --scenario scenarios/hardware-faults.scenario.yaml
```

PromptKit is the reference toolkit — multi-provider testing, red-team scenarios, eval reporting, and SDK deployment.

## Key Features

- **Multi-Prompt Architecture** — Specialized prompts for different scenarios instead of one-size-fits-all
- **Complete Packaging** — Prompts, tools, fragments, evals, and config in a single JSON file
- **Evals & Metrics** — Declare automated quality checks (deterministic or LLM judge) with Prometheus metric export
- **Workflows** — State-machine orchestration with event-driven transitions between prompts, and per-state turn control (`control`) for transient routing and processing states
- **Agent Loops** — Iterative, self-correcting execution with terminal states, per-state visit guards, and artifact trails; the runtime bounds every loop
- **Agents** — A2A-compatible agent definitions for multi-agent discovery and orchestration
- **Skills** — Progressive-disclosure knowledge loading with workflow state scoping
- **Provider Requirements** — Declare the model providers a pack needs to run (`requires.providers`) for coverage checks, auto-binding, and test/deploy parity
- **Provider References** — Name which declared provider runs each prompt or composition step (`provider`), so classification, templated replies and open-ended reasoning each run on a suitable model
- **Fan-Out and Durable Compositions** — Run a step per list element (`foreach`), wait for people (`await_event`), take another path on a missed deadline (`timeout`), and require runs to survive restarts (`durable`)
- **Exit Gates and Teams** — Make an agent pass a check before it finishes (`gate`), or give a goal to several agents that share a board (`team`)
- **Governance Declarations** — Record what an agent is for, what it must not be used for, how far it acts without a human, who is accountable, and what each tool can affect (`metadata.governance`, `Tool.action_scope`) — plus the obligations those trigger, the controls that discharge them, recurring reviews, and independence requirements for reviewing agents
- **Multimodal Content** — Text, images, audio, and structured content in prompt templates
- **Portable & Provider-Agnostic** — Works across OpenAI, Anthropic, Google, and local models
- **Built-in Testing** — Testing metadata and quality assurance built into the spec
- **Tool Integration** — Define external tools once, reference them across all prompts
- **Template System** — Variable templating with reusable fragments for consistency

## Evals *(v1.2)*

PromptPack v1.2 lets you ship quality policy alongside your prompts. Evals are automated checks that run asynchronously and produce scores — unlike validators (guardrails) which block output inline.

```json
"evals": [
  {
    "id": "json_format",
    "type": "json_valid",
    "trigger": "every_turn",
    "metric": { "name": "promptpack_json_valid", "type": "boolean" }
  },
  {
    "id": "session-coverage",
    "type": "contains_any",
    "trigger": "on_session_complete",
    "params": { "patterns": ["Paris", "capital"] },
    "metric": { "name": "promptpack_session_coverage", "type": "boolean" }
  }
]
```

**Key concepts:**

| Feature | Description |
|---------|-------------|
| **Two scopes** | Pack-level evals apply to all prompts; prompt-level evals override by `id` |
| **Triggers** | `every_turn`, `on_session_complete`, `sample_turns`, `sample_sessions` |
| **Eval types** | Runtime-defined — deterministic (`contains`, `regex`, `json_valid`, `tools_called`) or `llm_judge` |
| **Prometheus metrics** | Each eval can declare a `metric` (gauge, counter, histogram, boolean) for monitoring |
| **Sampling** | `sample_turns`/`sample_sessions` with `sample_percentage` for cost-effective evaluation |

See [RFC-0006: Evals Extension](https://promptpack.org/docs/rfcs/evals-extension) for the full design.

## Workflows & Agents *(v1.3)*

PromptPack v1.3 adds two new top-level sections for orchestration:

**Workflows** define a state machine over your prompts — each state references a prompt key and declares event-driven transitions:

```json
"workflow": {
  "version": 1,
  "entry": "greeting",
  "states": {
    "greeting": {
      "prompt_task": "greet",
      "on_event": { "need_support": "triage", "bye": "closing" }
    },
    "triage": {
      "prompt_task": "support",
      "on_event": { "escalate": "human_handoff", "resolved": "closing" }
    }
  }
}
```

**Agents** map prompts to A2A-compatible agent definitions for multi-agent discovery and orchestration:

```json
"agents": {
  "entry": "router",
  "members": {
    "router":  { "tags": ["triage"], "description": "Routes requests to specialists" },
    "billing": { "tags": ["billing"], "input_modes": ["text/plain"] },
    "tech":    { "tags": ["technical"], "output_modes": ["text/plain", "application/json"] }
  }
}
```

See [RFC-0005: Workflow Extension](https://promptpack.org/docs/rfcs/workflow-extension) and [RFC-0007: Agents Extension](https://promptpack.org/docs/rfcs/agents-extension) for the full designs.

## Skills *(v1.3.1)*

PromptPack v1.3.1 adds progressive-disclosure knowledge loading. Skills are modular knowledge sources — file paths, package references, or inline definitions — that agents activate on demand:

```json
"skills": [
  "./skills/billing",
  { "path": "./skills/compliance", "preload": true },
  {
    "name": "escalation-protocol",
    "description": "Steps for escalating unresolved issues",
    "instructions": "When an issue cannot be resolved:\n1. Collect details\n2. Create ticket\n3. Set expectations"
  }
]
```

Workflow states can scope which skills are available per context:

```json
"states": {
  "billing_state": { "prompt_task": "billing", "on_event": {}, "skills": "./skills/billing" },
  "closing":       { "prompt_task": "closing",  "on_event": {}, "skills": "none" }
}
```

See [RFC-0008: Skills Extension](https://promptpack.org/docs/rfcs/skills-extension) for the full design.

## Agent Loops *(v1.4)*

PromptPack v1.4 extends the workflow state machine with the guardrails needed for safe, productive agent loops: terminal states, per-state visit limits, and lightweight artifact slots that flow across visits.

```json
"workflow": {
  "version": 1,
  "entry": "plan",
  "states": {
    "plan":      { "prompt_task": "plan",   "on_event": { "PlanReady": "implement" } },
    "implement": {
      "prompt_task": "implement",
      "max_visits": 5,
      "on_max_visits": "review",
      "artifacts": {
        "commit_sha":  { "type": "text/plain", "description": "Latest generated commit" },
        "test_report": { "type": "application/json", "description": "Test runner summary" }
      },
      "on_event": { "CodeReady": "test" }
    },
    "test":      {
      "prompt_task": "run_tests",
      "on_event":    { "TestsFailed": "implement", "TestsPassed": "done" }
    },
    "review":    { "prompt_task": "review", "terminal": true },
    "done":      { "prompt_task": "summarize", "terminal": true }
  }
}
```

**Key concepts:**

| Feature | Description |
|---------|-------------|
| **Terminal states** | `terminal: true` marks workflow exit points explicitly |
| **Loop guards** | Per-state `max_visits` + optional `on_max_visits` redirect — bounds individual loops without killing the whole workflow |
| **Artifacts** | Named slots (`replace`/`append`) carry pointers, summaries, and structured results across visits; available to prompts as `{{artifacts.<name>}}` |
| **Runtime bounds** | The runtime bounds every loop and reports a stop at a limit as `budget_exhausted`. The numbers are runtime policy; `engine.budget` is deprecated since v1.10.0 (RFC 0020) |
| **Time-travel debugging** | Artifacts are captured at every transition — runtimes get a complete, replayable execution trace for free |

See [RFC-0009: Agent Loop Extension](https://promptpack.org/docs/rfcs/agent-loops) for the full design.

## Provider Requirements *(v1.5.1)*

PromptPack v1.5.1 adds an optional top-level `requires.providers` block so a pack can declare, runtime-agnostically, the model providers it needs to run. A requirement states *what the pack needs* — never which concrete provider satisfies it — so each runtime resolves the logical keys to its own providers.

```json
"requires": {
  "providers": [
    "default",
    {
      "key": "embeddings",
      "role": "embedding",
      "description": "Embeds the knowledge base for retrieval.",
      "capabilities": { "embedding_dimensions": 1536 }
    },
    { "key": "judge", "role": "llm", "required": false, "description": "Optional eval judge." }
  ]
}
```

**Key concepts:**

| Feature | Description |
|---------|-------------|
| **Logical providers** | Each entry has a `key` (`default`, `embeddings`, `judge`, …) and a `role` (open set: `llm`, `embedding`, `tts`, `stt`, `image`, `inference`, …) |
| **String shorthand** | A bare key expands to a required `llm` requirement; `default` is reserved for the primary LLM |
| **Optional requirements** | `required: false` degrades a feature rather than blocking startup |
| **Advisory capabilities** | Open `capabilities` object — `modalities`, `min_context_tokens`, `tool_use`, `structured_output`, `embedding_dimensions`, plus namespaced custom keys — for automatic matching |
| **Coverage, binding, parity** | Deployers verify needed providers exist, resolve each key to a concrete provider, and warn when a resolved model diverges from `tested_models` |

See [RFC-0012: Provider Requirements](https://promptpack.org/docs/rfcs/provider-requirements) for the full design.

## Governance Declarations *(v1.6.0)*

A pack has always described **capability** in detail and **consequence** not at all. v1.6.0 adds two optional blocks so the governance facts live with the thing they describe, versioned alongside it.

```yaml
metadata:
  governance:
    intended_purpose: >
      Answers cardholder questions about settled transactions and raises
      disputes on the cardholder's explicit instruction.
    foreseeable_misuse:
      - Credit, pricing or eligibility decisioning
    autonomy_level: acts_with_approval
    accountable_owner: payments-risk
    approved_environments: [staging, production]
    requires_ai_disclosure: true

tools:
  issue_refund:
    description: Issue a refund against a settled transaction
    action_scope:
      effect: external
      reversibility: compensable
      data_classes: [dpv:FinancialData]
```

| Capability | What it gives you |
|---|---|
| **Purpose and misuse** | What the agent is built to do, and what its author considers out of bounds |
| **Autonomy level** | `suggests`, `acts_with_approval`, `acts_with_oversight` or `acts_autonomously` — a human gate before the fact, or a check after it |
| **Accountability** | The role or team answerable for the agent, and the declaring organisation's role |
| **Approved environments** | Where the pack has been cleared to run, so a runtime can refuse a staging-only pack in production |
| **Action scope** | Per tool: `effect`, `reversibility`, `data_classes` — so a policy can say "approve anything irreversible" instead of listing tool names that go stale |

Every field is optional and declarative: these describe the agent as designed, they do not configure or enforce anything. Absence means *undeclared* — an omitted `action_scope` does not mean `read`, and does not mean `reversible`.

See [RFC-0013: Governance Declarations](https://promptpack.org/docs/rfcs/governance-declarations) for the full design.

## Turn Control *(v1.7.0)*

Every workflow state yields to the user after a transition. That is right for interactive flows and wrong for **transient states** — decision points that only route, and processing steps in a loop that shouldn't stop to ask permission between rounds. v1.7.0 adds `control` to say which is which:

```yaml
workflow:
  version: 2
  entry: verifying
  states:
    verifying:
      prompt_task: verifying
      on_event: { AccountVerified: triage }
    triage:
      prompt_task: triage
      control: agent          # transient — route without asking
      on_event: { ServeBalance: resolution, EscalateToAgent: handoff }
    resolution:
      prompt_task: resolution
      terminal: true
```

A caller who says "I need my balance, my ID is ACC-12345" is verified, routed through `triage`, and answered in `resolution` — one user message, one reply, three states. `control` is orthogonal to `orchestration`: that one declares who *initiates* a transition, this one who holds the turn *after* one. Loops are bounded by the existing `max_visits` and `engine.budget`; no new limits.

v1.7.0 also carries the specification's first deprecation. `Validator.fail_on_violation` is ignored — validators always enforce — and is removed in v2.0.0. Use `enabled: false` to disable a validator, or declare an eval for observation without enforcement.

See [RFC-0014: Workflow State Control](https://promptpack.org/docs/rfcs/workflow-state-control) and [RFC-0015: Deprecate `fail_on_violation`](https://promptpack.org/docs/rfcs/deprecate-fail-on-violation) for the full designs.

## Obligations and Reviews *(v1.8.0)*

`capabilities` is a list of labels. v1.8.0 lets a pack say what each one obliges, which controls discharge it, and which duties recur:

```yaml
metadata:
  governance:
    capabilities: [dpv:AutomatedDecisionMaking]
    obligations:
      - id: art22-human-review
        obligation: legal-eu-gdpr:Article22
        controls:
          - field: autonomy_level             # declared
          - validator: decline-reasons-guard  # enforced in the response path
          - eval: decline-carries-reasons     # watched
          - external: Underwriter queue with four-hour SLA
    reviews:
      - id: quarterly-bias-test
        type: pp:BiasTesting
        cadence: P3M
        owner: fair-lending-team
        satisfies: [art22-human-review]
```

Every control except `external` must resolve against the pack, so an obligation can't be discharged by naming something that doesn't exist. Completion dates stay out of the pack — a date in a versioned artifact is stale by design — and runtimes key them by the review's `id`.

A reviewing agent can also declare `independent_of`: it must not share a model, provider, tools, prompts or `accountable_owner` with whatever produces its input. Naming `accountable_owner` is how a pack expresses segregation of duties, checked by the runtime across two packs rather than asserted by either.

v1.8.0 also publishes well-known vocabulary prefixes (mostly the W3C Data Privacy Vocabulary), adds an opaque `extensions` slot at every point where a runtime policy makes a decision, and lets composition steps use vendor-namespaced kinds (`omnia.judge`).

See [RFC-0016: Governance Obligations, Vocabulary and Policy Annotation](https://promptpack.org/docs/rfcs/governance-and-policy-annotation) and the [governance guide](https://promptpack.org/docs/guides/add-governance).

## Provider References *(v1.9.0)*

`requires.providers` says what a pack needs. v1.9.0 lets each prompt, and each composition `prompt` or `agent` step, say which of those needs runs it:

```yaml
requires:
  providers:
    - default
    - { key: triage,  role: inference, description: "Fast typed classifier." }
    - { key: drafter, role: llm,       description: "Cheap model for templated replies." }

prompts:
  classify_request: { id: classify_request, name: Classify, version: 1.0.0, provider: triage,
                      system_template: "Classify the customer's message." }
  refund_reply:     { id: refund_reply, name: Refund reply, version: 1.0.0, provider: drafter,
                      system_template: "Write a refund confirmation for the customer's message." }
  support_agent:    { id: support_agent, name: Support agent, version: 1.0.0,
                      system_template: "You are a support agent." }   # no provider → default
```

The pack names keys; the host still binds each one to a concrete provider. Workflow states and agent members inherit their prompt's `provider`, and a composition step can override it. A `prompt` step with an `output_schema` made only of choices, bounded numbers and booleans may be served by a classifier rather than an LLM. A runtime rejects the pack at load time if a referenced key is unbound or bound to a provider that cannot serve the call.

See [RFC-0017: Provider References](https://promptpack.org/docs/rfcs/provider-references).

## Resource Limits Are Runtime Policy *(v1.10.0)*

A cap like `max_rounds: 5` says how much one deployment will spend, not how the agent behaves, and the pack author can't know the right number. v1.10.0 deprecates the pack fields that cap spend: `engine.budget` (`WorkflowBudget`), `tool_policy.max_rounds`, `tool_policy.max_tool_calls_per_turn`, `termination.max_steps` and `retry.max_attempts`. They stay valid through v1.x and are removed in v2.0.0.

In their place, runtimes MUST bound every loop and report a stop at a limit as `budget_exhausted`. The operator sets the numbers in runtime configuration.

```yaml
- id: build
  kind: agent
  prompt_task: coder          # tools: write_file, run_tests, submit
  termination: { tool_called: submit }
  modifiers:
    retry: {}                 # retryable; attempt count is runtime policy
```

`termination` is now optional on `agent` steps: without it, the step ends when the model answers with no tool calls. Limits that carry authored behavior — `max_visits` with `on_max_visits`, `max_tokens`, media limits — are unchanged.

See [RFC-0020: Resource Limits Are Runtime Policy](https://promptpack.org/docs/rfcs/runtime-resource-policy).

## Fan-Out and Durable Compositions *(v1.11.0)*

Compositions can now fan out over a list, wait for a person and survive a restart:

```yaml
compositions:
  release:
    version: 1
    durable: true                      # must survive runtime restarts
    steps:
      - id: builds
        kind: foreach                  # one builder per service
        items: "${input.services}"
        as: service
        key: "${service.name}"
        step: { kind: agent, prompt_task: builder, input: "${service}" }
        reduce: { strategy: append, into: reports }
      - id: approval
        kind: await_event              # wait for sign-off
        event: release_approved
        payload_schema: schemas/approval.json
```

Results merge in item order, never completion order, and that rule now covers `parallel` too. A runtime that cannot honour `durable: true` MUST reject the pack at load time.

See [RFC-0018: `foreach` Composition Step](https://promptpack.org/docs/rfcs/foreach) and [RFC-0019: Durable Compositions](https://promptpack.org/docs/rfcs/durable-compositions).

## Step Inputs and Tools *(v1.12.0)*

v1.12.0 defines how a composition step uses the prompt it names. An `input` written as an object fills the variables that prompt declares, and an `agent` step's own `tools` list decides which tools it gets:

```yaml
- id: merge
  kind: agent
  prompt_task: merger                          # declares the variable: approver
  tools: [open_pr]                             # exactly these; no list means merger's tools
  input:
    approver: "${approval.output.approver}"    # fills {{approver}}
    verdicts: "${review.output.verdicts}"      # not declared: sent in the user message
```

A string `input` is always the user message.

See [RFC-0023: How a Composition Step Uses Its Prompt](https://promptpack.org/docs/rfcs/step-prompt-binding).

## Exit Gates *(v1.12.0)*

An `agent` step normally ends when the model says it is done. An exit gate makes the runtime check first:

```yaml
- id: build
  kind: agent
  prompt_task: coder                # replies with { workdir, summary }
  output_schema: schemas/change.json
  termination:
    gate:
      tool: run_tests
      args: { workdir: "${candidate.workdir}" }
      pass: { path: "${gate.output.failed}", op: equals, value: 0 }
```

If the check fails, the tool's output goes back to the model and the loop continues, within the runtime's limits.

See [RFC-0021: Agent Step Exit Gates](https://promptpack.org/docs/rfcs/agent-exit-gates).

## Teams *(v1.12.0)*

A `team` step gives a goal to several agents, which split the work through a shared board of facts, findings and tasks:

```yaml
- id: find_cause
  kind: team
  goal: "${input.incident}"
  roles: [investigator, database_specialist]
  start: [investigator]              # the lead: adds members, proposes the result
  output_schema: schemas/cause.json
  gate:
    tool: reproduce_fault
    args: { steps: "${candidate.reproduction}" }
    pass: { path: "${gate.output.reproduced}", op: equals, value: true }
```

Only team members can use the board, a post never grants a tool, and later steps see only the output.

See [RFC-0022: `team` Composition Step](https://promptpack.org/docs/rfcs/team-step).

## Documentation

- [Specification](https://promptpack.org/docs/spec/overview) — Complete PromptPack spec
- [Examples](https://promptpack.org/docs/spec/examples) — Real-world usage examples
- [Schema Reference](https://promptpack.org/docs/spec/schema-reference) — Field-by-field documentation
- [File Format](https://promptpack.org/docs/spec/file-format) — YAML structure guide

### JSON Schema

- **Latest:** [`https://promptpack.org/schema/latest/promptpack.schema.json`](https://promptpack.org/schema/latest/promptpack.schema.json)
- **Versioned:** `https://promptpack.org/schema/v1.12.0/promptpack.schema.json`

## Ecosystem

| Component | Status | Links |
|-----------|--------|-------|
| **Core Specification** | v1.12.0 Stable | [Spec](https://promptpack.org/docs/spec/overview) |
| **PromptKit** | Stable | [CLI, validation, SDK](https://promptpack.org/docs/ecosystem/promptkit-runtime) |
| **PromptArena** | Stable | [Multi-provider testing, CI/CD](https://promptpack.org/docs/ecosystem/arena-testing) |
| **LangChain.js** | Available | [`@promptpack/langchain`](https://github.com/AltairaLabs/promptpack-langchainjs) |
| **LangChain Python** | Available | [`promptpack-python`](https://github.com/AltairaLabs/promptpack-python) |
| **JSON Schema** | Available | [Auto-versioned schema](https://promptpack.org/schema/latest/promptpack.schema.json) |
| **Documentation** | Live | [promptpack.org](https://promptpack.org) |

## Governance

PromptPack follows an open governance model. See our [Governance Model](./GOVERNANCE.md), [RFC Process](https://promptpack.org/docs/processes/rfc-process), and [RFC Index](https://promptpack.org/docs/processes/rfc-index).

## Contributing

We welcome contributions! Here's how to get involved:

1. Read the [Contributing Guide](./CONTRIBUTING.md) and [Code of Conduct](./CODE_OF_CONDUCT.md)
2. Join [GitHub Discussions](https://github.com/altairalabs/promptpack-spec/discussions)
3. Report issues using our [issue templates](.github/ISSUE_TEMPLATE/)
4. Propose specification changes via the [RFC process](https://promptpack.org/docs/processes/rfc-process)

Look for issues labeled `good first issue` to get started.

## Community

- **Website:** [promptpack.org](https://promptpack.org)
- **Discussions:** [GitHub Discussions](https://github.com/altairalabs/promptpack-spec/discussions)
- **Issues:** [Issue Tracker](https://github.com/altairalabs/promptpack-spec/issues)
- **Contact:** [conduct@altairalabs.ai](mailto:conduct@altairalabs.ai)

## License

This project is licensed under the [MIT License](./LICENSE).

---

**Built by [AltairaLabs](https://altairalabs.ai) for the conversational AI community.**
