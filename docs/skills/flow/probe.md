# probe

Answers one design question with throwaway code, then keeps the answer and drops the code.

## When to use

- A state model, a UI shape or a performance assumption cannot be settled on paper.
- The risk is high enough to justify a prototype.

## When not to

- The question is answerable from the docs; use `research`.
- You are building the production implementation.

## What it needs

- One question, a timebox and a throwaway branch.

## What it produces

- An answer with evidence.
- A recorded decision.
- No production code.

## How it works

1. Define the question and what would answer it.
2. Build the smallest probe that tests it.
3. Observe or measure, then record the answer.
4. Delete the probe or mark it as debug material.

## Example

A virtualised list feels wrong; a 40-line probe measures the scroll and proves the issue is the row height, not the library.

## Related skills

- [`chart`](chart.md) — Maps a large, foggy effort as decision tickets before committing to a build.
- [`grill`](grill.md) — Interviews you until every branch of the decision tree is resolved.
- [`codebase-design`](../stack/codebase-design.md) — Gives a shared vocabulary for deep modules: a lot of behaviour behind a small interface, at a clean seam.
- [`research`](research.md) — Investigates a question against primary sources and captures the findings in a cited Markdown note.

## Source

[`SKILL.md`](../../../skills/flow/probe/SKILL.md)
