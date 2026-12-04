# Why three layers

A workflow has to answer three different questions, and mixing them is how
prompt libraries turn into a pile of contradictory instructions.

| Question | Layer | Failure when mixed |
| --- | --- | --- |
| When, and in what order? | `flow` | The agent writes code before deciding what the task is. |
| How is the code written? | `stack` | The agent follows a generic style that ignores the repository. |
| How is the work recorded and shipped? | `meta` | The change works but nobody can review or reconstruct it. |

## flow: the path

`flow` starts from the work item, not from a router. The issue's `kind` and
`type` choose the entry point:

- an epic uses `breakdown`, then `deliver` per US;
- a user story uses `deliver`, or `breakdown` first if it is not cut yet;
- a task or subtask uses `implement`;
- a bug uses `fix`, or a `type:bug` leaf inside a US.

The skills are small because each one makes a single decision:

- Is this a bug or a feature?
- Is the idea settled?
- Is the ticket approved?
- Is the diff correct and does it match the spec?

A skill that tries to answer two of those at once becomes a process the agent
cannot leave.

## stack: the code

`stack` is where the repository's conventions live. It is deliberately separate
from `flow`: a React component and a database migration follow different rules,
but both can be part of the same feature.

The repository wins over `stack`. If `AGENTS.md` says tabs and `stack` says
spaces, the repository is right.

## meta: the trail

`meta` is what makes the work reviewable: issues, commits, pull requests,
records, ADRs, glossaries and handoffs. It is the layer most libraries skip, and
the one that decides whether a change can be reconstructed six months later.

## Why no router

A separate router duplicates the classification and is easy to skip. The issue's
`kind` and `type` already name the entry point, and every skill runs the shared
repository preflight before touching the work. There is no fourth process to
choose.

The repository wins over the classification. If its labels or hierarchy differ,
the skill follows the repository and says so.

## Why the skills are small

Each `SKILL.md` targets 200 lines. Detail that only some branches need lives in
`references/`. That keeps the always-loaded description cheap and the body
readable.

Small also means replaceable. A skill can change without rewriting the workflow,
and a repository can ignore one skill without losing the rest.

## Precedence

1. The repository's `AGENTS.md`, `CONTRIBUTING.md` and `docs/agents/` win.
2. `stack` wins on how code is written.
3. `flow` wins on the order of work.
4. `meta` wins on how work is documented and delivered.

When two skills disagree, this order decides. When a skill and the repository
disagree, the repository decides.
