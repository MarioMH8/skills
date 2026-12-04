# Install and update

This repository publishes skills; it does not install them into its own
checkout.

## The CLI

The CLI is `skills`. Run it with Bun, npm or pnpm:

| Runner | Command |
| --- | --- |
| Bun | `bunx skills@1.9.1 ...` |
| npm | `npx skills@1.9.1 ...` |
| pnpm | `pnpm dlx skills@1.9.1 ...` |

`pnpx` was the old pnpm alias; pnpm 12 ships `pnpm dlx`.

## Pick an agent

| Agent | `--agent` | Project path | Global path |
| --- | --- | --- | --- |
| Hermes | `hermes-agent` | `.hermes/skills/` | `~/.hermes/skills/` |
| OpenCode | `opencode` | `.agents/skills/` | `~/.config/opencode/skills/` |
| Claude Code | `claude-code` | `.claude/skills/` | `~/.claude/skills/` |
| Cursor | `cursor` | `.agents/skills/` | `~/.cursor/skills/` |
| Codex | `codex` | `.agents/skills/` | `~/.agents/skills/` |
| GitHub Copilot | `github-copilot` | `.agents/skills/` | `~/.copilot/skills/` |
| Gemini CLI | `gemini-cli` | `.agents/skills/` | `~/.gemini/skills/` |

Use the agent ID, not the display name. `--all` installs to every detected
agent; for one agent, pass `--agent <id>`. Omit `--agent` to choose
interactively.

## Install

### Project scope

Run from the project root. The CLI writes to the agent's project directory and
creates a `skills-lock.json`:

```bash
# OpenCode
bunx skills@1.9.1 add MarioMH8/skills --agent opencode --skill '*' -y

# Claude Code
bunx skills@1.9.1 add MarioMH8/skills --agent claude-code --skill '*' -y
```

### Global scope

```bash
# Hermes
bunx skills@1.9.1 add MarioMH8/skills -g --agent hermes-agent --skill '*' -y

# Codex
bunx skills@1.9.1 add MarioMH8/skills -g --agent codex --skill '*' -y
```

### A subset

```bash
bunx skills@1.9.1 add MarioMH8/skills --agent cursor \
  --skill breakdown --skill review --skill deliver
```

### List without installing

```bash
bunx skills@1.9.1 add MarioMH8/skills --list
```

## Update

```bash
# Project install: run in the project root
bunx skills@1.9.1 update -p -y

# Global install
bunx skills@1.9.1 update -g -y
```

`update` reads the source recorded in `skills-lock.json` or the global state.
Project installs keep the exact set and commit in `skills-lock.json`; commit the
lock so another checkout can restore the same versions.

## Remove and inspect

```bash
# List installed skills
bunx skills@1.9.1 list

# Remove one project skill
bunx skills@1.9.1 remove breakdown

# Remove one global skill
bunx skills@1.9.1 remove breakdown -g
```

## Hermes profiles

In a Hermes profile, `--agent hermes-agent` writes to `$HERMES_HOME/skills`.
When the CLI runs outside the gateway, set `HERMES_HOME` explicitly:

```bash
HERMES_HOME="$HOME/.hermes" bunx skills@1.9.1 add MarioMH8/skills \
  -g --agent hermes-agent --skill '*' -y
```

A Hermes profile can install the canonical skills as copies and keep its own
local skills as real directories. Do not edit an installed copy; edit this
repository and update.

## Without the CLI

Any agent that reads `SKILL.md` files can load a skill directory directly:

```text
skills/<layer>/<name>/
├── SKILL.md
└── references/    optional
```

Point the agent at the directory, or copy it into whatever directory that agent
scans. The `SKILL.md` contract is identical either way.

## Scope

| Scope | Where | Use |
| --- | --- | --- |
| Project | The consuming repository | Shared with everyone who works on that repository |
| Global | The agent's user directory | Available across projects |

Keep the repository as the only source of truth: update it, then re-install or
re-link. Do not edit an installed copy.

## Next

- [Start with one change](start.md) — install and fix a failing test.
- [All skills](skills/index.md) — the catalogue, by layer and by task.
- [Troubleshooting](reference/troubleshooting.md) — when a path does not fit.
