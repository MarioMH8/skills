# Delivery comment

Post one comment on the user story after the stack review.

```markdown
## Delivery — #<US>

Phase: <phase>

### Leaves

| Leaf | Status |
| --- | --- |
| [#<n> — <title>](<url>) | <implemented / in review / blocked> |

### Stacks

| Stack | PRs (bottom → top) | Base | Status |
| --- | --- | --- | --- |
| [<stack number>](<native stack URL>) | [#<n>](<PR URL>), [#<n>](<PR URL>) | `develop` → `<top branch>` | <review / blocked> |

Use the native stack URL for the Stack column; never point it at a member PR.
Populate stack membership and order from the API read-back, not from memory or
the PR list. Keep PR links in the separate PRs column.

### Verification

- `<command or CI check>` — <exact result for each leaf/PR>
- <Confirm issue and PR labels, stack membership/order, and PR base/head state were read back live.>

Do not report the story as complete while any leaf or PR remains open; state that
the implementation is delivered for review and list the human's next action.

### Blocked or out of scope

- <What is blocked and why, or what deliberately stayed out.>

### Next action

<What a person must review or merge. The story stays open.>
```
