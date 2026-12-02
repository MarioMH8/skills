---
name: grill
description: >
  Grill the user relentlessly about a plan, decision or idea until every branch
  of the design tree is resolved. Use when the user wants to stress-test their
  thinking, asks to be grilled, or arrives with an idea that is still vague.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "2.0"
  category: flow
---

# Grill

Interview the user relentlessly until you reach a shared understanding. Map this
as a **design tree**: every decision branches into the decisions that hang off
it.

Work the tree in **rounds**. The **frontier** is every decision whose
prerequisites are already settled: the questions you can ask _now_ without
guessing at answers you haven't heard yet. Ask the whole frontier in one round:
number each question and give your recommended answer. Then wait for the user's
answers before the next round.

Format a round like so:

```
❓ **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer.

Each round the user answers reshapes the tree: settled decisions push the
frontier outward and unblock questions that depended on them. Recompute the
frontier and ask the next round. A question whose answer depends on another
question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a
fact from the environment (filesystem, tools, etc.), delegate to a background
agent with a fresh context if the harness supports it; otherwise inspect the
fact yourself. Don't ask the user for anything you could look up yourself. Don't
block on it: a running exploration is an unsettled prerequisite, so only the
questions downstream of it wait for the agent to report; ask the rest of the
frontier now. The _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree
visited, nothing left silently assumed. Do not act on it until the user confirms
you have reached a shared understanding.

## Record as you go

When the repository has the files, record decisions while they are fresh:

- `GLOSSARY.md` (or legacy `CONTEXT.md`) — when a term is resolved, add
  `**Term**: definition` with an `_Avoid_:` line for the synonyms the project
  rejects.
- `docs/adr/NNNN-*.md` — when the decision is hard to reverse: context,
  decision, consequences, alternatives.

No files? Keep the brief in the conversation. Do not create documentation the
repository does not use.

## Handoff

- A settled idea → `spec`.
- Scope still unknown → `chart`.
- The answer needs running code → `probe`.
- The answer is small and clear → `fix` or `implement` directly.

## Attribution

Adapted closely from `grilling` in `mattpocock/skills`, which is MIT licensed.
The original notice is in
[LICENSES/mattpocock-skills-MIT.txt](../../../LICENSES/mattpocock-skills-MIT.txt).
