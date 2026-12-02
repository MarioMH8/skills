# Skill mechanics

The skill-specific part of writing for agents. The universal levers are in
[writing-for-agents.md](writing-for-agents.md); this file covers the decisions
that only exist when the document is a skill.

## Discovery and cost

Every skill in this library is discovered by its `description`. That description
is the top-level context pointer and stays loaded on every turn: it buys
automatic reach and costs context permanently.

- A **leaf** skill has a trigger narrow enough to fire on its own.
- A **router** skill names the leaves and when to reach for each. It exists when
  the leaves multiply past what one description can cover.
- A **reference** is a file a skill links to, not a skill. It costs nothing until
  a skill reaches it.

There is no invocation switch here. The library targets several harnesses, and
this contract does not use `disable-model-invocation`. A skill that must only be
reached by hand is a skill with a description too narrow to fire; fix the
description or make it a reference, not a flag.

## Router or leaf

Make a skill a router when:

- The user has to remember more than a handful of skills.
- The first decision is "which process applies?", not "do the process".
- The router can point at leaves without duplicating their instructions.

Keep a router thin. It routes; it does not carry the procedure. If a router
starts containing the steps, those steps belong in the leaf.

## Splitting

- **By trigger**: split when two branches fire on different words and one branch
  does not need the other. Each pays its own description.
- **By sequence**: split when a later step tempts the agent to rush the current
  one. The later step can be a reference reached when the current step is done.
- **Never for length alone**: a long skill with one trigger is still one skill;
  move detail to references.

## Shared reference

Reference that two skills need lives in neither. Put it in a plain file under
`references/` and link it from both. If two skills must both be able to fire it,
it is a leaf skill, not a reference.

## Checklist

- [ ] The description carries the trigger, not a feature list.
- [ ] The skill is a leaf, a router or a reference, and it is clear which.
- [ ] A router does not duplicate the leaves.
- [ ] Detail that only some branches need is in `references/`.
- [ ] Two skills do not own the same reference.
- [ ] The skill does not depend on a harness-specific invocation flag.
