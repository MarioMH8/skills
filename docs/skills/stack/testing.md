# testing

Writes Bun tests at pre-agreed seams, with the right layout and the repository's Object Mother and mock conventions.

## When to use

- Adding a test or designing a test structure.
- A suite is failing or flaky.

## When not to

- The seam is not agreed; settle it with `codebase-design` first.
- You want to test private implementation details.

## What it needs

- A public seam.
- The repository's test layout and mothers.

## What it produces

- Tests that assert behaviour, not implementation.
- Mothers and mocks that match the existing layer.

## How it works

1. Agree the seam and what it catches.
2. Pick the layout: co-located or mirrored `tests/`.
3. Use a Mother for valid data and a mock for a port.
4. Run red, then green, one vertical slice at a time.

## Example

A handler test uses `EntityMother` and `MockRepository`, asserts the result and the published event.

## Related skills

- [`implement`](../flow/implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.
- [`fix`](../flow/fix.md) — Fast path for a small bug: issue, reproduction, test, minimal fix, review and commit.
- [`codebase-design`](codebase-design.md) — Gives a shared vocabulary for deep modules: a lot of behaviour behind a small interface, at a clean seam.
- [`hexagonal`](hexagonal.md) — Structures TypeScript in domain, application and infrastructure layers with explicit ports and `Either`-based errors.

## Source

[`SKILL.md`](../../../skills/stack/testing/SKILL.md)
