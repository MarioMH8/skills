# migrate

Migrates a repository to the current conventions using `pocket-forge` as the reference.

## When to use

- A repository does not follow the current GitFlow, tooling, labels or workflows.
- You are bringing an old repo up to date.

## When not to

- The repository already follows the conventions.
- You are changing the conventions themselves.

## What it needs

- The reference repository and the target repository.

## What it produces

- A migration branch and a PR.
- A list of what changed and what was intentionally left.

## How it works

1. Read the reference, not the memory of it.
2. Compare the target's reality.
3. Apply the migration in reviewable commits.
4. Run the repository's checks and document the gaps.

## Example

An old repo gets Husky, tsdown, ESM exports and the shared workflows in separate commits.

## Related skills

- [`linting`](../stack/linting.md) — Keeps `@hexadrop/eslint-config` green without fighting it.
- [`agents`](agents.md) — Writes and maintains progressive-disclosure `AGENTS.md` guides: a short root file plus task guides under `docs/agents/`.
- [`context`](context.md) — Keeps the repository's memory consistent: glossaries, ADRs and implementation records.

## Source

[`SKILL.md`](../../../skills/meta/migrate/SKILL.md)
