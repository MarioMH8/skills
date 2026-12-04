# breakdown

Splits an approved epic into user stories, tasks and leaves with labels, dependencies and agent-ready bodies.

## When to use

- The epic is approved and carries `kind:epic`.
- It needs executable user stories, tasks or subtasks.
- You need to cut one US, a phase, N user stories or the whole epic.

## When not to

- The idea is still being shaped; use `grill` and then `spec`.
- The epic is already cut and ready to build; use `deliver`.
- The item is a single leaf; use `implement`.

## What it needs

- The epic body and its phase map.
- The repository preflight.
- A scope selector: one US, a phase, a list of US or the whole epic.

## What it produces

- US, task and subtask issues linked as sub-issues.
- `status:approved` and `ready-for:agent` on leaves, with `type:*` and `priority:*`.
- `blocked_by` dependencies and full US/leaf bodies.

## How it works

1. Read the epic's phases, acceptance criteria and dependencies.
2. Choose the hierarchy: US → tasks by default; subtasks only when a task needs several leaves.
3. List existing children and match by parent + normalized title; create only what is missing.
4. Write the issues from the US and leaf templates, link them and apply the labels.
5. Report created, existing and drifted items; hand each US to `deliver`.

It is additive: never overwrites or closes an existing child. Project drafts are a repository-specific surface and stay outside this skill.

## Example

A phase with five user stories becomes five `kind:user-story` issues, each with its task leaves. One story may be cut now and the other four later; the next run finds the existing five and only adds what is missing.

## Related skills

- [`spec`](spec.md) — Turns a new idea into a spec and an issue hierarchy.
- [`deliver`](deliver.md) — Implements one user story as a dependency-ordered stack.
- [`implement`](implement.md) — Implements one leaf with TDD, review and a record.
- [`context`](../meta/context.md) — Owns the repository preflight and the shared templates.

## Source

[`SKILL.md`](../../../skills/flow/breakdown/SKILL.md)
