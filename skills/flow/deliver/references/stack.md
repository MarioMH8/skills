# Pull request stacks

One stack per dependent chain. The PR numbers go from the bottom to the top.

## Create a stack

```bash
REPO=$(gh repo view --json nameWithOwner --jq .nameWithOwner)

echo '{"pull_requests":[101,102,103]}' \
  | gh api --method POST "repos/$REPO/stacks" --input -
```

Each PR's base must match the previous PR's head. A single PR is not a stack.

## Add to an existing stack

Use `POST repos/$REPO/stacks/<stack_number>/add` with only the new PR numbers,
from the current top upward.

## Read a stack

```bash
gh api "repos/$REPO/stacks?pull_request=<number>"
```

After creation, query through a member PR and verify the returned stack number,
ordered PR numbers, and each PR's base/head refs against the planned chain. In a
report or delivery comment, link the stack with its native URL/resource; do not
reuse the first PR's URL as the stack link. Keep a separate list of the member
PRs so reviewers can navigate the chain directly.

## Fallback

If the Stacks API is unavailable:

- leave the PRs with their chained base branches;
- report that the native stack was not created;
- keep the leaf issues in `status:needs-review`;
- do not abort the story or rewrite the PRs.

The chain of bases is still readable by a reviewer even without the native
stack.
