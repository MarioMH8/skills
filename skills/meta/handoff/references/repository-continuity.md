# Repository continuity pass

Use this when someone asks where a repository stands, what was being built, or how to resume after losing context. The goal is an evidence-backed handoff and a small number of decisions—not implementation.

## Procedure

1. **Bound the scope.** Identify the named repository and any explicitly named companion planning repository. Confirm canonical paths and current branches/status. Do not inspect adjacent repositories merely because they are accessible. Keep the pass read-only unless the user separately asks for changes.
2. **Read the repo's own map first.** Read `AGENTS.md`/equivalent guidance, README, manifest and available plans, specs, task lists, changelogs, and architecture notes. Follow links to companion repos only when the user named them or the repo itself clearly identifies them as part of the project.
3. **Establish live GitHub state.** Compare the default branch, relevant feature branches, open PRs, and recent commits. When a proposed design exists only on a PR head or an unmerged branch, label it as proposed—not shipped. Check whether a squash merge retained all intended files; do not infer the merged content from the PR description.
4. **Verify plan against implementation.** Sample the exact files/functions that the plan calls out, search for its key symbols and paths, and compare checklist claims with the tree and tests. A checked box is a lead, not proof. Distinguish missing implementation, renamed/restructured implementation, scaffold, and functional behavior.
5. **Run a small, relevant verification set.** Inspect the package scripts and guidance first; install only if appropriate and within the requested scope. Run the quickest checks that establish current health (tests, typecheck, lint, build as applicable), and report their real output, warnings, and test coverage boundaries. Do not imply that passing checks demonstrate product behavior the tests do not exercise.
6. **Synthesize a continuation brief.** Separate (a) repository/process state, (b) documented intent, (c) observed code reality, and (d) discrepancies. Cite paths, branch names, and PR links where useful. Recommend the smallest coherent next slice and explain its dependency rationale. Ask only the decisions that materially change that slice; defer unrelated backlog cleanup rather than turning it into extra work.

## Pitfalls

- Compare plans to the actual checked-out/default-branch tree and test suite; stale checklists can remain fully checked after the implementation path has changed.
- Compare both the PR head and the merge commit when design files appear missing; squash merges can omit files that existed in the reviewed branch.
- Treat companion repositories as separate sources of truth with their own branches and merge state; a feature branch in the planning repo is not an accepted spec until its status is explicit.
- Describe UI scaffolding and executable behavior separately; a button or domain type does not prove the underlying workflow exists.
- Keep recommendations distinct from findings, and label any unverified conclusion instead of presenting it as repository fact.
- Do not turn a status request into code edits, PR creation, merging, or backlog cleanup without authorization.
