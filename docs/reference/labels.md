# Labels

Labels are how the workflow knows where a ticket is and who can take it. The
repository's own vocabulary wins; these are the names the skills expect.

## Category: what kind of work is it

| Label | Meaning |
| --- | --- |
| `type:bug` | Something is broken. |
| `type:feature` | A new capability or an improvement. |

Exactly one category label per leaf.

## Kind: where it sits in the hierarchy

| Label | Meaning |
| --- | --- |
| `kind:epic` | A multi-session outcome with user stories. |
| `kind:user-story` | A user-visible outcome; it can be a root or live under an epic. |
| `kind:task` | One implementable unit; a root task is a leaf. |
| `kind:subtask` | A smaller unit under a task. |

The **leaf** is a task or subtask with no children; it carries `type:*` and
`ready-for:*`. Epics and user stories are containers even before they have
children; a task with subtasks is a container. A user story with no task is a
container, not a leaf, and cannot be delivered until `breakdown` cuts it.

## Priority

| Label | Meaning |
| --- | --- |
| `priority:critical` | Blocking; security or data loss. |
| `priority:high` | Important; affects many users. |
| `priority:medium` | Normal. |
| `priority:low` | Nice to have. |

## Status: where it is

| Label | Meaning |
| --- | --- |
| no label | Never triaged. |
| `status:needs-info` | Waiting on the reporter. |
| `status:approved` | Specified and ready. |
| `status:in-progress` | Being worked on. |
| `status:needs-review` | Waiting on review. |
| `status:blocked` | Waiting on another issue, named in the body. |
| `status:wont-fix` | Will not be actioned; the reason is written down. |

A ticket has exactly one status. `triage` moves external items through these
states. `spec` creates an approved root; `breakdown` creates approved children
and agent-ready leaves.

## Ready for: who can take it

| Label | Meaning |
| --- | --- |
| `ready-for:agent` | An agent can implement it without more decisions. |
| `ready-for:human` | Needs judgement, access, design or manual testing. |

`ready-for:*` belongs on the leaf that opens the pull request, not on an epic or
a user story.

## Dependencies

Use GitHub's native `blocked_by` when the repository has sub-issues. Otherwise,
start the child body with:

```text
Blocked by: #42
```

## An example

```text
#123  kind:epic
└── #124  kind:user-story
    └── #125  kind:task        status:approved
        └── #126  kind:subtask type:feature  status:approved  ready-for:agent
```

`#126` is the leaf and can open a pull request. `#123`, `#124` and `#125` are
containers.

## When the repository has no labels

Do not invent a vocabulary it does not have.

- No `kind:*`: use flat issues and link them with `Part of #N`.
- No sub-issues: put the checklist in the parent body.
- No `status:*`: use the repository's own gate, or none.
- No `ready-for:*`: do not add it.

`breakdown` and `deliver` read the labels before creating or moving work. If the
labels do not exist, the workflow degrades; it does not pretend.
