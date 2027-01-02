---
title: "RFC Index"
sidebar:
  order: 0
---

Request for Comments (RFCs) are how the PromptPack specification evolves. Each substantial change — a new entity type, a major capability, a breaking schema change — starts as an RFC, gets discussed in public, and lands in the spec when it's accepted and implemented.

For the process itself (lifecycle, template, criteria), see the [RFC Process](/docs/processes/rfc-process).

## Status

| Status | Meaning |
|--------|---------|
| Draft | Initial proposal under discussion |
| Review | Formal review period, seeking feedback |
| Accepted | Approved for implementation |
| Implemented | Merged into the specification |
| Deferred | Postponed to future consideration |
| Rejected | Not accepted (with reasoning in the RFC) |

## RFCs

<!-- RFC_TABLE_START -->
| # | Title | Status | Spec | Created | Updated |
|---|-------|--------|------|---------|---------|
| [RFC-0001](/docs/rfcs/core-schema) | Core PromptPack Schema | Implemented | v1.0 | 2025-10-01 | 2025-10-31 |
| [RFC-0002](/docs/rfcs/yaml-format) | YAML File Format | Implemented | v1.0 | 2025-10-05 | 2025-10-31 |
| [RFC-0003](/docs/rfcs/template-variables) | Template Variable System | Implemented | v1.0 | 2025-10-10 | 2025-10-31 |
| [RFC-0004](/docs/rfcs/multimodal-support) | Multimodal Content Support | Implemented | v1.1 | 2025-11-06 | 2025-11-15 |
| [RFC-0005](/docs/rfcs/workflow-extension) | PromptPack Workflow Specification Extension | Implemented | v1.3 | 2025-11-17 | 2025-11-17 |
| [RFC-0006](/docs/rfcs/evals-extension) | Evals Extension | Implemented | v1.2 | 2026-02-14 | 2026-02-14 |
| [RFC-0007](/docs/rfcs/agents-extension) | Agents Extension | Implemented | v1.3 | 2026-02-15 | 2026-02-15 |
| [RFC-0008](/docs/rfcs/skills-extension) | Skills Extension | Implemented | v1.3.1 | 2026-02-21 | 2026-02-21 |
| [RFC-0009](/docs/rfcs/agent-loops) | Agent Loop Extension | Implemented | v1.4 | 2026-03-26 | 2026-04-18 |
| [RFC-0010](/docs/rfcs/workflow-composition) | Workflow Composition Extension | Implemented | v1.5.0 | 2026-04-28 | 2026-12-30 |
| [RFC-0011](/docs/rfcs/workflow-states-as-agents) | Workflow States as Agents | Implemented | v1.4.1 | 2026-06-13 | 2026-06-13 |
| [RFC-0012](/docs/rfcs/provider-requirements) | Provider Requirements | Implemented | v1.5.1 | 2026-06-25 | 2026-06-25 |
| [RFC-0013](/docs/rfcs/governance-declarations) | Governance Declarations | Implemented | v1.6.0 | 2026-08-28 | 2026-08-31 |
| [RFC-0014](/docs/rfcs/workflow-state-control) | Workflow State Control | Implemented | v1.7.0 | 2026-08-31 | 2026-10-07 |
| [RFC-0015](/docs/rfcs/deprecate-fail-on-violation) | Deprecate `fail_on_violation` | Implemented | v1.7.0 | 2026-08-31 | 2026-08-31 |
| [RFC-0016](/docs/rfcs/governance-and-policy-annotation) | Governance Obligations, Vocabulary and Policy Annotation | Implemented | v1.8.0 | 2026-08-31 | 2026-10-07 |
| [RFC-0017](/docs/rfcs/provider-references) | Provider References | Implemented | v1.9.0 | 2026-10-07 | 2026-12-30 |
| [RFC-0018](/docs/rfcs/foreach) | `foreach` Composition Step | Implemented | v1.11.0 | 2026-11-29 | 2026-12-30 |
| [RFC-0019](/docs/rfcs/durable-compositions) | Durable Compositions | Implemented | v1.11.0 | 2026-11-29 | 2027-01-01 |
| [RFC-0020](/docs/rfcs/runtime-resource-policy) | Resource Limits Are Runtime Policy | Implemented | v1.10.0 | 2026-12-01 | 2026-12-02 |
| [RFC-0021](/docs/rfcs/agent-exit-gates) | Agent Step Exit Gates | Implemented | v1.12.0 | 2026-12-01 | 2027-01-01 |
| [RFC-0022](/docs/rfcs/team-step) | `team` Composition Step | Implemented | v1.12.0 | 2026-12-26 | 2027-01-01 |
| [RFC-0023](/docs/rfcs/step-prompt-binding) | How a Composition Step Uses Its Prompt | Implemented | v1.12.0 | 2026-12-29 | 2027-01-01 |
<!-- RFC_TABLE_END -->

## At a Glance

<!-- RFC_COUNTS_START -->
| | Count |
|---|---|
| Total RFCs | 23 |
| Implemented | 23 |
| Accepted | 0 |
| Draft | 0 |
| In Review | 0 |
| Rejected | 0 |
<!-- RFC_COUNTS_END -->

## Propose an RFC

Have an idea for the spec? Start here:

1. **Read** the [RFC Process](/docs/processes/rfc-process) for the lifecycle, template, and review criteria
2. **Discuss** the idea first in [GitHub Discussions](https://github.com/altairalabs/promptpack-spec/discussions) to gauge interest
3. **Draft** an RFC using the [proposal template](https://github.com/altairalabs/promptpack-spec/issues/new?template=rfc-proposal.md)
4. **Submit** a pull request against [altairalabs/promptpack-spec](https://github.com/altairalabs/promptpack-spec)

[Start your RFC →](https://github.com/altairalabs/promptpack-spec/issues/new?template=rfc-proposal.md)
