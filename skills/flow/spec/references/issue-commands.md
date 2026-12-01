# Issue commands

Commands assume `gh` is authenticated and run inside the repository clone. The
API endpoints use the repository from `gh repo view --json nameWithOwner`.

## Search before creating

```bash
gh issue list --state open --search "<terms>" \
  --json number,title,labels,body
```

## Create an issue

```bash
gh issue create \
  --title "<title>" \
  --body-file - \
  --label "kind:task,type:feature,priority:medium,status:approved,ready-for:agent"
```

`--body-file -` reads the body from stdin, which keeps multi-line markdown out
of shell quoting.

## Link a sub-issue

```bash
PARENT_ID=$(gh api "repos/$REPO/issues/$PARENT" --jq .id)
CHILD_ID=$(gh api "repos/$REPO/issues/$CHILD" --jq .id)

gh api --method POST "repos/$REPO/issues/$PARENT/sub_issues" \
  -F sub_issue_id="$CHILD_ID"
```

Use the numeric **database id**, not the issue number and not the node id.

## Block a ticket

```bash
BLOCKER_ID=$(gh api "repos/$REPO/issues/$BLOCKER" --jq .id)

gh api --method POST "repos/$REPO/issues/$CHILD/dependencies/blocked_by" \
  -F issue_id="$BLOCKER_ID"
```

Check the live gate with:

```bash
gh api "repos/$REPO/issues/$CHILD" --jq .issue_dependencies_summary.blocked_by
```

Zero means unblocked.

## Labels

```bash
gh issue edit "$N" --add-label "status:approved,ready-for:agent"
gh issue edit "$N" --remove-label "status:needs-info"
```

## Fallback

When sub-issues or dependencies are unavailable:

- Parent body: a task list with every child.
- Child body, first line: `Part of #<parent>`.
- Child body, second line: `Blocked by: #<n>, #<n>`.
- The gate is open when every listed blocker is closed.

## Promoting a draft

If the repository plans in GitHub Projects, promote the draft to an issue and
apply the labels from its fields. Promoted issues already carry
`status:approved`; do not triage them again.
