---
name: pr
description: >
  Open pull requests that satisfy the repository gates: linked approved issue,
  conventional title, real checks, labels and the right merge method. Use when
  opening a PR, turning a branch into a review, or splitting a large change into
  chained pull requests.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: meta
---

# Pull requests

A pull request is a request for a decision, not a dump of commits. Make the
decision easy.

## Before opening

- Read `CONTRIBUTING.md`, `docs/agents/pull-requests.md` and the workflow
  files.
- The issue gate is satisfied: `status:approved`, or the repository's
  equivalent.
- The branch is rebased on the base branch.
- The required checks run locally, or you know exactly which ones cannot.
- A changeset exists when package behaviour changed.

## Title

Conventional Commits, same as the commit:

```
feat(combat): resolve actions by speed
fix(cli): handle a missing HOME variable
```

## Body

```markdown
## What

<one paragraph: the behaviour that changed>

## Why

Closes #42

## How

- <decision worth reviewing>
- <trade-off>

## Checks

- `bun test` — 230 pass
- `bun run typecheck` — pass
- `bun run lint` — pass

## Not verified

- <check that could not run, and why>

## Open questions

- <anything the reviewer must decide>
```

State what did not run. A PR that hides a missing check is worse than one that
admits it.

## Labels and reviewers

- Exactly one `type:*` label.
- `ready-for:agent` or `ready-for:human` on the leaf that opens the PR.
- Request the reviewer who owns the area; do not broadcast.
- A draft PR is for work in progress, not for avoiding the checklist.

## Chained PRs

When the change approaches 400 lines:

1. Split by deliverable, not by file type.
2. Each PR has its own issue and its own review.
3. The first PR is small and lands first; the next branches from it.
4. Every PR states its position in the chain and what it depends on.

## Merge methods

| Source | Target | Method |
| --- | --- | --- |
| `feature/*`, `fix/*`, `renovate/*` | `develop` | Squash |
| `hotfix/*` | `main` | Squash |
| Release branch | `main` | Merge commit |
| Sync `main` → `develop` | `develop` | Merge commit |

Squash keeps short-lived history linear. A merge commit preserves ancestry when
the source is a long-lived branch.

## Review comments

- Start with the actionable point.
- One finding per comment, with file and line.
- Critique the code, not the person.
- Approve explicitly when it is ready.

## Never

- Merge, publish, deploy or trigger a release.
- Claim CI passed without `gh pr checks`.
- Open a PR without the issue the repository requires.
- Force-push a branch under review without saying so.
