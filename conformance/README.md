# Behavioural conformance fixtures

These fixtures check that a runtime **behaves** as the specification says. Whether a pack is **valid** is a separate question, answered by the JSON Schema.

This directory holds the cases and their format. It has no runner: each runtime supplies its own.

| Directory | Covers |
|---|---|
| [`foreach/`](./foreach) | [RFC 0018](../rfcs/0018-foreach.md): `foreach`, and merge order for `parallel` |
| [`durable-compositions/`](./durable-compositions) | [RFC 0019](../rfcs/0019-durable-compositions.md): events, holds, `timeout`, lost executions and dispatch keys |
| [`step-prompts/`](./step-prompts) | [RFC 0023](../rfcs/0023-step-prompt-binding.md): how a step's `input` and `tools` reach its prompt |
| [`exit-gates/`](./exit-gates) | [RFC 0021](../rfcs/0021-agent-exit-gates.md): `termination.gate` on `agent` steps |
| [`teams/`](./teams) | [RFC 0022](../rfcs/0022-team-step.md): the `team` step, its board and its tools |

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
| `start_order` | No | Order in which step executions start, `concurrency` at a time |
| `concurrency` | No | Step executions running at once under `start_order`; 1 if absent |
| `turns` | No | Replies of each `agent` step's model that would end the step, in order over all attempts, and what the gate call for each one does |
| `team` | No | What each team does: labels for the members in `start`, an optional `size_limit`, and a `script` of [operations](#team-operations) |
| `reply_limit` | No | The runtime's own limit on model replies in one attempt |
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
| `expect.model_calls` | No | What the step's first model call was given, by step identity: `system`, `user` and `tools`. `null` if the model must not be called |
| `expect.organizers` | No | Exactly the starting members offered the tools that organize a team, by step identity |
| `expect.member_calls` | No | Like `model_calls`, for each member of a team, by step identity and member label |
| `expect.gate_calls` | No | Arguments of each gate call that ran, in order over all attempts, by step identity |
| `expect.dispatched_before_suspend` | No | Step executions dispatched before the run first suspends |

Step executions are named by step path, without an attempt number. Only steps that do work (`prompt`, `agent`, `tool`) or wait (`await_event`) are named, not the `foreach` or `parallel` around them.

`applies_to` takes one of:

| Value | Run the fixture only if your runtime |
|---|---|
| `below_level_4` | does not provide Level 4 |
| `without_events` | cannot deliver events |
| `without_timeout` | does not implement `timeout` |
| `cannot_hold` | cannot keep a held call pending |
| `without_gates` | does not implement exit gates |
| `without_teams` | does not implement `team` |

### Team operations

Each operation has a `do`, and a `member` where one acts. It is accepted unless it says `expect: refused`.

| `do` | What happens | Fields |
|---|---|---|
| `post` | Adds a post | `type`, `body`, `as`, and `cites` for its citations |
| `read` | Reads the whole board | `sees`: exactly the posts returned, in order, without notices. A post that the host withdrew has `withdrawn_by: host` |
| `withdraw` | Withdraws a post. With `member: host`, the host withdraws it | `post` |
| `claim` | Claims an open task | `task` |
| `close` | Closes a task the member holds | `outcome`, which is `done` or `dropped`, and `task`. Without `task`, it is the one the member was added with |
| `add` | Starts a member | `role`, `as`, and `task` for the text of a first task |
| `retire` | Retires a member | `target` |
| `wait`, `reply` | Pauses the member: with `team__wait`, or by replying with no tool call | `body` for `reply` |
| `call` | Calls a pack tool | `tool`, `as`, and one of `result`, `error`, `denied` or `held` |
| `finish` | Proposes the output | `output`, and `gate` for what the gate call does |
| `message` | The host passes a person's message to a member | `target`, `body`, `as` |
| `decide` | The host decides a held call | `call`, and one of `result`, `error` or `denied` |
| `decide_gate` | The host decides a held gate call | `gate` |
| `lose` | The member's executor is lost and cannot be restored | |

An operation by a member that was paused, that was given something as soon as it waited, or whose call was held may also have `woken_by`, which says what must have woken it. `{ closed: t1, outcome: dropped }` means that task `t1` was closed as dropped, by another member or because it was withdrawn. For a task given with `add`, which has no label, `closed` is the label of the member that was added. `{ unclosed: t1 }` means that the runtime told the member it still holds task `t1`. `{ withdrawn: f1 }` means that post `f1`, which the member wrote, relied on or, for a task, holds, was withdrawn. `{ message: m1 }` means that the member was given message `m1`.

Names in `as` are labels, because IDs only exist once the step runs. A runner keeps the ID behind each label and translates operations into its runtime's own tool arguments. A cited label that nothing has defined stands for an ID the runtime never gave out.

## Writing a runner

1. Run the named composition directly, or through a one-state workflow. Replace each step execution with its scripted output or failure. `outputs` holds the step's output as a JSON value, after any decoding of a model's reply, so no model is needed.
2. Compare values as JSON. Object key order does not matter; array order does. An expected `null` must be present, not missing.
3. **`completion_order`:** hold each execution until its turn to finish. This needs every listed execution running at once, so set any concurrency limit at least that high, and give the run a time limit so that a runtime that cannot do it fails rather than hangs. If your runtime cannot do that, for example because it runs one at a time, run the fixture under its own schedule. The expected result is the same.
4. **`start_order`:** start executions in this order, with `concurrency` of them running at once (one if absent). When `completion_order` is also given, they finish or fail in that order. The first `concurrency` executions start together, so compare them as a set. If your runtime cannot do that, skip the fixture and report it as skipped, because the expected result depends on the schedule.
5. Fail the run if a `prompt`, `agent` or `tool` step execution starts that has no scripted output, failure, turns or team.
6. **Clock:** use a fake clock. It stands still while the run has anything left to do, then moves to the next scripted moment: the end of a duration, an approval, a `timeout` or the wait limit.
7. **`retry`:** configure the runtime to allow at least two attempts, with no delay between them.
8. **`calls` and `holds`:** the scripted attempt calls the tool, then returns its scripted output, even if the call was refused. A held call must not run before it is approved.
9. **`lost`:** the attempt makes its scripted call, then its executor disappears without reporting an outcome.
10. **`events`:** make the deliveries in order. `when_waiting` means once every step execution it names is waiting. `during` means while that step execution runs; keep it running until the delivery is answered.
11. **Dispatch keys:** whenever a scripted call or a gate call runs, also check that the tool implementation could read the key of the attempt that made it, and a call key that no other call in the run has.
12. **`step_output`:** if your runtime returns only the composition's output, you may set the composition's `output` to the step being checked.
13. **`model_calls`:** prepare the step's model call as you would in production, and replace only the model, which returns the scripted output. Do not replace the whole step. Compare these parts of the first call:
    - `system` is the rendered `system_template`, without anything your runtime adds to it.
    - `user` is the message that comes from the step's `input`. `null` means `input` added none; ignore any message your runtime sends to start the turn.
    - `tools` are the pack tools offered, in any order. Ignore tools your runtime adds.
    - Where `system` or `user` is not a string, parse the text you sent as JSON and compare the values.

    Where the fixture says `null` for the whole call, the model must not be called, even though an output is scripted.
14. **Rewritten packs:** if your runtime or its tooling writes packs, also run the `step-prompts/` fixtures on a copy of the pack that it has loaded and written out. The results must be the same.
15. **`turns`:** replace only the model and the gate tool, not the whole step. Each time the model is called, it gives the next reply. If the turn has `calls`, that reply also calls the named tool, which succeeds. The gate call for a reply then does what the turn's `gate` says:
    - `output` is what the gate tool returns, and `error` means that it errors.
    - `denied` means that the host refuses the call, so the tool does not run.
    - `held_seconds` is how long the host holds the call before it decides.
    - A turn with no `gate` must not cause a gate call.

    After a gate that did not pass, also check that its output reached the model. How it is presented is up to your runtime. Check too that a step ends only on a reply the fixture allows: turns after the one that ends the step must not be used.
16. **`reply_limit`:** set your runtime's own limit on the agent loop so that an attempt stops after this many model replies. One more reply is allowed, because RFC 0020 lets a runtime overrun a limit by one.
17. **`team`:** replace only the models, the pack's tools and the host's decisions. Each operation with a `member` is that member's next model reply.
    - Carry out the operations in order, and finish each one before the next starts. Hold back the model reply of any member whose turn it is not.
    - A member that is given something as soon as it waits or replies, because it arrived while the member was working, has not paused. A script does not rely on such a member having paused.
    - A paused member that has another operation must have been woken by then. If it has not, the fixture fails. A script never has a member act while its call is held. If your runtime gives such a member a message early, hold back its reply until its next operation.
    - Where an operation has `woken_by`, check that the member had been told, before its reply, which task was closed and how, which of its tasks is not closed, which post was withdrawn, or what the message said. Being woken for another reason is not enough. This applies to a refused operation too. An `unclosed` reminder must also have come after the operation just before this one, because it is due only when the team is about to stall.
    - Every operation must have been carried out. If the step ends before the last one, the fixture fails, whatever its status. The exception is a fixture whose `member_calls` says `null`, where no member starts.
    - The text of a `message` must reach only its target, and must not appear on the board.
    - A held call must not run before the host approves it, and must then run once, even if its member was given a message in the meantime.
    - A refused operation must leave the board as it was, and tell the member why.
    - An operation by a retired member stands for a call that was already on its way.
    - After the last operation, members that still have a reply to give pause. From then on, no member may be told again that its task is not closed. Give the run a time limit, so that a runtime that keeps waking members fails instead of hanging.
    - After a retry, the labels in `start` name the members of the new team.
    - Throughout, check that no post's text appears in any member's system instructions, and that no two calls share a call key.
18. **`size_limit`:** set your runtime's own limit on members to this number.

Skip a fixture, and report it as skipped, when it needs something the specification makes optional and your runtime lacks: `timeout`, exit gates, `team`, posts withdrawn by the host, passing a person's message to a member, event delivery, keeping a held call pending, a limit on waiting, re-dispatching, or having several step executions wait at once. If your runtime never suspends a run, ignore `dispatched_before_suspend`.

These fixtures do not test restart survival (G5), because a file cannot crash a runtime. A Level 4 runtime needs its own crash tests.

For `team`, these also need a runtime's own tests, because the result depends on scheduling, on spend or on how agents are called, or because no operation covers it:

- every member that an open task could wake is woken before the team counts as stalled;
- a member that is given a message while its call is held can answer it, if your runtime allows that, and the call stays held;
- a post can be corrected, and keeps its citation of a post that has since been withdrawn;
- the overrun allowed when the team reaches a shared limit, and a member stopped by a limit of its own;
- an agent that a member calls as a tool cannot reach the board;
- only people the host allows can read the board, and only the user who started the run if the host sets no policy;
- every member is offered the host's own tools, and a pack is refused at load if one of its tools has the same name as one of them.

A runtime passes a fixture when it gives the expected result for every permitted schedule it can be made to take. Repeat fixtures that depend on the schedule many times, because a race can pass a single run.

Error messages are not checked, because the specification does not define them.
