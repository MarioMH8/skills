# fix

Fast path for a small bug: issue, reproduction, test, minimal fix, commit and review.

## When to use

- The bug has a known trigger.
- The change is small and does not touch a public contract.
- The repository gate is known.

## When not to

- The cause is unknown or intermittent; use `diagnose`.
- The fix spans several packages or changes a contract; use `grill` → `spec`.

## What it needs

- The issue gate from `CONTRIBUTING.md`.
- A reproduction and the failing test.

## What it produces

- A `type:bug` issue when the repository has an issue tracker; do not invent one when it has none.
- A failing test and a minimal fix.
- A commit, a review and a pull request.

## How it works

1. Read the gate.
2. Reproduce the bug and capture the output.
3. Write the failing test, then the minimal fix.
4. Commit the work unit.
5. Review the committed diff and open the PR.

## Example

A note with an empty title is accepted; `fix` reproduces it, adds the test, trims the title before validation and ships one commit.

## Related skills

- [`diagnose`](diagnose.md) — Finds the root cause of a hard bug or a performance regression before changing code.
- [`testing`](../stack/testing.md) — Writes Bun tests at pre-agreed seams, with the right layout and the repository's Object Mother and mock conventions.
- [`review`](review.md) — Reviews a diff along two axes: the repository's standards and the ticket's spec.
- [`commits`](../meta/commits.md) — Plans commits as reviewable work units with Conventional Commits and the repository's changeset rules.
- [`pr`](../meta/pr.md) — Opens pull requests with Summary, Scope, Work units, Verification, the repository checklist, out of scope, evidence and merge danger.

## Source

[`SKILL.md`](../../../skills/flow/fix/SKILL.md)
