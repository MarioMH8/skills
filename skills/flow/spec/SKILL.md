---
name: spec
description: >
  Turn a settled idea into a spec and a GitHub issue hierarchy with labels and
  dependencies. Use after a grill, when a feature needs acceptance criteria and
  tickets, or when an epic must be split into work a single agent can pick up.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.2"
  category: flow
---

# Spec

A spec is a promise about what will be true when the work is done. The issue
hierarchy is how that promise reaches an agent one leaf at a time.

## When to use

- A `grill` produced a brief with decisions and open questions.
- A feature has more than one deliverable.
- An epic needs stories, tasks and dependencies.

Do not use it for a one-file bug (`fix`) or for an effort whose approach is
still fog (`chart`).

## Step 1 — write the spec

Run the [repository preflight](../../meta/context/references/repository-preflight.md)
first: it names the gate, the base branch, the labels and where the record goes.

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

## Step 2 — choose the hierarchy

| Size | Shape |
| --- | --- |
| One deliverable | A single `kind:task` |
| One user-facing outcome | `kind:user-story` + `kind:task` children |
| Several sessions or packages | `kind:epic` + `kind:user-story` + `kind:task` + `kind:subtask` |

The leaf (the issue with no children) carries `type:*` and `ready-for:*`. Epics,
user stories and tasks with subtasks are containers and carry `kind:*`,
`status:*` and `priority:*` only. Do not create an epic for a one-file change.

## Multi-finding tickets

A ticket with several findings is not automatically several work units. Split
only when a finding is independently reviewable and revertible: it has its own
behaviour, tests and reason to fail. Four rules for the same validation boundary
are one deliverable; four independent behaviours are four.

If the findings can be delivered independently, create child issues or chained
PRs. If they share a boundary and a test, keep one ticket and list the units in
the implementation plan.

## Step 3 — search before creating

```bash
gh issue list --state open --search "<terms>" --json number,title,labels
```

Update an existing issue instead of opening a near-duplicate. One issue per
decision; one ticket per deliverable.

## Step 4 — create parent and children

Create the parent first, then the children, then link them. Labels:

| Label | Where |
| --- | --- |
| `kind:epic` / `kind:user-story` / `kind:task` / `kind:subtask` | Every issue |
| `type:bug` / `type:feature` / `type:refactor` / `type:chore` / `type:docs` | The leaf that opens a PR |
| `priority:critical` / `high` / `medium` / `low` | Every issue |
| `status:approved` | Only after the brief passes review |
| `ready-for:agent` / `ready-for:human` | The leaf that opens a PR |

Dependencies use GitHub's native `blocked_by`. The exact commands, including the
database-id lookup, are in [issue-commands.md](references/issue-commands.md).

## Step 5 — publish

- The issue body contains the spec, with acceptance criteria as checkboxes.
- The parent body lists its children.
- Every child starts with `Part of #<parent>`.
- Promoted issues are already approved: do not send them through triage again.

## Degradation

No sub-issues: put a task list in the parent body and `Part of #N` in each
child. No native dependencies: start each child body with `Blocked by: #N`.
No labels: use the repository's own vocabulary; do not invent a parallel one.

## Handoff

An approved epic that needs executable work uses `breakdown`; `spec` is for
shaping a new idea. After breakdown, continue with `deliver` one user story at a
time. For a new promise, pick the first unblocked leaf and continue with
`implement`.

## Never

- Create an issue without acceptance criteria.
- Put `type:*` on an epic or a user story.
- Open a duplicate because searching was slower than creating.
- Hide several independent deliverables in one ticket.
- Implement during `spec`.
