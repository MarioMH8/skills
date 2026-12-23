# Migrating document-driven plans to issue hierarchies

Use this when a repository has a shaping/specification system (for example,
Spec Kit, OpenSpec, or Markdown plans) and is moving toward the shared
`epic → user story → task/subtask` delivery workflow.

## Audit before migration

1. **Establish the repository and scope.** Read its guidance, planning config,
   spec index, current source documents, labels, issue templates, project fields,
   existing epics/stories, and native parent/dependency relations. Verify the
   named tools and artifacts from the checkout; do not infer which spec system
   is active from memory or a directory name alone.
2. **Separate current truth from proposals.** Mark what is implemented, what is
   specified but not tracked as issues, what is already represented in GitHub,
   and what is stale or undecided. Cite files/issues and distinguish verified
   facts from recommendations.
3. **Define the contract boundary.** Keep durable product intent, constraints,
   decisions and cross-cutting gates in a concise reference document. Put
   deliverable outcomes in epics and user stories, and verifiable work units in
   tasks. Link the contract from the issues rather than copying a large shaping
   document into every body.
4. **Map by outcome, not by the old tool's artifact names.** A coherent product
   outcome spanning multiple user-visible increments can be an epic; each
   independently demonstrable outcome is a user story; a bounded implementation
   deliverable is a task. A slice may map to one story, several tasks, or need
   reshaping; do not mechanically convert every heading into an issue.
5. **Respect maturity and dependencies.** Create detailed, agent-ready bodies
   only for the near-term horizon. Keep later work at the level its decisions
   support; do not create vague placeholder leaves. Derive native dependency
   edges from actual prerequisites, and validate them against the proposed
   sequence and user-value gates.
6. **Present the plan before writing remotely.** Show the current-to-target
   mapping, proposed hierarchy, dependency gates, what stays as reference, what
   is deferred, open decisions, and migration risks. Keep this phase read-only;
   create or edit issues only after the user explicitly chooses materialization.

## Shared format, repo-local configuration

Keep the hierarchy, brief quality bar, issue-state semantics and dispatch rule
consistent across projects. Do not copy project-specific GitHub field IDs,
option IDs, repository labels, workflow names or link conventions into a
supposedly universal template. Discover those per repository and document the
local mapping where its own maintainers can regenerate it.

Use `status:approved` on issues created from complete, authorized briefs at
creation time, so approval is not an extra human handoff. This does not mean
that every approved issue is runnable: an executor may claim only a leaf with
`ready-for:agent` and no open native blockers. Incoming issues from other
authors remain subject to the repository's triage policy.

## Output checklist

- [ ] Active planning/spec systems and current source of truth verified.
- [ ] Existing issue hierarchy and native dependency graph inventoried.
- [ ] Product intent, deliverables, and implementation leaves separated.
- [ ] Every proposed issue has a clear parent, testable outcome, and dependency rationale.
- [ ] Transversal requirements have an enforcement location identified (tests,
      lint, CI, or explicit human acceptance); prose alone is not called a gate.
- [ ] Near-term scope is detailed; later scope is not turned into placeholder tickets.
- [ ] Shared conventions are separated from per-repository IDs and settings.
- [ ] No remote issue/project writes occurred before explicit authorization.
