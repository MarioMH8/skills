# spec

Turns a settled idea into a spec and a GitHub issue hierarchy with labels and dependencies.

## When to use

- A `grill` has resolved the decisions.
- A feature needs verifiable acceptance criteria.
- An epic needs stories, tasks and dependencies.

## When not to

- The idea is still open; go back to `grill`.
- The epic is approved and only needs cutting; use `breakdown`.
- The change is a one-file bug; use `fix`.

## What it needs

- The settled decisions.
- The repository preflight.
- The repository's issue templates, labels and glossary.

## What it produces

- A spec with acceptance criteria.
- Epic, story, task and subtask issues linked with `blocked_by`.
- `type:*` and `ready-for:*` on the leaf.

## How it works

1. Write the problem, the outcome and the acceptance criteria.
2. Choose the smallest hierarchy that fits. Split only by independent deliverable, not by finding count.
3. Search for duplicates before creating anything.
4. Create the parent and children, link them and label the leaf.

## Example

Offline mode becomes an epic, two user stories, one task per surface and a subtask for the sync conflict rule.

## Related skills

- [`grill`](grill.md) — Interviews you until every branch of the decision tree is resolved.
- [`breakdown`](breakdown.md) — Cuts an approved epic into user stories, tasks and leaves.
- [`deliver`](deliver.md) — Implements one user story as a dependency-ordered stack.
- [`implement`](implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.
- [`triage`](triage.md) — Moves incoming issues and pull requests through a small state machine and publishes an agent-ready brief.
- [`context`](../meta/context.md) — Keeps the repository's memory consistent: glossaries, ADRs and implementation records.

## Source

[`SKILL.md`](../../../skills/flow/spec/SKILL.md)
