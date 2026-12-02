# PR visuals

The smallest visual that makes the change clear. Pick one; add another only when
the change has another shape.

## Logic: pseudocode

```text
on(save)
  if content is unchanged
    return cached result
  write new content
  return fresh result
```

## Runtime flow: call tree

```text
submitForm
  createSession
    persistPrompt
    launchAgent
  navigateToSession
```

## UI: component tree

```text
<SessionPage> (src/routes/session.tsx)
  useSessionEvents()
  <SessionToolbar>
    <RunSkillButton> (packages/ui)
```

## Refactor: shallow file tree

```text
src/
├── commands/       # parses user actions
├── sessions/       # owns session state
└── transport/      # sends API requests
```

Or a tree diff:

```diff
 src/
 ├── commands/
+│   └── show-me.ts
 ├── sessions/
-└── transport.ts
+└── transport/
+    ├── client.ts
+    └── stream.ts
```

## Interaction: Mermaid sequence

```mermaid
sequenceDiagram
    participant User
    participant UI
    participant Daemon
    User->>UI: choose command
    UI->>Daemon: send expanded prompt
    Daemon-->>UI: stream result
```

## Code change: context diff

```diff
 submitForm
   createSession
     persistPrompt
+    expandSkillMention
     launchAgent
-  navigateToSession
+  navigateToSession
+    subscribeToEvents
```

## Rules

- Put the visual next to the sentence it supports.
- Keep only the calls, files, props, states and boundaries needed to answer the
  reviewer's question.
- Match the shape to the change: a component change gets a component tree, a
  data change gets a table, a refactor gets a tree.
- Do not paste a whole file when a diff shows the change.
