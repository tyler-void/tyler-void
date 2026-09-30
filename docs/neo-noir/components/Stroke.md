# Stroke

A calligraphic line, drawn by stamping a tip along a path and tracing it back: smooth curves, crisp slightly jagged edges.

- **West, broad nib at 36°:** `swash` (an underline with an end loop, under titles, links and the email), `flourish` (a mirrored ornament, the centre of a Divider).
- **East, round brush:** `clerical` (silkworm head, swallow tail), `brush` (dry brush, flying white; stretches to its box), `enso` (the open circle, around a Folio dial or behind a hero at 400px+).
- **Provide:** `variant`, optionally `brush` (0 or 1, for `brush`), `className` / `style` for size. Colour is `currentColor`: `ash` at rest, `accent` when it marks a hover, `ink-muted` for a flourish.
- Nib strokes keep their aspect ratio; give them a width. One flourish per screen; Strokes are never a background pattern.
