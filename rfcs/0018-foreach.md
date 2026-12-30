# RFC 0018: `foreach` Composition Step

- **Status:** Implemented
- **Author(s):** Charlie Holland
- **Created:** 2026-11-29
- **Updated:** 2026-12-30
- **Discussion:** [RFC Comments](https://github.com/AltairaLabs/promptpack-spec/discussions/categories/rfc-comments)
- **Related Issues:** TBD

## Summary

Add a `foreach` step kind to compositions ([RFC 0010](./0010-workflow-composition.md)). A `foreach` resolves a list at run time, runs one inner step once per element, and merges the outputs with a declared reducer. Iterations are independent, so a runtime may run them concurrently or one at a time; the merged result is the same either way, because this RFC makes merge order normative: **item order, never completion order**. The same rule is extended to `parallel`, where it becomes branch order. Each iteration gets a stable identity, `<id>[<key>]` or `<id>[<index>]`, which [RFC 0019](./0019-durable-compositions.md) builds on.

## Motivation

RFC 0010 gave compositions one kind of fan-out: `parallel`, whose branches are written out in the pack. That covers "extract four kinds of metadata from one document". It does not cover the case where the number of branches depends on the input:

- A build pipeline that runs a builder agent once per service in a release, where the release names anywhere from one to thirty services.
- An extraction pipeline that classifies each document in a batch.
- A review step that runs once per changed file in a diff.

Today an author has three options, and none of them is good:

- **Unroll by hand.** Write a `parallel` with as many branches as the largest expected input, and have each branch cope with a missing item. This breaks as soon as the input grows, and `parallel` requires at least two branches, so a one-item input is awkward.
- **Push the loop into one step.** Give a single `agent` step the whole list and a termination predicate. The loop is now inside a model's context window, its iterations are not separately traced or retried, and nothing guarantees one result per item.
- **Move the loop to the workflow layer.** Cycle a workflow state with `on_event` and `max_visits` ([RFC 0009](./0009-agent-loops.md)). This serialises the work and hides a data-parallel shape behind event semantics.

RFC 0010 anticipated this. Its Future Considerations list `foreach` / `map` / `while` and say iteration "warrants a dedicated RFC". This is that RFC, scoped to `foreach` only.

There is a second, smaller problem this RFC fixes while it is in the area. RFC 0010 leaves the order in which reducers merge outputs to the runtime. For `barrier`, which builds a map, that does not matter. For `append` and `replace` it does: two conformant runtimes running the same pack on the same input can return different results, depending on which branch happened to finish first. A pack tested on one runtime and deployed on another should not change its answer because of scheduling. With `foreach` the gap gets wider, since the number of concurrent iterations is no longer fixed by the pack. So the order rule is stated once, here, for both step kinds.

### Goals

- Let a composition fan out over a list whose length is known only at run time.
- Keep iterations independent, so a runtime is free to choose how many run at once.
- Make the merged result independent of completion order, for both `foreach` and `parallel`.
- Give every iteration a stable identity that a trace, an eval, or a later durability RFC can refer to.
- Reuse the existing step, reducer, and modifier shapes rather than define parallel ones.
- Remain fully backward compatible for packs.

### Non-Goals

- **`map` and `while`.** `map` (a model decides how to decompose the work) and `while` (repeat until a predicate holds) both make the graph's shape depend on model output. They are listed in RFC 0010's Future Considerations and stay there.
- **Nested `foreach`.** A `foreach` whose inner step is, or contains, another `foreach`. See [Unresolved Questions](#unresolved-questions).
- **Concurrency limits.** How many iterations run at once is a runtime and host decision, like every other scheduling choice in RFC 0010. A runtime-specific hint can go in the composition's `engine` block.
- **Ordered or dependent iterations.** If iteration *n* needs the output of iteration *n − 1*, the work is not a `foreach`.
- **Durability.** What happens to a fan-out across a runtime restart is [RFC 0019](./0019-durable-compositions.md)'s concern. This RFC defines only the identity that RFC relies on.

## Detailed Design

### Core Concept

A `foreach` step has four parts:

1. **A list.** `items` is a reference, such as `${input.services}`, resolved once when the step starts.
2. **A binding.** `as` names the current element, which the inner step reads as `${<as>}` or `${<as>.field}`.
3. **An inner step.** `step` is one step of any kind except `branch` and `foreach`. It runs once per element.
4. **A reducer.** `reduce` merges the per-item outputs into the `foreach` step's output, as it does for `parallel`.

```yaml
- id: builds
  kind: foreach
  items: "${input.services}"
  as: service
  key: "${service.name}"
  max_items: 32
  step:
    kind: agent
    prompt_task: builder
    input: "${service}"
    output_schema: build_report
  reduce: { strategy: append, into: reports }
```

A later step reads the merged result as `${builds.output.reports}`, which is the same `${<stepId>.output.<into>}` form RFC 0010 uses for `parallel`.

### Why a New Step Kind

`foreach` could have been a field on `parallel`, for example `parallel.over`. It is a separate kind because the two have different shapes. `parallel` has a static, named list of heterogeneous branches with `minItems: 2`, and each branch has its own `id`. `foreach` has one homogeneous step and a list of any length, including zero and one. A `parallel` with an `over` field would need to relax `minItems`, make `branches` mutually exclusive with `over`, and drop the per-branch `id`. That is a second step kind sharing a name with the first. See [Alternative 1](#alternative-1-a-field-on-parallel).

### Fields

| Field | Required | Meaning |
|---|---|---|
| `items` | Yes | A reference of the form `${...}` that resolves to a JSON array: the composition input, or the output of a step that completes before this one. |
| `as` | Yes | The binding name for the current element. Visible to the inner step and to `key`, and nowhere else. |
| `key` | No | A reference, evaluated per element, that gives the element a stable identity. Must resolve to a non-empty string. |
| `max_items` | No | A static upper bound on the list's length. |
| `step` | Yes | The inner step. Same shape as a composition step, without `id` or `depends_on`. |
| `reduce` | Yes | A `Reducer` (RFC 0010): `strategy` and `into`. |

`foreach` also takes the fields every step takes: `id`, `description`, `depends_on`, and `modifiers`.

#### The inner step has no `id`

The inner step does not carry an `id`. Its identity is derived from the enclosing `foreach` and the element (see [Iteration Identity](#iteration-identity)), so an `id` would restate something the runtime already knows, and there is nothing outside the `foreach` that could refer to it: later steps read the reducer's output, not an individual iteration. It does not carry `depends_on` either, because it has no siblings to depend on.

If the inner step is a `parallel`, its branches do carry `id`s, as they always do. Those IDs remain unique across the whole composition, as RFC 0010 requires, and they are scoped to the iteration: a step outside the `foreach` cannot reference them.

#### Allowed inner step kinds

| Inner kind | Allowed | Why |
|---|---|---|
| `prompt`, `agent`, `tool` | Yes | The common case. |
| `parallel` | Yes | Several pieces of work per element, such as build and test. |
| Vendor kinds (`vendor.kind`) | Yes | Same portability caveat as anywhere else. |
| `await_event` | Yes, from RFC 0019 | One wait per element, such as one approval per service. |
| `branch` | No | A `branch` selects among sibling steps by ID. An inner step has no siblings, so there is nothing for it to select. |
| `foreach` | No | Nested iteration is out of scope for this RFC. This also applies to a `foreach` inside a `parallel` that is itself the inner step. |

### Execution Semantics

The rules below are normative. Everything they do not cover, including the scheduling strategy, the degree of concurrency, and whether an in-flight iteration is cancelled when a sibling fails, remains runtime-defined, as in RFC 0010.

1. **Resolution.** When the `foreach` step starts, the runtime resolves `items` once. If it does not resolve to an array, the step fails. The list is not re-read afterwards.
2. **Bound check.** If `max_items` is set and the list is longer, the step fails before any iteration starts.
3. **Keys.** If `key` is set, the runtime evaluates it for every element before any iteration starts. If any key does not resolve to a non-empty string, or if two elements have the same key, the step fails before any iteration starts.
4. **Independence.** Each iteration sees the same scope: the composition input, the outputs of steps that completed before the `foreach` started, and its own `as` binding. No iteration can read another's output. A runtime MAY run iterations concurrently, one at a time, or in any mix, and MAY start them in any order.
5. **Failure.** If an iteration fails, after any retries its inner step's `retry` modifier allows, the `foreach` step fails and produces no output. After an iteration has failed, the runtime MUST NOT start any iteration of the same `foreach` that has not already started. Whether iterations already running are cancelled or allowed to finish is runtime-defined.
6. **Merge.** When every iteration has succeeded, the runtime merges their outputs with the reducer, in item order (see [Merge Order](#merge-order)), and places the result on the `foreach` step's output under `reduce.into`.
7. **Empty list.** An empty list is not an error. No iteration runs, the reducer produces its empty value (below), and the step succeeds.

#### Modifiers

- Modifiers on the **inner step** apply to each iteration. `retry` on the inner step retries that iteration only.
- Modifiers on the **`foreach` step** apply to the step as a whole. `eval` attaches to the merged output. `retry` is not allowed on the `foreach` step itself: retrying a whole fan-out because one element failed would rerun every element that succeeded. Put `retry` on the inner step instead.

### Merge Order

This section amends RFC 0010's reducer definitions, which currently leave order unspecified. It applies to both `parallel` and `foreach`.

Every output being merged has a **position**:

- for `parallel`, the index of its branch in `branches[]`;
- for `foreach`, the index of its element in the resolved `items` list.

A runtime MUST merge in position order. The merged value MUST NOT depend on the order in which branches or iterations completed, started, or were retried. A runtime that runs everything concurrently and a runtime that runs everything sequentially MUST produce the same merged value from the same outputs.

The v1 reducers are defined precisely as follows. Where this tightens RFC 0010's one-line descriptions, the tighter wording governs.

| Strategy | Result | Empty value (`foreach` over `[]`) |
|---|---|---|
| `append` | An array with one element per output, in position order. An output that is itself an array is one element; it is not spliced in. | `[]` |
| `replace` | The output at the last position. | `null` |
| `barrier` | An object mapping each output's name to the output. For `parallel` the name is the branch `id`; for `foreach` it is the element's `key`. | `{}` |

Two consequences are worth stating:

- **`barrier` on a `foreach` requires `key`.** Without a key there is no name to map an output to. Index-named maps (`{"0": ..., "1": ...}`) were considered and rejected: they are an array with extra steps, and `append` already provides the array.
- **`append` no longer "extends lists".** RFC 0010 described `append` as "extend lists", which could be read as flattening array-valued outputs. The reference runtime has always produced one element per output, and flattening would make the length of the result depend on what each iteration happened to return. The definition above makes the reference behaviour normative.

JSON objects are unordered, so `barrier`'s result carries no order. A runtime that serialises it SHOULD emit entries in position order, for readable traces; a consumer MUST NOT depend on it.

### Iteration Identity

Every iteration has an identity that is the same however and whenever it runs:

- `<id>[<key>]` when `key` is set, for example `builds[api]`;
- `<id>[<index>]` otherwise, with a zero-based index into the resolved list, for example `builds[0]`.

A step inside a `parallel` inner step adds its branch ID: `builds[api].test`.

Identity is a tuple of the `foreach` step's ID and the key or index; the bracketed form is its canonical written form, used in traces, test fixtures, and error messages. Because keys are unique within a `foreach` (rule 3), identities are unique within a composition run.

Identity depends only on the composition definition and the resolved list. It never depends on the order in which iterations are scheduled or complete, and it never includes a counter assigned at run time.

**Choosing between key and index.** Within one run, the resolved list does not change, so an index is already stable for that run. A key is worth adding when the identity must mean something outside the run: a trace a person reads, an eval result attributed to an element, an event addressed to one iteration (RFC 0019), or a `barrier` map. Authors SHOULD set `key` whenever elements have a natural identifier.

### Schema Changes

#### New Definition: `ForeachStep`

```json
{
  "ForeachStep": {
    "description": "Step kind 'foreach': runs one inner step once per element of a list resolved at run time, and merges the outputs in item order with a declared reducer (RFC 0018).",
    "properties": {
      "kind": { "const": "foreach" },
      "items": {
        "type": "string",
        "pattern": "^\\$\\{[^}]+\\}$",
        "description": "Reference to the list to iterate, e.g. '${input.services}'. Resolved once when the step starts; must resolve to an array."
      },
      "as": {
        "type": "string",
        "pattern": "^[a-zA-Z_][a-zA-Z0-9_]*$",
        "description": "Name the inner step uses to read the current element, as '${<as>}' or '${<as>.field}'. Scoped to the inner step and to 'key'."
      },
      "key": {
        "type": "string",
        "pattern": "^\\$\\{[^}]+\\}$",
        "description": "Optional reference, evaluated per element, giving a stable identity, e.g. '${service.name}'. Must resolve to a non-empty string, unique within the list. The iteration's identity is '<id>[<key>]'; without a key it is '<id>[<index>]'."
      },
      "max_items": {
        "type": "integer",
        "minimum": 1,
        "description": "Optional static upper bound on the list's length. A longer list fails the step before any iteration starts."
      },
      "step": {
        "$ref": "#/$defs/ForeachInnerStep"
      },
      "reduce": {
        "$ref": "#/$defs/Reducer"
      }
    },
    "required": ["kind", "items", "as", "step", "reduce"]
  }
}
```

#### New Definition: `ForeachInnerStep`

The inner step reuses the existing step shapes. It is defined separately from `Step` because `Step` requires `id`, and because the schema can then exclude `branch` and `foreach` structurally.

```json
{
  "ForeachInnerStep": {
    "type": "object",
    "description": "The step a foreach runs once per element (RFC 0018). Same shape as a composition step, without 'id' or 'depends_on': its identity is derived from the enclosing foreach and the element. May not be a 'branch' or a 'foreach'.",
    "required": ["kind"],
    "properties": {
      "kind": { "type": "string" },
      "description": { "type": "string" },
      "modifiers": { "$ref": "#/$defs/StepModifiers" }
    },
    "not": {
      "anyOf": [
        { "required": ["id"] },
        { "required": ["depends_on"] }
      ]
    },
    "oneOf": [
      { "$ref": "#/$defs/PromptStep" },
      { "$ref": "#/$defs/AgentStep" },
      { "$ref": "#/$defs/ToolStep" },
      { "$ref": "#/$defs/ParallelStep" },
      { "$ref": "#/$defs/ExtensionStep" }
    ]
  }
}
```

RFC 0019 adds `AwaitEventStep` to this `oneOf`.

#### Amendments to Existing Definitions

- **`Step.oneOf`** gains `{ "$ref": "#/$defs/ForeachStep" }`. `ExtensionStep`'s pattern requires a namespace dot, so `foreach` matches exactly one branch.
- **`Step.kind` description** adds `'foreach'` to the conventional values.
- **`Reducer.strategy` description** becomes: "v1 conventional values: 'append' (an array of the outputs, one element each), 'replace' (the output at the last position), 'barrier' (an object mapping branch id, or foreach key, to output). Outputs are merged in position order (branch order for parallel, item order for foreach), never completion order (RFC 0018)."
- **`Reducer.into` description** mentions `foreach` alongside `parallel`.
- **`StepInput` description** adds that, inside a `foreach` inner step, references may also start with the `as` binding.

No existing field becomes required, and no existing valid pack becomes invalid.

### Specification Impact

- `docs/spec/schema-guide.md`: a `foreach` section with the field table, the execution rules and the reducer table; the existing reducer table is updated to the precise definitions and the order rule.
- `docs/spec/structure.md`: the composition step tables gain `foreach`.
- `docs/spec/architecture-patterns.md`: fan-out over input, and when to use `parallel` versus `foreach`.
- RFC 0010 gets a Revision History line recording the merge-order amendment and noting that `foreach` has moved out of its Future Considerations.

### Validation Rules

Static rules. JSON Schema covers 1 to 3; validators enforce the rest, as they do RFC 0010's reference rules.

1. `items` and `key` MUST be single `${...}` references.
2. The inner step MUST NOT have `id` or `depends_on`, and MUST NOT be a `branch` or a `foreach`.
3. `max_items`, when present, MUST be a positive integer.
4. No `foreach` may appear anywhere inside another `foreach`'s inner step, including as a branch of a `parallel` inner step.
5. `as` MUST NOT equal `input` or the ID of any step in the composition, including `parallel` branches at any depth.
6. A reference that starts with an `as` binding MUST appear only inside that `foreach`'s inner step or its `key`.
7. `key`, when present, MUST start with the `foreach`'s `as` binding. A key that does not depend on the element cannot be unique.
8. `items` MUST NOT reference the `foreach`'s own `as` binding, its own output, or the output of any step that does not complete before it.
9. A reference from outside a `foreach` to a step ID inside its inner step (a `parallel` branch) is invalid. Only `${<foreach-id>.output.<into>}` is visible outside.
10. `reduce.strategy: barrier` on a `foreach` requires `key`.
11. `modifiers.retry` MUST NOT be set on a `foreach` step itself.

Run-time failures, each of which fails the step before any iteration starts:

- `items` does not resolve to an array.
- The list has more than `max_items` elements.
- A key does not resolve to a non-empty string, or two keys are equal.

### Runtime Support Levels

The levels follow RFC 0010.

- **Level 0 (ignore).** A runtime that does not execute compositions is unaffected.
- **Level 1 (validate).** Enforce the static validation rules above.
- **Level 2 (execute).** Execute `foreach` with the execution semantics above, and merge both `parallel` and `foreach` outputs in position order with the reducer definitions above.

A runtime that executes compositions but does not implement `foreach` MUST reject a composition containing one at load time. It MUST NOT skip the step or treat it as a no-op: a skipped fan-out produces a well-formed but wrong result that nothing downstream can detect.

The merge-order rule applies to every Level 2 runtime from the spec version that ships this RFC, whether or not it implements `foreach`.

## Examples

> YAML shown for readability (per [RFC 0002](./0002-yaml-format.md)). Equally valid as JSON.

### Example 1: One Agent per Service

Build every service in a release, then review the reports. The release names between one and thirty-two services.

```yaml
workflow:
  version: 1
  entry: release
  states:
    release:
      orchestration: composition
      composition: build_release
      terminal: true

compositions:
  build_release:
    version: 1
    input_schema: schemas/release.json        # { services: [{ name, repo, ... }] }
    output_schema: schemas/release-review.json
    steps:
      - id: builds
        kind: foreach
        items: "${input.services}"
        as: service
        key: "${service.name}"
        max_items: 32
        step:
          kind: agent
          prompt_task: builder
          input: "${service}"
          tools: [repo_checkout, build_run]
          output_schema: schemas/build-report.json
          modifiers:
            retry: {}
        reduce: { strategy: append, into: reports }

      - id: review
        kind: agent
        prompt_task: reviewer
        input: "${builds.output.reports}"
```

With `services: [{name: api}, {name: web}, {name: db}]`, the iterations are `builds[api]`, `builds[web]` and `builds[db]`. However they are scheduled, `${builds.output.reports}` is `[report(api), report(web), report(db)]`.

### Example 2: Keyed Results with `barrier`

Classify each document in a batch and return a map from document ID to label.

```yaml
- id: classify_all
  kind: foreach
  items: "${input.documents}"
  as: doc
  key: "${doc.id}"
  step:
    kind: prompt
    prompt_task: doc_classifier
    input: "${doc.text}"
    output_schema: schemas/label.json
  reduce: { strategy: barrier, into: labels }
```

`${classify_all.output.labels}` is `{ "d-17": {...}, "d-42": {...} }`. Without `key`, this composition is invalid (rule 10).

### Example 3: Several Steps per Element

Build and test each service. The inner step is a `parallel`, whose branches keep their own IDs.

```yaml
- id: per_service
  kind: foreach
  items: "${input.services}"
  as: service
  key: "${service.name}"
  step:
    kind: parallel
    branches:
      - id: build
        kind: tool
        tool: build_run
        args: { repo: "${service.repo}" }
      - id: test
        kind: tool
        tool: test_run
        args: { repo: "${service.repo}" }
    reduce: { strategy: barrier, into: results }
  reduce: { strategy: append, into: services }
```

Each element's output is `{ results: { build: ..., test: ... } }`, and `${per_service.output.services}` is the list of those, in item order. The branch identities are `per_service[api].build`, `per_service[api].test`, and so on.

### Example 4: Empty Input

With `services: []`, Example 1's `builds` step runs no iterations and succeeds with `reports: []`. The `review` step runs with an empty list. A pack that wants to treat an empty release as an error says so with a `branch` before the `foreach`:

```yaml
- id: require_services
  kind: branch
  predicate: { path: "${input.services}", op: not_equals, value: [] }
  then: builds
```

## Drawbacks

- **A second fan-out kind.** Authors have to choose between `parallel` and `foreach`. The rule is short (are the branches written in the pack, or derived from the input?), but it is a choice.
- **Keys are strings only.** An element whose natural identifier is a number needs a string field, or relies on index identity. Allowing numbers would mean defining whether `3` and `"3"` are the same key.
- **No nested `foreach`.** Cross-product fan-out (every service × every region) needs an upstream step that builds the product as a flat list.
- **Stricter reducers.** A runtime that implemented `append` by splicing array outputs, or `replace` as last-to-finish, has to change. Packs are unaffected in the sense that every result the new rule produces was already a permitted result, but a pack whose tests were written against a splicing runtime would see different output.
- **No in-pack concurrency control.** A pack that calls a rate-limited service per element cannot say "two at a time" portably. It can say so in `engine`, for a runtime that reads it.
- **Failure leaves partial work.** A failing iteration fails the step, and iterations that already finished are discarded from the step's output. Their side effects, if any, are not undone. Durable mode (RFC 0019) records them; nothing in this RFC compensates for them.

## Alternatives

### Alternative 1: A field on `parallel`

Add `over` and `as` to `parallel`, making `branches` a template when `over` is set.

**Why not chosen:** It requires relaxing `parallel`'s `minItems: 2`, making `branches` mean two different things depending on another field, and dropping per-branch IDs in one mode only. Validators, docs and authors would all carry the two modes. Separate kinds with a shared reducer and a shared order rule give the same capability with simpler shapes. This is the one place the RFC departs from the usual "extend, don't compete" preference, and it does so because the extension would be a second kind in disguise.

### Alternative 2: Generalised iteration (`foreach`, `map`, `while`) in one RFC

Define all three iteration forms RFC 0010 reserved.

**Why not chosen:** `foreach` has a fixed shape once its list is resolved: the number of iterations is known before any runs, and identity follows from the list. `map` and `while` make the shape depend on model output during the run, which raises questions (bounds, identity of an iteration that did not exist at the start, termination) with no current use case to settle them. Bundling them would delay the part that is ready.

### Alternative 3: Leave merge order to the runtime

Keep RFC 0010's position and let each runtime document its order.

**Why not chosen:** It makes a composition's output depend on scheduling, which is the one thing a test harness cannot reproduce faithfully. A pack tested in a single-process harness and deployed on a distributed runtime would pass its tests and then return differently ordered results. Item order costs runtimes nothing beyond keeping outputs indexed, which they already do to support `barrier`.

### Alternative 4: An inner step list instead of one inner step

Let `step` be `steps`: a small sequential composition per element.

**Why not chosen:** A per-element sequence is a sub-composition, and RFC 0010 reserves `subflow` for that. Allowing one inner step, with `parallel` for several independent pieces of work, covers the cases in hand without defining scoping and `depends_on` inside an iteration. When `subflow` lands, a `subflow` inner step gives the sequential case.

## Adoption Strategy

### Backward Compatibility

- [x] Fully backward compatible
- [ ] Requires migration
- [ ] Breaking change

`foreach` is a new, optional step kind. The order rule changes no valid pack; it narrows what a runtime may return for `append` and `replace`, as noted under Drawbacks.

### Migration Path

None for packs. Authors who unrolled a fan-out into a fixed `parallel` may replace it with a `foreach`.

Runtimes check two things: that `append` produces one element per output and `replace` takes the last position, and that a composition containing `foreach` is either executed or rejected at load time.

## Unresolved Questions

1. **Nested `foreach`.** Identity composes naturally (`outer[a].inner[b]`, with the inner `foreach` as a `parallel` branch), and the inner list could reference the outer binding. What stops it here is bounds: `max_items` multiplies, and a runtime sizing capacity from static bounds would need the product. Allow it in a follow-up once a use case needs it?
2. **Serial iteration.** Should a pack be able to require one-at-a-time execution for correctness, as distinct from a capacity hint? So far every such case has turned out to be a dependency between iterations, which is out of scope.
3. **Location of conformance fixtures.** Resolved: fixtures live in `conformance/` at the repository root. The spec ships the format, not a runner. Any runner that can script outputs per step identity and force a completion order can execute them.

## Implementation Plan

1. **Spec (the implementation PR for this RFC)**
   - [x] `ForeachStep` and `ForeachInnerStep` in `schema/promptpack.schema.json`; `Step.oneOf` and the reducer descriptions amended; minor version bump.
   - [x] Cross-language fixtures for the new shapes in `xlang-check/fixtures/`.
   - [x] Behavioural conformance fixtures (below), added after v1.11.0.
   - [x] Spec docs and the RFC 0010 Revision History line.
2. **Reference runtime (informational)**
   - [x] PromptKit: `foreach` in the composition engine and validator, including the `${as}` binding scope and iteration identity in the recorder.
   - [ ] Compiler support for authoring configs that produce `foreach`.

## Testing Strategy

### Validation Tests

Cross-language schema fixtures:

- valid: Examples 1 to 3; a `foreach` over `${input.x}` with no `key` and `append`.
- invalid: inner step with `id`; inner step with `depends_on`; inner `branch`; inner `foreach`; `items` as a literal array; `max_items: 0`; missing `reduce`.

Validator fixtures (not expressible in JSON Schema): `barrier` without `key`; `key` not starting with the binding; `as` equal to a step ID; a binding referenced outside the inner step; a `foreach` nested inside a `parallel` inner step; `retry` on the `foreach` itself; an outside reference to a branch inside the inner step.

### Behavioural Conformance Fixtures

The fixtures are in [`conformance/foreach/`](https://github.com/AltairaLabs/promptpack-spec/tree/main/conformance/foreach), and [`conformance/README.md`](https://github.com/AltairaLabs/promptpack-spec/blob/main/conformance/README.md) defines the format. Each one is a pack, an input, a scripted output per step identity, and the expected result. A fixture may force a completion order, so that one fixture proves the result does not depend on it:

```yaml
description: append merges in item order when the last item finishes first.
pack: pack.yaml
composition: append
input:
  services:
    - { name: api, repo: r/api }
    - { name: web, repo: r/web }
    - { name: db, repo: r/db }
outputs:
  "builds[api]": { service: api }
  "builds[web]": { service: web }
  "builds[db]": { service: db }
completion_order: ["builds[db]", "builds[web]", "builds[api]"]
expect:
  status: succeeded
  started: ["builds[api]", "builds[web]", "builds[db]"]
  step_output:
    builds: { reports: [{ service: api }, { service: web }, { service: db }] }
```

Cases:

| Fixture | Expectation |
|---|---|
| `append`, reversed completion order | Output in item order |
| `replace`, reversed completion order | Output of the last item |
| `barrier` with `key` | Map keyed by key |
| `parallel` `append`, reversed completion order | Output in branch order (the amended RFC 0010 rule) |
| `append` where each output is an array | One element per output, not spliced |
| Empty list, each strategy | `[]`, `null`, `{}`; step succeeds |
| List longer than `max_items` | Step fails; no iteration identity is started |
| Duplicate key | Step fails; no iteration identity is started |
| Key resolves to an empty string | Step fails; no iteration identity is started |
| `items` resolves to an object | Step fails |
| One iteration fails, sequential execution | Later iterations are not started; step fails |
| One iteration fails while another runs | No further iteration starts, even when the running one finishes; step fails |
| A later step reads the merged output | It receives the merged list |
| Key missing, or not a string | Step fails; no iteration identity is started |
| `items` does not resolve | Step fails |
| Keyed and unkeyed identities | Trace shows `builds[api]` and `builds[0]` respectively |
| `parallel` inner step | Branch identities are `per_service[api].build` and so on |
| Element binding | Each iteration receives its own element |

A runtime passes a fixture when, for every permitted schedule it can be made to take, it produces the expected result.

### Compatibility Tests

- Every existing composition fixture produces the same result.
- A Level 2 runtime without `foreach` support rejects a pack containing one at load time.

## Documentation Impact

- [x] `foreach` section in the schema guide
- [x] Precise reducer table, with the order rule, in the schema guide
- [x] `parallel` versus `foreach` in architecture patterns
- [ ] Schema reference regenerated

## Future Considerations

### Nested Iteration

See Unresolved Question 1.

### `map` and `while`

Iteration whose shape depends on model output. Still reserved, per RFC 0010.

### `subflow` as an Inner Step

A per-element sequence of steps, once RFC 0010's reserved `subflow` kind is defined.

---

## Revision History

- **2026-11-29:** Initial draft.
- **2026-12-02:** Resolved Unresolved Question 3: fixtures live in `conformance/`; the spec ships the format, not a runner.
- **2026-12-27:** Accepted. Schema and docs shipped in spec v1.11.0. Status stays Accepted until a runtime supports it. Validation rule 5 spells out that step IDs include `parallel` branch IDs. Examples no longer use `max_steps` and `max_attempts`, which RFC 0020 deprecated. Behavioural conformance fixtures are not part of this release; they follow separately in `conformance/`.
- **2026-12-28:** Added the behavioural conformance fixtures, and cases for an empty key, a `parallel` inner step and element binding. No change to the design.
- **2026-12-28:** Implemented. PromptKit supports `foreach` ([PromptKit#3226](https://github.com/AltairaLabs/PromptKit/pull/3226)) and passes all 21 conformance fixtures.
- **2026-12-28:** The build examples end on the agent's reply, not on `submit_build`, because later steps read the reply as the step's output. No change to the design.
- **2026-12-30:** Spec v1.12.0. [RFC 0022](./0022-team-step.md) lets the inner step be a `team`. Each iteration has its own team and board.

## References

- [RFC 0002: YAML Format](./0002-yaml-format.md)
- [RFC 0009: Agent Loop Extension](./0009-agent-loops.md)
- [RFC 0010: Workflow Composition Extension](./0010-workflow-composition.md)
- [RFC 0019: Durable Compositions](./0019-durable-compositions.md)
