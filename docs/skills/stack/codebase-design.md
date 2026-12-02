# codebase-design

Gives a shared vocabulary for deep modules: a lot of behaviour behind a small interface, at a clean seam.

## When to use

- Designing or improving a module interface.
- Deciding where a seam goes.
- Making code easier to test or navigate.

## When not to

- You need implementation details; write the code.
- The repository already has a settled architecture and no design question.

## What it needs

- A module, an interface or a seam to reason about.

## What it produces

- A clearer interface and seam decision.
- A test surface the callers can use.

## How it works

1. Name the module and its interface.
2. Ask whether the interface can be smaller.
3. Apply the deletion test and the adapter rule.
4. Place the seam where something actually varies.

## Example

A repository with one adapter is a hypothetical seam; adding an in-memory fake for tests makes it a real one.

## Related skills

- [`testing`](testing.md) — Writes Bun tests at pre-agreed seams, with the right layout and the repository's Object Mother and mock conventions.
- [`hexagonal`](hexagonal.md) — Structures TypeScript in domain, application and infrastructure layers with explicit ports and `Either`-based errors.
- [`review`](../flow/review.md) — Reviews a diff along two axes: the repository's standards and the ticket's spec.

## Source

[`SKILL.md`](../../../skills/stack/codebase-design/SKILL.md)
