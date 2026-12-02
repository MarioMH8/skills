---
name: codebase-design
description: >
  Shared vocabulary for designing deep modules: a lot of behaviour behind a
  small interface, at a clean seam, testable through that interface. Use when
  designing or improving a module interface, deciding where a seam goes, or
  making code more testable or navigable.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: stack
---

# Codebase Design

Design **deep modules**: a lot of behaviour behind a small interface, placed at a
clean seam, testable through that interface. Use this language wherever code is
designed or restructured. The aim is leverage for callers, locality for
maintainers, and testability for everyone.

## Glossary

Use these terms exactly. Do not substitute "component", "service", "API" or
"boundary".

**Module**: anything with an interface and an implementation. Deliberately
scale-agnostic: a function, class, package or tier-spanning slice. _Avoid_: unit,
component, service.

**Interface**: everything a caller must know to use the module correctly: the
type signature, invariants, ordering constraints, error modes, required
configuration and performance characteristics. _Avoid_: API, signature (too
narrow, they refer only to the type-level surface).

**Implementation**: what is inside a module. Distinct from **Adapter**: a small
adapter can have a large implementation (a Postgres repository) or a large
adapter a small implementation (an in-memory fake). Use "adapter" when the seam
is the topic; "implementation" otherwise.

**Depth**: leverage at the interface. The behaviour a caller or test can
exercise per unit of interface they must learn. A module is **deep** when a lot
of behaviour sits behind a small interface, **shallow** when the interface is
nearly as complex as the implementation.

**Seam** (Michael Feathers): a place where behaviour can be altered without
editing in that place; the location where a module's interface lives. Where to
put the seam is a design decision, distinct from what goes behind it. _Avoid_:
boundary (overloaded with DDD's bounded context).

**Adapter**: a concrete thing that satisfies an interface at a seam. Describes
the role, not the substance.

**Leverage**: what callers get from depth. More capability per unit of interface
they learn. One implementation pays back across many call sites and tests.

**Locality**: what maintainers get from depth. Change, bugs, knowledge and
verification concentrate in one place. Fix once, fixed everywhere.

## Deep vs shallow

```
Deep module
┌─────────────────────┐
│   Small interface   │  few methods, simple params
├─────────────────────┤
│                     │
│  Deep implementation│  complex logic hidden
│                     │
└─────────────────────┘

Shallow module (avoid)
┌─────────────────────────────────┐
│        Large interface          │  many methods, complex params
├─────────────────────────────────┤
│  Thin implementation            │  mostly passes through
└─────────────────────────────────┘
```

When designing an interface, ask:

- Can I reduce the number of methods?
- Can I simplify the parameters?
- Can I hide more complexity inside?

## Principles

- **Depth is a property of the interface, not the implementation.** A deep
  module can be composed internally of small, mockable, swappable parts; they
  are not part of the interface. A module can have internal seams, used by its
  own tests, as well as the external seam at its interface.
- **The deletion test.** Imagine deleting the module. If complexity vanishes, it
  was a pass-through. If complexity reappears across N callers, it was earning
  its keep.
- **The interface is the test surface.** Callers and tests cross the same seam.
  If you need to test past the interface, the module is probably the wrong shape.
- **One adapter means a hypothetical seam. Two adapters mean a real one.** Do not
  introduce a seam unless something actually varies across it.

## Designing for testability

1. **Accept dependencies, do not create them.**

   ```ts
   // Testable
   function processOrder(order, paymentGateway) {}

   // Hard to test
   function processOrder(order) {
     const gateway = new StripeGateway();
   }
   ```

2. **Return results, do not produce side effects.**

   ```ts
   // Testable
   function calculateDiscount(cart): Discount {}

   // Hard to test
   function applyDiscount(cart): void {
     cart.total -= discount;
   }
   ```

3. **Small surface area.** Fewer methods means fewer tests. Fewer parameters
   means simpler setup.

## Relationships

- A module has exactly one interface.
- Depth is measured against that interface.
- A seam is where the interface lives.
- An adapter sits at a seam and satisfies the interface.
- Depth produces leverage for callers and locality for maintainers.

## Rejected framings

- **Depth as implementation lines divided by interface lines** (Ousterhout):
  rewards padding the implementation. Use depth as leverage instead.
- **Interface as the TypeScript keyword or a class's public methods**: too
  narrow. Here it includes every fact a caller must know.
- **Boundary**: overloaded with DDD's bounded context. Say seam or interface.

## Attribution

Adapted from `codebase-design` in `mattpocock/skills` (MIT). The seam term comes
from Michael Feathers; the depth critique from John Ousterhout's
*A Philosophy of Software Design*.
