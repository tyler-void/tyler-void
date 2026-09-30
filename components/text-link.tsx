import { GLYPHS } from "@/lib/site";

/* An inline link in reading text: accent words over an ash rule that turns accent on hover. */
export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  const out = /^https?:/.test(href);
  return (
    <a
      href={href}
      className="text-accent underline decoration-ash decoration-1 underline-offset-4 hover:decoration-accent"
    >
      {children}
      {out ? <span aria-hidden="true">{" " + GLYPHS.out}</span> : null}
    </a>
  );
}
