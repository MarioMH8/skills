# Explore a decision

Use this when the work is not a bug and not yet a feature: the team needs to
choose, and the choice depends on facts, a prototype or a trade-off.

## Pick the tool

| The question is... | Use |
| --- | --- |
| "What do the docs, the API or the source actually say?" | [`research`](../skills/flow/research.md) |
| "How do we get there over several sessions?" | [`chart`](../skills/flow/chart.md) |
| "Will this state model, UI or performance assumption hold?" | [`probe`](../skills/flow/probe.md) |
| "Which option do we choose, and why?" | [`grill`](../skills/flow/grill.md) |
| "Where does the seam go?" | [`codebase-design`](../skills/stack/codebase-design.md) |

Most decisions use two or three in sequence, not all of them.

## A typical path

```text
research → probe → grill → spec
```

1. **`research`** answers the factual part with primary sources and a cited
   note. It can recommend, but the recommendation is labelled as judgement.
2. **`probe`** builds the smallest throwaway thing that answers the question
   the documents cannot. The code is deleted; the answer stays.
3. **`grill`** interviews you on the trade-offs, constraints and consequences.
   It records decisions in the glossary or an ADR.
4. **`spec`** turns the chosen option into acceptance criteria and tickets.

## Example: Radix to Base UI

The question is "should we migrate?" — not "how do we migrate?".

1. `research`: what Base UI supports, what changes, what the migration cost is.
2. `probe`: one dialog and one menu in a throwaway branch, with the same
   accessibility checks.
3. `grill`: is the migration worth it now? What breaks? What is the rollback?
4. `spec`: one epic, one story per surface, one task per component.

The research note is cited. The probe is deleted. The decision is in the ADR.
The tickets are in the issue hierarchy.

## When to stop exploring

You have enough when:

- the facts are sourced, not remembered;
- the risky assumption has been tested or explicitly accepted;
- the decision has a written reason and an alternative;
- the next action is a ticket, not another question.

If the next action is still "investigate more", say what would change the
answer. Otherwise it is procrastination with a citation.

## Output

| Artifact | Where |
| --- | --- |
| Research note | `docs/research/<slug>.md` |
| Probe result | The note or the ADR; the code is deleted |
| Decision | `docs/adr/NNNN-*.md` |
| Terms | `GLOSSARY.md` |
| Tickets | The issue hierarchy |
