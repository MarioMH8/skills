---
name: research
description: >
  Investigate a question against primary sources and capture the findings in a
  cited Markdown note. Use when a decision needs facts, docs or API details, or
  when the reading can be delegated to a background agent.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: flow
---

# Research

Research feeds the decision; it does not make it. The output is a cited note,
not an opinion.

## Delegate when possible

If the harness supports a background agent, give it a fresh context and a single
question. Keep working while it reads. If it does not, do a bounded pass
yourself and say that it was bounded.

## Sources

Use **primary sources**: official documentation, source code, specifications and
first-party APIs. Follow every claim to the source that owns it. A secondary
write-up is a lead, not evidence.

For each source, record:

- The exact version or date.
- The line, section or file that supports the claim.
- Whether the claim is a fact, an inference or still unknown.

Do not trust a summary, a snippet or a model's memory when the source is
reachable. Do not invent a source.

## Output

Write one Markdown note. Save it where the repository already keeps research; if
there is no convention, use `docs/research/<slug>.md` and say where it went.

```markdown
# <Question>

## Answer

<The shortest answer that is still true.>

## Evidence

- <Claim> — [<source>](https://example.com/source), version <v>, section <s>.

## What this does not establish

- <Limit, assumption or open question.>

## Further questions

- <Side finding that belongs to another decision.>
```

Every claim in the answer has a citation in the evidence. A claim without a
source is an open question, not a finding.

## Rules

- Stay on the question. Side findings go under "Further questions".
- Quote exact lines when the wording matters.
- Distinguish "the docs say" from "the code does" from "I infer".
- No secrets, private hostnames, IP addresses or account identifiers in the
  note.
- If the sources disagree, say so and show both.

## Handoff

- The note feeds `grill` or `spec`.
- If it settles a design fork, hand it to `grill`.
- If it answers a factual question with no design impact, stop; do not turn it
  into a plan.
