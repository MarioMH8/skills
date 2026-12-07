# Skills

Every skill lives at `skills/<category>/<name>/SKILL.md`:

```
skills/
├── flow/<name>/SKILL.md
├── stack/<name>/SKILL.md
└── meta/<name>/SKILL.md
```

- `manifest.json` is the catalog: category, core flag, status and what the
  skill replaces.
- `SKILL.md` must follow the contract in [`../AGENTS.md`](../AGENTS.md).
- Deeper material goes in `references/` inside the skill directory and is
  linked from the body. Refer to another skill by name, not by a relative path:
  installation flattens categories, so `../` links break.
- A skill that is declared but not written yet stays `status: planned` and has
  no directory.
- `node scripts/validate.ts` enforces all of the above.

Categories keep `npx skills` discovery working: the CLI walks up to three
levels under `skills/`, so `skills/flow/breakdown/SKILL.md` is found as
`breakdown`.
