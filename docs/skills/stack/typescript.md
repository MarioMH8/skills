# typescript

Writes TypeScript that survives the strictest preset: const types, flat interfaces, explicit imports and no `any`.

## When to use

- Adding types, interfaces, generics or modules.
- A type error needs a real fix, not a cast.

## When not to

- The file is JavaScript by design.
- The repository uses a different strictness baseline.

## What it needs

- The repository's `tsconfig`.
- The existing type conventions.

## What it produces

- Types that narrow without assertions.
- Imports that resolve under the repository's module settings.

## How it works

1. Start from the baseline.
2. Prefer const type parameters and flat interfaces.
3. Handle index access and errors explicitly.
4. Run `tsc --noEmit`.

## Example

A generic repository returns `T | undefined`; the code narrows with a guard instead of `as T`.

## Related skills

- [`linting`](linting.md) — Keeps `@hexadrop/eslint-config` green without fighting it.
- [`testing`](testing.md) — Writes Bun tests at pre-agreed seams, with the right layout and the repository's Object Mother and mock conventions.
- [`hexagonal`](hexagonal.md) — Structures TypeScript in domain, application and infrastructure layers with explicit ports and `Either`-based errors.

## Source

[`SKILL.md`](../../../skills/stack/typescript/SKILL.md)
