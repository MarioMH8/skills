---
name: react
description: >
  Write React 19 components with ref as a prop, the compiler instead of manual
  memoization, and the repository's variant and asChild patterns. Use when
  creating or changing a component, a hook, a form action or a client island.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: stack
---

# React

React 19 removed most of the ceremony. Write the component; let the compiler and
the runtime do the rest.

## Component shape

```tsx
import type { ComponentPropsWithRef, FC } from 'react';

interface ButtonProperties extends ComponentPropsWithRef<'button'> {
  variant?: 'solid' | 'ghost';
}

const Button: FC<ButtonProperties> = ({ variant = 'solid', ref, ...properties }) => (
  <button data-variant={variant} ref={ref} {...properties} />
);

Button.displayName = 'Button';

export type { ButtonProperties };
export default Button;
```

- `ref` is a normal prop. Do not use `forwardRef`.
- `ComponentPropsWithRef<'button'>` gives the native props and the ref.
- `displayName` is required for every component.
- Export the props type; consumers need it.

## No manual memoization

The React Compiler handles `useMemo` and `useCallback`. Do not add them by
default. Add one only when a measurement shows a real problem, and say so in the
pull request.

## State

- Local state for UI that nobody else needs.
- URL state for anything shareable: filters, tabs, pagination.
- Server state for data that belongs to the server; do not copy it into local
  state.
- Derive what can be derived. A second state variable that mirrors another is a
  bug in waiting.

## Effects

`useEffect` is for synchronising with something outside React: a subscription,
the document, a timer. It is not for deriving state or calling a function that
could run in an event handler. Always return a cleanup.

## Forms and actions

- `useActionState` for a form action with pending and error state.
- `useOptimistic` for an immediate UI update that the server confirms.
- `useTransition` for non-urgent updates.
- `use()` to read a promise or context inside a component that suspends.

## asChild

When a component must render as a different element without losing its styles
or behaviour, use `Slot` from `radix-ui`:

```tsx
const Comp = asChild ? Slot.Slot : 'button';
return <Comp {...properties} ref={ref} />;
```

Document it in the props type as `asChild?: boolean`.

## Styles

- Tailwind classes through `cn()` and `cva` variants; see `tailwind`.
- CSS Modules where the repository already uses them (`*.module.css`), with the
  local `classNames` helper.
- `data-*` attributes for state that CSS needs to see:
  `data-state='open'`, `data-variant='danger'`.

## Component packages

The design system publishes each component as its own package with a React and
an Astro entry. The anatomy is in
[component-package.md](references/component-package.md).

## Never

- `forwardRef`.
- `useMemo` or `useCallback` by reflex.
- A component with no `displayName`.
- State that mirrors props.
- An effect that could be an event handler.
- A client island for something that does not need interactivity.
