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

The **last level that opens a pull request** carries `type:*` and
`ready-for:*`, whether that is a task or a subtask.

## Status: where it is

| Label | Meaning |
| --- | --- |
| no label | Never triaged. |
| `status:needs-info` | Waiting on the reporter. |
| `status:approved` | Specified and ready. |
| `status:blocked` | Waiting on another issue, named in the body. |
| `status:wont-fix` | Will not be actioned; the reason is written down. |

A ticket has exactly one status. `triage` moves external items through these
states. `spec` creates tickets already approved for a leaf that an agent can
take.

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
    └── #125  kind:task        type:feature  status:approved  ready-for:agent
        └── #126  kind:subtask type:feature  status:approved  ready-for:agent
```

`#125` and `#126` can open pull requests. `#123` and `#124` cannot.

## When the repository has no labels

Do not invent a vocabulary it does not have.

- No `kind:*`: use flat issues and link them with `Part of #N`.
- No sub-issues: put the checklist in the parent body.
- No `status:*`: use the repository's own gate, or none.
- No `ready-for:*`: do not add it.

`route` reads the labels before choosing a path. If the labels do not exist, the
path degrades; it does not pretend.
