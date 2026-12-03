# simplify

Removes unnecessary complexity from a recent diff without changing behaviour.

## When to use

- The code works but the diff is noisy.
- Before `review`, after an implementation or a fix.
- A fix left dead code, a duplicated branch or a comment that restates the code; see [typescript](../stack/typescript.md) for the comment policy.

## When not to

- The behaviour is still changing.
- The change is a broad refactor; use `chart` or `spec`.

## What it needs

- A recent diff and a green test suite.
- A fixed point to compare against.

## What it produces

- A smaller diff with the same behaviour.
- A list of what was removed and why.

## How it works

1. Read the diff through the complexity lenses.
2. Classify each finding as dead, duplicated, speculative or noisy; a comment that restates the code is removed or the name is fixed.
3. Apply only the safe removals.
4. Re-run the tests and hand off to `review`.

## Example

A fix adds a helper that wraps one call; `simplify` inlines it and removes the unused option.

## Related skills

- [`review`](review.md) — Reviews a diff along two axes: the repository's standards and the ticket's spec.
- [`implement`](implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.
- [`fix`](fix.md) — Fast path for a small bug: issue, reproduction, test, minimal fix, review and commit.
- [`codebase-design`](../stack/codebase-design.md) — Gives a shared vocabulary for deep modules: a lot of behaviour behind a small interface, at a clean seam.
- [`typescript`](../stack/typescript.md) — Writes TypeScript that survives the strictest preset and owns the comment and class rules.

## Source

[`SKILL.md`](../../../skills/flow/simplify/SKILL.md)
