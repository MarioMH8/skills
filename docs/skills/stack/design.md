# design

Gives an interface a direction before decorating it, with tokens, type, spacing, motion and states that hold together.

## When to use

- Designing or redesigning a landing page, portfolio or app surface.
- The UI works but looks generic.

## When not to

- The task is a component-level bug.
- The brand direction is already settled and only a small style change is needed.

## What it needs

- The brief, the audience and the brand constraints.

## What it produces

- A direction with references and anti-goals.
- Tokens, type scale, spacing, motion and states.

## How it works

1. Choose a direction and write the anti-goals.
2. Define the tokens before the components.
3. Set type, spacing and layout.
4. Add motion and states, then review against the anti-slop rules.

## Example

A portfolio gets a warm neutral palette, one display face, a 4px spacing scale and a reduced-motion fallback.

## Related skills

- [`tailwind`](tailwind.md) — Styles with Tailwind 4 and semantic tokens: `cn()`, CVA variants, no `var()` or hex in `className` and no `@apply` in components.
- [`react`](react.md) — Writes React 19 components with `ref` as a prop, the compiler instead of manual memoisation and the repository's variant patterns.
- [`a11y`](a11y.md) — Builds interfaces that pass WCAG 2.2 AA: keyboard, focus, semantics, forms, dialogs and live regions.

## Source

[`SKILL.md`](../../../skills/stack/design/SKILL.md)
