# Install

This repository publishes skills; it does not install them into its own
checkout. Consumers pull what they need.

## Portable agents (recommended)

The open `skills` CLI discovers every `SKILL.md` under `skills/` (up to three
levels), so the category layout works as-is.

```bash
# See what this repository publishes
npx skills add MarioMH8/skills --list

# Install a project-scoped set
npx skills add MarioMH8/skills --skill route --skill implement --skill review

# Install globally for one agent
npx skills add MarioMH8/skills -g -a opencode

# Install every core skill to every detected agent without prompts
npx skills add MarioMH8/skills --all
```

Agent identifiers differ per release; run `npx skills --help` for the current
list instead of guessing one. The CLI writes `skills-lock.json` in the consumer
project, which is its own record. This repository keeps no lock.

## Hermes

Hermes loads `SKILL.md` files from its profile skill directories. Installation
is intentionally out of scope for phase 1; when it is designed, it will link or
copy the active skills into the profile and keep this repository as the only
source of truth.

## Laptop

The dotfiles repository owns the `~/.copilot/skills` and
`~/.config/opencode/skills` links. Both will point at a clone of this
repository; the dotfiles installer is the one place that decides the target
paths.
