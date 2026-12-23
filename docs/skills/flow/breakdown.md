# breakdown

Splits an approved epic or user story into user stories, tasks and leaves with labels, dependencies and agent-ready bodies.

## When to use

- The root is approved and carries `kind:epic` or `kind:user-story`.
- It needs executable user stories, tasks or subtasks.
- You need to cut one US, a phase, N user stories, the whole epic or a standalone US.

## When not to

- The idea is still being shaped; use `grill` and then `spec`.
- The root is already cut and ready to build; use `deliver`.
- The item is a single leaf; use `implement`.

## What it needs

- The root body: an epic with its phase map, or a user story with its acceptance criteria.
- The repository preflight.
- A scope selector: one US, a phase, a list of US, the whole epic or the standalone US.

## What it produces

- US, task and subtask issues linked as sub-issues.
- `status:approved` and `ready-for:agent` on leaves, with `type:*` and `priority:*`.
- `blocked_by` dependencies and full US/leaf bodies.

## How it works

1. Read the root's phases or acceptance criteria, and its existing children.
2. Choose the hierarchy: from an epic, US → tasks; from a US, tasks. Subtasks only when a task needs several leaves.
3. List existing children and match by parent + normalized title; create only what is missing.
4. Write the issues from the US and leaf templates, link them and apply the labels.
5. Report created, existing and drifted items; hand each US to `deliver`.

It is additive: never overwrites or closes an existing child. Project drafts are a repository-specific surface: use them only when the repository workflow authorizes it, and never promote them without explicit permission.

## Example

A phase with five user stories becomes five `kind:user-story` issues, each with its task leaves. One story may be cut now and the other four later; the next run finds the existing five and only adds what is missing.

A standalone user story root is cut into its task leaves; `deliver` takes it once those tasks exist.

## Related skills

- [`spec`](spec.md) — Turns a new idea into a spec and a top-level issue.
- [`deliver`](deliver.md) — Implements one user story as a dependency-ordered stack.
- [`implement`](implement.md) — Implements one leaf with TDD, review and a record.
- [`context`](../meta/context.md) — Owns the repository preflight and the shared templates.

## Source

[`SKILL.md`](../../../skills/flow/breakdown/SKILL.md)
