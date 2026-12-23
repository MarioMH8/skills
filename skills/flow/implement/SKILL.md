---
name: implement
description: >
  Implement one approved leaf ticket with TDD, a two-axis review and an
  implementation record. Use when a ticket is approved and unblocked, or when
  the user asks to build a specific issue.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.6"
  category: flow
---

# Implement

One ticket, one branch, one review, one record. An epic is not a ticket. A leaf
is one PR, not one commit: a PR may contain several work-unit commits.

## Preconditions

- The ticket is approved: `status:approved`, or the repository's equivalent.
- Acceptance criteria are verifiable.
- Blockers are closed.
- It is a leaf (`kind:task` or `kind:subtask`), not an epic or a user story.

If any of these fails, stop and go back to `spec` or `triage`. Do not implement
a vague ticket and discover the scope in the diff. An explicit request to
implement does not change a ticket's approval state: do not change labels or
start implementation while its required approval gate is unmet; ask the
maintainer to approve it first. This applies to sequential backlogs too: approval
to continue after one PR lands is not approval for the next issue. Re-check each
issue's live gate before claiming it; if approval is pending, stop at that issue
without adding `status:approved` yourself.

## Step 1 — read

- The issue and all its comments.
- The parent story and the epic, for context.
- The repository preflight in the `context` skill
  (`references/repository-preflight.md`).
- `GLOSSARY.md` (or legacy `CONTEXT.md`), `GLOSSARY-MAP.md` (or legacy
  `CONTEXT-MAP.md`) and the ADRs that touch the area.
- `AGENTS.md`, `CONTRIBUTING.md`, `docs/agents/*`.

## Step 2 — claim and branch

- Assign the issue to yourself and move it to `status:in-progress`.
- Branch from the repository's base branch, or from the base `deliver` passes for
  a stacked leaf, with a conventional name such as `feat/42-ticket-slug`.
- Comment on the issue only if the repository expects it.

## Step 3 — plan the work units

Before writing code, list the units this ticket contains. A unit is one
behaviour or deliverable that can be reviewed and reverted on its own.

```text
Work unit: <behaviour>
  code:
  tests:
  docs:        <behaviour docs> | N/A
  changeset:   <...> | N/A
  revert:      <what can be removed alone>
```

- One behaviour is one unit. Several independent behaviours are several units,
  child issues or chained PRs; decide before the diff mixes them.
- If the forecast approaches ~400 changed lines, stop and split now.
- Write the plan in the issue or the implementation record; keep it visible.
- Name every unit before code. A single commit is correct only when the plan has
  one unit; "one commit per leaf" is not a default.

## Step 4 — build

- Use `testing` for the red-green loop: one failing test at a time.
- Follow the plan; commit one unit at a time with `commits`: code, test and
  record together. Do not `git add .` and call the leaf done when the plan has
  several units.
- Run the narrowest check after each slice; run the full suite once at the end. Preserve each command's real exit status: run it directly, or use a pipeline that preserves it (for example, `pipefail` where supported), or capture the full log and inspect its exit code before narrowing the output. For a suite that calls a rate-limited live service, serialize attempts and stop when the service returns a limit response; do not retry for a green result.
- Keep the diff inside the ticket. When scope grows, stop and open a child
  issue instead of absorbing it silently.

## Step 5 — review

- Run `review` against the committed work units, the ticket's acceptance
  criteria and the repository standards.
- If the commit history does not match the plan, fix it before review. Review
  does not repair a mixed commit.
- If the review finds a real deficit, fix it and commit the follow-up as a new
  work unit; do not amend a commit that has already been reviewed. Then review
  the new diff.
- If the deficit belongs to another deliverable, open a child issue under the
  parent (or under this ticket when there is no parent), label it with the same
  `kind:*` level and iterate. Do not hide the deficit in the pull request
  description.
- A nit is not a deficit. Do not turn taste into scope.

## Step 6 — record

Write `docs/content/<issue>-<slug>.md` when the repository uses that folder and
the change is standard or epic. Use [record-template.md](references/record-template.md).
A fast-path change records only a decision worth preserving.

## Step 7 — deliver

- If `deliver` coordinates the US, stop before this step.
- If review changed the diff, commit those review fixes as new work units.
- Add a changeset when the repository uses changesets and package behavior
  changed.
- Before opening the PR, list the commits from the leaf base (`git log
  --oneline`). Every planned unit must have its own commit; review fixes may add
  commits, but a commit that covers several planned units is not ready. Stop and
  rewrite the history with `commits` before opening.
- Check required issue labels and repository PR-validation workflows before
  opening a pull request. Never add an approval label yourself; if a required
  gate is missing, leave the work locally and ask the maintainer.
- Do not push or publish a branch until the leaf is complete and the user's
  request (or the coordinated delivery plan) authorizes delivery. In coordinated
  mode, `deliver` owns the PR.
- When all gates are met and delivery is authorized, open the pull request with
  the plan's Work units, Verification and the checks actually run.
- After opening, move the issue from in-progress to the repository's review
  state when that is its workflow; read the issue labels back and report the
  resulting state. In the final handoff, distinguish completed transitions from
  actions still needed from the maintainer—never ask them to repeat a change
  already made.
- Never merge or deploy.

## Delegated implementation

When the harness supports delegation and the user asks for a subagent, delegate
only the approved, bounded leaf and state its acceptance criteria, exclusive
branch/worktree, required checks, and whether publication is authorized. Never
let two agents share a worktree.

Treat the agent's completion summary as a handoff, not verification. The parent
must inspect the actual diff against the base, check the worktree and commit,
independently run the relevant local checks, and read back the PR's state,
`mergeStateStatus`, `reviewDecision`, mergeability, labels, and `gh pr checks`
before reporting completion; green CI alone does not mean the PR is merge-ready.
For parallel branches, compare changed paths and test each PR against its base;
check overlapping pairs with `git merge-tree --write-tree` where available
(Git 2.38+). Report actual output and the current PR state; do not infer success
from the agent's claims or stale context.

## Coordinated delivery

When `deliver` owns the user story, stop after the record. Do not open the pull
request; `deliver` opens the stack at the end and uses `pr` for each PR. The leaf
keeps its branch, work units, review and record.

## Stop conditions

Stop and report instead of guessing when:

- An acceptance criterion cannot be verified.
- The change requires a contract decision nobody made.
- Two tickets need the same file and one is not merged.
- The ticket contains more than one independently reviewable behaviour; split
  it before staging.
- The history does not map each planned work unit to its own commit; rewrite it
  before opening the PR.
- The fix grows beyond the ticket by more than a small fraction.

Stopping is a valid outcome. A wrong implementation is not.
