# grill

Interviews you until every branch of the decision tree is resolved.

## When to use

- An idea, plan or design needs stress-testing before anyone commits.
- The requirements are fuzzy or the trade-offs are hidden.
- You want a shared language for a new domain.

## When not to

- The ticket is already precise and approved.
- The bug is small and the fix is obvious.

## What it needs

- The idea or plan.
- The repository's glossary and ADRs, if they exist.

## What it produces

- Resolved decisions, one branch at a time.
- Glossary entries and ADRs when a term or a hard decision lands.
- A handoff to `spec` or `implement`.

## How it works

1. Build the design tree of unresolved branches.
2. Ask one question at a time, frontier first.
3. Offer a recommended answer with its reason.
4. Record the decision before moving on.

## Example

An offline mode becomes questions about scope, sync conflicts, local storage and what happens when the user signs out.

## Related skills

- [`spec`](spec.md) — Turns a settled idea into a spec and a GitHub issue hierarchy with labels and dependencies.
- [`research`](research.md) — Investigates a question against primary sources and captures the findings in a cited Markdown note.
- [`chart`](chart.md) — Maps a large, foggy effort as decision tickets before committing to a build.
- [`context`](../meta/context.md) — Keeps the repository's memory consistent: glossaries, ADRs and implementation records.

## Source

[`SKILL.md`](../../../skills/flow/grill/SKILL.md)
