export const ME = {
  email: "code@tyler-void.dev",
  linkedin: "https://www.linkedin.com/in/thaidoanmiddle",
  github: "https://github.com/tyler-void",
};

export const LEAD = "Full-stack & cloud engineer. I automate what shouldn’t need me.";

/* The page column: page-max wide with 24px gutters (16px on phones). */
export const WRAP = "mx-auto box-content max-w-(--page-max) px-6 max-[719px]:px-4";

/* Inline code in reading text; a date or a command never splits across lines. */
export const INLINE_CODE = "whitespace-nowrap bg-slab px-1 text-ink";

/* Plain copies of two kit values. components/neo-noir.jsx is a "use client" module, so in
   server components its non-component exports arrive as client references: fine to render
   as a child, but a property read (glyphs.next) comes back undefined. */
export const HCMC = "10°46′N 106°42′E";
export const GLYPHS = { next: "→", out: "↗" } as const;
