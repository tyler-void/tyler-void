# Button

An engraved plate with scooped corners: the Renaissance cartouche and the Chinese window frame in one shape, with a hairline rule engraved 4px inside the edge. `primary` for the one sapphire action a view exists for, `ghost` (default) for the rest, `text` for inline actions.

- **Provide:** a verb-first label ("Open the map", "Read the folio"), optionally `glyph` (`glyphs.next` in-site, `glyphs.out` off-site), `href` to render a link.
- **Primary:** `accent` plate, `on-accent` inner rule and label. On hover it cuts to `ink` with a `ground` rule and label, and the label ghosts for two frames. Once per view.
- **Ghost:** `line-strong` edge and `line` inner rule over the page. On hover the frame, rule and label turn `accent` over `ground-raised`.
- **Text:** JetBrains Mono in sentence case over a broad-nib swash in `ash`, which draws itself in `accent` on hover.
- Put a ghost Button on another surface by setting `--nn-surface` to that surface. `size="sm"` (36px, `scoop-sm`) only beside a full-size Button.
- Don't: chamfers, offset plates, rounded corners, vermilion buttons, two primaries.
