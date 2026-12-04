# Fix a bug

Use this when the bug has a known trigger, the change is small and the
repository's gate is known. If the cause is unknown, start with `diagnose`.

## The path

```text
issue → reproduce → failing test → minimal fix → commit → review → PR
```

The fast path skips planning and the ticket hierarchy. It never skips the issue
the repository requires.

## 1. Read the gate

`fix` reads `CONTRIBUTING.md` and the issue templates first. Two outcomes:

- The repository requires an approved issue: open or find a `type:bug` issue.
- It does not: proceed, but say so in the PR.

Do not invent a label the repository does not have.

## 2. Reproduce before editing

Run the smallest command that shows the bug:

```bash
bun test path/to/failing.test.ts
```

Capture the exact output. If the bug does not reproduce, stop: you are in
`diagnose`, not `fix`.

## 3. Write the failing test, then the fix

At the reachable seam:

1. Turn the reproduction into a failing test.
2. Watch it fail for the expected reason.
3. Apply the smallest fix that makes it pass.
4. Re-run the original command.

If the fix needs a public contract change, a migration or several packages,
stop. Keep the reproduction and move to `grill` → `spec`.

## 4. Commit, then review

`commits` turns the work into a Conventional Commit. One work unit, one reason
to review.

`review` receives the committed diff and the issue. It reports two axes:
standards and spec. A blocker goes back to the fix and becomes a follow-up
commit; a should-fix becomes a child issue. Do not amend the commit that was
already reviewed.

## 5. Open the pull request

`pr` writes the body:

- what changed, in one paragraph, with scope and work units;
- verification: the checks that ran, and the ones that did not;
- the repository checklist and out-of-scope items;
- evidence and merge danger when the change needs them.

## When to escalate

| Signal | Instead of `fix` |
| --- | --- |
| The trigger is unknown or intermittent | `diagnose` |
| The change touches a public contract | `grill` → `spec` |
| The change spans several packages | `chart` |
| The diff is correct but noisy | `simplify`, then `review` |

## Done when

- [ ] The original reproduction no longer reproduces.
- [ ] The regression test passes.
- [ ] The repository checks ran, or the missing ones are named.
- [ ] The review has no blockers.
- [ ] The commit follows the repository's convention.
- [ ] Review fixes are separate commits, not amendments.
- [ ] The PR links the issue.

## Example

> The test `notes.test.ts > rejects an empty title` fails. The repository
> requires a `type:bug` issue. `fix` opens it, reproduces the failure, adds a
> test for an empty title, trims the title before validation, runs `bun test`
> and `bun run lint`, commits the work unit and hands the committed diff to
> `review`.
