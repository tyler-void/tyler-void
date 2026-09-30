import { Uncharted, type LegendRow } from "@/components/neo-noir";
import { TextLink } from "@/components/text-link";
import { HCMC, INLINE_CODE } from "@/lib/site";

export type Project = {
  slug: string;
  /* Folio number: Folio I, II… on the home page, the Sheet number on its own page. */
  number: number;
  title: string;
  coords: string;
  signal: { state: "live" | "idle" | "archived"; label: string };
  /* One or two sentences for the Folio. */
  summary: string;
  /* Five at most. */
  tags: string[];
  /* Kind, Stack, Status, Repo. */
  legend: LegendRow[];
  timecode: string;
  body: React.ReactNode;
};

const COMMIT_ART = "https://github.com/tyler-void/commit-art";
const CONTRIBUTION_GRAPH = "https://github.com/tyler-void/contribution-graph";
const OLDVIBES = "https://github.com/tyler-void/oldvibes";

export const PROJECTS: Project[] = [
  {
    slug: "enouement",
    number: 1,
    title: "enouement",
    coords: HCMC,
    signal: { state: "idle", label: "Pre-alpha" },
    summary: "Repo-native, PR-reviewed project knowledge for spec-driven, agent-assisted development.",
    tags: [],
    legend: [
      { label: "Kind", value: "Project knowledge", symbol: "point" },
      { label: "Stack", value: <Uncharted reveal="never" length={12} />, symbol: "hatch" },
      { label: "Status", value: "Pre-alpha", symbol: "route" },
      { label: "Repo", value: "Private", symbol: "hatch" },
    ],
    timecode: "--:--:--:--",
    // TODO(Tyler): enouement copy. The repo is private and still carries a hackathon's internal
    // names, so it was not opened; these two sentences come only from the profile README row.
    body: (
      <>
        <p>enouement is repo-native, PR-reviewed project knowledge for spec-driven, agent-assisted development.</p>
        <p>It is pre-alpha: nothing installable yet.</p>
      </>
    ),
  },
  {
    slug: "commit-art",
    number: 2,
    title: "commit-art",
    coords: "0°00′N 0°00′E · 1970-01-01",
    signal: { state: "idle", label: "Filed" },
    summary: "Paints words and pixel art onto the contribution graph with backdated commits, back to 1970.",
    tags: ["Python", "Go", "go-git"],
    legend: [
      { label: "Kind", value: "Command-line tool", symbol: "point" },
      { label: "Stack", value: "Python, Pillow · Go, go-git", symbol: "contour" },
      { label: "Status", value: "Filed", symbol: "route" },
      { label: "Repo", value: <TextLink href={COMMIT_ART}>tyler-void/commit-art</TextLink>, symbol: "block" },
    ],
    timecode: "00:00:00:00",
    body: (
      <>
        <p>commit-art paints words and pixel art onto a GitHub contribution graph with backdated commits.</p>
        <p>
          It began with one stray commit dated <code className={INLINE_CODE}>1970-01-01</code>, which unlocked every
          contribution-year tab back to the Unix epoch. A reasonable engineer runs{" "}
          <code className={INLINE_CODE}>git rebase</code>; I filled the empty decades instead, one thing almost everyone
          remembers per year, from <code className={INLINE_CODE}>UNIX</code> in 1970 to{" "}
          <code className={INLINE_CODE}>CHATGPT</code> in 2022, where my real commits take over. 53 years, one signature
          each.
        </p>
        <p>
          GitHub colours a contribution cell by a commit&apos;s author date, not its push time. Set the date, make an
          empty commit, and that day lights up. The grid is 7 rows, Sunday to Saturday, by about 52 week-columns a
          year; commit-art renders text in a 5×7 bitmap font, or a named icon, into that grid and writes one empty
          commit per lit day. A commit only counts if its email is verified on the account and it sits on the
          default branch of a public, non-fork repo.
        </p>
        <p>
          There are two implementations. The original is Python with Pillow and renders any TrueType text or image
          down to 7px. The Go rewrite uses go-git, so it needs no external git, and embeds the font and the
          timeline; both are generated from the Python gallery, so the two never drift.
        </p>
        <p>
          Git refuses author dates before <code className={INLINE_CODE}>1970-01-01</code> or after{" "}
          <code className={INLINE_CODE}>2099-12-31</code>, so the canvas is 130 years wide. The finished sheet is{" "}
          <TextLink href={CONTRIBUTION_GRAPH}>tyler-void/contribution-graph</TextLink>; the year tabs on my GitHub
          profile show it.
        </p>
      </>
    ),
  },
  {
    // From the repo's server README and DOCS.md, checked against its code (2025-05 to 2025-08).
    slug: "oldvibes",
    number: 3,
    title: "OldVibes",
    coords: HCMC,
    signal: { state: "idle", label: "Filed" },
    summary: "A reel-style marketplace for secondhand goods: posts last 24 hours, staff approve them, buyers and sellers haggle in real time.",
    tags: ["Express", "MongoDB", "Redis", "Socket.io", "React Native"],
    legend: [
      { label: "Kind", value: "Marketplace, web and mobile", symbol: "point" },
      { label: "Stack", value: "Bun, Express, MongoDB, Redis, Socket.io, S3 · Next.js, Expo", symbol: "contour" },
      { label: "Status", value: "Filed", symbol: "route" },
      { label: "Repo", value: <TextLink href={OLDVIBES}>tyler-void/oldvibes</TextLink>, symbol: "block" },
    ],
    timecode: "24:00:00:00",
    body: (
      <>
        <p>
          OldVibes is a marketplace for secondhand goods in the shape of a reel: sellers post photos and short videos
          of an item, and the post lives for 24 hours.
        </p>
        <p>
          Every post starts as pending, and staff approve or reject it before it goes live. Live posts collect likes,
          comments, follows and shares, and a trending feed ranks them by likes and views. An hourly cron job
          archives whatever has passed its 24 hours.
        </p>
        <p>
          Buyers and sellers talk over Socket.io. A client connects with its JWT, joins one room per conversation, and
          gets typing indicators, read receipts and online status. An offer is a message type of its own: the buyer
          names a price, the seller accepts or rejects it, and both sides see the status change live. A REST endpoint
          still sends messages when the socket is down.
        </p>
        <p>
          Media goes up as multipart form data, at most five files of 10MB each; the server checks type and size and
          streams them straight to S3. Redis holds email-verification tokens with an expiry, and posting, liking,
          commenting, following and messaging all wait for a verified address.
        </p>
        <p>
          The API is Express on Bun, with MongoDB through Mongoose, a limit of 100 requests per 15 minutes per IP, and
          Swagger docs. The clients are a Next.js web app and an Expo app.
        </p>
      </>
    ),
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
