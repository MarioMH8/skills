---
name: tailwind
description: >
  Style with Tailwind 4 and the repository's semantic tokens: cn(), CVA
  variants, no var() or hex in className and no @apply in components. Use when
  adding styles, a variant, a theme token or a dark-mode rule.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: stack
---

# Tailwind

Tailwind 4 is CSS-first. The theme lives in CSS, the components consume
utilities, and the tokens carry the meaning.

## Setup

```css
@import "tailwindcss";

@plugin "tailwindcss-flow-type" {
  scale-base-min: 0.875rem;
  scale-base-max: 1rem;
}

@variant dark (&:where(.dark, .dark *));

@theme {
  --color-primary-1: oklch(...);
  /* ... */
  --color-primary: var(--color-primary-9);
  --color-primary-foreground: var(--color-primary-12);
  --color-primary-border: var(--color-primary-7);
}
```

- `@theme` defines the design tokens.
- `@variant dark` defines how dark mode is selected.
- `@plugin` configures the fluid type scale.

## Tokens

Name tokens by role, not by colour:

| Token | Meaning |
| --- | --- |
| `--color-primary` | The brand accent |
| `--color-primary-background` | Surface behind the accent |
| `--color-primary-foreground` | Text on the accent |
| `--color-primary-border` | Border that matches the accent |
| `--color-primary-dark-*` | The dark-mode family |

A component uses `bg-primary`, `text-primary-foreground`, `border-primary-border`.
It never knows which oklch value is behind the token.

## className rules

- **Never** `var(--token)` in a className. Use the utility the token generates.
- **Never** a hex, rgb or oklch literal in a className. Add a token.
- **Never** `@apply` inside a component. Use it only in base or global CSS.
- Use `cn()` for conditional classes:

```tsx
className={cn('inline-flex items-center', isActive && 'bg-primary', className)}
```

- Use `cva` for variants:

```ts
const button = cva({
  base: 'inline-flex items-center',
  variants: {
    intent: { primary: 'bg-primary', ghost: 'bg-transparent' },
    size: { sm: 'h-8 px-3', md: 'h-10 px-5' },
  },
  defaultVariants: { intent: 'primary', size: 'md' },
});
```

## Dark mode

Use the variant, not a media query in the component:

```tsx
className='bg-primary dark:bg-primary-dark'
```

If the project supports a manual theme and the system preference, put that
decision in the theme provider, not in each component.

## Responsive and fluid

- Mobile first: base styles, then `sm:`, `md:`, `lg:`.
- Prefer the fluid type scale over a new breakpoint.
- Use container queries when the component, not the viewport, decides the
  layout.

## Arbitrary values

`w-[137px]` is allowed when the value is genuinely one-off and not a design
decision. If it repeats, it becomes a token.

## Order

Keep class order stable: layout, box, typography, colour, state, responsive.
The formatter and the linter sort what they can; do not fight them.

## Never

- `style={{ color: 'var(--color-primary)' }}` when a utility exists.
- A new colour literal in a component.
- `!important`.
- A dark-mode override for every class instead of a semantic token.
