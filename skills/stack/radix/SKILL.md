---
name: radix
description: >
  Wrap Radix primitives into accessible components with the unified radix-ui
  package, asChild, data-state styling and explicit types. Use when building a
  dialog, menu, select, tooltip, tabs or any compound interactive component.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: stack
---

# Radix

Radix gives behaviour and accessibility. The repository gives the look. The
wrapper is where the two meet.

> The stack is moving to Base UI. Keep this skill for repositories that still
> use Radix; a `base-ui` skill replaces it when the first repository migrates.

## Import

Use the unified package, not one package per primitive:

```tsx
import { Dialog as RadixDialog, Slot } from 'radix-ui';
```

`@radix-ui/react-*` imports are legacy. Do not add new ones.

## Wrapper pattern

One thin wrapper per part, with the primitive's props and a display name:

```tsx
import { Dialog as RadixDialog } from 'radix-ui';
import type { ComponentPropsWithRef } from 'react';

type DialogTriggerProperties = ComponentPropsWithRef<typeof RadixDialog.Trigger>;

function DialogTrigger(properties: DialogTriggerProperties) {
  return <RadixDialog.Trigger {...properties} />;
}

DialogTrigger.displayName = 'DialogTrigger';
```

Do not re-export the primitive directly: consumers get a stable API and the
wrapper can add styles, defaults and `asChild`.

## asChild

`asChild` renders the behaviour onto the child element instead of a new one.
Use `Slot` when you build your own wrapper:

```tsx
const Comp = asChild ? Slot.Slot : 'button';
```

Only one child, and it must accept a ref.

## State styling

Radix exposes state through data attributes:

```tsx
<RadixDialog.Content
  className='data-[state=open]:animate-in data-[state=closed]:animate-out'
/>
```

Use `data-state`, `data-disabled`, `data-highlighted`, `data-orientation` and
`data-side` instead of tracking state in React for CSS.

## Portals and layering

- Portal content at the body level for overlays.
- Keep z-index tokens in the theme, not arbitrary numbers.
- A modal traps focus; a non-modal popover does not. Choose the primitive, not a
  custom overlay.

## Accessibility

Radix handles focus management, escape and ARIA wiring. Do not duplicate it:

- Do not add `role` or `aria-modal` that the primitive already sets.
- Do add a `DialogTitle`; an untitled dialog is inaccessible.
- Label icon-only triggers with `aria-label`.
- Keep the trigger and the content in the same React tree so focus returns.

## Typing

- `ComponentPropsWithRef<typeof Primitive>` for passthrough props.
- `ComponentPropsWithoutRef` when the wrapper owns the ref.
- Export the props type.
- `displayName` on every wrapper.

## Never

- Add `@radix-ui/react-*` to a new project.
- Re-export the primitive without a wrapper.
- Style with `[data-state=open]` selectors in global CSS when a Tailwind variant
  works.
- Build a custom focus trap on top of a primitive that already has one.
