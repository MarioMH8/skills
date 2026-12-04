<div align="center">

# skills

**A small, portable workflow for agents that ship real code.**

[![ci](https://github.com/MarioMH8/skills/actions/workflows/ci.yml/badge.svg)](https://github.com/MarioMH8/skills/actions/workflows/ci.yml)
[![license](https://img.shields.io/badge/license-Apache--2.0-2f81f7.svg)](LICENSE)
[![skills](https://img.shields.io/badge/skills-35-6e7781.svg)](docs/skills/index.md)

</div>

Most skill libraries give an agent a pile of prompts. This one gives it a path:
pick the smallest workflow the task needs, do the work, leave a record.

## Start here

| I want to... | Read |
| --- | --- |
| Fix a bug | [Fix a bug](docs/guides/fix-a-bug.md) |
| Ship a feature | [Ship a feature](docs/guides/ship-a-feature.md) |
| Understand the design | [Why three layers](docs/explanation/why-three-layers.md) |

New here? [Start with one change](docs/start.md) installs the library, fixes a
failing test and stops at a pull request.

## Three layers

| Layer | Answers | Examples |
| --- | --- | --- |
| `flow` | When, and in what order? | `breakdown`, `deliver`, `spec`, `implement`, `review` |
| `stack` | How is the code written? | `typescript`, `testing`, `react`, `tailwind` |
| `meta` | How is work recorded and delivered? | `commits`, `pr`, `context`, `handoff` |

`flow` decides the path. `stack` decides the code. `meta` decides the trail.
The repository always wins.

## Work item flow

| Item | Path |
| --- | --- |
| New idea | `grill` → `spec` |
| New root issue | `spec`: task, user story or epic |
| Epic | `breakdown` → `deliver` per US |
| User story, standalone or under an epic | `breakdown` if it has no children, then `deliver` |
| Task or subtask | `implement` → `commits` → `review` → `pr` |
| Bug | `fix`, or a `type:bug` leaf inside a US |

```mermaid
flowchart TD
  N([new idea]) --> G[grill] --> S[spec] --> R([task, US or epic])
  R -->|task| I[implement] --> C[commits] --> V[review] --> P[pr]
  R -->|US or epic| B[breakdown] --> D[deliver per US] --> V
  Q([bug]) --> F[fix] --> C
```

`spec` creates the root only; `breakdown` creates its children. A root task is a
leaf; a root US or epic is a container and is not deliverable until it has
children. The issue's `kind` and `type` choose the path. Every skill runs the
repository preflight; the repository's rules always win.

## What it looks like in practice

The products are invented; the decisions are the point.

### A bug with one trigger

The nightly invoice export sometimes sends the same row twice when a customer
changes plan mid-run. The cause is clear and the fix is small. Open one
`type:bug` issue, reproduce it in a test, commit the fix, review the commit, and
open one PR. If review asks for a change, make another commit. There is no epic
and no stack. There is still an issue.

### A story that deserves a stack

Support wants to export the filtered customer list as CSV. That is one
user-facing outcome, so it is one `kind:user-story`, not an epic. `spec` writes
the story, then `breakdown` cuts it into three tasks: query the filtered
customers, serialize the CSV, return the download. Each task waits on the one
before it. `deliver` implements them in order and opens three PRs as a single
stack. The story stays open until review.

If the tasks were independent, `deliver` would open separate PRs. A stack is for
dependency, not decoration.

### An epic that is really several outcomes

Dates in the admin console ignore the viewer's workspace time zone. The rule is
the same, but the surfaces are different: the customer list, the invoice detail
and the audit log. That is an epic: one rule, three user stories. `spec` writes
the epic, `breakdown` creates the stories, and `deliver` takes one story at a
time. Three deliveries, each with its own review and PRs. No giant PR that
changes every screen at once.

### A technical task that stays a task

A package still uses a deprecated HTTP client. There is no user-facing outcome
and no story to tell: it is one `kind:task`. If the issue does not exist yet,
`spec` creates it. Then `implement` writes the TDD loop, `commits` saves the work
unit, `review` checks the committed diff, and `pr` opens it. One leaf, one PR.

Choose the smallest shape that still makes each outcome reviewable.

## What makes it different

- **The repository wins.** `AGENTS.md`, `CONTRIBUTING.md` and its labels beat
  anything here.
- **Every change leaves a record.** Issue, implementation record, commit, PR.
- **The agent asks before deciding.** `grill` and `spec` exist for that.
- **The skills are portable.** They describe intent, not one vendor's commands.

## Install and update

The CLI is `skills`. Run it with Bun, npm or pnpm:

| Runner | Command |
| --- | --- |
| Bun | `bunx skills@1.9.1 ...` |
| npm | `npx skills@1.9.1 ...` |
| pnpm | `pnpm dlx skills@1.9.1 ...` |

`pnpx` was the old pnpm alias; pnpm 12 ships `pnpm dlx`.

### Pick an agent

| Agent | `--agent` | Project path | Global path |
| --- | --- | --- | --- |
| Hermes | `hermes-agent` | `.hermes/skills/` | `~/.hermes/skills/` |
| OpenCode | `opencode` | `.agents/skills/` | `~/.config/opencode/skills/` |
| Claude Code | `claude-code` | `.claude/skills/` | `~/.claude/skills/` |
| Cursor | `cursor` | `.agents/skills/` | `~/.cursor/skills/` |
| Codex | `codex` | `.agents/skills/` | `~/.agents/skills/` |
| GitHub Copilot | `github-copilot` | `.agents/skills/` | `~/.copilot/skills/` |

Use the agent ID, not the display name. `--all` installs to every detected
agent; for one agent, pass `--agent <id>`.

### Install

```bash
# Project: OpenCode, all skills
bunx skills@1.9.1 add MarioMH8/skills --agent opencode --skill '*' -y

# Global: Claude Code, all skills
bunx skills@1.9.1 add MarioMH8/skills -g --agent claude-code --skill '*' -y

# Global: Hermes, all skills
bunx skills@1.9.1 add MarioMH8/skills -g --agent hermes-agent --skill '*' -y

# A subset, project scope: Cursor
bunx skills@1.9.1 add MarioMH8/skills --agent cursor --skill breakdown --skill review
```

Omit `--agent` and `--skill` to choose interactively. `--list` shows the
catalogue without installing.

### Update

```bash
# Project install: run in the project root
bunx skills@1.9.1 update -p -y

# Global install
bunx skills@1.9.1 update -g -y
```

Project installs write `skills-lock.json`; commit it. `bunx skills@1.9.1 list`
shows what is installed.

Details and scope rules: [install](docs/install.md).

## Learn more

- [All skills](docs/skills/index.md) — the catalogue, by layer and by task.
- [Glossary](docs/reference/glossary.md) — the words this library uses.
- [The contract](docs/reference/contract.md) — what a skill must contain.
- [Labels](docs/reference/labels.md) — `type:*`, `status:*`, `ready-for:*`.
- [Troubleshooting](docs/reference/troubleshooting.md).
- [Why this exists](docs/explanation/why-three-layers.md).
