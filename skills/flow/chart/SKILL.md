---
name: chart
description: >
  Map a large, foggy effort as decision tickets before committing to a build.
  Use when the destination is clear but the way is not, when the work spans more
  sessions than one context can hold, or when several packages and unknowns make
  a spec premature.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.1"
  category: flow
---

# Chart

Chart produces decisions, not deliverables. It exists for the effort that is
too large to hold in one session and too unknown to spec.

## When to use

- A greenfield project or a feature that will not fit in one context.
- The approach is contested and the unknowns are structural.
- Several packages, services or teams are involved.

Not for a well-scoped feature (`spec`) and not for a bug (`diagnose`).

## Step 1 — open the map

One issue, labelled `wayfinder:map` or the repository's equivalent:

```
Destination:   what "done" looks like
Constraints:   time, compatibility, people, money
Decisions so far:
Fog:           the questions nobody can answer yet
```

The map is the only place that holds the current state. Keep it short and
update it as decisions land.

## Step 2 — cut decision tickets

Each child is a question, not a deliverable:

- **Research** — what do we need to learn from primary sources?
- **Prototype** — what must be tried to be believed?
- **Grill** — which decision needs a person to choose?
- **Task** — which small enabling change must happen first?

Create them as sub-issues, or as a task list in the map body where sub-issues
are unavailable. Every ticket states the decision it unblocks and its blocking
edges.

## Step 3 — resolve the frontier

- Work one ticket at a time.
- Start from the map order; skip anything with an open blocker.
- Claim it before working on it.
- Resolve: comment the answer, close the ticket, append a pointer to the map's
  decisions section.
- If the answer opens new fog, add tickets instead of expanding the current one.

## Step 4 — hand off

When the way is clear, `spec` collapses the map into a buildable plan. Do not
implement from the map directly: the map holds linked decisions, the spec holds
the promise. If the effort is already an approved epic, `breakdown` cuts it into
executable issues instead.

## Rules

- Decisions, not deliverables.
- One map per effort.
- No implementation inside `chart`.
- The map is updated by the person who resolves the ticket, not by a later
  reader.
- A ticket that cannot be answered is fog, not a task; rewrite it.
