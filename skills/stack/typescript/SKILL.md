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
  version: "1.2"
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
export class RecordGuard {
  private constructor() {}

  static isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null;
  }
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

## Code shape

Code explains itself. Names, types, small methods and tests are the
documentation; a comment is the last resort.

### Comments

Write a comment only when it explains **why**, never **what**.

Allowed:

- A non-obvious constraint or invariant.
- A workaround with a link to the issue or the upstream bug.
- A performance or security reason the code cannot express.
- An ordering requirement that the types cannot enforce.
- A public API contract that the types cannot express.

Forbidden:

- A comment that restates the next line or the method name.
- A docblock that repeats the signature.
- Commented-out code; git keeps it.
- Section banners, `Note:`, `This function...`, `Here we...`, `We need to...`.
- A `TODO` without an issue.

If a comment is needed to explain a name, rename the symbol. If it is needed to
explain a block, extract a method. Keep the comment next to the reason, one short
paragraph at most, and link the source.

### Functions and classes

A function belongs to a class. The class names the concept; the function is a
method. If it has no state, it is a `static` method. Do not declare or export a
standalone function.

```ts
// Do not
export function isRecord(value: unknown): value is Record<string, unknown> { ... }

// Do
export class RecordGuard {
  private constructor() {}

  static isRecord(value: unknown): value is Record<string, unknown> { ... }
}
```

- Do not use `Utils`, `Helpers`, `Common` or an object literal as a substitute. A
  grab bag is a loose function with extra steps. The class must name a domain
  concept.
- Do not export the function; export the class and call `Class.method`.
- Inline callbacks (`.map((item) => ...)`) are allowed; they are expressions, not
  module-level API.
- Type guards and predicates are static methods on the class they describe:
  `Note.isValid(value)`.
- Test helpers are methods on the Mother, Builder or Mock class, not top-level
  functions.
- Exceptions: React components and hooks (`react`), scripts and one-shot
  entrypoints (`scripts/**`, `bin/**`), framework-required function exports
  (Next.js handlers, Astro actions, middleware), and test callbacks (`describe`,
  `it`). Name the exception in the PR or the record.
- Apply this to new code and to code you touch. Do not refactor unrelated files
  to satisfy it.

Other skills use functions to show module shape; this rule applies to the
TypeScript application and library code you write.

## Public type-contract tests

For package export maps, dependency-free entrypoints and runtime/declaration parity, follow [Library package boundaries](references/library-package-boundaries.md).

When an issue adds values to exported literal unions or fields to public interfaces, add compile-time contract coverage using the public barrel exports: assign each new literal to its exported type, use `satisfies` for representative object fields, and index required keys by name. Keep these tests in the test tree and confirm the repository's typecheck includes them; runtime tests cannot observe erased types. If the test suite expects runtime assertions, assert the representative values as literals without treating that as a substitute for the typecheck.

Prove the contract test is wired to the compiler: temporarily remove one added union member, run typecheck and confirm it fails at the contract test, restore the source immediately, then rerun typecheck. Never commit the deliberate mutation. For fields parsed from API responses, inspect the runtime parser before choosing a type; for example, do not promise `Date` when the parser preserves a timestamp string.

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
- A comment that restates the code.
- A top-level `function` or `export function` in application or library code.
- A `Utils`, `Helpers` or `Common` class.
