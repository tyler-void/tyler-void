Neo Noir is Tyler's visual language for his portfolio and his GitHub profile: a night map of a city, graded to one cold tone, annotated by hand. Smooth, ashy ink lines from the East (contours, dry-brush strokes, the ensō, mist) run under thick, boxy lines from the West (street grids, city blocks, neatlines, scale bars), the way Cyberpunk 2077 lays Asian ink and signage over American blocks. Calligraphy binds the two: the Eastern round brush and the Western broad nib of a 16th-century chancery hand, next to the engraved brass of Renaissance instruments. Two more forces act on the map: cinematic scale (giant cropped Bodoni numerals, letterbox bars, Gordon Willis top light) and digital decay (plates printed off-register, two-frame ghosts, torn scanlines). One sapphire signal; the name signed once in brush ink, 國泰. It should feel slightly off-putting and completely under control.

## Principles

1. **One tone, one signal, one signature.** Emotion comes from value, not hue: every neutral is the same cold blue-grey at a different lightness. `accent` (Catppuccin Mocha Sapphire) is the only colour that means "act here" or "on now". The name is signed once per screen, 國泰 in brush ink, in the same `ink` as the text: a signature, not a colour.
2. **East draws, West builds, calligraphy signs.** Anything organic or atmospheric is ash ink: `ash` contours at `stroke-hair`, dry-brush strokes, the ensō, `wash` mist. Anything structural is boxy: `stroke-box` and `stroke-slab` rules, grids, blocks, square pins. Anything that marks a hand (a title, a link, an ornament) gets a calligraphic Stroke: a broad-nib swash or flourish from the West, a clerical stroke or ensō from the East. Frames that hold content are scooped cartouches with an engraved inner rule, never rounded, never chamfered.
3. **Scale is the drama.** One element per section is enormous (a cropped Sheet numeral, the name, a hero ensō). Everything else stays small and exact.
4. **Decay is a flinch, not a style.** Misregistration sits still (the Sheet numeral outline); movement lasts two frames (`decay-ghost`) and only on hover. Nothing glitches on its own. Instruments move like clockwork: the Folio needle turns in six ticks, the gear advances one tooth.
5. **Professional first.** Credentials, numbers and verbs. The narrator speaks at most once per section, as a map annotation.

## The map, piece by piece

| Layer | Job | Components |
| --- | --- | --- |
| Ground | The page as a map sheet: contours, mist, a thick grid with refs | Terrain, Grain |
| Frame | Where you are, and how to reach Tyler: contact strip, neatline, sheet numbers, scale | Masthead, Contact, Sheet, Divider |
| Hand | Calligraphy: West nib, East brush | Stroke |
| Leaves | The work: each project a folio of the codex, with its instrument | Folio, Legend, Tag, Signal |
| Fog | What isn't surveyed: confidential names, asides | Uncharted |
| Marks | The signature; photographs; code | Signature, Sleeve, Terminal, Log |
| Controls | Acting on the map | Button, Contact |

A page is one Terrain hero, then sections that each open with a Sheet and close with a Divider. Sheets number the sections (`01`, `02`, …); Folios number the projects (Folio I, II, …, with the Arabic number in the dial hub). Contact sits at the very top, in the Masthead strip and again in the hero: one click copies the email; LinkedIn and GitHub link straight out. There are no contact forms. Coordinates default to Ho Chi Minh City (`10°46′N 106°42′E`); commit-art lives at `0°00′N 0°00′E · 1970-01-01`.

**Not slop.** Do: thick rules that carry weight, contour lines that actually form a terrain, real coordinates, real scale bars, one cropped giant per section. Don't: tiny letterspaced caps in hairline boxes, typewriter and screenplay props, chamfered or offset-plate buttons, busy map collages under text, neon glows, RGB-split everything, holographic gradients, emoji, rounded corners, drop shadows, contact forms, a wall of tech badges.

## Content fundamentals

