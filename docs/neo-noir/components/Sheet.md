# Sheet

A section heading drawn as a map sheet: a giant Bodoni number cropped by a `stroke-slab` neatline, sheet refs, a heavy Martian Mono title, and an ashy brush stroke under it.

- **Provide:** `number` (section order), `title` (a few words; it is set uppercase), `refs` (short strings: "Sheet 12", coordinates, "1:25 000", "Revised 2026-09"), optionally `as` (default `h2`), `brush` (0 or 1, which stroke), `draw` to draw the brush in once.
- The numeral is `line` with an `ink-faint` outline drifting `decay-shift` × 2 off-register: the one cropped giant in its section. Keep `draw` for the first Sheet on a page.
- The container gives it `space-7` before the content.
