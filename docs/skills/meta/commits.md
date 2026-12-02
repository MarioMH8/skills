# commits

Plans commits as reviewable work units with Conventional Commits and the repository's changeset rules.

## When to use

- Splitting work before a commit.
- A diff mixes unrelated changes.
- A package change needs a changeset.

## When not to

- You are still deciding what the change is; finish the work first.

## What it needs

- The diff and the repository's commit rules.

## What it produces

- One commit per work unit.
- A Conventional Commit message.
- A changeset when package behaviour changed.

## How it works

1. Group the diff by reason to review, not by file type.
2. Write the type and scope.
3. Add the body only when it explains why.
4. Stage and commit one unit at a time.

## Example

A feature and a dependency bump become two commits, not one `feat: update stuff`.

## Related skills

- [`implement`](../flow/implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.
- [`fix`](../flow/fix.md) — Fast path for a small bug: issue, reproduction, test, minimal fix, review and commit.
- [`pr`](pr.md) — Opens pull requests that make the decision easy: a visual summary, evidence, merge danger and the repository gates.
- [`review`](../flow/review.md) — Reviews a diff along two axes: the repository's standards and the ticket's spec.

## Source

[`SKILL.md`](../../../skills/meta/commits/SKILL.md)
