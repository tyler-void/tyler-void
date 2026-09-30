# Folio

A project as a leaf of the codex: an instrument dial (a Western astrolabe of engraved rings, degree ticks, sixteen rhumb lines and a toothed gear, inside an Eastern ensō in ash) beside the project's title, a broad-nib swash, one or two sentences, a compact Legend and Tags, all inside a scooped double-ruled frame with rivets.

- **Provide:** `number` (shown as Folio I, II… in the kicker and 01, 02… in the dial hub), `title`, `href` (the whole leaf becomes one link), `seed` (use the repo name: it sets the needle bearing and the ensō's turn), `children` (one or two sentences), optionally `coords`, `signal` (a Signal), `meta` (2–3 Legend rows), `tags`.
- On hover the frame turns `accent`, the needle swings 90° in six ticks and turns `accent`, the gear advances one tooth, the swash draws in `accent`, and the title ghosts. Focus outlines the whole leaf.
- One per row; the dial sits left and moves on top under 540px of container width. Number folios in reading order.
- Don't: images inside the leaf (put a Sleeve beside it), more than one Signal, grain over the text.
