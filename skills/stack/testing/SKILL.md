---
name: testing
description: >
  Write tests with Bun at pre-agreed seams, with the right file layout and the
  repository's Object Mother and mock conventions. Use when adding a test,
  designing a test structure, fixing a failing suite, or deciding what belongs
  in a domain, application or component test.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "2.1"
  category: stack
---

# Testing

A test is a promise that the behaviour will keep working. Test behaviour through
public interfaces, not the shape of the implementation. Code can change
entirely; the tests should not.

When exploring the codebase, read `GLOSSARY.md` (or legacy `CONTEXT.md`) so test
names and interface vocabulary match the project's language.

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

## Seams: where tests go

A **seam** is the public boundary you test at: the interface where you observe
behaviour without reaching inside.

- **Agree the seams before writing tests.** Name each one and say what it catches
  and what it misses. No test at an unconfirmed seam.
- Test only at seams, never against internals.
- One vertical slice at a time: one test, one minimal implementation, repeat.
  Each test is a tracer bullet that responds to what the last cycle taught you.
- Prefer the narrowest seam that still exercises the real call path. A unit test
  that cannot reproduce the chain that triggered the bug gives false confidence.
- When behavior varies by network transport, inject the transport at the shared
  client seam, preserve the default transport, and verify propagation through
  every API module and response mode; see
  [HTTP interception](references/http-interception.md).

When the shape of the interface is itself in question, settle it first with
`codebase-design`, `hexagonal` or `chart`; the test should not be the place where
the seam is discovered.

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

## Global test setup ownership

When a repository configures shared test infrastructure through Bun's global
preload, keep its setup in that preload module: test files should consume the
configured environment, not initialize or configure the tool themselves. Keep
setup-only helpers in the preload file instead of creating a `test-utils`
module that only the preload imports; extract a helper only when independent
test code genuinely shares it.

## What each layer tests

- **Domain**: entities, value objects and events, with no mocks. If a domain
  test needs a mock, the design is wrong.
- **Application**: handlers with mock ports and the event bus; assert the result
  and the published events.
- **Infrastructure**: real adapters against a controlled environment; no
  assertions on private implementation details.
- **Live integration tests**: preserve strict response validation when the suite
  is intended to detect upstream contract drift. Do not weaken the production
  schema or its test mode to make a live run pass; investigate the payload and
  model the observed contract, keeping old fixtures valid only when that matches
  the field's actual optionality. If the suite injects a transport adapter, verify it preserves response status, `content-type`, and body—including non-2xx responses—so adapter defects do not disguise transport failures as contract drift or vice versa. See [HTTP interception](references/http-interception.md).
- **Components**: Testing Library, user-visible output. The design system
  snapshots `tagName`, `children`, `textContent` and `classList`.

## Anti-patterns

- **Implementation-coupled**: mocks internal collaborators, tests private
  methods, or verifies through a side channel. The tell: the test breaks when
  you refactor and behaviour has not changed.
- **Tautological**: the assertion recomputes the expected value the way the code
  does (`expect(add(a, b)).toBe(a + b)`), so it passes by construction. Expected
  values come from an independent source: a known-good literal, a worked example,
  the spec.
- **Horizontal slicing**: all tests first, then all implementation. Bulk tests
  verify imagined behaviour. Work in vertical slices instead.

## Verification output

Run the relevant test and type-check commands directly so their exit codes are
visible. If output must be filtered through a pipeline, use a pipeline that
preserves the exit status (for example, `pipefail` where supported) or capture
the full log and inspect its status first; otherwise a successful downstream
filter can hide a failing test command. Capture the full failure output before
narrowing it, then rerun the exact changed-file or targeted suite after a fix.

## Rules of the loop

- **Red before green.** Write the failing test first, then only enough code to
  pass it. Do not anticipate future tests or add speculative features.
- **One slice at a time.** One seam, one test, one minimal implementation.
- **Refactoring is not part of the loop.** It belongs to `simplify` or `review`,
  not to the red-green cycle.
- Arrange, act, assert: no assertions in the arrange block.
- One behaviour per test; a test name that needs "and" is two tests.
- For reusable stateful helpers, test multiple independent calls on the same
  instance; a counter or cache scoped too broadly can pass a single-call test
  and silently poison later requests.
- Prefer `getByRole`, `getByLabelText` and `getByText` over test ids.
- Do not assert that a function was called when you can assert the outcome.
- A flaky test is a failing test; fix the determinism, not the timeout. For stochastic behaviour, pin the random source and compare against a control derived from the same post-action state with only the feature under test normalized; this keeps prior history and later random draws identical so the effect is attributable to the feature.
- Do not lower coverage to make a suite pass.

## Reference

- Templates for mothers and mocks: [mothers-and-mocks.md](references/mothers-and-mocks.md).
- Network-boundary tests with HTTP interception: [http-interception.md](references/http-interception.md).
