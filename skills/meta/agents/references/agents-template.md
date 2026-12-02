# AGENTS guide template

## Root AGENTS.md

```markdown
# <repository> agent guide

<One paragraph: what this repository is and who consumes it.>

- **Package manager:** bun
- **Install:** `bun install`
- **Test:** `bun test`
- **Type-check:** `bun run typecheck`
- **Lint:** `bun run lint:fix`

Shared root tasks: branches, commits, pull requests and releases.

## Task guides

- [Development](docs/agents/development.md) — commands and targeted validation.
- [Architecture](docs/agents/architecture.md) — packages and public surfaces.
- [Conventions](docs/agents/conventions.md) — runtime, imports, naming.
- [Pull requests](docs/agents/pull-requests.md) — gate, checklist, merge method.
- [Branches and commits](docs/agents/branches-and-commits.md) — model and format.
- [Release process](docs/agents/release-process.md) — versions and channels.

## Agent documents

- [Issue tracker](docs/agents/issue-tracker.md) — where issues live.
- [Triage labels](docs/agents/triage-labels.md) — the label vocabulary.
- [Domain docs](docs/agents/domain.md) — GLOSSARY-MAP and ADRs.
```

## development.md

```markdown
# Development

Use the smallest command that validates the changed behaviour.

| Task | Command |
| --- | --- |
| Install | `bun install` |
| All tests | `bun run test` |
| One package | `bun test packages/<name>` |
| One file | `bun test <path>` |
| Lint and fix | `bun run lint:fix` |
| Type-check | `bun run typecheck` |

## Test layout

<Where tests live and why.>

## Before committing

<The exact commands Husky and CI run.>
```

## conventions.md

```markdown
# Conventions

## Runtime and package management

<Node version, bun, ESM.>

## Imports

<Aliases and order.>

## <Repository-specific convention>

<The rule that a newcomer would get wrong.>
```

## architecture.md

```markdown
# Architecture

## Packages

<What each package owns.>

## Public surfaces

<What is published and what is internal.>

## Build output

<What ships in dist and what must never ship.>
```

## pull-requests.md

```markdown
# Pull requests

## Issue first

<Approval label and the exact requirement.>

## Title

Conventional Commits.

## Checklist

- [ ] Linked approved issue
- [ ] Work-unit commits
- [ ] Changeset when behaviour changed
- [ ] Checks run and reported

## Merge method

<Table by source and target branch.>
```

## branches-and-commits.md

```markdown
# Branches and commits

## Branches

<Model and naming regex.>

## Commits

<Allowed types and format.>

## Hooks

<pre-commit, commit-msg, pre-push.>
```

## release-process.md

```markdown
# Release process

## Versioning

<Semver and changesets.>

## Channels

<beta on develop, latest on main.>

## Hotfix

<hotfix/* from main, then sync back.>
```
