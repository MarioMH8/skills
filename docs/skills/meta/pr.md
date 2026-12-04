# pr

Opens pull requests that make the decision easy: Summary, Scope, Work units, Verification, the repository checklist, out of scope, evidence and merge danger.

## When to use

- Opening a pull request.
- Turning a branch into a review.

## When not to

- You are merging, publishing or deploying; that is a human decision.

## What it needs

- An approved issue, a rebased branch and the checks.

## What it produces

- A PR with Summary, Scope, Work units, Verification, the repository checklist and Out of scope; Stack when the PR is chained.
- Evidence and merge danger when the change needs them.
- The checks that ran and the ones that did not.

## How it works

1. Read the repository's PR rules.
2. Write the title and the body, including the work units and the repository checklist.
3. Add the smallest visual and the evidence.
4. State the door, the blast radius and the rollback.

## Example

A UI change gets a before/after screenshot and `two-way / local`; a data migration gets `one-way / consumers`.

## Related skills

- [`commits`](commits.md) — Plans commits as reviewable work units with Conventional Commits and the repository's changeset rules.
- [`review`](../flow/review.md) — Reviews a diff along two axes: the repository's standards and the ticket's spec.
- [`implement`](../flow/implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.

## Source

[`SKILL.md`](../../../skills/meta/pr/SKILL.md)
