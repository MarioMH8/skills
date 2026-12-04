# Pull request template

```markdown
## Summary

<The smallest visual that makes the change clear.>

<One paragraph: the behaviour that changed, in the user's words.>

## Scope

- **Includes:** <The behaviour this PR delivers.>
- **Excludes:** <What deliberately stays out.>

## Why

Closes #<issue>

<The problem, in one or two sentences.>

## Stack

<Only when chained. Remove this section otherwise.>
Part <n> of <total> of #<epic>. Depends on #<previous>.

## Work units

- `<type(scope): summary>` (`<sha>`)
- ...

## Verification

| Command | Result |
| --- | --- |
| `<command>` | <pass / fail / counts> |

## PR checklist

- [ ] Linked approved issue (`Closes #<issue>`)
- [ ] Exactly one `type:*` label applied, when the repository defines them
- [ ] Commits organized by deliverable work unit
- [ ] Conventional Commits format used
- [ ] Changeset added when package behaviour changed
- [ ] Code self-reviewed

## Out of scope

- <Work deliberately left for another issue.>

## Evidence

<Only when the change is visual or behavioural: the before and the after.>

## Merge danger

<Required when the door is one-way or the blast radius is not local: door,
blast radius and rollback.>

## Not verified

- <Check that could not run, and why.>
- <Manual step that needs a human.>

## Open questions

- <What the reviewer must decide.>
```

Adapt the checklist to the repository; use its checklist when it has one.
Omit empty optional sections.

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
