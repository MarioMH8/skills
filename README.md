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

## Examples

The products below are fictional; the shapes are what matter. Every path starts
from an issue: the bug example has one, it just has no hierarchy.

| Situation | Smallest path | What it leaves behind |
| --- | --- | --- |
| A nightly invoice export duplicates rows when a customer changes plan mid-run | `fix` → `commits` → `review` → `pr` | One bug issue, one failing test, one fix (and any review fix), one PR. No issue tree. |
| Support needs a CSV export of the filtered customer list | `spec` creates a user story; `breakdown` cuts three dependent tasks; `deliver` | US + three tasks; a three-PR stack; the US stays open for review. |
| Every date in an admin console must follow the viewer's workspace time zone | `grill` → `spec` creates an epic; `breakdown` cuts one US per surface; `deliver` per US | Epic + three US; three delivery runs, not one giant PR. |
| A package still uses a deprecated HTTP client | `spec` creates a task; `implement` → `commits` → `review` → `pr` | One leaf, one PR; no epic and no stack. |

The work units are committed before the review. If the review finds something,
the fix is another commit; review the new diff rather than folding it into the
reviewed commit.

The CSV export is one US because it is one user-facing outcome. Its leaves are
the query, the serializer and the download response, in that order:

```text
US: export the filtered customer list
├── task: query the filtered customers
├── task: serialize the CSV (blocked by the query)
└── task: return the download (blocked by the serializer)
```

`deliver` opens the three PRs at the end and stacks them. If the tasks were
independent, it would open separate PRs instead of forcing a stack.

The time-zone work is an epic because it touches several surfaces that can be
reviewed separately. Each US gets its own `deliver` run; they do not share a
stack. The export bug and the HTTP client upgrade show the other end of the
scale: a bug with one trigger goes straight to `fix`, and one technical
deliverable is a single task that goes to `implement`.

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
