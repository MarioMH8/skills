# astro

Builds Astro sites with content collections, typed layouts, islands and the repository's image handling.

## When to use

- Adding a page, a layout or a content collection.
- An island needs client-side behaviour.

## When not to

- The page is a full SPA.
- The repository uses a different framework.

## What it needs

- The Astro config and the content schema.

## What it produces

- Pages and layouts with typed props.
- Islands only where interactivity is needed.

## How it works

1. Check the project shape and integrations.
2. Define the collection schema.
3. Build the layout and page from typed props.
4. Use an island only for the interactive part and optimise images.

## Example

A blog index reads the `posts` collection, renders a typed card and ships one island for the search box.

## Related skills

- [`design`](design.md) — Gives an interface a direction before decorating it, with tokens, type, spacing, motion and states that hold together.
- [`tailwind`](tailwind.md) — Styles with Tailwind 4 and semantic tokens: `cn()`, CVA variants, no `var()` or hex in `className` and no `@apply` in components.
- [`a11y`](a11y.md) — Builds interfaces that pass WCAG 2.2 AA: keyboard, focus, semantics, forms, dialogs and live regions.

## Source

[`SKILL.md`](../../../skills/stack/astro/SKILL.md)
