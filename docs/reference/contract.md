# The skill contract

Every directory under `skills/` is a skill. The contract is the same in every
agent that reads `SKILL.md`.

## Layout

```text
skills/<category>/<name>/
├── SKILL.md
└── references/        optional
```

- `<category>` is `flow`, `stack` or `meta`.
- `<name>` uses lowercase letters, digits and hyphens.
- `SKILL.md` is the instruction the agent loads.
- `references/` holds detail that only some branches need.

## Frontmatter

```yaml
---
name: review
description: >
  Review the changes since a fixed point along two axes...
license: Apache-2.0
metadata:
  author: mariomh8
  version: "2.0"
  category: flow
---
```

| Field | Rule |
| --- | --- |
| `name` | Matches the directory. |
| `description` | Third person, what it does and when to use it, under 1024 characters. |
| `license` | `Apache-2.0`. |
| `metadata.author` | `mariomh8`. |
| `metadata.version` | Semantic version, `1.0` or `1.0.0`. |
| `metadata.category` | Matches the directory. |

## Size

- `SKILL.md` targets 200 lines.
- 400 lines is the hard limit.
- Detail that only some branches need goes in `references/` and is linked from
  the body.

## Harness-neutral vocabulary

A skill must read the same in every agent. Describe intent, not a product
command:

- "Delegate to a background agent if the harness supports it", not a tool name.
- "Ask the user to confirm", not a UI gesture.
- "Run the command", not a slash command.

Banned in `SKILL.md`: `/clear`, `/compact`, `Skill tool`, `~/.claude`,
`CLAUDE.md` as a required file and `disable-model-invocation`.

## No secrets, no local state

No tokens, credentials, private hostnames, IP addresses or absolute paths.
Examples use placeholders such as `${REPOSITORY}` or `owner/repo`.

## Categories and precedence

| Category | Answers | Examples |
| --- | --- | --- |
| `flow` | When, and in what order | `breakdown`, `deliver`, `grill`, `spec`, `implement`, `review` |
| `stack` | How code is written | `typescript`, `testing`, `hexagonal`, `react` |
| `meta` | How work is documented and delivered | `agents`, `context`, `commits`, `pr` |

The repository being worked on wins over any skill here. Inside this library,
`stack` wins on style, `flow` wins on order and `meta` wins on documentation.

## Validation

```bash
bun run validate
bun run docs:check
```

`validate` checks the manifest, frontmatter, category/name match, references,
banned vocabulary and secrets. `docs:check` checks that every active skill has a
page and that every relative link resolves. Both run in CI.

The full maintainer contract is in [`AGENTS.md`](../../AGENTS.md).
