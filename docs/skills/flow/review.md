# review

Reviews a diff along two axes: the repository's standards and the ticket's spec.

## When to use

- A branch, a pull request or work in progress needs review.
- Before a merge decision.
- The work units are already committed.

## When not to

- There is no fixed point or no diff.
- You want the code rewritten; review leaves findings, not a rewrite.

## What it needs

- A fixed point (commit, branch, tag or merge base).
- The spec and the standards files.
- The Fowler smell baseline.
- The committed work units, with each planned unit in its own commit.

## What it produces

- A `## Standards` report and a `## Spec` report, side by side.
- Findings classified as blocker, should-fix or nit.
- A verdict and the checks that ran.
- Findings for narrating comments and standalone functions, with the exception named.

## How it works

1. Pin the fixed point.
2. Find the spec and the standards.
3. Run both axes as parallel reviewers when possible.
4. Apply the code-shape rules: comments only for why; functions belong to a class.
5. Aggregate without merging or reranking the axes.

If the review requires changes, commit them as follow-up work units and review
the new diff; do not amend a commit that has already been reviewed. A commit
that covers several planned units is a blocker; send it back to `commits` before
reviewing the diff.

## Example

A PR that fixes a title but adds a helper with feature envy gets a standards finding and a passing spec report; a comment that narrates the helper is a code-shape finding.

## Related skills

- [`implement`](implement.md) — Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.
- [`fix`](fix.md) — Fast path for a small bug: issue, reproduction, test, minimal fix, commit and review.
- [`pr`](../meta/pr.md) — Opens pull requests with Summary, Scope, Work units, Verification, the repository checklist, out of scope, evidence and merge danger.
- [`commits`](../meta/commits.md) — Plans commits as reviewable work units with Conventional Commits and the repository's changeset rules.
- [`context`](../meta/context.md) — Keeps the repository's memory consistent: glossaries, ADRs and implementation records.
- [`codebase-design`](../stack/codebase-design.md) — Gives a shared vocabulary for deep modules: a lot of behaviour behind a small interface, at a clean seam.

## Source

[`SKILL.md`](../../../skills/flow/review/SKILL.md)
