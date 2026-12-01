---
name: testing
description: >
  Write tests with Bun, the right file layout and the repository's Object
  Mother and mock conventions. Use when adding a test, designing a test
  structure, fixing a failing suite, or deciding what belongs in a domain,
  application or component test.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: stack
---

# Testing

A test is a promise that the behaviour will keep working. Test behaviour, not
the shape of the implementation.

## Runner

Bun is the runner:

```bash
bun test
bun test path/to/file.test.ts
bun test --conditions=development
```

`--conditions=development` resolves the `development` export condition to
source, mothers and mocks. The root script already includes it; add it when
running `bun test` directly.

`vitest` only appears in legacy repositories. Do not introduce it in new code.

## File layout

Two layouts exist; follow the repository you are in:

| Repository shape | Layout |
| --- | --- |
| App or module | Co-locate `name.test.ts` / `name.test.tsx` next to `name.ts` |
| Publishable package | `tests/<layer>/` mirrors `src/<layer>/`; `mother/` and `mock/` are siblings of `src/` |

In a package, `src/` contains production code only. Tests, mothers and mocks
never ship.

## Naming

- `describe('<Unit>')`.
- `it('should <observable behaviour>')` or `test(...)`.
- Name the behaviour, not the method: `should reject an inactive actor`, not
  `should call validate`.
- One reason to fail per test.

## Object Mother

Every entity and use-case params gets a Mother in `mother/<layer>/`. It uses
`@faker-js/faker` for random data and accepts overrides:

```ts
export default class EntityMother {
  static create(overrides?: { id?: string }): Entity {
    return Entity.create({ id: overrides?.id ?? faker.string.ulid() });
  }

  static fromPrimitives(overrides?: { id?: string }): Entity {
    return Entity.fromPrimitives({ id: overrides?.id ?? faker.string.ulid() });
  }
}
```

The test states only what matters; the Mother fills the rest. No hand-built
fixtures unless the invalid shape is the point.

## Mocks

Mocks live in `mock/<layer>/` and extend the abstract port. Use the mocking API
the existing tests already use (`mock` from `bun:test`, or `vi.fn()` where the
repository does):

```ts
export default class MockEntityRepository extends EntityRepository {
  findById = vi.fn<(id: EntityId) => Promise<Either<DomainError, Entity>>>();
  upsert = vi.fn<(entity: Entity) => Promise<Either<DomainError, void>>>();
}
```

## What each layer tests

- **Domain**: entities, value objects and events, with no mocks. If a domain
  test needs a mock, the design is wrong.
- **Application**: handlers with mock ports and the event bus; assert the result
  and the published events.
- **Infrastructure**: real adapters against a controlled environment; no
  assertions on private implementation details.
- **Components**: Testing Library, user-visible output. The design system
  snapshots `tagName`, `children`, `textContent` and `classList`.

## Rules

- Arrange, act, assert: no assertions in the arrange block.
- One behaviour per test; a test name that needs "and" is two tests.
- Prefer `getByRole`, `getByLabelText` and `getByText` over test ids.
- Do not assert that a function was called when you can assert the outcome.
- A flaky test is a failing test; fix the determinism, not the timeout.
- Do not lower coverage to make a suite pass.

## Reference

Templates for mothers and mocks: [mothers-and-mocks.md](references/mothers-and-mocks.md).
