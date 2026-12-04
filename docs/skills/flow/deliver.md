# deliver

Implements one user story as a dependency-ordered stack of leaf pull requests.

## When to use

- A user story is approved and has at least one leaf that is `ready-for:agent`.
- The dependencies between the leaves are defined.
- The story fits one delivery run.

## When not to

- The item is a single leaf; use `implement`.
- The item is a standalone bug; use `fix`.
- The user story has no leaves yet; use `breakdown`.
- The item is still an epic; use `breakdown`.

## What it needs

- The repository preflight and the PR rules.
- The user story, its leaves, their labels and their `blocked_by` edges.
- Branches for every leaf and the leaves' acceptance criteria.

## What it produces

- One branch per leaf, implemented with `implement` in coordinated mode.
- One commit per work unit inside the leaf; a leaf is a PR, not a commit.
- A review per leaf and a final review of the stack.
- One PR per leaf, opened at the end in topological order.
- Native stacks per dependent chain, created with the Stacks API.
- A delivery comment on the user story; the story stays open until a person or automation closes it.

## How it works

1. Build the dependency graph, split it into connected components and order each chain.
2. Implement each leaf with `implement`, committing one unit at a time and without opening its PR.
3. Review each leaf before shipping it.
4. Open all PRs at the end, with chained bases and a `Stack` section. Before opening, verify each planned unit has its own commit.
5. Create one native stack per dependent chain, bottom to top.
6. Post the delivery comment and leave the US open.

A leaf is one PR. Independent leaves start separate chains at the base branch. A bug found during delivery becomes a `type:bug` leaf and is inserted into the chain.

## Example

A story with three dependent leaves gets three branches and three PRs. The first targets `develop`; the second targets the first branch; the third targets the second. The API links the three PRs as one stack. Two independent leaves would produce two separate PRs, not a forced stack.

## Related skills

- [`breakdown`](breakdown.md) — Cuts an approved epic or user story into leaves.
- [`implement`](implement.md) — Implements each leaf; stops before the PR when coordinated.
- [`review`](review.md) — Reviews each leaf and the final stack.
- [`commits`](../meta/commits.md) — Keeps each leaf's work units reviewable.
- [`pr`](../meta/pr.md) — Writes each PR body, labels and `Stack` section.

## Source

[`SKILL.md`](../../../skills/flow/deliver/SKILL.md)
