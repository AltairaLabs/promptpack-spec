---
title: "Architecture Patterns"
sidebar:
  order: 3
---

PromptPack has grown from a simple prompt-packaging format into a full-stack specification for conversational AI systems. This page explains how the major building blocks relate to each other and when to use each one.

## How the Pieces Fit Together

A PromptPack is organized in layers. Lower layers are simpler and more universal; higher layers are optional and compose on top of the lower ones.

| Layer | What it does | Since |
| --- | --- | --- |
| **Composition** | Declarative step graphs | v1.5 |
| **Agent Loops** | Bounded iteration + artifacts | v1.4 |
| **Skills** | Progressive knowledge loading | v1.3.1 |
| **Agents** | Inter-system discovery (A2A) | v1.3 |
| **Workflow** | Intra-pack state machine | v1.3 |
| **Evals** | Async quality measurement | v1.2 |
| **Validators** | Inline guardrails | v1.0 |
| **Tools & Fragments** | Shared resources | v1.0 |
| **Prompts** | Core behavior definitions | v1.0 |

Higher layers sit on top of lower ones — the table reads top-down from the most
recent and most specialised to the foundation.

**Prompts** define what the LLM does. **Tools & Fragments** provide shared resources that prompts reference. **Validators** add inline guardrails that block bad output. **Evals** add async quality measurement that scores and reports. **Workflow** orchestrates transitions between prompts via a state machine. **Agents** expose prompts as discoverable services via the A2A protocol. **Skills** provide progressive-disclosure knowledge that agents load on demand. **Agent Loops** layer terminal states, visit guards, and artifact slots onto the workflow so iterative, self-correcting patterns stay production-safe. **Composition** lets a workflow state run a declarative step graph (prompt / agent / tool / branch / parallel) instead of a single prompt, bringing procedural flows into the spec without leaving the workflow model.

Each layer is optional — a valid PromptPack only requires `id`, `name`, `version`, `template_engine`, and at least one prompt. You adopt higher layers only when you need them.

## Workflows vs Agents

These two v1.3 features solve different problems and can be used independently or together.

| Aspect | Workflow | Agents |
|--------|----------|--------|
| **Purpose** | Orchestrate transitions *within* a pack | Make prompts discoverable *across* systems |
| **Mechanism** | State machine with event-driven transitions | A2A Agent Cards with metadata and tags |
| **Scope** | Intra-pack (states reference prompt keys) | Inter-system (external services discover agents) |
| **Requires** | `workflow` top-level field | `agents` top-level field |
| **Entry point** | `workflow.entry` — first state in the machine | `agents.entry` — default agent for incoming requests |
| **Key benefit** | Automated routing without caller logic | Multi-agent discovery and interoperability |

### Decision Matrix

| Scenario | Use Workflow? | Use Agents? |
|----------|:---:|:---:|
| Single prompt, no routing needed | — | — |
| Multiple prompts, caller chooses which to invoke | — | — |
| Automated routing between prompts based on events | Yes | — |
| Prompts need to be discoverable by external systems | — | Yes |
| Automated routing *and* external discovery | Yes | Yes |
| Standalone agents communicating via A2A (no internal state machine) | — | Yes |

:::note
Workflow and agents are orthogonal. A prompt can participate in a workflow state *and* be an agent member simultaneously. The workflow manages intra-pack state; agents manage inter-system discovery.
:::

## Validators vs Evals

Both assess LLM output quality, but they operate at different points in the pipeline and serve different purposes.

| Aspect | Validators | Evals |
|--------|-----------|-------|
| **Runs when?** | Inline, every response | Async, on schedule or trigger |
| **Blocks output?** | Yes (when `fail_on_violation: true`) | No — scores and reports |
| **Scope** | Prompt-level only | Prompt-level or pack-level |
| **Type system** | Enum with `custom` escape hatch | Free string (runtimes define types) |
| **Metrics** | None | Prometheus-style metric declarations |
| **Version introduced** | v1.0 | v1.2 |

### Decision Matrix

