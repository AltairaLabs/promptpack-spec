# Behavioural conformance fixtures

These fixtures check that a runtime **behaves** as the specification says. Whether a pack is **valid** is a separate question, answered by the JSON Schema.

This directory holds the cases and their format. It has no runner: each runtime supplies its own.

| Directory | Covers |
|---|---|
| [`foreach/`](./foreach) | [RFC 0018](../rfcs/0018-foreach.md): `foreach`, and merge order for `parallel` |

## Format

Each fixture is a YAML file described by [`fixture.schema.json`](./fixture.schema.json). It names a pack beside it (`pack.yaml`, which is not a fixture) and one composition in that pack.

| Field | Required | Meaning |
|---|---|---|
| `description` | Yes | The rule being checked |
| `pack` | Yes | Path to the pack, relative to the fixture |
| `composition` | Yes | The composition to run |
| `input` | Yes | The composition's input |
| `outputs` | No | Scripted outputs, by step identity such as `builds[api]` |
| `failures` | No | Step executions that fail on every attempt |
| `completion_order` | No | Order in which concurrent step executions finish |
| `start_order` | No | Order in which step executions start, `concurrency` at a time |
| `concurrency` | No | Step executions running at once under `start_order`; 1 if absent |
| `expect.status` | Yes | `succeeded` or `failed` |
| `expect.failed_step` | When failed | The top-level step that failed |
| `expect.started` | Yes | Exactly the step executions that started, in any order |
| `expect.step_output` | When succeeded | Recorded outputs of top-level steps, by step ID |
| `expect.step_input` | No | Input each step execution received, by step identity |

`outputs`, `failures`, `started` and the two orders name only steps that do work (`prompt`, `agent`, `tool`), not the `foreach` or `parallel` around them.

## Writing a runner

1. Run the named composition directly, or through a one-state workflow. Replace each step execution with its scripted output or failure. `outputs` holds the step's output as a JSON value, after any decoding of a model's reply, so no model is needed.
2. Compare values as JSON. Object key order does not matter; array order does. An expected `null` must be present, not missing.
3. **`completion_order`:** hold each execution until its turn to finish. This needs every listed execution running at once, so set any concurrency limit at least that high, and give the run a time limit so that a runtime that cannot do it fails rather than hangs. If your runtime cannot do that, for example because it runs one at a time, run the fixture under its own schedule. The expected result is the same.
4. **`start_order`:** start executions in this order, with `concurrency` of them running at once (one if absent). When `completion_order` is also given, they finish or fail in that order. The first `concurrency` executions start together, so compare them as a set. If your runtime cannot do that, skip the fixture and report it as skipped, because the expected result depends on the schedule.
5. Fail the run if a step execution starts that has neither a scripted output nor a scripted failure.
6. **`step_output`:** if your runtime returns only the composition's output, you may set the composition's `output` to the step being checked.

A runtime passes a fixture when it gives the expected result for every permitted schedule it can be made to take. Repeat fixtures that depend on the schedule many times, because a race can pass a single run.

Error messages are not checked, because the specification does not define them.
