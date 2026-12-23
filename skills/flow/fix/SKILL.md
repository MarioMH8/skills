---
name: fix
description: >
  Fast path for a small bug: issue, reproduction, test, minimal fix, commit and
  review. Use when the bug has a known trigger, the change is small, and the
  repository's issue gate can be satisfied without a spec.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.4"
  category: flow
---

# Fix

The fast path skips planning, not accountability. There is always an issue.

## Limits

Stay on the fast path only when all of these are true:

- One production file, or about 80 changed lines.
- No public contract, data format or URL change.
- No new dependency.
- The cause is understood; the reproduction is stable.

If any limit breaks, stop and switch to `diagnose` or `spec`. A refactor
smuggled into a bug fix is not a fast path.

## Step 1 — read the gate

- `CONTRIBUTING.md`, `AGENTS.md` and `docs/agents/*`.
- The repository preflight in the `context` skill
  (`references/repository-preflight.md`).
- Does the repository require an approved issue before a pull request?
- Which checks run on a pull request?

If the repository uses an issue tracker, open a `type:bug` issue before touching
code even when it has no approval gate. If the repository has no issue tracker,
do not invent one; proceed with the local fix and record the gap. The
repository's gate adds any required status or approval; it does not replace the
issue.

## Step 2 — reproduce

- Write the smallest failing test, or a command that fails for the right reason.
- Confirm it fails before the fix and passes after.
- If the cause is not obvious after a short attempt, switch to `diagnose`. Do
  not guess your way through a loop.

## Step 3 — fix

- Minimal change: the smallest diff that makes the reproduction pass.
- No drive-by cleanups, no renamed files, no dependency bumps.
- Run the narrow suite, then the repository's required checks.

## Step 4 — commit the work unit

- Use `commits` for the work unit: test, fix and record together.
- Add a changeset only when package behavior changed.

## Step 5 — review

- Run `review` after the commit. The review surface is the committed diff.
- If review finds a blocker, fix it and commit the follow-up as a new work
  unit; do not amend a commit that has already been reviewed.
- Re-run the checks that the change invalidates.

## Step 6 — pull request

- Body: what broke, the reproduction, the fix, the checks run.
- Link the issue with `Closes #<n>`.
- Never merge or deploy.

## Never

- Fix without a reproduction.
- Work without an issue when the repository has an issue tracker.
- Review uncommitted work; commit the work unit first.
- Fold review fixes into the reviewed commit.
- Bundle a refactor or a style sweep.
- Claim a check passed when it could not run.
