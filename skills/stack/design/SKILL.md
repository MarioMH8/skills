---
name: design
description: >
  Give an interface a direction before decorating it, with tokens, type,
  spacing, motion and states that hold together. Use when designing or
  redesigning a landing page, portfolio, app shell or component set, or when a
  UI looks generic and nobody can say why.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: stack
---

# Design

Design is a set of decisions, not a layer of effects. Decide first, then style.

## Direction

Before choosing a colour or a font, answer:

- Who is this for, and what should they do?
- What is the one visual idea? A grid, a texture, a typeface, a colour, a
  density, a motion.
- What references define the taste? Name them, not "modern".
- What should it *not* look like?

If the answer is "a clean SaaS landing page", the direction is missing.

## Anti-slop

These are the defaults to avoid unless the brief asks for them:

- Purple-to-blue gradients on a dark hero.
- Three feature cards with generic icons.
- Glassmorphism everywhere.
- A dashboard with six identical KPI cards.
- Centered everything, no grid.
- Emoji as iconography.
- A typeface chosen because it is the current default.
- Animation on scroll for every section.
- Copy that says "supercharge", "unleash" or "seamless".

More in [anti-slop.md](references/anti-slop.md).

## Tokens

The theme is the contract:

- Colour: a scale per role, plus semantic aliases (`primary`, `background`,
  `foreground`, `border`, `success`, `warning`, `danger`) and a dark family.
- Type: one display face, one text face; a fluid scale; line height tied to size.
- Space: a 4 or 8 px base with a small set of steps.
- Radius and shadow: a few named steps, not a new value per component.
- Motion: duration and easing tokens.

A component consumes tokens. It does not invent a colour, a radius or a shadow.

## Typography

- One `h1` per page, then a real hierarchy.
- Measure: 45–75 characters per line for body text.
- Line height: around 1.5 for body, tighter for display.
- Do not use more than two families unless the brief is editorial.
- Use the fluid scale instead of a breakpoint per heading.

## Layout

- Start from the grid; break it on purpose.
- Whitespace is a material, not empty space.
- Align to something: a column, a baseline, an edge.
- Mobile first; the narrow layout is not the desktop one squeezed.

## Motion

- 150–300 ms for UI transitions; longer only for narrative.
- One easing family, not a new curve per component.
- Motion explains a change: where something came from, what opened, what
  completed.
- Respect `prefers-reduced-motion`.

## States

Every interactive component needs: default, hover, focus-visible, active,
disabled, loading, error and empty. A component with only a default state is
half-designed.

## Review

- Does it have a direction that can be named in one sentence?
- Do the tokens carry the meaning, or are there literals everywhere?
- Does it survive at 320 px, at 200% zoom, and with reduced motion?
- Are the focus and error states designed, not inherited?
- Does it look like itself, or like a template?

## Never

- Add an effect to hide a weak layout.
- Use a colour that is not in the theme.
- Ship a state that was never designed.
- Copy a trend without naming why it fits the brief.
