# Pull request labels

`gh pr create` does not add labels. Apply exactly one `type:*` after opening,
when the repository defines these labels. Use the repository's mapping when it
differs; this is the common one:

| Commit | Label |
| --- | --- |
| `feat` | `type:feature` |
| `fix` | `type:bug` |
| `docs` | `type:docs` |
| `refactor` | `type:refactor` |
| `test`, `chore`, `ci`, `style`, `build` | `type:chore` |
| `perf` | `type:feature` |
| Breaking change | `type:breaking-change` |

```bash
gh pr create ... --label "type:feature"
gh pr edit <n> --add-label "type:feature"
```

`ready-for:agent` and `ready-for:human` belong on the leaf issue that opens the
PR, not on the PR itself. If the repository has no `type:*` labels, skip this and
say so; do not invent a label.