| Scenario | Use Validators? | Use Evals? |
|----------|:---:|:---:|
| Block toxic or unsafe content before it reaches users | Yes | — |
| Monitor tone quality over time with dashboards | — | Yes |
| Enforce character limits on social media responses | Yes | — |
| Measure brand voice consistency across all prompts | — | Yes |
| PII detection that must never leak | Yes | — |
| Sample 10% of responses for LLM-judge quality scoring | — | Yes |
| Both block bad output *and* track quality trends | Yes | Yes |

:::note
Validators and evals are complementary, not competitive. Use validators for hard safety guardrails and evals for continuous quality monitoring. The same prompt engineer typically authors both.
:::

## Orchestration Patterns

The workflow state machine supports several common multi-prompt patterns. Choose based on your use case.

### Router + Specialists

A triage prompt classifies requests and routes to specialized prompts.

```mermaid
flowchart LR
    triage[triage] --> billing[billing]
    triage --> technical[technical]
    billing --> closing[closing]
    technical --> closing
```

**When to use**: Customer support, help desks, any system where incoming requests need classification before handling.

### Pipeline

Prompts execute in sequence, each processing the output of the previous one.

```mermaid
flowchart LR
    intake[intake] --> analyze[analyze] --> draft[draft] --> review[review]
```

**When to use**: Document processing, content generation pipelines, multi-step analysis.

### Agent Mesh

Multiple agents communicate via A2A without a central workflow. Each agent discovers and invokes others through tool references.

```mermaid
flowchart LR
    researcher[researcher] <--> fact_checker[fact_checker]
    fact_checker <--> writer[writer]
```

**When to use**: Loosely coupled agents that need to collaborate without rigid sequencing. Use the `agents` section *without* `workflow`.

### Hybrid

Combine workflow orchestration internally with agent discovery externally.

```mermaid
flowchart TB
    subgraph pack [pack workflow]
        direction LR
        triage[triage] --> specialist[specialist] --> closing[closing]
    end
    external[external systems] <-. A2A .-> pack
```

**When to use**: Systems that need both internal routing logic and external interoperability.

### Agent Loop *(v1.4+)*

The workflow visits a state repeatedly until it succeeds or hits a guardrail. A code-generation loop, a research-and-refine cycle, a generate-test-fix cycle.

```mermaid
flowchart LR
    plan[plan] --> implement[implement]
    implement --> test[test]
    test -- TestsFailed --> implement
    test -- TestsPassed --> done([done])
    implement -- on_max_visits --> review([review])
```

**When to use**: Self-correcting agents — codegen with test feedback, research crews that refine via critic feedback, drafting workflows where a reviewer sends edits back. Use `max_visits` + `on_max_visits` to bound each loop, declare `artifacts` to flow structured state across visits, and rely on the runtime's loop limits as the global runaway-loop safety net.

## Multimodal Integration

The `media` configuration (v1.1+) composes with all other features:

- **With Prompts**: Each prompt can declare its own `media` config — supported types, format restrictions, size limits, and multimodal examples with `parts` arrays
- **With Validators**: Validators run on the text output regardless of whether the input was multimodal
- **With Evals**: Evals can assess multimodal interactions (e.g., an LLM judge evaluating whether the response correctly interpreted an image)
- **With Workflow**: A workflow state can route to a prompt that accepts images, while another state routes to a text-only prompt
- **With Agents**: Agent input/output modes (`input_modes`, `output_modes`) declare which MIME types the agent supports, complementing the prompt-level `media` config

:::note
Multimodal and text-only prompts can coexist in the same pack. A pack might have an image-aware `product_lookup` prompt and a text-only `catalog_writer` prompt — the media config is per-prompt, not per-pack.
:::

## Skills Integration *(v1.3.1+)*

Skills provide progressive-disclosure knowledge loading — modular expertise that agents activate on demand rather than embedding everything in system templates.

### Skills vs Fragments

