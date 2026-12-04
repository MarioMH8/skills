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
- A PR may contain several commits; one commit per PR is not a rule.
- A pre-staging audit that keeps one unit per commit.
- A Conventional Commit message.
- A changeset when package behaviour changed.
- Commits ready for review; review fixes are new work units.

## How it works

1. Check the work-unit plan and group the diff by reason to review, not by file type.
2. Write the type and scope.
3. Add the body only when it explains why.
4. Run the pre-staging audit, then stage and commit one unit at a time.
5. Review the committed diff; commit review fixes as new units, never amendments.

## Example

A `feat` and a dependency bump become two commits, not one `feat: update stuff`. A PR can contain both commits; it does not need to collapse them into one.

## Related skills

- [`implement`](../flow/implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.
- [`fix`](../flow/fix.md) — Fast path for a small bug: issue, reproduction, test, minimal fix, commit and review.
- [`pr`](pr.md) — Opens pull requests with Summary, Scope, Work units, Verification, the repository checklist, out of scope, evidence and merge danger.
- [`review`](../flow/review.md) — Reviews a diff along two axes: the repository's standards and the ticket's spec.

## Source

[`SKILL.md`](../../../skills/meta/commits/SKILL.md)
