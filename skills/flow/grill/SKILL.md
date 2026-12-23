---
name: grill
description: >
  Grill the user relentlessly about a plan, decision or idea until every branch
  of the design tree is resolved. Use when the user wants to stress-test their
  thinking, asks to be grilled, or arrives with an idea that is still vague.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "2.2"
  category: flow
---

# Grill

Interview the user relentlessly until you reach a shared understanding. Map this
as a **design tree**: every decision branches into the decisions that hang off
it.

Work the tree in **rounds**. The **frontier** is every decision whose
prerequisites are already settled: the questions you can ask _now_ without
guessing at answers you haven't heard yet. Ask from the frontier in batches,
then wait for the user's answers before continuing. Respect any user-imposed
batch size and the limits of the interface you are using.

Format a round like so:

```
❓ **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer.

## Ask the questions

Use the format the user requests. If the user asks for structured questions and
the interface provides a mechanism for them, use it; otherwise use the written
format above. Do not switch formats unasked.

Keep each question self-contained and preserve question numbering across
batches. When using a structured mechanism, put the options in its choice field,
not in the question text; recommend the first choice; use free-text when fixed
choices would constrain the answer. Batch
independent questions only up to the user's stated limit and the interface's
limit; split dependent decisions into later rounds.

Treat a timeout, cancellation or unanswered round as no decision. Do not infer
an answer or move into dependent questions. If the user asks to retry, retry the
unanswered round once, simplifying or splitting it if that may help. If the
retry also fails, switch to prose and wait. If the user asks for prose or signals
frustration with structured questions, switch immediately and do not reopen them.

Each round the user answers reshapes the tree: settled decisions push the
frontier outward and unblock questions that depended on them. Recompute the
frontier and ask the next round. A question whose answer depends on another
question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a
fact from the environment (filesystem, tools, etc.), delegate to a background
agent with a fresh context if the harness supports it; otherwise inspect the
fact yourself. For a recommendation that depends on a tool or API capability,
verify it against current primary documentation and the installed CLI help
before presenting that path as feasible. Don't ask the user for anything you
could look up yourself. Don't block on it: a running exploration is an
unsettled prerequisite, so only the questions downstream of it wait for the
agent to report; ask the rest of the frontier now. The _decisions_ are the
user's: put each to them and wait.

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
The original notice is in `LICENSES/mattpocock-skills-MIT.txt` at the repository
root.