- **Voice: cold professional with a deadpan narrator.** Default to credentials, numbers and verbs. At most one narrator line per section, set in `annotation` (JetBrains Mono italic, `ink-muted`) in parentheses, the way a cartographer writes "(here be dragons)" in the margin.
- Real copy, in the voice:
  - Hero: "Tyler." / "Data & full-stack engineer. I automate what shouldn't need me." / annotation: "(code by brain, not by hand)"
  - Sheet: "THE MONOLITH" with refs "Sheet 12 · 10°46′N 106°42′E · 1:25 000".
  - Folio: "eco-mcp. A token-efficient MCP server. Same answers, a fraction of the context."
  - Contact: the address itself, then "Copy"; after a click, "Copied". Links read "LinkedIn ↗", "GitHub ↗".
  - Log: "Joined FPT Software: advertising data platform for a US client."
  - 404: Sheet "OFF THE MAP", then "Nothing surveyed at this address.", button "Back to sheet 01".
  - Empty state: "No folios bound yet."
  - Error: "Could not copy. The address is …" (the Contact fallback).
- **Casing.** Sheet titles, Button and nav labels, legend heads: uppercase Martian Mono at `wdth` 112.5, with no letter-spacing (the width does that job). Project names keep their own case. Everything else is sentence case.
- **Names.** Always "Tyler" or "@tyler-void". Never the full legal name, anywhere public. The Signature 國泰 is the one sanctioned exception; the surname characters never appear.
- **Numbers.** Numerals always, tabular in data. Dates ISO (`2026-01`), times 24-hour with seconds in the Masthead clock, coordinates in degrees and minutes.
- **Never:** emoji, exclamation marks, "passionate", "rockstar", "ninja", "guru", "seamless".
- **Vietnamese** is set in the `ui` family: JetBrains Mono has the glyphs; Martian Mono and Bodoni Moda do not.

## Color

Two themes. **Night** (default) is the John Wick grade: cold blue-grey at hue 245, pale steel `ink`. **Paper** is a printed map sheet: bone paper at hue 85, carbon `ink`, ash contours like pencil, and the ink painting's black, white and one red-orange. Set `data-theme="night"` or `"paper"` on `<html>`.

