# implement

Implements one approved leaf ticket with TDD, a two-axis review and an implementation record.

## When to use

- The ticket is approved and unblocked.
- The user asks to build a specific leaf.

## When not to

- The ticket is unapproved or blocked.
- The work is still a multi-ticket epic; use `chart` and `spec` first.
- The item is a user story; use `deliver`.

## What it needs

- The issue, its comments, the parent story and the epic.
- The glossary, ADRs and `AGENTS.md`.
- A branch from the correct base.

## What it produces

- A work-unit plan with code, tests, docs, changeset and revert boundary.
- Code and tests in small commits, one commit per work unit; a leaf may need
  several commits.
- A review of the committed diff with no blockers; review fixes are new units.
- `docs/content/<issue>-<slug>.md` with pasted results.
- One or more work-unit commits and a pull request when run alone; commits and no PR when `deliver` coordinates.

## How it works

1. Read the ticket and its context.
2. Claim the ticket and create the branch. When `deliver` coordinates, use the
   base branch it passes for the stacked leaf.
3. List the work units and forecast the diff size. Name every unit; a single
   commit is only correct when there is one.
4. Build in vertical TDD slices, committing one unit at a time. A leaf is one
   PR, not one commit.
5. Review the committed work units, write the record and deliver through `pr`;
   when `deliver` coordinates, return after the record. Before the PR, verify
   each planned unit has its own commit; review fixes are new commits, not
   amendments.

## Example

A task to reject empty note titles gets a failing test, the validation fix, a review and a record with the `bun test` output.

## Related skills

- [`spec`](spec.md) — Turns a settled idea into a spec and a top-level issue.
- [`deliver`](deliver.md) — Implements one user story as a dependency-ordered stack; stops each leaf before `pr`.
- [`testing`](../stack/testing.md) — Writes Bun tests at pre-agreed seams, with the right layout and the repository's Object Mother and mock conventions.
- [`review`](review.md) — Reviews a diff along two axes: the repository's standards and the ticket's spec.
- [`commits`](../meta/commits.md) — Plans commits as reviewable work units with Conventional Commits and the repository's changeset rules.
- [`pr`](../meta/pr.md) — Opens pull requests with Summary, Scope, Work units, Verification, the repository checklist, out of scope, evidence and merge danger.
- [`context`](../meta/context.md) — Keeps the repository's memory consistent: glossaries, ADRs and implementation records.

## Source

[`SKILL.md`](../../../skills/flow/implement/SKILL.md)
