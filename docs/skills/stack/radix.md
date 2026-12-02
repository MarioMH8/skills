# radix

Wraps Radix primitives into accessible components with `asChild`, `data-state` styling and explicit types.

## When to use

- Building a dialog, menu, popover, tooltip or select.
- A native element is not enough.

## When not to

- A native `<button>`, `<dialog>` or `<details>` already does the job.
- The repository is migrating to Base UI; check the transition.

## What it needs

- The unified `radix-ui` package and the wrapper conventions.

## What it produces

- A typed wrapper with the primitive's accessibility intact.
- State styling through `data-state`.

## How it works

1. Import from the unified package.
2. Wrap the primitive and forward props.
3. Use `asChild` for composition.
4. Style with `data-state`, not a parallel state prop.

## Example

A dialog wrapper forwards `open`, keeps the focus trap and styles the overlay with `data-state=open`.

## Related skills

- [`react`](react.md) — Writes React 19 components with `ref` as a prop, the compiler instead of manual memoisation and the repository's variant patterns.
- [`tailwind`](tailwind.md) — Styles with Tailwind 4 and semantic tokens: `cn()`, CVA variants, no `var()` or hex in `className` and no `@apply` in components.
- [`a11y`](a11y.md) — Builds interfaces that pass WCAG 2.2 AA: keyboard, focus, semantics, forms, dialogs and live regions.

## Source

[`SKILL.md`](../../../skills/stack/radix/SKILL.md)
