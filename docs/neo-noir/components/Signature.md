# Signature

Tyler's given name, 國泰, in traditional characters: brushed Mincho outlines (Yuji Syuku, OFL) with a dry-ink edge, written top to bottom beside the Latin name. The East speaks in ink, not in a second colour.

```jsx
<h1 className="title-xl">Tyler</h1>
<Signature draw />                                  {/* vertical, 40px wide */}
<Signature vertical={false} size={24} />             {/* a sign-off after "— Tyler" */}
```

- `text` — default `國泰`. Outlines ship for 國 泰 only; any other character is skipped. `vertical` — default true (a column, like a scroll signature); false sets a row. `size` — px across one character (default 40). `draw` — brushes in top to bottom (left to right in a row) once, in ten frames (`dur-sign`); off under reduced motion. `label` — accessible name, default "Signature: 國泰".
- Colour is `currentColor`, default `ink`. Never `accent`, never `danger`: it is a signature, not a signal.
- Once per screen. Beside the hero name, or at the foot of a page after "— Tyler". Not in the Masthead, not on Buttons, not as a watermark.
- 24px per character is the floor; 國 has eleven strokes and closes up below it. For the browser tab use `assets/Signature/favicon.svg` (國 alone, unfiltered, flat ground).
- Don't: set it in a system CJK font (it becomes UI text), tilt it, box it in red, or pair it with a second mark.
