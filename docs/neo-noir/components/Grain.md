# Grain

Film grain as a layer: a 256px noise tile blended over whatever is behind it.

- **Provide:** `strength` (`soft`, `normal`, `heavy`), `animate` (12 fps flicker, hero only), or `fixed` for a page-wide overlay. A contained Grain needs a parent with `.nn-grainable` (relative, overflow hidden).
- Night blends hard-light at `grain-night`, Paper multiplies at `grain-paper`. Always `aria-hidden`, never catches the pointer.
- A fixed, animated overlay costs a composited full-screen layer: prefer contained grain on the hero and Sleeves.
