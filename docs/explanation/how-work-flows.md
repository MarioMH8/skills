# How work flows

There is no separate router. The work item's `kind` and `type` choose the entry
point, and every skill runs the shared repository preflight.

## By kind

| Work item | Path |
| --- | --- |
| New root (task, US or epic) | `spec` |
| `kind:epic` | `breakdown` → `deliver` per US |
| `kind:user-story` | `breakdown` if it has no children, then `deliver` |
| `kind:task` / `kind:subtask` | `implement` → `commits` → `review` → `pr` |
| Bug | `fix`, or a `type:bug` leaf inside a US |

A container (an epic, a user story or a task with children) is not a leaf. A
leaf is a task or subtask with no children; it is the only one that opens a PR.
Epics and user stories are containers even before they have children.

## The three layers

- `flow` chooses the path and the order.
- `stack` chooses how the code is written.
- `meta` chooses how the work is recorded and delivered.

The repository wins over all three. If its labels, hierarchy or gates differ,
the skills follow the repository and say so.

## Handoffs

- New idea → `grill` → `spec`.
- New root issue → `spec` creates a task, user story or epic.
- Fog → `chart`.
- Approved epic or uncut user story → `breakdown`.
- One user story with leaves → `deliver`.
- One leaf → `implement`.
- Standalone bug → `fix`.
- Incoming issue or PR → `triage`.

A user story under an existing epic, a task under a US and a subtask are all
created by `breakdown`, never by `spec`.

The preflight lives in
[`context/references/repository-preflight.md`](../../skills/meta/context/references/repository-preflight.md).
