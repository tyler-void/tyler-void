# Masthead

The top of every page, in two rows over a thick-and-thin neatline. The strip holds where and when (coordinates, a live local clock) and how to reach Tyler (Contact: click to copy the email, LinkedIn, GitHub). The bar holds the name in Bodoni and the nav as boxed grid cells (A1, B2, …) between thick rules, with a north mark.

- **Provide:** `links` (`{label, href, current, ref?}`), `email`, `linkedin`, `github`, optionally `brand`, `handle`, `coords` (default Ho Chi Minh City), `timeZone` (default `Asia/Ho_Chi_Minh`), `clock`, `sticky`.
- The current cell lifts to `ground-raised` with a 4px `accent` bar and `aria-current="page"`. Hovered cells hatch and their label ghosts.
- The clock renders `--:--:--` on the server and ticks once mounted. Four links at most. Under 720px the strip keeps the clock, "Copy email" and LinkedIn; the nav scrolls.
