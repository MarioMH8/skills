# linting

Keeps `@hexadrop/eslint-config` green without fighting it.

## When to use

- Lint fails.
- Before a commit or a PR.

## When not to

- You want to change the shared config; that is a separate change in the config repository.

## What it needs

- The repository's lint command and cache.

## What it produces

- A green lint run.
- Fixes that follow the config instead of disabling it.
- The opt-in `typescript/noStandaloneFunctions` selectors when the repository enables them.

## How it works

1. Run the repository's lint command.
2. Read the rule that failed.
3. Fix the code, not the rule.
4. Clear the cache only when it is stale.

## Example

Import order fails; the fix moves the import, not an `eslint-disable` comment.

## Related skills

- [`typescript`](typescript.md) — Writes TypeScript that survives the strictest preset: const types, flat interfaces, explicit imports and no `any`.
- [`testing`](testing.md) — Writes Bun tests at pre-agreed seams, with the right layout and the repository's Object Mother and mock conventions.

## Source

[`SKILL.md`](../../../skills/stack/linting/SKILL.md)
