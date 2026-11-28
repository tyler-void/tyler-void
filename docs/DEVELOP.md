# tyler-void.dev: develop

Tyler's portfolio: a home sheet (`/`) and one folio per project (`/work/<slug>`), in the Neo Noir design system. Next.js App Router, TypeScript, Tailwind v4. Every route is prerendered static HTML.

## Run it

```sh
bun install
bun run dev     # http://localhost:3000
bun run lint
bun run build
bun run start   # serves the production build
```

The scripts run Next on the Bun runtime (`bun --bun`).

## Where things live

- `app/page.tsx`: the home sheet. `app/work/[slug]/page.tsx`: the project folios. `app/not-found.tsx`: the 404.
- `lib/projects.tsx`: folio data and copy. `lib/site.ts`: contact links, the lead, shared classes.
- `components/neo-noir.jsx`, `app/neo-noir/`: the Neo Noir kit, vendored. One local patch: `Masthead` renders `children`, which holds the NIGHT / PAPER theme cell (search for "tyler-void patch").
- `docs/neo-noir/`: the design system. Read `README.md` and `nextjs.md` there before changing any UI.

## Deploy

Vercel, through its GitHub integration. It detects `bun.lock` and installs and builds with Bun.
