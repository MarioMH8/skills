# Smell baseline

Twelve code smells from Fowler's *Refactoring*, chapter 3. Every one is a
judgement call, never a hard violation. The repository's documented standards
always win. Skip anything a linter already catches.

Each entry reads: what it is, then how to fix it.

**Mysterious Name** — a function, variable or type whose name does not reveal
what it does or holds. Rename it. If no honest name comes, the design is murky.

**Duplicated Code** — the same logic shape appears in more than one hunk or
file. Extract the shared shape and call it from both.

**Feature Envy** — a method reaches into another object's data more than its
own. Move the method onto the data it envies.

**Data Clumps** — the same few fields or parameters keep travelling together.
Bundle them into one type and pass that.

**Primitive Obsession** — a primitive or string stands in for a domain concept
that deserves its own type. Give the concept a small type.

**Repeated Switches** — the same `switch` or `if` cascade on the same type
recurs. Replace it with polymorphism, or one map both sites share.

**Shotgun Surgery** — one logical change forces scattered edits across many
files. Gather what changes together into one module.

**Divergent Change** — one file is edited for several unrelated reasons. Split
it so each module changes for one reason.

**Speculative Generality** — abstraction, parameters or hooks added for needs
the spec does not have. Delete it and inline until a real need appears.

**Message Chains** — long `a.b().c().d()` navigation the caller should not
depend on. Hide the walk behind one method on the first object.

**Middle Man** — a class or function that mostly delegates onward. Cut it and
call the real target.

**Refused Bequest** — a subclass or implementer ignores or overrides most of
what it inherits. Drop the inheritance and use composition.
