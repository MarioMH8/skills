# How work flows

There is no separate router. The work item's `kind` and `type` choose the entry
point, and every skill runs the shared repository preflight.

## By kind

| Work item | Path |
| --- | --- |
| `kind:epic` | `breakdown` → `deliver` per US |
| `kind:user-story` | `deliver`; run `breakdown` first if it is not cut yet |
| `kind:task` / `kind:subtask` | `implement` → `review` → `pr` |
| Bug | `fix`, or a `type:bug` leaf inside a US |

A container (an epic, a user story or a task with children) is not a leaf. A
leaf is the issue with no children; it is the only one that opens a PR.

## The three layers

- `flow` chooses the path and the order.
- `stack` chooses how the code is written.
- `meta` chooses how the work is recorded and delivered.

The repository wins over all three. If its labels, hierarchy or gates differ,
the skills follow the repository and say so.

## Handoffs

- New idea → `grill` → `spec`.
- Fog → `chart`.
- Approved epic → `breakdown`.
- One user story → `deliver`.
- One leaf → `implement`.
- Standalone bug → `fix`.
- Incoming issue or PR → `triage`.

The preflight lives in
[`context/references/repository-preflight.md`](../../skills/meta/context/references/repository-preflight.md).
