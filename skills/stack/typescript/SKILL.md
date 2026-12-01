---
name: typescript
description: >
  Write TypeScript that survives the strictest preset: const types, flat
  interfaces, explicit imports and no any. Use when adding types, interfaces,
  generics or module boundaries, or when a type error needs the right fix
  instead of a cast.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: stack
---

# TypeScript

The compiler is not an obstacle. It is the cheapest reviewer in the pipeline.

## Baseline

The repositories extend `@hexadrop/tsconfig`, which enables `strict`,
`noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `noImplicitReturns`,
`noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax` and
`isolatedModules`. Write for that baseline, not for a looser one.

## Const types

Create the runtime value first, then derive the type. One source of truth,
autocomplete and refactor safety:

```ts
const STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  PENDING: 'pending',
} as const;

type Status = (typeof STATUS)[keyof typeof STATUS];
```

Never write the union by hand next to the object. They drift.

## Interfaces and types

- `interface` for object shapes that can be extended.
- `type` for unions, intersections, mapped and conditional types.
- Flat interfaces: one level deep. A nested object gets its own interface and a
  name.
- `readonly` for data that must not change after construction.
- `satisfies` to check a value without widening its type.

## No any

`any` disables the compiler for everything it touches. Use `unknown` and narrow:

```ts
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
```

A cast (`as`) is a promise you make to the compiler. Prefer a type guard, a
parser at the boundary, or a schema. When a cast is unavoidable, keep it at the
edge and explain why.

## Index access

`noUncheckedIndexedAccess` makes `array[i]` and `record[key]` return
`T | undefined`. Handle it:

```ts
const first = items[0];
if (!first) return;

const value = record[key] ?? fallback;
```

Do not add `!` to silence it. A non-null assertion is a bug waiting for a
different input.

## Imports

- `import type` for types; `verbatimModuleSyntax` requires it.
- Use the repository's aliases (`@app/*`, `@components/*`, `@shared/*`,
  `@features/*`) instead of long relative chains.
- One import per line, groups separated: builtin, external, internal, relative.
- Barrel files (`index.ts`) are the public surface of a folder; import from the
  barrel, not from a deep file, when the barrel exists.

## Errors

Domain and application code return `Either` instead of throwing. Exceptions are
for infrastructure and programmer errors. See `hexagonal` for the exact shape.

## Naming

- Types and interfaces: `PascalCase`.
- Values and functions: `camelCase`.
- Constants: `SCREAMING_SNAKE_CASE` only for true constants.
- Files: `kebab-case.ts`; one exported concept per file when practical.
- Booleans read as predicates: `isReady`, `hasAccess`, `canRetry`.

## Style

Tabs for indentation, single quotes, semicolons, trailing commas. The linter
owns the details; do not argue with it by hand.

## Never

- `any`, `@ts-ignore` or a cast to silence a real error.
- A union duplicated next to its runtime object.
- A nested object literal inside an interface.
- A `!` on an index access.
- A type that only exists to satisfy a test.
