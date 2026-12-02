# react

Writes React 19 components with `ref` as a prop, the compiler instead of manual memoisation and the repository's variant patterns.

## When to use

- Creating or changing a React component.
- A component needs state, effects, forms or `asChild`.

## When not to

- The repository is not on React 19.
- The change is a pure CSS or content edit.

## What it needs

- React 19 and the repository's component conventions.

## What it produces

- A component that works with the compiler.
- No manual `useMemo` or `useCallback` unless the compiler cannot help.

## How it works

1. Shape the component and its props.
2. Keep state local and derive what you can.
3. Use actions for forms and effects only for synchronisation.
4. Check the variant and `asChild` patterns.

## Example

A button takes `ref` as a normal prop and uses a CVA variant instead of a boolean style flag.

## Related skills

- [`radix`](radix.md) — Wraps Radix primitives into accessible components with `asChild`, `data-state` styling and explicit types.
- [`tailwind`](tailwind.md) — Styles with Tailwind 4 and semantic tokens: `cn()`, CVA variants, no `var()` or hex in `className` and no `@apply` in components.
- [`a11y`](a11y.md) — Builds interfaces that pass WCAG 2.2 AA: keyboard, focus, semantics, forms, dialogs and live regions.
- [`testing`](testing.md) — Writes Bun tests at pre-agreed seams, with the right layout and the repository's Object Mother and mock conventions.

## Source

[`SKILL.md`](../../../skills/stack/react/SKILL.md)
