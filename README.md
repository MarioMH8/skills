<div align="center">

# skills

**A small, portable workflow for agents that ship real code.**

[![ci](https://github.com/MarioMH8/skills/actions/workflows/ci.yml/badge.svg)](https://github.com/MarioMH8/skills/actions/workflows/ci.yml)
[![license](https://img.shields.io/badge/license-Apache--2.0-2f81f7.svg)](LICENSE)
[![skills](https://img.shields.io/badge/skills-34-6e7781.svg)](docs/skills/index.md)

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
| `flow` | When, and in what order? | `route`, `grill`, `spec`, `implement`, `review` |
| `stack` | How is the code written? | `typescript`, `testing`, `react`, `tailwind` |
| `meta` | How is work recorded and delivered? | `commits`, `pr`, `context`, `handoff` |

`flow` decides the path. `stack` decides the code. `meta` decides the trail.
The repository always wins.

## Three speeds

| Speed | When | Path |
| --- | --- | --- |
| Fast | One file, no contract change | `fix` → `review` → `commits` |
| Standard | A feature with acceptance criteria | `grill` → `spec` → `implement` → `review` → `pr` |
| Epic | Many sessions, packages or an open design | `chart` → `spec` → `implement` per leaf |

```mermaid
flowchart TD
  T([task]) --> R{route}
  R -->|"small bug"| F[fix] --> V[review]
  R -->|"feature"| G[grill] --> S[spec] --> I[implement] --> V
  R -->|"multi-session"| Ch[chart] --> S
  V --> M[commits] --> P[pr]
```

`route` reads the repository and picks the speed. It is optional: every skill
works on its own.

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
bunx skills@1.9.1 add MarioMH8/skills --agent cursor --skill route --skill review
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
