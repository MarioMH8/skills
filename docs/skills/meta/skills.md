# skills

Creates, edits and audits agent skills that stay small, portable and easy to route.

## When to use

- A new skill is needed.
- An existing skill has grown or drifted.
- You are writing a document an agent consumes.

## When not to

- You are writing user-facing docs; this skill is for the agent contract.
- You are writing `AGENTS.md`; use `agents`.

## What it needs

- The skill contract and the existing catalogue.

## What it produces

- A `SKILL.md` with valid frontmatter.
- References for detail that only some branches need.

## How it works

1. Decide whether it is a new skill or an extension.
2. Write the description and the shape.
3. Move detail to references.
4. Update the repository mirrors (catalog, docs, provenance, manifest), keep cross-skill references portable, validate links and audit.

## Example

A 300-line skill is split into a 120-line body and a reference for the edge cases.

## Related skills

- [`agents`](agents.md) — Writes and maintains progressive-disclosure `AGENTS.md` guides: a short root file plus task guides under `docs/agents/`.
- [`skill-distribution`](skill-distribution.md) — Distributes the canonical skill library into agent runtimes with a pinned CLI and verified installs.

## Source

[`SKILL.md`](../../../skills/meta/skills/SKILL.md)