| Aspect | Fragments | Skills |
|--------|-----------|--------|
| **Resolved when?** | Compile time (template substitution) | Runtime (on demand) |
| **Content** | Static text strings | Instructions, knowledge, behavioral patterns |
| **Loading** | Always included in rendered template | Loaded progressively when relevant |
| **Scoping** | Referenced explicitly in templates | Available to all prompts, filterable per workflow state |
| **Version introduced** | v1.0 | v1.3.1 |

### When to Use Skills

| Scenario | Use Fragments? | Use Skills? |
|----------|:---:|:---:|
| Shared text like company intro or disclaimers | Yes | — |
| Domain expertise loaded on demand | — | Yes |
| Static template sections | Yes | — |
| Context-specific behavioral instructions | — | Yes |
| Small reusable text blocks | Yes | — |
| Large knowledge bases scoped per workflow state | — | Yes |

:::note
Fragments and skills are complementary. Use fragments for compile-time text substitution and skills for runtime knowledge loading. A pack can use both.
:::

## Agent Loops Integration *(v1.4+)*

Agent loops are not a new top-level section — they are four small fields layered onto the existing `workflow` block. They turn an unbounded state machine into a production-safe iterative agent.

### Agent Loops vs Plain Workflow

| Aspect | Plain Workflow (v1.3) | Workflow + Agent Loops (v1.4) |
|--------|----------------------|-------------------------------|
| **Termination** | Terminal = empty `on_event: {}` (implicit) | `terminal: true` (explicit) |
| **Loop bounds** | None — relies on event design to converge | Per-state `max_visits` + optional `on_max_visits` redirect |
| **Cross-visit state** | Conversation context only (persistent/transient) | Named `artifacts` slots (`replace`/`append`) — pointers, summaries, structured results |
| **Global safety net** | None | Runtime-enforced loop limits, reported as `budget_exhausted` (runtime policy since v1.10.0; `engine.budget` deprecated) |
| **Debugging** | Replay conversation log | Replay artifact transitions (time-travel debugging) |

### When to Reach for Agent Loop Fields

| Scenario | Use `terminal` | Use `max_visits` | Use `artifacts` |
|----------|:---:|:---:|:---:|
| Linear pipeline (intake → analyze → close) | Yes (mark exit states) | — | — |
| Code generation that loops with test feedback | Yes | Yes | Yes (commit_sha, test_report) |
| Research-and-critique cycle | Yes | Yes | Yes (draft, critique log) |
| Anything where a model could loop forever in production | Strongly recommend | Strongly recommend | Optional |

:::note[Backwards compatibility]
v1.3 packs are valid v1.4 packs unchanged. The new fields are opt-in. A state without `terminal`/`max_visits` behaves exactly as it did in v1.3.
:::

## Workflow Composition Integration *(v1.5+)*

Workflow remains the universal orchestration primitive: every pack flow is a workflow. v1.5 adds a fourth value to a state's existing `orchestration` dial — `composition` — that delegates the state's work to a declarative step graph in the top-level `compositions` map. This is about *how a single state is driven*, not a new top-level primitive.

### Procedural vs Conversational Orchestration

The `orchestration` value chooses the shape of a state's flow:

| Orchestration | Shape | Driven by | Use for |
|--------------|-------|-----------|---------|
| `internal` (default) | Conversational, event-driven | The agent (LLM) emits transitions | Turn-by-turn dialogue, agent loops with cycles |
| `external` | Conversational, event-driven | A system/caller emits transitions | Human-in-the-loop, system-controlled routing |
| `hybrid` | Conversational, event-driven | Both agent and system | Mixed control dialogue |
| `composition` *(v1.5)* | **Procedural**, step-graph | A declarative step graph | Document pipelines, data extraction, request → reason → commit, Function-mode packs |

`internal`/`external`/`hybrid` are peers in the "who emits the transitions" sense — they describe *event-driven dialogue*. `composition` is different in kind: it is not about who emits events but about replacing the per-state prompt with a directed, acyclic **step graph**. Selecting it hands the *entire* orchestration of that state to the composition; mixing it with the other modes on the same state is not meaningful.

### How Compositions Fit

