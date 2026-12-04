# Labels

Labels are how the workflow knows where a ticket is and who can take it. The
repository's own vocabulary wins; these are the names the skills expect.

## Category: what kind of work is it

| Label | Meaning |
| --- | --- |
| `type:bug` | Something is broken. |
| `type:feature` | A new capability or an improvement. |

Exactly one category label per ticket.

## Kind: where it sits in the hierarchy

| Label | Meaning |
| --- | --- |
| `kind:epic` | A multi-session outcome. |
| `kind:user-story` | A user-visible slice of the epic. |
| `kind:task` | One implementable unit. |
| `kind:subtask` | A smaller unit under a task. |

The **leaf** (the issue with no children) carries `type:*` and `ready-for:*`.
A task with subtasks is a container; only its subtasks are leaves.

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
states. `spec` and `breakdown` create tickets already approved for a leaf that an
agent can take.

## Ready for: who can take it

| Label | Meaning |
| --- | --- |
| `ready-for:agent` | An agent can implement it without more decisions. |
| `ready-for:human` | Needs judgement, access, design or manual testing. |

`ready-for:*` belongs on the leaf that opens the pull request, not on the epic.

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
