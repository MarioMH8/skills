# Pull request template

```markdown
## What

<One paragraph: the behaviour that changed.>

## Why

Closes #<issue>

<The problem, in one or two sentences.>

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

## Screenshots

<Only for a visual change; before and after.>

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
