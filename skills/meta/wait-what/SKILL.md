---
name: wait-what
description: >
  Re-pitch a message that did not land, with the context the reader was
  missing, in plain language and the project's vocabulary. Use when the user
  says it did not make sense, asks what you mean, or answers a question you did
  not ask.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: meta
---

# Wait, what?

The message failed. Repeating it louder will fail again.

## When to use

- "Wait, what?", "I don't follow", "where did that come from?".
- The user answers a different question than the one asked.
- A reply assumes context that was never established.

## Re-pitch

1. **Name the gap.** What did the reader not have: a term, a decision, a step?
2. **Give the context first.** One or two sentences that make the rest legible.
3. **Say it plainly.** Short sentences, no jargon that was not defined.
4. **Use the project's words.** If `GLOSSARY.md` exists (or the legacy
   `CONTEXT.md`), use its terms exactly.
5. **End with the question or the next action.** Do not leave an open essay.

## Shape

```
I was trying to say: <one sentence>.

The context you were missing: <the decision, term or constraint>.

So: <what this means for the task>.

What I need from you: <one question, or "nothing, continue">.
```

## Rules

- Do not repeat the original wording with more adjectives.
- Do not defend the original message.
- Do not introduce a new topic while re-pitching.
- Do not ask three questions to fix one misunderstanding.
- If the gap is a missing term, add it to `GLOSSARY.md` (or the legacy
  `CONTEXT.md`) when the repository has one.

## Handoff

- The misunderstanding is about the plan → `grill`.
- About the ticket → `spec`.
- About the code → `review` or `diagnose`.
