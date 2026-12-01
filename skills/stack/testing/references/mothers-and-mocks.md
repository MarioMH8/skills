# Object Mothers and mocks

## Mother

```ts
import { faker } from '@faker-js/faker';

export default class EntityMother {
  static create(overrides: Partial<EntityPrimitives> = {}): Entity {
    return Entity.create({
      id: faker.string.ulid(),
      name: faker.person.firstName(),
      ...overrides,
    });
  }

  static fromPrimitives(overrides: Partial<EntityPrimitives> = {}): Entity {
    return Entity.fromPrimitives({
      id: faker.string.ulid(),
      name: faker.person.firstName(),
      ...overrides,
    });
  }
}
```

Rules:

- One Mother per entity and per use-case params.
- Defaults are valid; the test overrides only what it is about.
- A Mother never asserts and never mocks.
- Put it in `mother/<layer>/` next to the source layer, or next to the test in
  an app.

## Mock port

```ts
import { mock } from 'bun:test';

import type { EntityId } from '../../src/domain/entity-id';
import EntityRepository from '../../src/domain/repository/entity.repository';
import type { DomainError } from '@hexadrop/error';
import { Either } from '@hexadrop/either';

export default class MockEntityRepository extends EntityRepository {
  findById = mock<(id: EntityId) => Promise<Either<DomainError, Entity>>>();
  upsert = mock<(entity: Entity) => Promise<Either<DomainError, void>>>();
}
```

Rules:

- Extend the abstract port; do not re-declare a parallel interface.
- Type the mock with the port signature.
- Set the return value in the test:
  `repository.upsert.mockResolvedValue(Either.right());`
- One mock per port, in `mock/<layer>/`.

## Test skeleton

```ts
import { beforeEach, describe, expect, it } from 'bun:test';

describe('CreateEntityCommandHandler', () => {
  let repository: MockEntityRepository;
  let handler: CreateEntityCommandHandler;

  beforeEach(() => {
    repository = new MockEntityRepository();
    handler = new CreateEntityCommandHandler(repository, new BunMockEventBus());
  });

  it('should persist the entity and publish the created event', async () => {
    repository.upsert.mockResolvedValue(Either.right());

    const command = CreateEntityCommandMother.create();
    const result = await handler.run(command);

    expect(result.isRight()).toBe(true);
  });
});
```

If the repository uses `vi.fn()` instead of `mock`, follow the existing file.
Consistency inside a repository beats a new convention in one test.
