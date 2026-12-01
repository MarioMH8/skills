---
name: agents
description: >
  Write and maintain progressive-disclosure AGENTS.md guides: a short root
  guide plus task guides under docs/agents. Use when a repository needs agent
  instructions, when an AGENTS.md has become a dumping ground, or when several
  repositories must follow the same guide structure.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: meta
---

# AGENTS guides

The root `AGENTS.md` is an index, not an encyclopedia. Detail lives in task
guides that are read only when the task needs them.

## Target structure

```
AGENTS.md                  root: purpose, commands, task guides, skills
docs/agents/
├── architecture.md        public surfaces, build output, package layout
├── conventions.md         runtime, package manager, imports, repo rules
├── development.md         commands, test layout, before committing
├── pull-requests.md       issue gate, title, checklist, merge methods
├── branches-and-commits.md branch model, naming, commit format, hooks
└── release-process.md     versions, changesets, tags, hotfixes
```

Monorepos add one guide set per package:

```
packages/<name>/AGENTS.md
packages/<name>/docs/agents/
├── architecture.md
├── conventions.md
└── development.md
```

Process guides stay at the root; a package does not repeat the PR rules.

## Discovery before editing

1. Read every existing `AGENTS.md`, `CLAUDE.md`, `.cursor/rules` and
   `docs/agents/*` file.
2. Find contradictions. If two files disagree, surface the conflict instead of
   silently picking one.
3. Keep what is still true; migrate what is obsolete into the right guide.
4. Do not copy a reference repository's text wholesale. Read its structure, then
   write this repository's facts.

## Root guide

The root answers four questions and stops:

- What is this repository?
- What are the commands: install, test, typecheck, lint, build?
- Which task guide covers what?
- Which skills or shared documents apply?

```markdown
# <repository> agent guide

<one paragraph: what this repo is>

- **Package manager:** <bun>
- **Test:** `<command>`
- **Type-check:** `<command>`
- **Lint:** `<command>`

## Task guides

- `docs/agents/development.md` — commands and tests.
- `docs/agents/pull-requests.md` — gates and checklist.
```

## Guide contracts

| Guide | Must contain |
| --- | --- |
| `architecture.md` | Package boundaries, public surfaces, build output, dependency direction |
| `conventions.md` | Runtime, package manager, imports, naming, repo-specific rules |
| `development.md` | Commands, test layout, how to run one test, what to run before committing |
| `pull-requests.md` | Issue requirement, title, checklist, checks, merge methods |
| `branches-and-commits.md` | Branch model, naming regex, commit format, hooks |
| `release-process.md` | Versioning, changesets, tags, stable and beta channels |

A guide that repeats the environment (`package.json` scripts, the folder tree)
is a cache. Keep the command that is expensive to discover; delete the one a
single `cat` reveals.

## Migrating obsolete guides

- One meaning, one place. If two guides say the same thing, keep the more
  specific one and link to it.
- Delete a guide that has no reader. Do not keep a stale file "for history";
  git has the history.
- Rename a guide only when its contract changes, and update every link in the
  same commit.

## Multi-repository alignment

Align the structure, not the words. Each repository has its own commands,
packages and gates. A shared template is a starting point; the repository's
facts are the content.

## Checklist

- [ ] Root guide under one screen.
- [ ] Every guide has a clear trigger in the root.
- [ ] Commands copied from the actual `package.json`.
- [ ] No contradictions between files.
- [ ] Relative links resolve.
- [ ] No secrets, hostnames or absolute local paths.

Template: [agents-template.md](references/agents-template.md).
