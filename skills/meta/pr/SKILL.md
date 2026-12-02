---
name: pr
description: >
  Open pull requests that satisfy the repository gates and make the decision
  easy: a visual summary, before-and-after evidence, merge danger, linked
  approved issue, real checks and the right merge method. Use when opening a PR,
  turning a branch into a review, or splitting a large change into chained pull
  requests.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "2.0"
  category: meta
---

# Pull requests

A pull request is a request for a decision, not a dump of commits. Make the
decision easy: show the change, prove it works, say how dangerous the merge is.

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
## Summary

<the smallest visual that makes the change clear>

<one paragraph in the user's words>

## Why

Closes #42

## Evidence

- **Before:** <screenshot, output or failing test run>
  **After:** <screenshot, output or passing test run>

## Merge danger

**Door:** one-way | two-way

**Blast radius:** <one word: local, package, app, consumers>

<what could break, and how to roll back>

## How

- <decision worth reviewing>
- <trade-off>

## Checks

| Command | Result |
| --- | --- |
| `<command>` | <pass / fail / counts> |

## Not verified

- <check that could not run, and why>

## Open questions

- <what the reviewer must decide>
```

State what did not run. A PR that hides a missing check is worse than one that
admits it.

## Summary visuals

Pick the smallest view that makes the point. One is usually enough; several are
fine when the change has several shapes. Do not decorate.

- Logic: pseudocode.
- Runtime flow: a call tree.
- UI: a component tree with the relevant boundaries.
- Refactor: a shallow file tree, or a `diff` of the tree.
- Interaction: a Mermaid sequence diagram.
- A small code change: a `diff` with two lines of context.

Examples: [pr-visuals.md](references/pr-visuals.md).

## Evidence

- A visual change gets a before and after screenshot.
- A behaviour change gets the failing test and the passing test, or the exact
  command output.
- "It works" is not evidence. Paste the result.

## Merge danger

Two questions:

1. **Door**: can this be walked back? A two-way door is cheap to revert. A
   one-way door changes data, a public contract, a published artefact or
   something a user cannot undo.
2. **Blast radius**: local, one package, the app, or consumers. Name the worst
   plausible effect and how to roll back.

If the door is one-way, say what must be true before merging. If the rollback is
not obvious, write the steps.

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
- Write "it works" without evidence.
- Hide a one-way door in a wall of text.
- Open a PR without the issue the repository requires.
- Force-push a branch under review without saying so.

## Attribution

The summary, evidence and merge-danger sections follow `pr` in
`mattpocock/skills` (MIT), which credits `show-me` by Dex Horthy at Humanlayer.
