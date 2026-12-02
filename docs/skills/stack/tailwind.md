# tailwind

Styles with Tailwind 4 and semantic tokens: `cn()`, CVA variants, no `var()` or hex in `className` and no `@apply` in components.

## When to use

- Adding or changing styles.
- A variant needs a semantic name.

## When not to

- The repository is still on CSS Modules for that surface.
- The value is a one-off that belongs in a token.

## What it needs

- The token layer and `cn()`.

## What it produces

- Class names built from semantic tokens.
- Variants defined with CVA.

## How it works

1. Use tokens for colour, spacing and type.
2. Compose classes with `cn()`.
3. Define variants with CVA instead of boolean flags.
4. Check dark mode and responsive behaviour.

## Example

A card uses `bg-surface text-foreground` and a `tone` variant, not `bg-[#fff]`.

## Related skills

- [`react`](react.md) — Writes React 19 components with `ref` as a prop, the compiler instead of manual memoisation and the repository's variant patterns.
- [`radix`](radix.md) — Wraps Radix primitives into accessible components with `asChild`, `data-state` styling and explicit types.
- [`design`](design.md) — Gives an interface a direction before decorating it, with tokens, type, spacing, motion and states that hold together.

## Source

[`SKILL.md`](../../../skills/stack/tailwind/SKILL.md)
