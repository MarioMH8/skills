# Hexadrop primitives

## Either

`Either<L, R>` represents a value that is either a failure (`Left`) or a success
(`Right`).

```ts
import { Either } from '@hexadrop/either';

export class Money {
  static parse(value: string): Either<DomainError, Money> {
    if (!value) return Either.left(new InvalidArgumentError('value'));
    return Either.right(Money.from(value));
  }
}
```

Common operations:

```ts
result.isLeft();
result.isRight();
result.fold(
  (error) => handle(error),
  (value) => use(value),
);
```

Rules:

- `Either` for expected failures: validation, not-found, conflict, forbidden.
- `throw` for programmer errors and infrastructure failures that cannot be
  recovered at the boundary.
- Do not unwrap with `.value` in application code; use `isRight`/`fold`.
- A repository port returns `Promise<Either<DomainError, T>>`.

## DomainError

```ts
import DomainError from '@hexadrop/error';

export default class EntityNotFoundError extends DomainError {
  constructor(id: string) {
    super('EntityNotFoundError', `Entity ${id} was not found`, 'ENT(404)');
  }
}
```

- The code follows `AAA(123)` or `AAA(123456)`: three uppercase letters and three
  or six digits.
- The name is the class name, so logs identify the error without a stack.
- One error class per failure mode; do not reuse a generic error for two
  different rules.

## Barrels

Each layer exports through `index.ts`:

```ts
export { default as Entity } from './entity';
export { default as EntityId } from './entity-id';
export type { EntityPrimitives } from './entity';
```

Import from the barrel, not the deep file:

```ts
import { Entity } from '@package/domain';
```

## Packages

- `tsdown` builds the package; ESM only.
- `package.json` exports the layers: `./domain`, `./application`,
  `./infrastructure` and any extra entrypoint.
- Tests, mothers and mocks are development-only and never published.
