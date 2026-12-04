# Start with one change

This tutorial installs the library, fixes a failing test and stops at a pull
request. It assumes Bun, Git and a repository with a test suite.

The example repository is `acme/notes`. Replace it with yours.

## 1. Install the skills you need

```bash
npx skills add MarioMH8/skills --list
npx skills add MarioMH8/skills --skill fix --skill review --skill commits --skill pr
```

The first command lists every skill. The second installs the fast path into the
current project.

## 2. Ask for the task, not the skill

Open your agent and describe the problem:

> The test `notes.test.ts > rejects an empty title` is failing. Fix it.

`fix` reads the repository first: `AGENTS.md`, `CONTRIBUTING.md`, the labels,
the package scripts and the base branch. Then it states the gate before doing
any work:

> Path: `fix` → `commits` → `review` → `pr`. Issue gate: `CONTRIBUTING.md`
> requires a `type:bug` issue, so it is opened first. Checks: `bun test`,
> `bun run lint`.

If the repository has no issue gate, it says so and continues. If the cause is
not obvious, it chooses `diagnose` instead of `fix`.

## 3. Let `fix` reproduce before it edits

`fix` does five things in order:

1. Reads the repository's gate and opens or finds the issue.
2. Reproduces the failure and captures the exact output.
3. Writes a failing test at the reachable seam, then the minimal fix.
4. Runs the repository checks and commits the work unit.
5. Hands the committed diff to `review`.

You should see a branch, a failing test, a small diff and a commit. If the
agent edits code before reproducing, stop it: that is not the fast path.

## 4. Review the review

`review` receives a committed fixed point and two axes:

- **Standards**: does the diff follow the repository's documented rules?
- **Spec**: does it fix what the issue asked for?

It reports both, side by side, and classifies findings as blocker, should-fix or
nit. A blocker goes back to `fix` as a follow-up commit. A should-fix becomes a
child issue. A nit does not block the merge.

## 5. Open the pull request

`pr` opens the pull request with:

- a short visual summary, scope and work units;
- verification: the checks that ran, and the ones that did not;
- the repository checklist and out-of-scope items;
- evidence and merge danger when the change needs them.

If review required changes, add them as new commits before opening the PR; do
not amend the reviewed commit.

The PR is the end of this tutorial. Merging is a human decision.

## What you should have now

| Artifact | Where |
| --- | --- |
| Issue | `type:bug`, linked to the PR |
| Failing test | Next to the code it covers |
| Fix | One or more small commits, one per work unit |
| Review | Two axes, findings classified |
| Pull request | Summary, work units, verification and checklist |

## If it goes wrong

- **No reproduction**: the bug needs `diagnose`, not `fix`.
- **The fix changes a public contract**: stop and use `grill` → `spec`.
- **No issue gate**: the repository wins; do not invent a label.
- **The review finds a design problem**: open a child issue instead of growing
  the fix.

## Next

- [Fix a bug](guides/fix-a-bug.md) for the full fast path.
- [Ship a feature](guides/ship-a-feature.md) for the standard path.
- [breakdown](skills/flow/breakdown.md) when an approved epic needs cutting.
- [All skills](skills/index.md) to see what else is available.
