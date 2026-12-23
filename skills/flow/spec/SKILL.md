---
name: spec
description: >
  Turn a settled idea into a spec and a top-level issue: a task, a user story
  or an epic. Use after a grill, when a feature needs acceptance criteria, or
  when an effort needs a root issue for breakdown to cut.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.5"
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

When auditing a migration from document-driven specs to the epic/story/task
workflow, inspect both the current spec system and the repository's actual issue
hierarchy before proposing a mapping. Keep the audit and plan read-only until the
user explicitly asks to materialize issues; preserve the source requirements as
a contract, create only the near-term executable hierarchy, and do not invent
placeholder leaves. See [planning migration](references/planning-migration.md).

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

For a reusable engine or library, define its host-independent boundary
explicitly: inputs, outputs, allowed platform APIs, and forbidden framework or
application dependencies. Put framework-specific integration in an outer
adapter, and make the dependency boundary testable without naming a framework
or application store.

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

## Revalidate an existing spec after implementation changes

Use this workflow when an epic or user story predates substantial work in the
repository and the question is whether its promise still matches reality. This
is a drift review, not permission to rewrite or expand the backlog.

First classify the requested action. If the user asks only to verify that a
file, commit or update reached a branch, perform a read-only check: fetch/read
the named branch, verify the exact artifact and commit, and report the evidence.
Do not turn discoveries from that check into issue edits, new tickets, commits
or PRs unless the user separately authorized those changes. A broad earlier
approval applies only to its agreed scope, not newly discovered follow-up work.

1. Read the root issue, comments, decisions, acceptance criteria, phase map,
   exclusions and current child/dependency state from GitHub. Follow linked
   inventories or design records and verify that each referenced artifact
   actually exists.
2. Read the current repository guidance and state. Compare public exports,
   implementation, tests and user-facing docs with the issue; use the code as
   evidence, not the issue body or release notes alone. Check the latest relevant
   release when compatibility or publication status matters.
3. Build a concise delta table: still true, already delivered, superseded,
   missing from the original scope, and unresolved. Cite the exact issue, file,
   test or release for each consequential claim, and label inference separately
   from verified fact.
4. Reconcile affected children and dependencies using GitHub's parent/child
   relations and current states; cross-check textual references when present.
   Do not infer backlog totals from one search result or from prose mentions.
5. Recommend the smallest update that restores a truthful promise. Keep valid
   phases and tasks; separate unrelated repository hygiene from scope changes.
   If adding a new cross-cutting deliverable would materially change workload,
   present the alternatives and trade-offs before creating issues or changing
   commitments.
6. After the user settles any scope fork, update the root promise first, then
   only the affected stories/tasks. Read back each changed issue and verify its
   body, hierarchy and dependencies before reporting completion.

Do not turn a review or existence-check request into remote edits. For a drift
review, propose factual corrections and separate them from scope changes; apply
even factual corrections only when the user authorized edits. Defer new work,
new child issues and scope-changing commitments to the user's decision. A
missing linked document is not an inventory: verify whether it exists on the
named branch and decide with the user whether to create it or remove the
reference.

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
