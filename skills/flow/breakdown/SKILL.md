---
name: breakdown
description: >
  Split an approved epic or user story into user stories, tasks and leaves with
  labels, dependencies and agent-ready bodies. Use when the root exists and
  needs executable issues, not when the idea is still being shaped.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.3"
  category: flow
---

# Breakdown

An approved epic or standalone user story is a promise; breakdown turns it into
work another agent can pick up. It creates issues. It does not implement.

## When to use

- The root is approved and carries `kind:epic` or `kind:user-story`.
- It needs user stories, tasks or subtasks that another agent can claim.
- The request is to cut one US, a phase, N user stories, the whole epic or a
  standalone US.

## When not to

- The idea is still being shaped: use `grill` and then `spec`.
- The root is already cut and the work is ready to build: use `deliver`.
- The item is a single leaf: use `implement`.
- The item is an incoming issue or pull request: use `triage`.

## Inputs

- The root issue: an epic with its phase map, or a user story with its
  acceptance criteria.
- The repository preflight in the `context` skill
  (`references/repository-preflight.md`).
- A scope selector: one US, a phase (name or number), a list of US, the whole
  epic or the standalone US. No selector means the whole root. If the scope is
  ambiguous, ask before creating anything.
- Existing issues and sub-issues, to avoid duplicates.

Check repository-specific planning instructions before deciding which planning
surfaces are valid inputs. A repo may explicitly authorize reading project
drafts as the source for a selected phase or story; use them as scope/context
without treating that as approval to promote or create issues. Follow that
repo's approval and promotion gate before materializing drafts as issues, and
never edit or promote drafts unless explicitly authorized.

## Step 1 — read the root

Read the root body, its acceptance criteria and its dependencies. For an epic,
read its phases; for a user story, read its existing tasks. Read the repository's
labels and issue hierarchy rules. If an epic has no phase map, use the US or list
selector; if a US has no tasks, create tasks. Do not invent phases or tasks.

## Step 2 — choose the hierarchy

- **Root epic:** default shape is **epic → user stories → tasks**. Add subtasks
  only when a task needs more than one independently reviewable leaf or is too
  large for one PR.
- **Root user story:** default shape is **user story → tasks**. Add subtasks only
  when a task needs several leaves.

An epic or user story is always a **container**, even before it has children. A
`kind:task` without subtasks is a leaf; a `kind:task` with subtasks is a
container and its subtasks are the leaves. A **leaf** is a task or subtask with
no children; it carries `kind`, `status:approved`, `ready-for:agent`, `type:*`
and `priority:*`. A container carries `kind`, `status` and `priority`; no
`type:*` and no `ready-for:*`.

One US should be deliverable in one `deliver` run. Split it when it cannot.

## Step 3 — reconcile the plan with current state

For a newly approved root, inspect its children as below. When resuming or
revising an existing breakdown, also compare the plan with the repository and
work delivered since it was written: read the current branch/status, recent
relevant commits and PRs, then verify each claimed file or artifact in the
canonical checkout and each claimed delivery against GitHub. Search the code for
new public surfaces or architecture (for example, a CLI, API or server) before
copying the old scope forward. Treat an issue's file link or decision-log claim
as a lead, not proof that the artifact exists; if a cited source is missing,
record that fact and name the actual evidence the plan will use instead.

List the root's children: an epic's sub-issues or a US's tasks. Match a candidate
by **parent relation + normalized title**. If the match is ambiguous, ask.
Inspect native dependency edges as well as the labels and textual `Blocked by:`
references; a ready label means the work is approved for an executor, not that
it is unblocked. Never infer runnable issue counts from labels or prose alone.

- Create only what is missing.
- Never overwrite a body or a label on an existing child without explicit
  authorization; for a requested plan revision, make only the authorized
  edits and preserve unrelated decisions and issue identity.
- Never close or delete a child that disappeared from the root.
- Report the drift: missing children, children no longer in the root and
  title/label mismatches. A person decides what to do with them.
- When adding a cross-cutting workstream, define its ownership, dependency
  boundary and acceptance criteria at both parent and leaf level, then verify
  that the parent-child links, blockers and scope counts all agree.

## Step 4 — write the issues

Use the templates:

- [US template](references/us-template.md)
- [Leaf template](references/leaf-template.md)

For an epic, create the US first, then its tasks and subtasks. For a US, create
its tasks and subtasks. Link the sub-issues and the `blocked_by` edges. Use the
commands in the `spec` skill's `references/issue-commands.md`; fall back
to task lists and `Blocked by:` lines when the repository lacks sub-issues.

Labels:

| Item | Labels |
| --- | --- |
| US | `kind:user-story`, `status:approved`, `priority:*` |
| Task with subtasks | `kind:task`, `status:approved`, `priority:*` |
| Leaf | `kind:task` or `kind:subtask`, `status:approved`, `ready-for:agent`, `type:*`, `priority:*` |

The parent's context is not repeated in full: the US links its parent when it has
one, and the leaf links its US. Each body is still self-contained enough for an
agent to start.

## Step 5 — hand off

Report what was created, what already existed and what drifted. Hand each US to
`deliver`, one US per run. A standalone US goes to `deliver` once it has tasks.
Do not implement, merge or deploy.

## Never

- Create a leaf without acceptance criteria and a test plan.
- Put `type:*` or `ready-for:*` on a container.
- Create a second child because the title changed.
- Treat a draft as approved work, or promote/edit it, unless the repository's
  documented workflow or the user explicitly authorizes that state change.
- Implement during breakdown.
