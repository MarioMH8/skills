# Writing for agents

The same levers apply to a skill, an `AGENTS.md` line and a doc reached by a
pointer. The agent follows a process; the document shapes which process.

## Context pointers

A pointer names out-of-context material and the condition for reaching it. The
skill description is one; a line in `AGENTS.md` naming a guide is the same
object.

- The pointer's wording, not its target, decides when the agent reaches it.
- Front-load the leading word.
- One trigger per branch; synonyms for one branch are one branch written twice.
- Cut identity the body already carries.
- Every always-loaded word costs on every turn, so prune pointers hardest.

A must-have target behind a weak pointer is a variance bug: sharpen the wording
before inlining the material.

## The two loads

- **Context load**: always-loaded text spends the window whether or not it
  fires.
- **Cognitive load**: the human has to remember which document exists and when
  to use it.

Material behind a pointer escapes context load at the cost of the pointer line.
Material with no pointer rides entirely on the human's memory.

## Information hierarchy

1. **In-file step**: what the agent does, in order.
2. **In-file reference**: rules consulted on demand.
3. **Disclosed reference**: a separate file behind a pointer.

Push down when the top bloats. Do not hide what every branch needs. The test is
branching: inline what all branches need; disclose what only some reach.

**Co-location**: keep a concept's definition, rules and caveats under one
heading. Grouped material reads as documentation; scattered material fragments
one meaning.

**Sprawl**: a document too long even when every line is live. Cure it with the
hierarchy, not by trimming adjectives.

## Steps and completion

Every step ends on a completion criterion:

- **Clear**: the agent can tell done from not-done.
- **Demanding**: the criterion forces the legwork ("every acceptance criterion
  has evidence", not "review the change").

A vague bound invites premature completion. Sharpen the bound first; hide later
steps only when the bound is irreducibly fuzzy and you observe the rush.

## Leading words

A leading word is a compact concept the model already holds from pretraining,
repeated as a token, not as a sentence. It anchors behaviour and vocabulary.

- Prefer an existing word: *tight loop*, *red*, *fog*, *tracer bullet*.
- A coined word costs definition tokens; define it once and use it consistently.
- The same word in prompts, docs and code links the material together.

## Pruning

- One meaning in one place.
- The environment is a source of truth: `package.json`, config, `--help`, the
  folder tree. A document that restates it is a cache; keep it only when the
  lookup is expensive.
- Delete a no-op sentence entirely. If the model already does it by default, the
  sentence pays load to say nothing.
- Cut a line that no longer bears on the task.
- Without pruning, documents accumulate sediment: stale layers that feel risky
  to remove.

## Negation

A prohibition drags the forbidden behaviour into context. State the positive
target: "write one-line comments" beats "do not write long comments". Keep a
prohibition only as a hard guardrail that cannot be phrased positively, and pair
it with the target behaviour.

## Splitting

- By sequence: hide later steps when they tempt the agent to rush the current
  one.
- By invocation: split a skill when the trigger is a different decision, not a
  different paragraph.
- Never split for length alone; split for a branch or a sequence.

## Checklist

- [ ] Description front-loads the trigger word.
- [ ] Every branch has one trigger.
- [ ] Detail that only some branches need is disclosed.
- [ ] One meaning, one place.
- [ ] No line restates the environment.
- [ ] No sentence the model already obeys by default.
- [ ] The positive behaviour is stated, not only the prohibition.
