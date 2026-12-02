# hexagonal

Structures TypeScript in domain, application and infrastructure layers with explicit ports and `Either`-based errors.

## When to use

- Creating a package or module.
- Moving business logic out of a controller or a component.

## When not to

- The change is a small script or a one-file utility.
- The repository has a different architecture and no migration plan.

## What it needs

- The package boundary and its dependencies.

## What it produces

- Domain entities and value objects.
- Application handlers with ports.
- Infrastructure adapters.

## How it works

1. Create the layer folders.
2. Put behaviour and invariants in the domain.
3. Define ports and handlers in the application.
4. Implement adapters in infrastructure and map errors to `Either`.

## Example

A `NoteRepository` port in the application, a Postgres adapter in infrastructure and an in-memory fake in tests.

## Related skills

- [`testing`](testing.md) — Writes Bun tests at pre-agreed seams, with the right layout and the repository's Object Mother and mock conventions.
- [`codebase-design`](codebase-design.md) — Gives a shared vocabulary for deep modules: a lot of behaviour behind a small interface, at a clean seam.
- [`typescript`](typescript.md) — Writes TypeScript that survives the strictest preset: const types, flat interfaces, explicit imports and no `any`.

## Source

[`SKILL.md`](../../../skills/stack/hexagonal/SKILL.md)
