# Agent instructions for this repository

This repository publishes portable agent skills. It is not a project-specific
skill collection: every skill here must work in any repository where it is
installed.

## Skill contract

- One directory per skill: `skills/<category>/<name>/SKILL.md`.
- `name` matches the directory, uses lowercase letters, digits and hyphens.
- `description` is third person, says what the skill does and when to use it,
  and stays under 1024 characters.
- `license: Apache-2.0`.
- `metadata.author: mariomh8`.
- `metadata.version` is a semantic version (`1.0`, `1.0.0`).
- `metadata.category` is `flow`, `stack` or `meta` and matches the directory.
- `SKILL.md` targets 200 lines; 400 is the hard limit. Deeper material goes in
  `references/` and is linked from the body.
- References are relative, exist, and are reachable from the skill directory.

### Harness-neutral vocabulary

Skills must read the same in every agent that loads them. Describe intent, not
a product command:

- Prefer "delegate to a background agent if the harness supports it" over a
  concrete tool name.
- Prefer "ask the user to confirm" over a UI gesture.
- Prefer "run the command" over a slash command.

Banned in `SKILL.md`: `/clear`, `/compact`, `Skill tool`, `~/.claude`,
`CLAUDE.md` as a required file, and `disable-model-invocation`. The validator
fails on them. Harness-specific notes belong in `docs/install.md` or in a
reference file, clearly marked.

### No secrets, no local state

No tokens, credentials, private hostnames, IP addresses or absolute paths.
Examples use placeholders such as `${REPOSITORY}` or `owner/repo`.

## Categories

| Category | Answers | Examples |
| --- | --- | --- |
| `flow` | When and in what order | breakdown, deliver, grill, spec, implement, review |
| `stack` | How code is written | typescript, testing, hexagonal, react |
| `meta` | How work is documented and delivered | agents, context, commits, pr |

## Precedence

The repository being worked on wins over any skill here. Inside this library,
`stack` wins on style, `flow` wins on order, and `meta` wins on documentation.

## Editing rules

- **Do not copy third-party text.** Rewrite it for this workflow and record the
  inspiration in `THANKS.md` and `sources.json`.
- **One skill per decision.** If two skills are always invoked together, merge
  them.
- **No silent removals.** A removed skill stays in `manifest.json` with
  `status: deprecated` and a `replacedBy` field.
- **No hashes.** `sources.json` records provenance, not integrity; editing a
  skill must never make a lock file lie.
- **Manifest first.** Add the entry to `manifest.json` before creating the
  directory.

## Validate

```bash
bun run validate
bun run docs:check
```

The validator checks the manifest, the frontmatter, the category/name match,
broken references, banned harness vocabulary and obvious secrets. The docs
check verifies that every active skill has a page and that every relative link
resolves. Both run in CI on every push and pull request.

## What does not belong here

- Skills for one product only (for example a blog workflow, a product-specific
  preference, or a harness debugger). Those belong to that product or agent,
  not to a portable library.
- Vendored copies of other people's skills. Adapt the idea, write the text.
