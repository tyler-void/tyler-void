# Contact

How to reach Tyler, at the top of the page: the email address as a button that copies itself, and straight links to LinkedIn and GitHub. No contact forms.

- **Provide:** `email`, optionally `linkedin`, `github`, `compact` (hides the address and reads "Copy email").
- Clicking copies the address (Clipboard API, then a hidden-textarea fallback), switches "Copy" to "Copied" for 2.2s and announces it in a polite live region. If both fail it says "Select it" in `danger` and announces the address.
- The address sits over an `ash` swash that draws itself in `accent` on hover. Links open in a new tab with `↗`.
- Lives in the Masthead strip (pass `email`, `linkedin`, `github` to Masthead) and again in the hero. On phones the Masthead shows "Copy email" and LinkedIn only.