- **Grounds, deepest first:** `ground-sunken` (Terminal, Uncharted, footer), `ground` (the page), `ground-raised` (Folio leaves, the Dial hub, the current nav cell), `slab` (city blocks, Tags, the Sleeve band).
- **Text:** `ink`, `ink-muted`, `ink-faint`. All three hold 4.5:1 on all four grounds in both themes; the floors are in each token's note.
- **Lines:** `line` for decorative structure (Terrain grid, nav cell rules; below 3:1 on purpose). `line-strong` for every edge a person must find (ghost Button and Folio frames, block outlines, Masthead neatline, Dial rings).
- **East ink:** `ash` for contours, brush strokes, the ensō and every Stroke at rest, `wash` for mist. Decorative only: never text, never the only edge of anything.
- **The signal:** `accent` is Catppuccin Mocha Sapphire `#74c7ec` exactly, in Night; Paper deepens the same hue to `#005d7c` (Latte's own Sapphire is 2.5:1 on paper). Links, the primary Button, focus, the current nav cell, a live Signal, a Stroke under a hovered link or title, the Folio needle on hover, the Contact "Copy", `$` prompts. Text on the plate is `on-accent`; `accent-dim` is for selection and the ghost Button's hover hatch.
- **Danger:** `danger` is vermilion (`#f35a38` Night, `#bd2d0e` Paper), the one warm colour left, and it only ever means something failed (a blocked copy), always with words. Never decoration, never a pin.
- **Light and shade:** `keylight` is the top light on raised surfaces; `vignette` darkens hero edges (sepia in Paper).
- **Photo grades:** `duotone-shadow` → `duotone-light` (steel) and → `duotone-tint` (sapphire). The Sleeve applies them.

## Typography

| Style | Family | Where |
| --- | --- | --- |
| `title-xl` | Bodoni Moda 400, opsz 96 | The name, once per page. `clamp(64px, 12vw, 120px)`. |
| `numeral` | Bodoni Moda 400, opsz 96 | Sheet numbers, 104–176px, cropped by a frame; Folio dial hubs at 36px. |
| `title` | Bodoni Moda 400 | Sleeve titles, one closing line. |
| `sheet` | Martian Mono 800, wdth 112.5 | Section titles, uppercase. 28px on phones. |
| `folio` | Martian Mono 800, wdth 112.5 | Project titles, over a swash. |
| `mark` | Martian Mono 700, wdth 112.5 | Button and nav labels, legend heads, uppercase. |
| `label` | Martian Mono 500, wdth 87.5 / 100 | Tags (condensed) and Signals. |
| `lead` | JetBrains Mono 400 | Hero lead, section intros, max `measure-lead`. |
| `body` | JetBrains Mono 400 | Reading text, max `measure-prose`. |
| `annotation` | JetBrains Mono 400 italic | The narrator, in parentheses. |
| `code` | JetBrains Mono 400 | Terminal, Log, inline code. |
| `coord` | JetBrains Mono 400 | Coordinates, refs, ticks, captions, hints; tabular numbers. |
| `catalogue` | JetBrains Mono 700, +0.18em | Sleeve catalogue numbers only. |

- Martian Mono's width axis is the West: wide and heavy for anything boxy, condensed for Tags. Set it with `font-variation-settings: "wdth" 112.5` (or the `.nn-wide` / `.nn-narrow` helpers), since the generated `@font-face` does not declare a stretch range.
- Bodoni Moda is only ever huge: the name, numerals, Sleeve titles. Never a sentence, never below 40px. Above 96px keep `opsz` 96; below it leave `font-optical-sizing: auto`.
- Glyphs (→ ↗ ● □ ■ ◆ ▲ ✕ § ′ ″) come from JetBrains Mono. Martian Mono lacks most of them and the prime marks, so coordinates and glyphs always sit in the `ui` family.

## Lines, shape, texture

- **Stroke weights:** `stroke-hair` (contours, hairlines), `stroke-ink` (index contours, every fifth line), `stroke-box` (Legend head, Masthead neatline and nav cells, scale bar, Tag spine), `stroke-slab` (the rule a Sheet hangs from).
- **Neatlines:** a thick rule with a thin one beside it, as on a printed map: Sheet (`stroke-slab` + `line`), Masthead (`stroke-box` + `line`), the README banner.
- **Scooped, never rounded.** Frames that hold something (Buttons, Folios) have concave corners, `scoop-sm` / `scoop-md` / `scoop-lg`: the Renaissance cartouche and the Chinese window frame share the shape. They are drawn with CSS masks in layers: an edge, a fill, and an engraved inner rule 4–7px inside it (a double rule), with rivets at a Folio's corners. Focus outlines sit outside and are never clipped.
- **Square elsewhere.** `radius-none` everywhere else. The Terminal keeps its top-right chamfer (`cut-md`, via `.nn-cut`) and Tags their 6px notch.
- **Hatching** means unsurveyed or active ground: `ink-faint` hatch over `ground-sunken` for Uncharted, `accent-dim` hatch for ghost-Button and nav hover.
- **No drop shadows.** Depth is value steps and light from above (`keylight`, `edge-top`).
- **Grain** on every hero and every Sleeve, never on text blocks or Folios. Night blends hard-light at `grain-night`, Paper multiplies at `grain-paper`. Animate it only in the hero.

## Layout

- 4px base. `space-9` between sections on desktop, `space-8` on mobile, `space-7` from a Sheet to its content, `space-10` above the hero name.
- 12 columns, 24px gutters, max `page-max`. The Terrain grid shows the structure in the hero; don't repeat it elsewhere.
- Asymmetry on the grid: the name bottom-left of the hero with the Signature beside it and a giant ash ensō bleeding off the right edge; Folios one per row, dial left, text right (dial on top in narrow containers); one giant per section.
- Mobile: one column, 16px gutters, Sheet numerals shrink to 104px, the Masthead keeps its grid refs and drops coordinates and clock.

## Motion

| Moment | Duration | Easing |
| --- | --- | --- |
| Hover, active, current | `dur-cut` | `ease-cut`: a cut |
| Hover ghost on labels and titles | 120ms, once | `steps(1)`, 2 frames, `decay-ghost` apart |
| Primary Button plate snapping into register | `dur-cut` | `ease-cut` |
| Folio needle turning 90°, gear advancing one tooth | `dur-reveal` × 1.2; `dur-cut` | `steps(6)`; `ease-cut` |
| Swash drawing in under a hovered link, title or email | `dur-reveal` | `steps(8)` |
| Sheet brush drawing (first Sheet only) | `dur-reveal` × 2 | `steps(10)` |
| Uncharted hatch clearing | `dur-reveal` | `ease-frames` |
| Signal ping | `dur-blink` × 2.2 | `steps(4)` |
| Signature brushing in, once per page | `dur-sign` | `steps(10)` |
| Overlays (opacity only) | `dur-dissolve` | `ease-out` |
| Hero grain | `dur-grain`, 5 frames | `ease-cut` |

- Animate only `transform`, `translate`, `opacity`, `clip-path`, `background-size`, `stroke-dasharray`, `text-shadow` and custom-property swaps.
- Under `prefers-reduced-motion: reduce`, dissolves stay; ghosts, jolts, pings, draws, stamps, blinks and grain stop. The components do this already.

## Interaction states

| State | Primary Button | Ghost Button | Nav cell | Folio | Contact |
| --- | --- | --- | --- | --- | --- |
| Rest | `accent` cartouche, `on-accent` inner rule and label | `line-strong` cartouche, `line` inner rule | `ink-muted` label, grid ref | `line-strong` frame, `ink` needle | address in `ink`, ash swash, "Copy" in `accent` |
| Hover | cuts to `ink` fill, `ground` rule and label; label ghosts | `ground-raised` fill, `accent` frame, rule and label; label ghosts | hatch fill, `ink` label; label ghosts | `accent` frame and needle, needle turns, gear ticks, swash draws in `accent`, title ghosts | swash draws in `accent`, address ghosts |
| Press | 1px down | 1px down | none | none | copies; "Copied" for 2.2s, announced |
| Focus | 2px solid `focus`, 4px offset, square | same | inset outline | outline around the leaf | 4px offset |
| Current | none | none | `ground-raised` cell, 4px `accent` top bar, ref in `accent` | none | none |
| Disabled | `opacity-disabled` | same | none | none | none |
| Failed | none | none | none | none | "Select it" in `danger`; the address is announced |

## Imagery

- Tyler's own photographs (trees, clouds, dawn and dusk, streets, screens of code) are the only photos. Never in full colour: always through a Sleeve grade with heavy grain. Dawn and dusk go `sapphire`, streets and code `steel`.
- Instruments and maps are drawn, not screenshotted: Terrain generates its ground and each Folio its dial (needle bearing, ensō turn) from a seed. Pass the project name as the seed so a folio always looks the same.
- No stock photos, no AI imagery, no faces of other people without consent.

## Iconography

- No icon font. JetBrains Mono glyphs do the work: `→` next, `↗` leaves the site, `●` live, `□` idle, `■` archived, `✕` close or error. `NeoNoir.glyphs` exports them.
- Map symbols are drawn in CSS, in the Legend: route (thick line), block (boxed slab), contour (ash wave), hatch (unsurveyed), point (square pin), boundary (dash-dot). Use them for meaning, never decoration.
- Calligraphy is ornament with a job: `swash` under a title, link or email; `flourish` in a Divider; `clerical` for an Eastern rule; `ensō` around an instrument or behind a hero. Never as a background pattern, never more than one flourish per screen.
- The Signature is the only mark: 國泰 in traditional characters, written top to bottom beside the Latin name, like a signature on a scroll. Outlines from Yuji Syuku (OFL), a brushed Mincho whose contrast matches Bodoni's; a dry-ink filter frays the edges. Only 國 and 泰 ship in the portfolio kit; any other character is skipped. `ink`, never `accent`; once per screen; never smaller than 24px per character, since the 11-stroke 國 closes up below that. `Signature/favicon.svg` is 國 alone and follows the browser's colour scheme.

## Accessibility

- Every text pairing is measured in both themes (token notes). `line`, `ash` and `wash` are the only colours below 3:1 and are never the only edge of anything interactive.
- Focus is always visible: 2px solid `focus`, square, 4.8:1 or better against every ground in both themes.
- Colour is never the only signal: Signal is a shape plus a word, danger is ✕ plus words, the current nav cell has a bar and `aria-current`.
- Maps, dials, numerals, Strokes, grain and grid refs are `aria-hidden`; each Folio's title link carries the meaning. Contact's copy button names itself ("Copy email address") and announces the result in a polite live region; if the clipboard is blocked it says the address aloud. Uncharted text stays in the DOM and is focusable; sealed Uncharted announces "[uncharted]". The Signature is `role="img"`, labelled "Signature: 國泰" unless `label` says otherwise; the Masthead clock is a labelled `<time>`.
- Touch targets are 48px for Buttons and the full bar height for nav cells; the small Button is 36px and only sits beside a full-size one; the Contact copy target is the whole address plus its label.
