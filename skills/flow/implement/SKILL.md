---
name: implement
description: >
  Implement one approved leaf ticket with TDD, a two-axis review and an
  implementation record. Use when a ticket is approved and unblocked, or when
  the user asks to build a specific issue.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: flow
---

# Implement

One ticket, one branch, one review, one record. An epic is not a ticket.

## Preconditions

- The ticket is approved: `status:approved`, or the repository's equivalent.
- Acceptance criteria are verifiable.
- Blockers are closed.
- It is a leaf (`kind:task` or `kind:subtask`), not an epic or a user story.

If any of these fails, stop and go back to `spec` or `triage`. Do not implement
a vague ticket and discover the scope in the diff.

## Step 1 — read

- The issue and all its comments.
- The parent story and the epic, for context.
- `GLOSSARY.md` (or legacy `CONTEXT.md`), `GLOSSARY-MAP.md` (or legacy
  `CONTEXT-MAP.md`) and the ADRs that touch the area.
- `AGENTS.md`, `CONTRIBUTING.md`, `docs/agents/*`.

## Step 2 — claim and branch

- Assign the issue to yourself and move it to `status:in-progress`.
- Branch from the repository's base branch with a conventional name, for example
  `feat/42-ticket-slug`.
- Comment on the issue only if the repository expects it.

## Step 3 — build

- Use `testing` for the red-green loop: one failing test at a time.
- Use `commits` for work units: code, test and record together.
- Run the narrowest check after each slice; run the full suite once at the end.
- Keep the diff inside the ticket. When scope grows, stop and open a child
  issue instead of absorbing it silently.

## Step 4 — review

- Run `review` against the ticket's acceptance criteria and the repository
  standards.
- If the review finds a real deficit, open a child issue under the parent (or
  under this ticket when there is no parent), label it with the same `kind:*`
  level and iterate. Do not hide the deficit in the pull request description.
- A nit is not a deficit. Do not turn taste into scope.

## Step 5 — record

Write `docs/content/<issue>-<slug>.md` when the repository uses that folder and
the change is standard or epic. Use [record-template.md](references/record-template.md).
A fast-path change records only a decision worth preserving.

## Step 6 — deliver

- Commit in work units.
- Add a changeset when the repository uses changesets and package behavior
  changed.
- Open the pull request with `Closes #<issue>` and the checks actually run.
- Never merge, publish or deploy.

## Stop conditions

Stop and report instead of guessing when:

- An acceptance criterion cannot be verified.
- The change requires a contract decision nobody made.
- Two tickets need the same file and one is not merged.
- The fix grows beyond the ticket by more than a small fraction.

Stopping is a valid outcome. A wrong implementation is not.
