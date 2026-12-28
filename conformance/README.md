# Behavioural conformance fixtures

These fixtures check that a runtime **behaves** as the specification says. Whether a pack is **valid** is a separate question, answered by the JSON Schema.

This directory holds the cases and their format. It has no runner: each runtime supplies its own.

| Directory | Covers |
|---|---|
| [`foreach/`](./foreach) | [RFC 0018](../rfcs/0018-foreach.md): `foreach`, and merge order for `parallel` |
| [`durable-compositions/`](./durable-compositions) | [RFC 0019](../rfcs/0019-durable-compositions.md): events, holds, `timeout`, lost executions and dispatch keys |

## Format

Each fixture is a YAML file described by [`fixture.schema.json`](./fixture.schema.json). It names a pack beside it (`pack.yaml` or `pack-*.yaml`, which are not fixtures) and one composition in that pack.

| Field | Required | Meaning |
|---|---|---|
| `description` | Yes | The rule being checked |
| `pack` | Yes | Path to the pack, relative to the fixture |
| `composition` | Yes | The composition to run |
| `applies_to` | No | Run the fixture only on runtimes that lack the named ability (below) |
| `input` | Yes | The composition's input |
| `outputs` | No | Scripted outputs, by step identity such as `builds[api]` |
| `failures` | No | Step executions that fail on every attempt |
| `completion_order` | No | Order in which concurrent step executions finish |
| `start_order` | No | Order in which step executions start, one at a time |
| `durations` | No | Seconds each attempt takes on the fake clock; none if absent |
| `calls` | No | Tool that each attempt calls once before it ends |
| `holds` | No | Scripted calls the host holds, and how long until each is approved |
| `wait_limit_seconds` | No | The runtime's own limit on how long a step waits |
| `lost` | No | Attempts whose executor is lost, after making any scripted call |
| `redispatch` | No | Step executions dispatched a second time while live |
| `events` | No | Deliveries to the run, in order, and the runtime's answer to each |
| `expect.status` | Yes | `succeeded`, `failed`, or `rejected` if the composition is refused at load time |
| `expect.failed_step` | When failed | The top-level step that failed |
| `expect.failed_reason` | No | `budget_exhausted`, when a runtime limit stopped the step |
| `expect.started` | Yes | Exactly the step executions that started, in any order |
| `expect.step_output` | When succeeded | Recorded output of every top-level step that has one, by step ID. A skipped or timed-out step has none |
| `expect.step_input` | No | Input each step execution received, by step identity |
| `expect.attempts` | No | Recorded outcome of each attempt, in order: `succeeded`, `failed` or `interrupted` |
| `expect.calls` | No | Times the scripted tool call actually ran, over all attempts |
| `expect.dispatch_keys` | No | Number of distinct dispatch keys sent |
| `expect.dispatched_before_suspend` | No | Step executions dispatched before the run first suspends |

Step executions are named by step path, without an attempt number. Only steps that do work (`prompt`, `agent`, `tool`) or wait (`await_event`) are named, not the `foreach` or `parallel` around them.

`applies_to` takes one of:

| Value | Run the fixture only if your runtime |
|---|---|
| `below_level_4` | does not provide Level 4 |
| `without_events` | cannot deliver events |
| `without_timeout` | does not implement `timeout` |
| `cannot_hold` | cannot keep a held call pending |

## Writing a runner

1. Run the named composition directly, or through a one-state workflow. Replace each model or tool call with its scripted output or failure. No model is needed.
2. Compare values as JSON. Object key order does not matter; array order does. An expected `null` must be present, not missing.
3. **`completion_order`:** hold each execution until its turn to finish. If your runtime cannot do that, for example because it runs one at a time, run the fixture under its own schedule. The expected result is the same.
4. **`start_order`:** run one execution at a time, in this order. If your runtime cannot do that, skip the fixture and report it as skipped, because the expected result depends on the schedule.
5. Fail the run if a `prompt`, `agent` or `tool` step execution starts that has neither a scripted output nor a scripted failure.
6. **Clock:** use a fake clock. It stands still while the run has anything left to do, then moves to the next scripted moment: the end of a duration, an approval, a `timeout` or the wait limit.
7. **`retry`:** configure the runtime to allow at least two attempts, with no delay between them.
8. **`calls` and `holds`:** the scripted attempt calls the tool, then returns its scripted output, even if the call was refused. A held call must not run before it is approved.
9. **`lost`:** the attempt makes its scripted call, then its executor disappears without reporting an outcome.
10. **`events`:** make the deliveries in order. `when_waiting` means once every step execution it names is waiting. `during` means while that step execution runs; keep it running until the delivery is answered.
11. **Dispatch keys:** whenever a scripted call runs, also check that the tool implementation could read the key of the attempt that made it.

Skip a fixture, and report it as skipped, when it needs something the specification makes optional and your runtime lacks: `timeout`, event delivery, keeping a held call pending, a limit on waiting, re-dispatching, or having several step executions wait at once. If your runtime never suspends a run, ignore `dispatched_before_suspend`.

These fixtures do not test restart survival (G5), because a file cannot crash a runtime. A Level 4 runtime needs its own crash tests.

A runtime passes a fixture when it gives the expected result for every permitted schedule it can be made to take.

Error messages are not checked, because the specification does not define them.
