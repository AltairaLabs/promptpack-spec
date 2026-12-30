---
title: "Specification Overview"
sidebar:
  order: 2
---

<span class="ppVersionBadge ppVersionBadge--current">v1.12.0 · current</span>

PromptPack is a portable specification for packaging AI agent behavior into reusable, testable bundles. Think of it as a "container format" for AI applications—similar to how Docker containers package software, PromptPacks package everything an agent needs to run: prompts, tools, workflows, guardrails, and evals.

:::note[Version Information]
This documentation covers **v1.12.0** of the PromptPack specification. **v1.12.0** defines how a composition step uses its prompt (RFC 0023): an object `input` fills the prompt's declared variables, and an `agent` step's own `tools` list replaces its prompt's. It also adds exit gates (RFC 0021): a tool check, such as passing tests, that must succeed before an `agent` step ends, and the `team` step (RFC 0022), which gives a goal to several agents that share a board. **v1.11.0** extended compositions: `foreach` fans out over a list (RFC 0018), and `await_event`, `timeout` and `durable: true` let a run wait for people, take another path when nobody answers, and survive restarts (RFC 0019). Reducers now merge in a fixed order on every runtime. **v1.10.0** made **resource limits runtime policy** (RFC 0020): the pack fields that cap spend — `engine.budget`, `tool_policy.max_rounds`, `tool_policy.max_tool_calls_per_turn`, `termination.max_steps` and `retry.max_attempts` — are deprecated, and runtimes must bound every loop and report a stop at a limit as `budget_exhausted`. `termination` is now optional on `agent` steps. **v1.9.0** added **provider references** (RFC 0017): a prompt, or a composition `prompt` or `agent` step, may name the provider requirement that runs it with `provider`. One pack can send classification to a fast typed classifier, templated replies to a cheap model, and keep the primary model for open-ended work — while the host still decides which concrete provider stands behind each key. **v1.8.0** extended governance (RFC 0016) with obligations, recurring reviews and independence requirements; **v1.8.1** made its `reviews[].cadence` pattern loadable by Go's regex engine.
Looking for previous versions? [View v1.11.0 docs →](./v1.11.0/overview) | [Version History →](./versions)
:::

## Why PromptPacks?

### The Challenge

Production AI agents involve more than a single prompt. You need:

- **Specialized prompts** for different scenarios or workflow stages
- **External tools** the agent can call (databases, APIs, calculators)
- **Workflows** that coordinate multi-step or iterative behavior
- **Shared resources** like reusable fragments and configuration
- **Safety guardrails** to constrain output
- **Version management** to track changes and ensure compatibility
- **Testing** to validate behavior across providers and models

Without a standard format, AI applications fragment, become hard to maintain, and lock in to a single framework or provider.

### The Solution

A PromptPack is a **single JSON file** that contains everything needed to run an AI agent. Here's an autonomous coding agent expressed as a pack — a `plan → implement → test → review` loop with bounded retries:

```json
{
 "id": "code-agent",
 "name": "Code Generation Agent",
 "version": "1.0.0",
 "prompts": {
 "plan": { /* break a task into steps */ },
 "implement": { /* write code for the current step */ },
 "test": { /* run and interpret tests */ },
 "review": { /* summarize what's left if the loop is exhausted */ }
 },
 "workflow": {
 "entry": "plan",
 "states": {
 "plan": { "prompt_task": "plan", "on_event": { "PlanReady": "implement" } },
 "implement": {
 "prompt_task": "implement",
 "max_visits": 5,
 "on_max_visits": "review",
 "on_event": { "CodeReady": "test" }
 },
 "test": { "prompt_task": "test", "on_event": { "TestsFailed": "implement", "TestsPassed": "done" } },
 "done": { "prompt_task": "review", "terminal": true },
 "review": { "prompt_task": "review", "terminal": true }
 }
 },
 "tools": { /* shared external functions */ },
 "fragments": { /* reusable text components */ },
 "evals": [ /* automated quality checks (v1.2+) */ ],
 "agents": { /* A2A agent definitions (v1.3+) */ },
 "skills": [ /* progressive-disclosure knowledge (v1.3.1+) */ ],
 "compositions": { /* declarative step-graph compositions (v1.5+) */ },
 "requires": { /* model providers the pack needs to run (v1.5.1+) */ }
}
```

The same spec format expresses simpler shapes too — a single-prompt assistant, a multi-prompt router, or a multi-agent system — depending on which sections you populate.

## Core Capabilities

### Provider Requirements *(v1.5.1+)*

Declare the model providers a pack needs to run, runtime-agnostically. The optional top-level `requires.providers` block lists *logical* providers — each with a `key` (e.g. `default`, `embeddings`, `judge`), a `role` (`llm`, `embedding`, `tts`, …), an optional human `description`, and optional advisory `capabilities` (modalities, minimum context, tool-use, embedding dimensions). A pack states *what it needs*, never which concrete provider satisfies it — resolution stays the host runtime's job. Since v1.9.0, a prompt or composition step can name one of those keys with `provider` to say which requirement runs it. The block is optional and fully backward compatible; when present it's validated strictly, giving runtimes and deployers a contract for coverage checks, auto-binding, and test/deploy parity.

