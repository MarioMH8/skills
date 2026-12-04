# humanizer

Rewrites AI-sounding prose so it reads like the author, without changing what it says.

## When to use

- A draft reads generic, inflated or over-formatted.
- You are about to publish a README, post or PR comment.

## When not to

- You want to judge who wrote a text.
- You need new facts or a different opinion.
- Code comments; use [typescript](../stack/typescript.md) for the comment policy.

## What it needs

- The draft and, when available, a sample of the author's voice.

## What it produces

- The rewritten text with the same claims.
- No new facts, certainty or attribution.

## How it works

1. Mark the patterns, strongest first.
2. Rewrite for specificity and rhythm.
3. Verify every claim against the source.
4. Read aloud and proofread.

## Example

'Our platform isn't just a tool, it's a game-changer' becomes 'The platform helps teams collaborate'.

## Related skills

- [`skills`](skills.md) — Creates, edits and audits agent skills that stay small, portable and easy to route.
- [`pr`](pr.md) — Opens pull requests with Summary, Scope, Work units, Verification, the repository checklist, out of scope, evidence and merge danger.
- [`typescript`](../stack/typescript.md) — Writes TypeScript and owns the comment and class rules.

## Source

[`SKILL.md`](../../../skills/meta/humanizer/SKILL.md)
