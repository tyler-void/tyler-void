# Terrain

The ground of a hero: ash contour lines and a blurred ink wash (East) under a thick `line` grid with A–F / 1–4 refs (West), generated from a seed.

- **Provide:** a positioned parent (`.nn-grainable` works), optionally `seed`, `grid`, `refs`, `wash`. Put Grain and a vignette over it, and the content above with `z-index` 3.
- One per page, in the hero. It is `aria-hidden` and never takes pointer events.
