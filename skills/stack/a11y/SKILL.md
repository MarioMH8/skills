---
name: a11y
description: >
  Build interfaces that pass WCAG 2.2 AA: keyboard, focus, semantics, forms,
  dialogs, live regions and reduced motion. Use when building any interactive
  component, form, dialog or navigation, or when reviewing an interface.
license: Apache-2.0
metadata:
  author: mariomh8
  version: "1.0"
  category: stack
---

# Accessibility

Accessibility is a correctness property. A component that cannot be used with a
keyboard is broken, not "less polished".

## Baseline

WCAG 2.2 AA:

| Rule | Value |
| --- | --- |
| Text contrast | 4.5:1 normal, 3:1 large |
| UI component contrast | 3:1 against adjacent colours |
| Focus indicator | visible, 3:1, not hidden by `outline: none` |
| Target size | at least 24 × 24 CSS pixels |
| Reflow | usable at 320 CSS pixels wide |
| Motion | respect `prefers-reduced-motion` |

## Semantics first

Use the native element before ARIA:

- `button`, not `div` with a click handler.
- `a href`, not a clickable span.
- `label` tied to `input`, not a placeholder as label.
- `dialog`/Radix dialog, not a custom overlay.

ARIA is a patch for what HTML cannot express. Wrong ARIA is worse than none.

## Keyboard

- Every interactive element is reachable with Tab.
- Enter and Space activate; Escape closes.
- Focus order follows the visual order.
- No keyboard trap; a modal traps focus on purpose and returns it on close.
- Icon-only buttons need `aria-label`.

## Focus

- Never remove the focus ring. Restyle it if needed.
- Move focus to the dialog title or first field when a dialog opens.
- Return focus to the trigger when it closes.
- On a route change, move focus to the main heading or the main region.
- Provide a skip link to the main content.

## Forms

- Every field has a visible label.
- Help text is linked with `aria-describedby`.
- Errors: `aria-invalid='true'`, an error message linked by
  `aria-describedby`, and `role='alert'` for a live error summary.
- Do not rely on colour alone to signal an error.
- Disabled controls are not focusable; prefer `aria-disabled` when the user must
  discover why.

## Dialogs

- A title is mandatory (`DialogTitle` or `aria-labelledby`).
- A description is optional but recommended (`aria-describedby`).
- Initial focus goes inside the dialog, not to the close button by reflex.
- Escape closes; a click outside closes only when the dialog is non-destructive.
- Background content is inert while the dialog is open.

## Live regions

- `aria-live='polite'` for status and counts.
- `aria-live='assertive'` or `role='alert'` for errors.
- The region must exist before the message changes; do not mount it with the
  text.
- Keep messages short and in the user's language.

## Images and media

- Informative image: meaningful `alt`.
- Decorative image: `alt=''`.
- An image link needs an `aria-label` that names the destination.
- Video with speech needs captions; animation needs a pause or reduced-motion
  fallback.

## Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms;
    animation-iteration-count: 1;
    transition-duration: 0.01ms;
  }
}
```

A functional animation can stay if it is the only way to convey the change, but
say so.

## Checklist

- [ ] Keyboard only, all the way through.
- [ ] Focus visible on every interactive element.
- [ ] Landmarks and one `h1` per page.
- [ ] Every input has a label.
- [ ] Every dialog has a title and returns focus.
- [ ] Contrast checked in light and dark.
- [ ] Reduced motion respected.
- [ ] No `aria-*` that duplicates native semantics.