### Workflow Composition *(v1.5+)*

Express **procedural** flows declaratively. A workflow state can set `orchestration: composition` to hand its work to a named step graph in the new top-level `compositions` map — a directed, acyclic graph of typed steps: `prompt` (one-shot LLM call), `agent` (bounded LLM-tool loop), `tool` (deterministic call), `branch` (constrained predicate → then/else), `parallel` (fan-out + reduce), and, from v1.11.0, `foreach` (one inner step per list element) and `await_event` (wait for an external event), and, from v1.12.0, `team` (several agents working on one goal). Steps wire together with `${input.X}` and `${stepId.output.X}` bindings, conditionals use a constrained predicate language (no expression evaluation), and parallel blocks merge via `append`/`replace`/`barrier` reducers. A composition marked `durable: true` must survive runtime restarts. Compositions are reached only through a workflow state, so a purely procedural pack is just a one-state terminal workflow — the workflow state machine stays the universal orchestration primitive.

### Agent Loops *(v1.4+)*

Build iterative, self-correcting agents on top of the workflow state machine. Terminal states (`terminal: true`) mark exit points explicitly. Per-state visit limits (`max_visits` plus optional `on_max_visits` redirect) cap individual loops without killing the whole workflow. Named artifact slots flow structured metadata across visits. The runtime bounds every loop and reports a stop at its limit as `budget_exhausted`; the numbers are runtime policy, not pack fields (v1.10.0). Artifacts captured at every transition give you a complete, replayable execution trace — time-travel debugging for free.

### Workflows & Multi-Agent Orchestration *(v1.3+)*

Define state-machine workflows over prompts with event-driven transitions. Combine with A2A-compatible agent definitions to coordinate multi-agent systems — route between specialized prompts or agents based on events, with configurable persistence and orchestration modes.

### Multi-Prompt Architecture

Instead of one generic prompt trying to handle everything, PromptPacks let you create **specialized prompts** for specific tasks. A customer service pack might route between billing, technical support, and sales inquiries — each prompt optimized for its purpose while sharing tools and configuration.

### Skills *(v1.3.1+)*

Declare modular knowledge sources that agents load progressively on demand. Skills can be file paths, package references, or inline definitions — keeping system templates lean while giving agents deep domain expertise when needed. Workflow states can scope which skills are available in each context.

### Tool Integration

Define external tools once, reference them from any prompt in the pack. Whether it's looking up data, performing calculations, or calling external APIs, tools are reusable across all prompts and workflow states.

### Built-in Safety

Each prompt can have its own validators (guardrails) to block unsafe output inline. Define content filters, length limits, and custom validation rules that travel with the pack.

### Evals & Testability *(v1.2+)*

Ship quality policy alongside your prompts. Evals run asynchronously and produce scores via Prometheus metrics. Testing metadata tracks which models have been tested and how well they performed.

### Complete Packaging

Everything needed to run your agent — prompts, workflow, tools, fragments, evals, agents, skills — lives in one file. Deploy once, run anywhere.

### Reusability & Sharing

PromptPacks are portable. Build a pack once, then use it across different applications, teams, or organizations. Share best practices through standardized, tested packages.

## Real-World Use Cases

### Procedural Document Analysis *(v1.5+)*

A document-analysis pack runs as a one-state terminal workflow whose state is in `composition` mode: a `classify` prompt step routes via a `branch` to a type-specific extractor, or fans out metadata extraction across parallel `prompt`/`tool` steps and synthesizes the result with a bounded `agent` step. The flow is explicit and inspectable — no "remember to classify first" buried in a mega-prompt.

### Autonomous Agent Loops

A code-generation agent runs `plan → implement → test → review` with `implement` capped at 5 retries (redirecting to `review` if it loops), `test` bouncing back on failures, and a global ceiling of 50 transitions and 200 tool calls. Artifacts capture each generated commit and test report for replay and post-hoc review.

### Multi-Prompt Customer Service

A customer service pack includes specialized prompts for general support, sales inquiries, and technical troubleshooting, with shared fragments for company policies and escalation procedures — and validators that enforce PII handling on the billing path.

### Content Creation

A content generation pack contains a blog-writing prompt with SEO optimization tools, a social-media prompt with character-limit validators, and an email-marketing prompt with A/B testing tools — all sharing brand voice fragments.

### Educational Assistant

A tutoring pack pairs an adaptive-questioning prompt, an assessment prompt with grading rubrics, and a research prompt with citation tools — all anchored to curriculum fragments aligned with learning standards.

## Design Philosophy

PromptPacks follow a few principles:

**Modularity**: Each prompt handles one domain well rather than trying to do everything

**Composability**: Shared tools, fragments, and configuration reduce duplication

**Portability**: Works across different AI providers and runtime environments

**Versioning**: Track changes and maintain compatibility as your agents evolve

**Observability**: Built-in evals, validators, and testing metadata make behavior measurable

## Getting Started

The PromptPack format is designed to be both human-readable and machine-executable. Whether you're hand-crafting prompts or generating them programmatically, the JSON structure provides the flexibility and power needed for production agents.

Ready to dive deeper? Explore the [structure guide](./structure) to understand how packs are organized, or jump to [examples](./examples) to see complete, real-world PromptPacks in action.
