---
name: astro
description: >
  Build Astro sites with content collections, typed layouts, islands and the
  repository's integrations. Use when adding a page, a layout, a content
  collection, an image or a client island to an Astro project.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: stack
---

# Astro

Astro ships HTML by default and JavaScript only where it earns its place.

## Project shape

```
src/
├── pages/          routes
├── layouts/        page shells
├── components/     presentational components
├── features/       reusable sections composed from components
├── content/        markdown or data collections
└── assets/         images processed by Astro
```

## Content collections

Use the glob loader and a Zod schema; the schema is the contract:

```ts
import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const post = defineCollection({
  loader: glob({ base: './src/content/post', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      image: image(),
      imageAlt: z.string(),
      tags: z.array(z.string()),
      title: z.string(),
    }),
});

export const collections = { post };
```

- `image()` validates and optimises the asset; the path is relative to the entry.
- Required fields stay required. Optional means optional for a reason.
- Read with `getCollection('post')`; sort explicitly, never rely on file order.
- A collection entry is data, not a component: map it in the page.

## Layouts

- Type the props with `Polymorphic` and `HTMLTag` when the layout renders a
  configurable element.
- One `h1` per page; the layout does not invent headings.
- Set `lang`, `title`, `description`, canonical URL and Open Graph in one place.
- Theme colour meta tags for light and dark belong in the layout.

## Islands

- Static by default. Add `client:load` only for above-the-fold interaction and
  `client:visible` for the rest.
- A client island is a component boundary: keep it small and pass serialisable
  props.
- Preact in the terminal site, React in the app sites; do not mix frameworks in
  one island.

## Images

- Import from `src/assets` or use the `image()` schema field.
- Always provide dimensions or an aspect ratio to avoid layout shift.
- `alt` is mandatory for informative images; empty for decorative.
- Do not hotlink an external image when Astro can optimise a local one.

## Styling

- Tailwind through `@tailwindcss/vite`; see `tailwind`.
- In `.astro` files use `class:list` with object syntax:
  `<div class:list={{ 'is-active': active, 'sr-only': hidden }} />`.
- Scoped `<style>` is fine for a one-off; do not build a second design system
  inside a page.

## Data and HTML

- `set:html` only with trusted, sanitised content. Never with user input.
- `Astro.props` is untyped until you type it; type every layout and component.
- Fetch at build time unless the data must be live.

## Checks

```bash
bun run typecheck
bun run typecheck:astro
bun run build
```

`astro check` catches template errors that TypeScript alone does not.

## Never

- A client island for a static section.
- A collection without a schema.
- `set:html` with content you did not generate.
- A second `h1` in a page.
- An image without `alt`.
