---
name: deliver
description: >
  Implement one user story as a dependency-ordered stack of leaf pull requests.
  Use when the story and its leaves are approved; not for a single leaf, a bug,
  an uncut user story or an epic.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.3"
  category: flow
---

# Deliver

One user story per run. The story is the scope; each leaf is one pull request.

## When to use

- A `kind:user-story` is approved and has at least one leaf with
  `ready-for:agent`.
- The leaves and their dependencies are already defined.
- The story fits one delivery run; parallel stories get separate runs.

Not for a single leaf (`implement`), a standalone bug (`fix`), an uncut user
story (`breakdown`) or an epic (`breakdown`).

## Preconditions

- Read the repository preflight in the `context` skill
  (`references/repository-preflight.md`).
- The story and every leaf are approved; no open design decision remains.
- The story has at least one leaf. If it has none, stop and run `breakdown`.
- Every leaf has acceptance criteria and a test plan.
- The dependency graph is acyclic. A cycle is a breakdown bug; stop and report.

## Step 1 — plan the delivery

Read the story, its leaves, their labels and their `blocked_by` edges. Expand
containers into their child leaves.

- Build the dependency graph.
- Split it into connected components. Each dependent chain is one stack; each
  independent leaf is a single PR rooted at the base branch.
- Topologically order each chain.
- Give each leaf a branch and its base. The first leaf of a chain targets the
  base branch (`develop` unless the repository says otherwise); each next leaf
  targets the previous leaf's branch. `implement` creates the branch from that
  base.
- Mark the story and its leaves `status:in-progress`.

If the graph is ambiguous or a leaf is blocked by an external issue, stop that
chain, keep it open and report it. Continue with the independent chains.

## Step 2 — implement the leaves

For each leaf in order, load `implement` in coordinated mode and pass its planned
base branch:

- Plan the work units and run the red-green loop.
- Commit one unit at a time. A leaf is one PR, not one commit; do not let a
  multi-unit leaf come back as a single commit.
- Run `review` on the leaf before opening its PR.
- Write the implementation record.

`implement` stops after the record. **Do not open a pull request here.** The
delivery owns all PRs.

If a leaf fails or a check cannot pass, stop that chain. Continue independent
chains. Report the blocker; do not merge or fake a result.

If delivery discovers a bug, create a leaf with `type:bug` under the same story,
link it into the chain and re-plan. Implement it in this run when it is
unblocked; otherwise leave it blocked and report it.

## Step 3 — review the leaves

A leaf is ready to ship only when `review` has no blocker and its checks pass.
A should-fix becomes a child issue unless it is part of the same deliverable.

## Step 4 — open the pull requests

After every leaf in a chain is implemented and reviewed, open the PRs from the
bottom of the stack upward:

- Check every leaf's commit range from its base. Each planned work unit must
  have its own commit; a commit that covers several planned units is not ready.
  Send it back to `implement` and `commits` before opening the PR.

```bash
gh pr create --base "$BASE" --head "$LEAF_BRANCH" \
  --title "<conventional title>" --body-file <body>
```

For each PR:

- Use `pr` for the body, labels and `Stack` section.
- Link the leaf with `Closes #<leaf>`.
- Apply exactly one `type:*` label; never a `status:*` label.
- Set the leaf to `status:needs-review`.

Each leaf is one PR. A single leaf is one PR, not a stack.

## Step 5 — create the stacks

Create one native stack per dependent chain from the PR numbers, bottom to top.
See [stack.md](references/stack.md) for the API command and the fallback.

If the API fails, keep the PRs with their chained bases, report that the native
stack was not created and leave the delivery in review. Do not abort the story.

## Step 6 — close the loop

Run a final `review` over the stack. Post the delivery comment from
[delivery-comment.md](references/delivery-comment.md). Leave the story open; a
person or a repository automation closes it when every leaf is closed.

## Resume

A second run is idempotent. Detect branches, PRs and stacks that already exist
for each leaf; reuse them, continue from the first unfinished leaf and never
duplicate a branch or PR. Report the state.

## Never

- Merge, publish or deploy.
- Open a PR for a leaf that has not passed review.
- Open a PR whose commits do not match the leaf's work-unit plan.
- Put a status label on a PR.
- Force a stack for independent leaves.
- Implement a second user story in the same run.
