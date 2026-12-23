---
name: pr
description: >
  Open pull requests that satisfy the repository gates and make the decision
  easy: summary, scope, work units, verification, checklist, out-of-scope,
  evidence and merge danger. Use when opening or reviewing a PR.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "2.5"
  category: meta
---

# Pull requests

A pull request is a request for a decision, not a dump of commits. Make the
decision easy: show the change, prove it works, say how dangerous the merge is.

## Before opening

- Read `CONTRIBUTING.md`, `docs/agents/pull-requests.md`, the workflow files and the `context` preflight (`references/repository-preflight.md`).
- The issue gate is satisfied: `status:approved`, or the repository's equivalent.
- The branch is rebased on the base branch.
- The history maps every planned work unit to its own commit; review fixes may add follow-up commits, so a literal count match is not required.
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

## Scope

- **Includes:** <the behaviour this PR delivers>
- **Excludes:** <what deliberately stays out>

## Why

Closes #<issue>

<the problem in one or two sentences>

## Stack

<Only when chained:>
Part <n> of <total> of #<epic>. Depends on #<previous>.

## Work units

- `<type(scope): summary>` (`<sha>`)
- ...

## Verification

| Command | Result |
| --- | --- |
| `<command>` | <pass / fail / counts> |

## PR checklist

- [ ] Linked approved issue (`Closes #<issue>`)
- [ ] Exactly one `type:*` label applied, when the repository defines them
- [ ] Commits organized by deliverable work unit
- [ ] Conventional Commits format used
- [ ] Changeset added when package behaviour changed
- [ ] Code self-reviewed

## Out of scope

- <work deliberately left for another issue>

## Evidence

<Only when the change is visual or behavioural: the before and the after.>

## Merge danger

<Required when the door is one-way or the blast radius is not local: door,
blast radius and rollback.>

## Not verified

- <check that could not run, and why>

## Open questions

- <what the reviewer must decide>
```

Adapt the checklist to the repository; use its checklist when it has one. Omit empty optional sections. State what did not run. Treat observed behavior as evidence for this change, not a stable contract or library policy; do not add policy claims unless the issue or a recorded decision establishes them. A PR that hides a missing check is worse than one that admits it. Before reporting a PR or batch as ready, read back `gh pr checks` and the PR's `mergeStateStatus`, `reviewDecision` and mergeability; green CI alone does not satisfy required signatures, reviews or other ruleset gates. For parallel PRs, compare changed paths and simulate overlapping head pairs with `git merge-tree --write-tree` (Git 2.38+); if that command is unavailable, report that overlap simulation could not be run.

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

`gh pr create` does not add labels. Apply exactly one `type:*` after opening,
when the repository defines them; see [labels.md](references/labels.md).

- `ready-for:*` belongs on the leaf issue, not on the PR.
- If the repository has no `type:*` labels, skip this and say so.
- Request the reviewer who owns the area; do not broadcast.
- A draft PR is for work in progress, not for avoiding the checklist.

## Chained PRs

When `deliver` coordinates, it owns the stack; `pr` writes each body, labels and
`Stack` section, not the topology.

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

- Merge, publish, deploy or trigger a release. Never use admin/bypass flags or another path to override branch protection, required checks, signatures or approval gates; report the exact blocker and leave the decision to the maintainer, even when asked to bypass it.
- Claim CI passed without `gh pr checks`.
- Write "it works" without evidence.
- Hide a one-way door in a wall of text.
- Open a PR without the issue the repository requires.
- Open a PR without the `type:*` label the repository requires.
- Skip Work units, Verification or the repository checklist when the body has
  them.
- Force-push a branch under review without saying so.

## Attribution

The summary, evidence and merge-danger sections follow `pr` in
`mattpocock/skills` (MIT), which credits `show-me` by Dex Horthy at Humanlayer.
