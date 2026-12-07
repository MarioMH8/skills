---
name: spec
description: >
  Turn a settled idea into a spec and a top-level issue: a task, a user story
  or an epic. Use after a grill, when a feature needs acceptance criteria, or
  when an effort needs a root issue for breakdown to cut.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.4"
  category: flow
---

# Spec

A spec is a promise about what will be true when the work is done. The top-level
issue carries that promise; when it is a container, `breakdown` turns it into
leaves.

## When to use

- A `grill` produced a brief with decisions and open questions.
- A new root issue is needed: a `kind:task`, `kind:user-story` or `kind:epic`.
- A feature needs verifiable acceptance criteria.

Do not use it for an existing root that needs children (`breakdown`), a one-file
bug (`fix`) or an effort whose approach is still fog (`chart`).

## Step 1 — write the spec

Run the repository preflight in the `context` skill
(`references/repository-preflight.md`) first: it names the gate, the base branch,
the labels and where the record goes.

Keep it short enough to read in one sitting:

```
Problem:        what is wrong or missing today
Outcome:        what will be true afterwards
Acceptance:     verifiable statements, not intentions
Out of scope:   what this deliberately does not do
Dependencies:   issues, services, decisions
Test plan:      how each acceptance criterion is proven
Risks:          what could make this fail
```

An acceptance criterion that cannot be verified is not a criterion. Rewrite it
or move it to open questions.

## Step 2 — choose the top-level shape

| Size | Shape | Children |
| --- | --- | --- |
| One deliverable | `kind:task` | None; it is a leaf. |
| One user-facing outcome | `kind:user-story` | Tasks, via `breakdown`. |
| Several sessions or packages | `kind:epic` | US and tasks, via `breakdown`. |

`spec` creates roots. A US under an existing epic, a task under a US and a
subtask are created by `breakdown`.

The root is a **leaf** only when it is a `kind:task`; that task carries
`type:*` and `ready-for:*`. Epics and user stories are containers even before
they have children; a task with subtasks is a container. Do not create an epic
for a one-file change.

## Multi-finding tickets

A ticket with several findings is not automatically several work units. Split
only when a finding is independently reviewable and revertible: it has its own
behaviour, tests and reason to fail. Four rules for the same validation boundary
are one deliverable; four independent behaviours are four.

If the findings can be delivered independently, choose a user story or epic root
and let `breakdown` cut it; do not create children in `spec`. If they share a
boundary and a test, keep one task and list the units in the implementation plan.

## Step 3 — search before creating

```bash
gh issue list --state open --search "<terms>" --json number,title,labels
```

Update an existing issue instead of opening a near-duplicate. One issue per
decision; one ticket per deliverable.

## Step 4 — create the root issue

Create one issue, not a tree. Labels:

| Label | Where |
| --- | --- |
| `kind:epic` / `kind:user-story` / `kind:task` / `kind:subtask` | The root |
| `type:bug` / `type:feature` / `type:refactor` / `type:chore` / `type:docs` | The root `kind:task` (a leaf) |
| `priority:critical` / `high` / `medium` / `low` | The root |
| `status:approved` | The root, after the brief passes review |
| `ready-for:agent` / `ready-for:human` | The root `kind:task` (a leaf) |

Do not create children; `breakdown` does that. Dependencies use GitHub's native
`blocked_by`. The exact commands, including the database-id lookup, are in
[issue-commands.md](references/issue-commands.md).

## Step 5 — publish

- The root body contains the spec, with acceptance criteria as checkboxes.
- A root `kind:task` is the leaf: apply `type:*` and `ready-for:*`.
- A root user story or epic is the promise: `breakdown` adds its children. Do
  not add child placeholders.
- Promoted issues are already approved: do not send them through triage again.

## Degradation

No labels: use the repository's own vocabulary; do not invent a parallel one.
Sub-issues and dependencies are `breakdown`'s problem; `spec` only needs the
root labels.

## Handoff

- A root `kind:task` → `implement`.
- A root `kind:user-story` → `breakdown` (tasks) → `deliver`.
- A root `kind:epic` → `breakdown` (US and tasks) → `deliver` per US.
- A US under an existing epic → `breakdown`; do not use `spec` for children.

A root US without children is a container, not a leaf; `breakdown` cuts it.

## Never

- Create children; `breakdown` does that.
- Put `type:*` or `ready-for:*` on a container.
- Create an issue without acceptance criteria.
- Open a duplicate because searching was slower than creating.
- Hide several independent deliverables in one root: choose a US or epic and let
  `breakdown` cut it.
- Implement during `spec`.
