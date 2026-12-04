# triage

Moves incoming issues and pull requests through a small state machine and publishes an agent-ready brief.

## When to use

- An issue or PR arrives from someone else.
- The backlog has items with no state.

## When not to

- The ticket was produced by `spec` or `breakdown`; it is already agent-ready.
- You are implementing, not deciding what the item is.

## What it needs

- The issue or PR, its comments and its diff.
- The repository preflight.
- The labels, the glossary and `docs/out-of-scope/`.

## What it produces

- One category and one state per item.
- A verification result: confirmed, failed or insufficient detail.
- A brief, a needs-info note or a wont-fix reason.

## How it works

1. Show the unlabelled, needs-info and unassigned buckets.
2. Gather context and check for duplicates or prior rejections.
3. Recommend a category and state, then verify the claim.
4. Grill if needed and apply the outcome.

## Example

A vague feature request becomes a needs-info note with two concrete questions; a reproduced bug becomes an agent-ready brief.

## Related skills

- [`grill`](grill.md) — Interviews you until every branch of the decision tree is resolved.
- [`spec`](spec.md) — Turns a settled idea into a spec and a GitHub issue hierarchy with labels and dependencies.
- [`breakdown`](breakdown.md) — Cuts an approved epic into user stories, tasks and leaves.
- [`deliver`](deliver.md) — Implements one user story as a dependency-ordered stack.
- [`implement`](implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.
- [`context`](../meta/context.md) — Keeps the repository's memory consistent: glossaries, ADRs and implementation records.

## Source

[`SKILL.md`](../../../skills/flow/triage/SKILL.md)
