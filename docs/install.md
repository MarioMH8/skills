# Install

This repository publishes skills; it does not install them into its own
checkout.

## With the skills CLI

The CLI discovers every `SKILL.md` under `skills/` (up to three levels), so the
layer layout works as-is.

```bash
# List what this repository publishes
npx skills add MarioMH8/skills --list

# Install a project-scoped set
npx skills add MarioMH8/skills --skill route --skill implement --skill review

# Install globally
npx skills add MarioMH8/skills -g --all
```

Agent identifiers differ per release; run `npx skills --help` for the current
list instead of guessing one. The CLI writes `skills-lock.json` in the consumer
project, which is its own record. This repository keeps no lock.

## Without the CLI

Any agent that reads `SKILL.md` files can load a skill directory directly:

```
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