| Pack flow | Encoded as |
|-----------|-----------|
| Conversational, turn-driven, possibly cyclic (agent loops with revision) | Multi-state workflow with `internal` states |
| Procedural request/response (intent → retrieval → reasoning → commit) | One-state terminal workflow with `orchestration: composition` |
| Mixed conversational + procedural (greet, then dispatch to procedural reasoning) | Multi-state workflow mixing `internal` and `composition` states |
| Inter-pack A2A delegation | `agents` (RFC 0007), orthogonal to the above |

### Mixing providers in one composition *(v1.9+)*

Steps in one composition need not share a model. A ticket-handling composition can classify the request on a fast typed classifier (a `prompt` step whose prompt names `provider: triage` and whose `output_schema` has only enumerated, bounded and boolean leaves), branch on the result, draft the routine reply on a cheap model (`provider: drafter`), and escalate the rest to an `agent` step on the primary model. The pack names keys, not vendors: a host that binds `triage` to an LLM with structured output runs the same composition unchanged.

### Choosing a fan-out: `parallel` or `foreach` *(v1.11.0+)*

Are the branches written in the pack, or derived from the input? Use `parallel` for a fixed set of different pieces of work, such as four extractors over one document. Use `foreach` for the same work over a list, such as one builder per service. For several pieces of work per element, make the `foreach` inner step a `parallel`. Both merge in a fixed order, so results never depend on scheduling.

### Choosing `agent` or `team` *(v1.12.0+)*

