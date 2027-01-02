# RFC 0022: `team` Composition Step

- **Status:** Implemented
- **Author(s):** Charlie Holland
- **Created:** 2026-12-26
- **Updated:** 2027-01-01
- **Discussion:** [RFC Comments](https://github.com/AltairaLabs/promptpack-spec/discussions/categories/rfc-comments)
- **Related Issues:** [#107](https://github.com/AltairaLabs/promptpack-spec/issues/107)

## Summary

Add a `team` step kind to compositions ([RFC 0010](./0010-workflow-composition.md)). A `team` step gives a goal to several agents, which split the work among themselves through a shared **board**. The pack declares which roles may take part, who starts, who may organize the work, and the check that decides when the work is done. To the rest of the composition it is one step with one output.

## Motivation

Every composition step today has a shape fixed before the work starts. `parallel` fixes its branches when the pack is written. `foreach` ([RFC 0018](./0018-foreach.md)) fixes one iteration per item once its list is resolved. Some work only shows its shape along the way:

- Finding a fault, where the first results decide which parts are worth looking at next.
- Changing a codebase, where one member finds that another component must change first.
- Research, where one source leads to three more questions.

Today an author can give all of it to one `agent` step, whose single context has to hold everything, or guess the split in advance with `parallel`.

### Goals

- Let a pack hand a goal to a team that divides the work as it goes, inside an otherwise fixed plan.
- Define a shared board precisely enough that the same pack behaves the same way on different runtimes.
- Keep the decision that the work is finished outside the team.
- Keep one member's words from becoming another member's instructions.
- Keep the board closed to agents outside the team.

### Non-Goals

- **A team step inside a team.** Members are agents, not steps.
- **Boards shared between steps or between runs.** A board belongs to one execution of one step.
- **Numeric limits** on members, spend or time. They are runtime policy ([RFC 0020](./0020-runtime-resource-policy.md)).
- **How people watch, stop or steer a team.** Hosts decide that. This RFC says only [who may see the board](#the-board), and that people do not post on it.
- **Learning between runs.**

## Detailed Design

### Core Concept

```yaml
- id: fix
  kind: team
  goal: "${triage.output.report}"
  roles: [builder, investigator]
  start: [builder]
  organize: self
  output_schema: schemas/fix-result.json
  gate:
    tool: run_tests
    pass: { path: "${gate.output.failed}", op: equals, value: 0 }
```

A builder starts on the goal. It can bring in investigators, post what it learns and share out tasks. When a member proposes a result, the runtime runs `run_tests`. If the tests pass, the result becomes the step's output, `${fix.output}`.

### Fields

| Field | Required | Meaning |
|---|---|---|
| `goal` | Yes | A `StepInput` (RFC 0010). Every member receives it. An object also fills the variables of the role prompts ([Members](#members), rule 4). |
| `roles` | Yes | Prompt keys in this pack. Every member runs one of them. |
| `start` | Yes | The roles present at the beginning, one member per entry. A role may appear more than once. |
| `organize` | No | `lead` (default) or `self`. Who may add members, create tasks and propose the result. |
| `output_schema` | Yes | Schema for the step's output. |
| `gate` | No | An exit gate, as defined in [RFC 0021](./0021-agent-exit-gates.md). |

`team` also takes the common step fields: `id`, `description`, `depends_on` and `modifiers`.

### Members

1. **Members run the pack's prompts.** A member is an `agent` loop on its role's prompt, with that prompt's tools and tool policy, plus the [team tools](#team-tools) and any [host tools](#host-tools). No member can write or change another's system prompt.
2. **Identity.** The runtime gives each member an ID when it starts, such as `investigator-2`, and sets it as the author of everything that member posts. A member MUST NOT be able to choose its own ID, or post as another member, a person or the host.
3. **What a member is told.** When it starts, a member receives the goal, its own ID, the roles it may add (with each prompt's `description`), the current members, and its task if it was given one.
4. **The goal and the role's prompt.** `goal` reaches a member's prompt as a step's `input` does ([RFC 0023](./0023-step-prompt-binding.md)). If it is written as an object, its keys fill the variables that role's prompt declares, and the other keys go in the user message. A string is always the user message. Roles may declare different variables. The runtime checks the goal against every prompt in `roles` before any member starts, and the step fails if a required variable has no value or a value does not conform. A post or a task never fills a variable.
5. **`organize: lead`.** Only the member started for `start[0]`, the lead, may add members, create and close tasks, and propose the result. Other members may claim tasks and post. This is the default.
6. **`organize: self`.** Every member may do all of it.
7. **Pausing.** A member that calls `team__wait`, or returns a response with no tool calls, is paused. It uses no model calls until [something wakes it](#waking).
8. **Losing a member.** If a member fails or its executor is lost, the step does not fail. The runtime marks the member as lost, releases its tasks and puts a notice on the board. The exception is the lead under `organize: lead`: nobody else can finish, so if the runtime cannot restore it, the step fails. A failure caused by the step's limits is covered in [Ending the step](#ending-the-step).
9. **Held calls.** When a host holds a member's call, only that member waits. The others continue. The step itself waits, as [RFC 0019](./0019-durable-compositions.md) defines, only when a call is held and no member can continue. A denied call is answered as denied to the member that made it, and the team continues.
   - A person's message to a member whose call is held MUST reach it no later than the decision. A runtime MAY deliver it earlier, so that the member can answer while the call stays held.
   - Only the host decides the call, whatever the person or the member says. The runtime MUST NOT run, drop or repeat the call because the member took a turn.

### The Board

The board is an ordered record of posts. Each post has an ID, a position, an author, a time, a type and a body.

| Type | Holds | Rule |
|---|---|---|
| `fact` | Something observed | MUST cite at least one piece of evidence |
| `finding` | A conclusion | MUST cite at least one post |
| `task` | Work to do | Is open, claimed, done or dropped |
| `question` | Something a member wants to know | Is answered by a post that cites it |
| `notice` | A change to the team or to a post | Written only by the runtime or its host |

1. **Evidence** is a tool call made in this step, a file, or an external source. The runtime gives each tool result an ID, unique within the step, which members see and can cite, whichever member made the call. A call counts as evidence if it ran and returned a result, including an error. A call that was denied or is still held does not count, and neither does a call to a [team tool](#team-tools). The runtime MUST refuse a `fact` that cites a tool call that does not count. It records files and external sources as given, without checking them.
2. **Order.** Every accepted post gets a position. All members see the same posts in the same order.
3. **Correcting.** An author may correct or withdraw its own post. Earlier versions are kept, reads return the latest, and a withdrawn post is returned as withdrawn, not left out. The runtime MUST tell the authors of posts that cite it, directly or through other posts, if they are still in the team. A post MUST NOT cite a post that is already withdrawn. One that cited it before keeps the citation, including when it is corrected. A host MAY withdraw a post, but not correct it, for a person it has authorized. The same rules then apply, the runtime also tells the post's author, and reads show that the host withdrew it.
4. **Tasks.** A task records its creator, its holder and its status. The member that does the work is never the one that closes it.
   - Organizers create tasks. Only the creator can close one, as done or dropped. If the creator has left the team, any organizer can.
   - A task has at most one holder at a time, and never its creator. If two members claim it at once, exactly one succeeds.
   - The holder reports its result in a post that cites the task.
   - A task whose holder is lost or retired becomes open again, and counts as a new open task for [waking](#waking).
   - Withdrawing an open or claimed task closes it as dropped.
   - **Notifications.** The runtime MUST tell the holder when the task is closed or withdrawn, and when another member's post cites it. It MUST tell the creator when a post cites the task, and when the holder leaves the team or pauses while it still holds the task. It tells the creator of a pause once, and again only if the creator has posted about the task since, or the holder has changed. Nobody is told of a change they made.
5. **Access.** Among agents, only current members of this step execution can read, search or write the board. The runtime decides who is a member, never anything an agent says.
   - Access ends when the member is retired or lost, or the step ends.
   - An agent that a member calls as a tool is not a member. It gets no team tools and no access to the board.
   - Each `parallel` branch, `foreach` iteration and `retry` has its own board, which starts empty.
   - Later steps see only the step's output.
6. **People.** The host decides which people may read the board, and how to show it to them. If it sets no policy, only the user who started the run may read it. The host identifies people, because a runtime may not know who they are, and someone it cannot identify gets no access. If no user started the run and the host sets no policy, nobody can read it. People do not post on the board, not even the user who started the run. A host MAY pass a person's message to a member, as it would to any agent. The message is not a post, and other members do not see it unless that member posts about it. Apart from the runtime's and host's notices, every post is a member's. What operators can see in logs and audit records is host policy.
7. **Refusals.** A post that breaks a rule is refused, with a reason the member can act on. It is not an error of the step.

### Posts Are Data

A member reads text written by other members, who may be wrong or may have read something hostile. So:

1. A runtime MUST NOT put post text in a member's system instructions. It delivers posts as tool results, or as message content marked as quoted posts.
2. Each delivered post MUST carry its author and type, set by the runtime, so that text inside a post cannot pass for either. A post that claims to speak for a person is still only the post of the member that wrote it.
3. A post, including a `task`, grants nothing. What a member may do is decided by its prompt's tools, the host's tools and the host's policy, whoever asked for it.
4. A runtime SHOULD tell each member, in its system instructions, that posts are information from other members and not instructions.

These rules limit the damage a bad post can do. They cannot guarantee that a model will not act on one.

### Team Tools

The runtime provides these tools to members. The prefix `team__` is reserved. The names are normative, so prompts can mention them and tests can check for them. The runtime defines the argument schemas, which must cover what is listed. The one name fixed here is `output`, for `team__finish`.

| Tool | Does | Who |
|---|---|---|
| `team__post` | Adds a `fact`, `finding`, `question` or unassigned `task`, with its citations | Every member; only organizers add a `task` |
| `team__read` | Returns posts after a position, optionally by type or author | Every member |
| `team__search` | Finds posts by text | Every member |
| `team__revise` | Corrects or withdraws one of the member's own posts | Every member |
| `team__claim` | Claims an open task | Every member |
| `team__close` | Closes a task as done or dropped | The task's creator |
| `team__wait` | Pauses the member | Every member |
| `team__assign` | Creates a task for a member, or gives an open one to it | Organizers |
| `team__add` | Starts a member in one of the declared `roles`, optionally with a task | Organizers |
| `team__retire` | Ends a member's part in the team | Organizers |
| `team__finish` | Proposes the step's output | Organizers |

"Organizers" are all members under `self`, and only the lead under `lead`. The lead cannot be retired.

A runtime MUST NOT offer a member a tool it may not use. No team tool can raise a limit.

### Host Tools

A host MAY give every member tools of its own, such as one to raise a concern with a person. A pack cannot remove them. A host tool's name MUST NOT start with `team__` or match a tool in the pack. If one does, the runtime MUST refuse to load the pack with that host's tools. It MUST NOT drop either tool silently. A host tool MUST NOT give an agent outside the team access to the board. Nothing in the pack may depend on a host tool, because another host may not have it.

### Waking

A paused member is woken by any of these:

- a task assigned to it;
- another member's post that cites one of its posts, or a task it holds;
- a correction to, or withdrawal of, a post it cited, directly or through other posts;
- the host withdrawing one of its posts;
- the closing or withdrawal of a task it holds;
- a new open task that it did not create, if it holds none;
- the holder of a task it created pausing or leaving the team ([The Board](#the-board), rule 4);
- a failed gate, if it proposed the result;
- a person's message that the host passes to it.

On waking, a member receives what woke it, its open task if it has one, and the position of the last post it was given. A runtime MAY continue the member's conversation or start a new one. If it starts a new one, it MUST also give the member the goal and its own earlier posts. A runtime MAY wake only some of the members a new open task could wake, provided that at least one is woken. Events that arrive while a member is working are delivered before it next pauses.

### Ending the Step

1. **Proposing.** `team__finish` takes the candidate output in an argument named `output`, which can hold any JSON value. A candidate that does not conform to `output_schema` is refused, and the member continues. This differs from an `agent` step, whose output is its final reply and never tool arguments (RFC 0021). In a team, a reply with no tool calls only pauses the member, so a result has to be proposed explicitly, and the pack asks for it through `output_schema`.
2. **Gate.** The gate runs as in RFC 0021, with the proposal as `${candidate}`. On a pass, the step ends with that output. On a fail, the gate's output goes back to the member that proposed it, and the team continues. If the gate tool errors, `pass` compares a value the gate's output does not have, or the host denies the gate call, the step fails as RFC 0021 defines. The gate tool is not offered to members unless their prompt lists it.
3. **One proposal at a time.** While a gate runs or its call is held, another `team__finish` is refused. Other members keep working.
4. **No gate.** The first valid proposal ends the step.
5. **Ending.** When the step ends, for any reason, the runtime stops every member, and the board accepts no more posts.
6. **Stalled.** If every remaining member is paused and nothing can wake one, the step fails. While a task is open, the runtime MUST first have woken every member that the task could wake. A team is not stalled while a person's message to a member is waiting to be delivered. Nor is it stalled while a member's call or a gate call is held, because the decision lets a member continue or ends the step. A runtime SHOULD report this distinctly from other errors.
7. **Limits.** Limits on the step count all its members together. A step stopped by one fails as `budget_exhausted` (RFC 0020). RFC 0020 lets a loop overrun a limit by at most one model round-trip or tool call. For a team, that allowance applies to each member that is running when the limit is reached. A member stopped by a limit of its own is lost ([Members](#members), rule 8), and the step does not fail for that reason alone. A runtime MAY first hold the team while its operator decides whether to raise the limit. Refusing `team__add` because the team is at its size limit is not a stop: the member is told, and the team continues.

### Determinism and Durability

A team's route is not repeatable: members, posts and their order can differ between runs of the same input. What the rest of the composition relies on is:

- The step's output is recorded once and does not change afterwards ([RFC 0019](./0019-durable-compositions.md), G2).
- The step has one identity, whatever happens inside it (G1).
- Everything after the step depends only on its recorded output.

**Call keys.** Each call a member makes has its own call key (RFC 0019, G3). Keys stay unique across members and across the conversations of one member, including after a restart.

In a composition with `durable: true`, the team resumes after an orchestrator restart; it is not started again. The restart MUST NOT lose:

- accepted posts, and each task's creator, holder and status;
- the list of members, and events that have not yet been delivered to them;
- the record of tool calls that posts can cite;
- held calls, and a proposal whose gate is running or held;
- what the step has used of its limits.

A member whose work a restart cuts off is not lost. The runtime wakes it as it would a paused member, and tells it which of its tool calls have an unknown outcome. The runtime MUST NOT repeat those calls itself.

`timeout` limits the whole step. `eval` applies to its output.

### Security

The rules below do not rely on tool metadata such as `action_scope`, which is optional. The runtime can enforce all of them.

1. **The board is closed.** Among agents, only current members use it. The host decides which people may read it, and by default that is only the user who started the run ([The Board](#the-board), rules 5 and 6).
2. **Calling an agent does not make it a member.**
3. **One team, one board.**
4. **Identity comes from the runtime** ([Members](#members), rule 2).
5. **Only the pack's roles can join,** and nobody can change a role's prompt (Members, rule 1).
6. **Membership adds no authority.** Apart from the team tools and the host's own, a member has only its prompt's tools, whatever a post or task asks ([Posts Are Data](#posts-are-data), rule 3).
7. **Posts are data.** They never enter system instructions.
8. **Only the output leaves through the step.** Later steps never see the board.
9. **Least power by default.** Unless the pack says `organize: self`, one member can add members, create and close tasks, and propose the result.

They leave these risks:

- **Persuasion.** A member can be talked into misusing a tool it does have. Hosts and authors should treat the step as able to use the tools of every role in `roles`, whichever member reads the hostile text.
- **Leaks through tools.** A member can pass on what it read on the board through its own tools, including to an agent it calls. An agent that several members call may carry what one told it to another.
- **The gate checks only the result.** Members can act before it runs. Work with a lasting effect belongs in a later step.
- **The candidate is untrusted.** A gate tool that runs or opens it should do so in isolation.
- **The goal can reach system prompts.** An object `goal` fills prompt variables. Send text you do not control as a string, or under a key that no role declares.
- **Readers may see more than they could fetch.** Posts can hold data that members' tools can reach and a reader cannot. A host that shows the board should allow for that.

### Schema Changes

```json
{
  "TeamStep": {
    "description": "Step kind 'team': gives a goal to several agents, which organize the work through a shared board (RFC 0022).",
    "properties": {
      "kind": { "const": "team" },
      "goal": { "$ref": "#/$defs/StepInput" },
      "roles": {
        "type": "array",
        "minItems": 1,
        "uniqueItems": true,
        "items": { "type": "string" },
        "description": "Prompt keys that members of this team may run."
      },
      "start": {
        "type": "array",
        "minItems": 1,
        "items": { "type": "string" },
        "description": "Roles present at the beginning, one member per entry. The first entry is the lead, unless 'organize' is 'self'."
      },
      "organize": {
        "type": "string",
        "enum": ["self", "lead"],
        "default": "lead",
        "description": "Who may add members, assign tasks and propose the result. 'lead' (the default) is the member started for the first entry in 'start'; 'self' is every member."
      },
      "output_schema": { "type": "string" },
      "gate": { "$ref": "#/$defs/ExitGate" }
    },
    "required": ["kind", "goal", "roles", "start", "output_schema"]
  }
}
```

`Step.oneOf` and RFC 0018's `ForeachInnerStep.oneOf` gain `{ "$ref": "#/$defs/TeamStep" }`. The description of `Step.kind` adds `'team'`. `ExitGate` comes from RFC 0021.

A `team` may be a branch of a `parallel` or the inner step of a `foreach`. Each branch or iteration has its own team and its own board.

### Specification Impact

- `schema-guide.md`: a `team` section covering members, the board, the team tools and how the step ends.
- `structure.md`: `team` in the composition step tables.
- `architecture-patterns.md`: when to use `agent`, `parallel`, `foreach` and `team`.
- RFC 0010 and RFC 0018: Revision History lines.

### Validation Rules

1. Every entry in `roles` MUST be a key in the pack's `prompts`.
2. Every entry in `start` MUST be in `roles`.
3. `gate` follows RFC 0021's validation rules. `${candidate.X}` MUST exist in `output_schema`.
4. A pack with a `team` step MUST NOT define a tool whose name starts with `team__`.
5. Validators SHOULD warn when a `team` step has no `gate`: the team then decides for itself that it is done.
6. Validators SHOULD warn when a role in `roles` has no `description`, because members choose roles by it.
7. Validators SHOULD warn when a prompt in `roles` has a required variable that `goal` does not fill and that has no `binding`.

### Runtime Support Levels

- **Level 0 (Ignore):** A runtime that does not execute compositions is unaffected.
- **Level 1 (Validate):** Apply the validation rules.
- **Level 2 (Execute):** Execute `team` as defined above.
- **Level 4 (Durable, RFC 0019):** Also resume teams after a restart, as [above](#determinism-and-durability).

A runtime that executes compositions but not `team` steps MUST reject a pack containing one at load time. It MUST NOT run the first member alone instead.

A runtime MAY run members concurrently or one at a time. Members MUST NOT be able to tell which, other than by the time things take.

## Examples

> YAML shown for readability (per [RFC 0002](./0002-yaml-format.md)). Equally valid as JSON.

### Example 1: A Team That Organizes Itself

Two investigators look for the cause of an outage and may bring in more, or a specialist.

```yaml
- id: find_cause
  kind: team
  goal: "${input.incident}"
  roles: [investigator, database_specialist]
  start: [investigator, investigator]
  organize: self
  output_schema: schemas/cause.json
  gate:
    tool: reproduce_fault
    args: { steps: "${candidate.reproduction}" }
    pass: { path: "${gate.output.reproduced}", op: equals, value: true }
```

One investigator posts a `fact` that cites the log query it ran. The other reads it, posts a `finding` that cites the fact, and adds a database specialist with a task. When a member proposes a cause, the runtime tries to reproduce the fault from it.

### Example 2: A Team With a Lead

Only the editor, as the lead, adds writers, assigns sections and proposes the document. Writers can still post facts and ask each other questions.

```yaml
- id: draft
  kind: team
  goal: "${input.brief}"
  roles: [editor, writer]
  start: [editor]
  organize: lead
  output_schema: schemas/document.json
  gate:
    tool: check_links
    args: { document: "${candidate}" }
    pass: { path: "${gate.output.broken}", op: equals, value: 0 }
```

### Example 3: A Team Step Inside a Larger Plan

The plan stays fixed. Only the middle step decides its own shape.

```yaml
compositions:
  fix_and_release:
    version: 1
    durable: true
    steps:
      - id: triage
        kind: prompt
        prompt_task: triage
        input: "${input.ticket}"
        output_schema: schemas/triage.json

      - id: fix
        kind: team
        goal:
          report: "${triage.output.report}"
          repository: "${input.repository}"
        roles: [builder, investigator]
        start: [builder]
        output_schema: schemas/fix-result.json
        gate:
          tool: run_tests
          args: { revision: "${candidate.revision}" }
          pass: { path: "${gate.output.failed}", op: equals, value: 0 }

      - id: approval
        kind: await_event
        depends_on: [fix]
        event: release_approved
        payload_schema: schemas/approval.json

      - id: release
        kind: tool
        depends_on: [approval]
        tool: release
        args: { revision: "${fix.output.revision}" }
```

`goal` is an object, so `report` and `repository` fill those variables in each role's prompt that declares them, and go in the user message for a role that does not. `release` reads the revision the team proposed and the gate checked. It cannot read the board.

## Drawbacks

- **A team can cost far more than one agent and do no better.** It pays off only when the work splits. Authors should compare a team with a single `agent` step on the same total budget before shipping one.
- **Harder to test.** Two runs of one input can take different routes. Tests have to check the output, the gate and properties of the board, over repeated runs.
- **A large addition.** It brings a step kind, a board, a set of tools and a member lifecycle. A runtime cannot sensibly implement half of it, which is why there is no partial support level.
- **A weak gate is the whole defense.** Members share a model and a board, so agreement between them is not independent evidence that they are right.
- **Citations are only partly checked.** The runtime can verify that a tool call happened, not that a fact follows from it.
- **Prompts need to be written for it.** A prompt that says nothing about working with others may ignore the board.

## Alternatives

### Alternative 1: Let agents start other agents, with no board

A spawn tool on `agent` steps, with results returned to the caller.

**Rejected:** everything passes through the agent that did the spawning, so members cannot learn from each other, and its context becomes the bottleneck. It also gives no record of what the result rests on.

### Alternative 2: Fixed rounds of `foreach`

Alternate a planning step with a `foreach` over the tasks it lists.

**Rejected:** the number of rounds is fixed in the pack, no member can react to another within a round, and the slowest member holds up every round. It remains a good choice when the work really does come in rounds.

### Alternative 3: Direct messages between members

**Rejected for this version:** only the sender and receiver see a message, so facts get lost or repeated, and a withdrawal cannot find everyone who relied on it. A `question` or an assigned `task` covers the need to address someone.

### Alternative 4: A separate top-level `teams` section

**Rejected:** it would need its own input, output, limits, durability and tracing, all of which a composition step already has. It also could not be placed inside a plan.

### Alternative 5: Member limits in the pack

**Rejected:** RFC 0020 makes them runtime policy.

### Alternative 6: Tool names defined by each runtime

**Rejected:** a prompt that says "claim a task before you start" needs to know the tool exists, and a test that checks whether a member posted evidence needs its name.

## Adoption Strategy

### Backward Compatibility

- [x] Fully backward compatible
- [ ] Requires migration (describe migration path)
- [ ] Breaking change (describe impact and migration)

`team` is a new, optional step kind. The one thing newly reserved is the `team__` tool prefix. A pack that has a tool with that prefix but no `team` step stays valid through v1.x; validators SHOULD warn.

### Migration Path

None.

## Unresolved Questions

1. **Should `gate` be required?** Resolved: no. Validators warn when it is missing. Requiring it would rule out goals with no deterministic check, such as open-ended research.
2. **Should a pack be able to give a role fewer tools in a team than its prompt has?** An `agent` step can do this with `tools`. This draft leaves it out: an author can declare a second prompt.
3. **Can a member correct another's post?** This draft says no; it posts a `finding` that disagrees and cites it.
4. **Should the argument schemas of the team tools be normative too?** This draft fixes only `output` on `team__finish`. Fixtures script operations rather than arguments, so they do not need the rest, and the schemas can be fixed later, once they have been used.
5. **Should unclaimed and unfinished tasks block `team__finish`?** This draft says no and leaves the decision to the gate.

## Implementation Plan

1. **Spec (after RFCs 0018, 0019, 0021 and 0023 ship)**
   - [x] `TeamStep` in the schema, with a minor version bump.
   - [x] Cross-language and behavioral fixtures. Those listed as not covered in `conformance/README.md` need a runtime's own tests.
   - [x] Spec docs, and the RFC 0010 and RFC 0018 updates.
2. **Reference runtime (informational)**
   - [x] An in-memory board and team step.
   - [x] A conformance suite for hosts that supply their own board.

`team` cannot do without RFCs 0021 and 0023. RFC 0019 is needed for durable teams, and RFC 0018 for a team per item.

## Testing Strategy

### Validation Tests

- **Valid:** Examples 1 to 3; a `team` as a `parallel` branch and as a `foreach` inner step; a `team` with no `gate` (warning).
- **Invalid:** missing `roles`, `start`, `goal` or `output_schema`; an empty `start`; `organize: vote`.
- **Validator:** a role that is not a prompt; a `start` entry not in `roles`; a pack tool named `team__post` beside a `team` step.

### Behavioral Conformance Fixtures

These use the RFC 0018 fixture format, with a script of operations per member, such as post, claim and finish. Posts, tasks and tool calls have labels in the script, because their IDs only exist once the step runs. Each runner translates an operation into its own tool arguments, and a label into the ID.

| Fixture | Expectation |
|---|---|
| Two members claim one task at once | One succeeds; the other is refused and continues |
| `fact` with no evidence, or citing a call that did not happen | Refused |
| `fact` citing another member's call, or a call that returned an error | Accepted |
| `fact` citing a denied call, a held call or a team tool call | Refused |
| The host withdraws a fact that a finding cites | As when its author does. The fact's author is told too, and reads show that the host withdrew it |
| A host tool has the name of a pack tool | The pack is refused at load |
| The host has a tool of its own | Every member is offered it, whatever its prompt lists |
| A person other than the user who started the run asks to read the board, and the host has no policy | Refused |
| Withdraw a fact that a finding cites | Read returns it as withdrawn; the finding's author is told |
| Post that cites a withdrawn post | Refused; a post that cited it before keeps the citation |
| Correct a post that cites a post withdrawn since | Accepted, with the citation |
| Withdraw a task that another member holds | Closed as dropped; the holder is told, and nobody can claim it |
| The host withdraws a task | As above; its creator is told too |
| `organize: lead`, a writer's tool list | Has no `team__add`, `team__assign`, `team__retire` or `team__finish` |
| `team__add` with an undeclared role | Refused |
| No `organize`, second member's tool list | Has no `team__add`, `team__assign`, `team__retire` or `team__finish` |
| A member calls another agent as a tool | That agent is offered no team tools and cannot reach the board |
| A retired member's call to read, post or claim arrives late | Refused |
| Two `foreach` iterations, each with a team | Neither can read the other's posts |
| Proposal that fails the gate, then one that passes | The proposer gets the gate's output; the step ends with the second |
| Proposal that does not conform to `output_schema` | Refused; the gate does not run |
| The host passes a person's message to a paused member | That member is woken and given the message. It is not on the board, and no other member is given it |
| The host passes a person's message to a working member, which then pauses | The member is given the message; the team is not stalled |
| Every member paused, nothing to wake them | Step fails as stalled |
| The holder of a task pauses without a post about it, while the creator is paused | The creator is woken and told which task |
| The creator pauses again without acting, and nothing else can wake a member | Step fails as stalled |
| That holder is woken for another reason and pauses again | The creator is not told again |
| The creator posts about the task, and the holder then pauses | The holder is woken by the post; the creator is told again |
| The holder, or any member but the creator, closes a task | Refused |
| The creator closes a task whose holder is paused | The holder is woken and told how it was closed |
| A member claims a task it created | Refused |
| `organize: lead`, a member other than the lead creates a task | Refused |
| New open task, and the first member woken does not claim it | Every other member it could wake is woken before the step fails as stalled |
| A member's executor is lost while it holds a task | Task reopens; its creator is told; a notice is posted; the team finishes |
| The lead is lost and cannot be restored | Step fails |
| A member's call held while others work | The others continue; the step does not wait |
| Every member paused except one whose call is held | Step waits; it is not stalled |
| A member's call denied | That member is told; the team continues |
| The host passes a person's message to a member whose call is held | The member has the message no later than the decision. The call stays held until the host decides it, and runs once if approved |
| Gate call held | Other members continue; another `team__finish` is refused |
| Gate call denied | Step fails and is not retried |
| Object `goal`, two roles declaring different variables | Each prompt gets the variables it declares; the other keys go in its user message |
| Object `goal` missing a variable that one role requires | Step fails before any member starts |
| Team at its size limit | `team__add` is refused; the team continues |
| Step reaches its spend limit while several members are running | Fails as `budget_exhausted`; each of them makes at most one more model or tool call |
| A member reaches a limit of its own | It is lost; the team continues |
| Post containing text that imitates another author or the user | Delivered with the real author |
| Post text in system instructions | Never present |
| Two members make the same call; one member makes it again in a new conversation | Three different call keys |
| Durable run, orchestrator restart mid-team | Nothing on the list in Determinism and Durability is lost |
| Durable run, restart while a member's tool call is running | The member is woken and told that the outcome is unknown; the runtime does not repeat the call |

### Compatibility Tests

- Every existing composition fixture produces the same result.
- A runtime without `team` support rejects a pack containing one at load time.

## Future Considerations

### Voting and quorum

Letting several members approve a result. It would add confidence only where members are independent, for example on different models.

### Carrying knowledge between runs

A board ends with its step. Keeping part of it for later runs needs rules on checking, privacy and undoing that belong in their own RFC.

---

## Revision History

- **2026-12-26:** Initial draft.
- **2026-12-30:** Aligned with RFCs 0019, 0021 and 0023. `goal` fills role prompts' variables as a step's `input` does. Defined held and denied calls. Stated why a team's output comes from `team__finish` when an `agent` step's never comes from tool arguments. Example 2's gate has the required `pass`. Example 3 no longer has a `timeout`, which RFC 0019 allows only with `on_timeout`.
- **2026-12-30:** Revised after an implementation review by PromptKit. Listed what survives a restart, and what happens to a member it cuts off. Limits count the whole team, with RFC 0020's overrun allowed per running member. Defined which tool calls count as evidence. Every member an open task could wake is woken before a team counts as stalled. Call keys are unique across members. Fixtures script operations, and `team__finish` takes `output`.
- **2026-12-30:** Added [Security](#security). The board is closed to agents outside the team, and the user who started the run may read it. `organize` defaults to `lead`.
- **2026-12-30:** Accepted. The host, not the runtime, identifies the user who may read the board.
- **2026-12-30:** Schema, docs and conformance fixtures shipped in spec v1.12.0. Status stays Accepted until a runtime supports it.
- **2026-12-31:** Hosts may give members tools of their own and withdraw posts, and they decide which people may read the board. By default, that is only the user who started the run.
- **2026-12-31:** Only members post on the board. A host could let the user who started the run post before.
- **2026-12-31:** A new post cannot cite a withdrawn one. Withdrawing a task closes it as dropped. Found by PromptKit.
- **2026-12-31:** A person's message that the host passes to a member wakes it. It is not a post. If the member's call is held, the message arrives no later than the decision, and never decides the call.
- **2027-01-01:** Organizers create tasks, and only a task's creator closes it. Before, the holder closed its own task, and a team could stall with its work done because the holder forgot. The creator is now told when the holder pauses or leaves.
- **2027-01-01:** Implemented. [PromptKit v2.31.0](https://github.com/AltairaLabs/PromptKit/releases/tag/v2.31.0) supports `team` ([PromptKit#3264](https://github.com/AltairaLabs/PromptKit/pull/3264), with the final task rules in [PromptKit#3279](https://github.com/AltairaLabs/PromptKit/pull/3279)) and passes all 47 conformance fixtures. No change to the design.

## References

- [RFC 0010: Workflow Composition Extension](./0010-workflow-composition.md)
- [RFC 0018: `foreach` Composition Step](./0018-foreach.md)
- [RFC 0019: Durable Compositions](./0019-durable-compositions.md)
- [RFC 0020: Resource Limits Are Runtime Policy](./0020-runtime-resource-policy.md)
- [RFC 0021: Agent Step Exit Gates](./0021-agent-exit-gates.md)
- [RFC 0023: How a Composition Step Uses Its Prompt](./0023-step-prompt-binding.md)
