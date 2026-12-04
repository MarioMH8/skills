# spec

Turns a settled idea into a spec and a top-level issue: a task, a user story or an epic.

## When to use

- A `grill` has resolved the decisions.
- A feature needs verifiable acceptance criteria.
- A new root issue is needed: a `kind:task`, `kind:user-story` or `kind:epic`.

## When not to

- The idea is still open; go back to `grill`.
- The root exists and needs children; use `breakdown`.
- The change is a one-file bug; use `fix`.

## What it needs

- The settled decisions.
- The repository preflight.
- The repository's issue templates, labels and glossary.

## What it produces

- A spec with acceptance criteria.
- One root issue: a `kind:task`, `kind:user-story` or `kind:epic`.
- `type:*` and `ready-for:*` only when the root is a task (a leaf).

## How it works

1. Write the problem, the outcome and the acceptance criteria.
2. Choose the smallest root shape: task, user story or epic.
3. Search for duplicates before creating anything.
4. Create one issue, apply its labels and stop. `breakdown` adds children.

A root user story or epic is a container even before it has children; `breakdown`
cuts it. A root task is a leaf and goes straight to `implement`.

## Example

Offline mode becomes a `kind:epic`. `breakdown` cuts it into two user stories,
one task per surface and a subtask for the sync conflict rule.

## Related skills

- [`grill`](grill.md) — Interviews you until every branch of the decision tree is resolved.
- [`breakdown`](breakdown.md) — Cuts an approved epic or user story into user stories, tasks and leaves.
- [`deliver`](deliver.md) — Implements one user story as a dependency-ordered stack.
- [`implement`](implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.
- [`triage`](triage.md) — Moves incoming issues and pull requests through a small state machine and publishes an agent-ready brief.
- [`context`](../meta/context.md) — Keeps the repository's memory consistent: glossaries, ADRs and implementation records.

## Source

[`SKILL.md`](../../../skills/flow/spec/SKILL.md)
