---
name: breakdown
description: >
  Split an approved epic into user stories, tasks and leaves with labels,
  dependencies and agent-ready bodies. Use when the epic exists and needs
  executable issues, not when the idea is still being shaped.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: flow
---

# Breakdown

An approved epic is a promise; breakdown turns it into work another agent can
pick up. It creates issues. It does not implement.

## When to use

- The epic is approved and carries `kind:epic`.
- It needs user stories, tasks or subtasks that another agent can claim.
- The request is to cut one US, a phase, N user stories or the whole epic.

## When not to

- The idea is still being shaped: use `grill` and then `spec`.
- The epic is already cut and the work is ready to build: use `deliver`.
- The item is a single leaf: use `implement`.
- The item is an incoming issue or pull request: use `triage`.

## Inputs

- The epic issue and its phase map.
- The repository's [preflight](../../meta/context/references/repository-preflight.md).
- A scope selector: one US, a phase (name or number), a list of US, or the
  whole epic. No selector means the whole epic. If the scope is ambiguous, ask
  before creating anything.
- Existing issues and sub-issues, to avoid duplicates.

Do not read or promote project drafts. That is a repository-specific planning
surface, not part of this portable skill.

## Step 1 — read the epic

Read the epic body, its phases, its acceptance criteria and its dependencies.
Read the repository's labels and issue hierarchy rules. If the epic has no
phase map, use the US or list selector; do not invent phases.

## Step 2 — choose the hierarchy

Default shape: **epic → user stories → tasks**. Add subtasks only when a task
needs more than one independently reviewable leaf or is too large for one PR.

- A **container** has children. It carries `kind`, `status` and `priority`; no
  `type:*` and no `ready-for:*`.
- A **leaf** has no children. It carries `kind`, `status:approved`,
  `ready-for:agent`, `type:*` and `priority:*`.
- A `kind:task` without subtasks is a leaf. A `kind:task` with subtasks is a
  container; the subtasks are the leaves.
- One US should be deliverable in one `deliver` run. Split it when it cannot.

## Step 3 — check what exists

List the epic's sub-issues and the US's existing children. Match a candidate by
**parent relation + normalized title**. If the match is ambiguous, ask.

- Create only what is missing.
- Never overwrite a body or a label on an existing child.
- Never close or delete a child that disappeared from the epic.
- Report the drift: missing children, children no longer in the epic and
  title/label mismatches. A person decides what to do with them.

## Step 4 — write the issues

Use the templates:

- [US template](references/us-template.md)
- [Leaf template](references/leaf-template.md)

Create the US first, then its tasks and subtasks, then link the sub-issues and
the `blocked_by` edges. Use the commands in
[issue-commands.md](../spec/references/issue-commands.md); fall back to task
lists and `Blocked by:` lines when the repository lacks sub-issues.

Labels:

| Item | Labels |
| --- | --- |
| US | `kind:user-story`, `status:approved`, `priority:*` |
| Task with subtasks | `kind:task`, `status:approved`, `priority:*` |
| Leaf | `kind:task` or `kind:subtask`, `status:approved`, `ready-for:agent`, `type:*`, `priority:*` |

The parent's context is not repeated in full: the US links the epic and the leaf
links the US. Each body is still self-contained enough for an agent to start.

## Step 5 — hand off

Report what was created, what already existed and what drifted. Hand each US to
`deliver`, one US per run. Do not implement, merge or deploy.

## Never

- Create a leaf without acceptance criteria and a test plan.
- Put `type:*` or `ready-for:*` on a container.
- Create a second child because the title changed.
- Promote or edit project drafts.
- Implement during breakdown.
