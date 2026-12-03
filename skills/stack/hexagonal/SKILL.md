---
name: hexagonal
description: >
  Structure TypeScript code in domain, application and infrastructure layers
  with explicit ports and Either-based errors. Use when creating a package or
  module, moving logic between layers, or deciding where a dependency belongs.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0.1"
  category: stack
---

# Hexagonal

The domain does not know about the database, the HTTP framework or the UI. The
dependency arrow always points inward.

## Structure

```
packages/<name>/
├── src/
│   ├── domain/           entities, value objects, events, repository ports
│   │   ├── event/
│   │   ├── repository/
│   │   └── index.ts
│   ├── application/      commands, queries and handlers
│   │   └── index.ts
│   └── infrastructure/   concrete adapters for the ports
│       └── index.ts
├── tests/                mirrors src/ layers
├── mother/               Object Mothers for tests
└── mock/                 mock ports for tests
```

Every folder has a barrel `index.ts`. Imports go through the barrel, for
example `@pocket-forge/combat/domain`.

## Layers

| Layer | Knows about | Must not know about |
| --- | --- | --- |
| Domain | Its own language, invariants, events | Frameworks, I/O, database, HTTP |
| Application | Domain, ports | Concrete adapters |
| Infrastructure | Application ports, external systems | UI |

## Domain

- Entity: private constructor plus static factories (`create`, `fromPrimitives`).
- Value object: validates on construction; no invalid instance exists.
- Domain event: one file per event, immutable, serialisable.
- Repository port: an abstract class, not an interface, so it can be extended
  and mocked.
- Domain error: extends `DomainError`, with a code such as `FNL(123)`.

```ts
abstract class EntityRepository {
  abstract findById(id: EntityId): Promise<Either<DomainError, Entity>>;
  abstract upsert(entity: Entity): Promise<Either<DomainError, void>>;
}
```

## Application

- One command or query per file, plus its handler.
- The handler returns `Either<DomainError, Result>`.
- Events are published through the event bus port.
- No HTTP, no SQL, no framework types.

## Infrastructure

- Implements the domain ports.
- Translates external errors into `DomainError` values.
- Contains the only code that knows about a database, a queue or an HTTP client.

## Errors

Use `Either` from `@hexadrop/either` and `DomainError` from `@hexadrop/error`.
`Either.right(value)` is success; `Either.left(error)` is a controlled failure.
Do not throw for expected failures and do not return `null` to mean "failed".

See [hexadrop.md](references/hexadrop.md) for the library's API and error-code
format.

## Tests

- Domain: no mocks, direct assertions.
- Application: mock ports and the event bus.
- Infrastructure: against a controlled environment.
- Mothers for entities and params; mocks for ports. See `testing`.

## Never

- Import infrastructure from domain or application.
- Put a SQL query, an HTTP call or a framework decorator in the domain.
- Throw for a business rule that the caller must handle.
- Create an entity without a factory that enforces its invariants.
- Publish from the domain directly; domain events are returned or recorded, the
  application publishes them.
