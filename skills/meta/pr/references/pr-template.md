# Pull request template

```markdown
## Summary

<The smallest visual that makes the change clear.>

<One paragraph: the behaviour that changed, in the user's words.>

## Why

Closes #<issue>

<The problem, in one or two sentences.>

## Evidence

- **Before:** <screenshot, output or failing test run>
  **After:** <screenshot, output or passing test run>

## Merge danger

**Door:** one-way | two-way

**Blast radius:** <local | package | app | consumers>

<What could break, and how to roll back.>

## How

- <Decision worth reviewing>
- <Trade-off>
- <Anything a reviewer would otherwise ask>

## Checks

| Command | Result |
| --- | --- |
| `<command>` | <pass / fail / counts> |

## Not verified

- <Check that could not run, and why>
- <Manual step that needs a human>

## Open questions

- <What the reviewer must decide>
```

## Chained PR

Add at the top:

```markdown
> Part <n> of <total> of #<epic>. Depends on #<previous>.
```

## Review reply

```markdown
<Actionable point first.>

<Context, if needed.>

<What changed in the latest push, or why it did not.>
```
