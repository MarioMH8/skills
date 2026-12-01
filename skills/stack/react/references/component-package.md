# Component package anatomy

The design system publishes each component as its own package, with a React
entry and an Astro entry that share the same variants.

```
components/<name>/
├── src/
│   ├── element.ts          the native tag the component renders
│   ├── variants.ts         cva definition: base, variants, defaults
│   ├── class-name.ts       cn() bound to the variants
│   ├── properties.ts       strips variant props, composes className
│   ├── react.tsx           React entry
│   ├── astro.ts            Astro entry (logic)
│   └── astro.astro         Astro template
├── test/
│   ├── react.test.tsx
│   └── __snapshots__/
├── package.json            exports: ./react, ./astro
├── tsdown.config.ts
├── README.md
└── CHANGELOG.md
```

## element.ts

One line: the tag the component becomes by default.

```ts
const ELEMENT_TYPE = 'button' as const;
export default ELEMENT_TYPE;
```

## variants.ts

The single source of visual truth. `base`, `variants`, `compoundVariants`,
`defaultVariants`. No component renders a class outside this file.

```ts
const variants = cva({
  base: ['inline-flex items-center justify-center', 'disabled:opacity-50'],
  variants: {
    intent: { primary: 'bg-primary', ghost: 'bg-transparent' },
    size: { sm: 'h-8 px-3', md: 'h-10 px-5' },
  },
  defaultVariants: { intent: 'primary', size: 'md' },
});
```

## class-name.ts

`cn` bound to the variants, so callers do not pass variant props twice.

## properties.ts

Separates the variant props from the DOM props, composes the final
`className`, and forwards the rest. `asChild` and `class`/`className` are
removed from the forwarded props.

## react.tsx

- `FC<Props>` with `ComponentPropsWithRef<typeof ELEMENT_TYPE>`.
- `asChild` uses `Slot` from `radix-ui`.
- `ref` is forwarded as a prop, no `forwardRef`.
- `displayName` is mandatory.
- Export the props type and the component as default.

## astro.astro

The same visual contract on the server. It accepts `class` as well as
`className`, strips the variant props and renders the element. Keep the markup
equivalent to the React entry.

## Test

- `@testing-library/react` plus `bun:test`.
- Snapshot `tagName`, `children`, `textContent` and `classList`.
- Assert `asChild` renders the child element, and that variant props are not
  leaked as DOM attributes.

## package.json

- `exports` maps `./react` and `./astro`.
- `peerDependencies` for React and Astro, not `dependencies`.
- The package is published by changesets; a behaviour change needs a changeset.
