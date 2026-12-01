---
name: migrate
description: >
  Migrate a repository to the current conventions using pocket-forge as the
  reference: GitFlow, Husky, tsdown, ESM exports, shared workflows, labels,
  rulesets and progressive AGENTS guides. Use when a repository still uses the
  old layout, or when two repositories have drifted apart.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: meta
---

# Migrate

Reference: `MarioMH8/pocket-forge`. Read it before changing anything. It is the
newest repository and the one that carries the full structure.

## Operating rules

- Work on a branch from the default branch; never edit `main` or `develop`.
- Read the target repository first: package manager, build, CI, labels, branch
  model, existing guides.
- One step, one commit, one approval. Stop after any step if the user asks.
- If a step does not apply, say why and skip it. Do not silently reorder.
- Do not migrate infrastructure or content repositories that do not build
  software; confirm before touching them.

## Steps

| # | Step | Commit |
| --- | --- | --- |
| 1 | GitFlow: create `develop`, set it as default, keep `main` | `chore: initialize gitflow` |
| 2 | Husky + commitlint + lint-staged | `feat: add commit hooks` |
| 3 | `.npmignore` or `files` in every package | `chore: align package files` |
| 4 | Build with `tsdown`, ESM only | `refactor: migrate build tooling` |
| 5 | Simplify `exports`, remove `typesVersions` | `refactor: adopt esm exports` |
| 6 | Exclude build output from typecheck | `fix: exclude dist from typecheck` |
| 7 | Shared workflows from `hexadrop/github-workflows` | `ci: adopt shared workflows` |
| 8 | ESLint cache in every lint script | `chore: enable eslint cache` |
| 9 | Issue templates | `docs: add issue templates` |
| 10 | Labels: kind, status, type, priority, ready-for | `chore: sync labels` |
| 11 | Rulesets and repository settings | none |
| 12 | LICENSE year | `chore: update license year` |
| 13 | CONTRIBUTING adapted to this repository | `docs: add contributing guide` |
| 14 | Progressive AGENTS guides | `docs: add agents guides` |
| 15 | Planning docs: issue tracker, triage labels, domain layout | `docs: add planning guides` |

The full checklist, with the commands and the traps, is in
[checklist.md](references/checklist.md).

## Read the reference

- `AGENTS.md` and `docs/agents/*` for the guide structure.
- `.github/workflows/` for the shared workflow set.
- `package.json` for scripts, `tsdown`, `exports` and pinned versions.
- `docs/agents/issue-tracker.md` and `triage-labels.md` for the label system.
- `CONTRIBUTING.md` for the issue-first flow and merge methods.

Mirror the structure; write the repository's own facts. A copied URL, package
name or command is a bug.

## Per-repository reality

| Repository kind | Adjustment |
| --- | --- |
| Publishable package | Full sequence; changesets and tsdown matter |
| App with a deploy | Keep its deploy workflow; do not replace it with the library one |
| Astro site | No tsdown, no changesets; keep content and build commands |
| Infrastructure repo | Do not migrate; it does not build software |
| Repo still on `main` | GitFlow is a suggestion; confirm before creating `develop` |

## After the migration

- Push the branch and open a PR; the first PR exercises the new workflows.
- Required status checks need one run before they can pass.
- Update the repository's `AGENTS.md` with the new commands, not the old ones.
- Note the steps that were skipped and why in the PR body.

## Never

- Copy the reference's README or CONTRIBUTING verbatim.
- Delete labels without warning; it is irreversible.
- Force a branch model on a repository that does not need it.
- Migrate and change product behaviour in the same PR.