Start with one `agent` step. Use a [`team`](./schema-guide#teams-v1120) when the work splits, but how it splits only becomes clear along the way, such as finding a fault whose first clues decide where to look next. If the pieces are known in advance, `parallel` and `foreach` are cheaper and easier to test. A team can cost far more than one agent and do no better, so compare the two on the same total budget, and give the team a `gate`.

### Waiting for people *(v1.11.0+)*

A release pipeline builds each service, reviews the results, waits for a sign-off, then merges:

```mermaid
flowchart LR
  builds["builds<br/>(foreach)"] --> review["review<br/>(parallel)"]
  review --> approval["approval<br/>(await_event)"]
  approval --> merge["merge<br/>(agent)"]
```

The [full pack](./examples#durable-release-pipeline-v1110) sets `durable: true`, because the approval can outlast a deploy. There are two ways to get a person's approval:

| Use | When |
|-----|------|
| An `await_event` step | The approval is part of the pipeline, and later steps may read its payload, such as who approved |
| Host policy that holds a call | A rule about a kind of action, such as "every pull request needs sign-off". The pack can state that it expects this with `autonomy_level: acts_with_approval` |

To escalate when nobody answers, give the wait a `timeout`. It always names the step to run instead; a plain limit on how long a step may take or wait belongs in runtime configuration:

```yaml
- id: approval
  kind: await_event
  event: release_approved
  payload_schema: schemas/approval.json
  modifiers:
    timeout: { seconds: 86400, on_timeout: escalate }

- id: escalate                       # runs only if the timeout expires
  kind: tool
  tool: notify_escalation

- id: escalated_approval
  kind: await_event
  depends_on: [escalate]
  event: release_approved_escalated
  payload_schema: schemas/approval.json

- id: merge                          # runs after either path
  kind: agent
  prompt_task: merger
  depends_on: [approval, escalated_approval]
```

### Composition vs Agent Loop

Both express multi-step work, but at different layers and for different shapes:

| Aspect | Agent Loop (v1.4) | Composition (v1.5) |
|--------|-------------------|---------------------|
| **Layer** | Workflow state machine (cycles via `on_event` + `max_visits`) | A step graph inside one workflow state |
| **Flow shape** | Cyclic — revisit a state until success/guard | Acyclic — sequential, branch, static parallel, `foreach` over a list |
| **Control** | LLM/system emits events to transition | Declarative graph; conditionals via constrained predicates |
| **Best for** | Self-correcting loops (codegen + tests, critique cycles) | Procedural pipelines (classify → extract → synthesize) |

:::note[Backwards compatibility]
v1.4 packs are valid v1.5 packs unchanged. Composition is opt-in: a state only behaves differently when it explicitly sets `orchestration: composition`. `prompt_task` is now optional, but is still required for every non-composition state.
:::

## Feature Compatibility Matrix

| Feature | Version | Combines With |
|---------|---------|---------------|
| Prompts | v1.0 | Everything |
| Tools & Fragments | v1.0 | Prompts, Workflow, Agents |
| Validators | v1.0 | Prompts |
| Parameters | v1.0 | Prompts, Model Overrides |
| Tested Models | v1.0 | Prompts |
| Model Overrides | v1.0 | Prompts |
| Media (multimodal) | v1.1 | Prompts, Agents (MIME types) |
| Evals | v1.2 | Prompts (prompt-level), Pack (pack-level) |
| Workflow | v1.3 | Prompts (via `prompt_task`), Agents, Skills (state scoping), Agent Loops |
| Agents | v1.3 | Prompts (via `members`), Workflow |
| Skills | v1.3.1 | Workflow (state-scoped filtering), Agents |
| Agent Loops (`terminal`, `max_visits`, `artifacts`) | v1.4 | Workflow (extends `WorkflowState` and `WorkflowConfig.engine`) |
| Composition (`compositions`, `orchestration: composition`, `WorkflowState.composition`) | v1.5 | Workflow (a state delegates to a step graph), Prompts/Tools/Evals (step references) |
| Provider Requirements (`requires.providers`) | v1.5.1 | Tested Models (contract vs provenance) |
| Governance (`metadata.governance`, `Tool.action_scope`) | v1.6 | Agents (`AgentDef.governance` overrides per field), Tools |
| Turn Control (`WorkflowState.control`) | v1.7 | Workflow (orthogonal to `orchestration`), Agent Loops |
| Obligations, reviews, independence (`governance.obligations`, `reviews`, `independent_of`) | v1.8 | Validators (by `id`), Evals (by `id`), Agents |
| Policy annotation (`extensions` on decision points) | v1.8 | Prompts, Validators, Evals, Agents, Workflow, Composition |
| Provider references (`Prompt.provider`, `PromptStep.provider`, `AgentStep.provider`) | v1.9 | Provider Requirements (keys), Workflow and Agents (inherit via the prompt), Composition (per-step override) |
| Fan-out over a list (`foreach`) | v1.11 | Composition, Evals (on the merged output) |
| Durable compositions (`durable`, `await_event`, `timeout`) | v1.11 | Composition, Governance (`acts_with_approval`) |
| Step prompt binding (object `input` fills `variables`; `AgentStep.tools` replaces `Prompt.tools`) | v1.12 | Composition, Prompts (variables, tools, `tool_policy`) |
| Exit gates (`termination.gate`) | v1.12 | Composition, Tools |
| Teams (`team`) | v1.12 | Composition, Prompts (roles, variables, tools), Exit gates |

## Next Steps

- **Build your first workflow**: [How to Add a Workflow](/docs/guides/add-workflow)
- **Add a composition**: [How to Add a Composition](/docs/guides/add-composition)
- **Set up agents**: [How to Set Up Agents](/docs/guides/setup-agents)
- **Add skills**: [How to Add Skills](/docs/guides/add-skills)
- **Add quality monitoring**: [How to Add Evals](/docs/guides/add-evals)
- **See full examples**: [Real-World Examples](/docs/spec/examples)
- **Design rationale**: [RFC 0005: Workflow Extension](/docs/rfcs/workflow-extension) · [RFC 0007: Agents Extension](/docs/rfcs/agents-extension) · [RFC 0006: Evals Extension](/docs/rfcs/evals-extension) · [RFC 0009: Agent Loop Extension](/docs/rfcs/agent-loops) · [RFC 0010: Workflow Composition](/docs/rfcs/workflow-composition) · [RFC 0018: `foreach`](/docs/rfcs/foreach) · [RFC 0019: Durable Compositions](/docs/rfcs/durable-compositions)
