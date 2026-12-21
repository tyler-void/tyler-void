import { type LegendRow } from "@/components/neo-noir";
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
  /* Kind, Stack, Status, then Repo when there is one to open. */
  legend: LegendRow[];
  timecode: string;
  body: React.ReactNode;
  /* A live build to play on the project's sheet, in an iframe. */
  embed?: { src: string; title: string; caption: React.ReactNode };
};

const CONTRIBUTION_GRAPH = "https://github.com/tyler-void/contribution-graph";
const ENOUEMENT = "https://github.com/tyler-void/enouement";
const KEYLINE = "https://github.com/tyler-void/keyline";
const TRUETAKE = "https://github.com/tyler-void/truetake";
const KINDA_FRAME = "https://github.com/tyler-void/kinda-frame";
const CELLAR = "https://github.com/tyler-void/cellar";

export const PROJECTS: Project[] = [
  {
    slug: "enouement",
    number: 1,
    title: "enouement",
    coords: HCMC,
    signal: { state: "idle", label: "Pre-alpha" },
    summary: "Repo-native, reviewed project knowledge for agent-assisted development: the decisions, rules and gotchas behind the code, kept next to it.",
    tags: ["TypeScript", "Bun", "MCP", "Claude Code"],
    legend: [
      { label: "Kind", value: "Project knowledge", symbol: "point" },
      { label: "Stack", value: "TypeScript, Bun · MCP · git hooks", symbol: "contour" },
      { label: "Status", value: "Pre-alpha", symbol: "route" },
      { label: "Repo", value: <TextLink href={ENOUEMENT}>tyler-void/enouement</TextLink>, symbol: "block" },
    ],
    timecode: "--:--:--:--",
    body: (
      <>
        <p>
          enouement keeps the reasoning behind a change in the repository, next to the code it explains, so it is
          still there and still findable a year later (usually by the person who wrote it). No server, no network,
          no API key: Markdown files in the repo and a command-line tool, <code className={INLINE_CODE}>enou</code>.
        </p>
        <p>
          Agents write drafts; people accept them. When an agent finishes work it captures what it learned with{" "}
          <code className={INLINE_CODE}>enou record</code>: a decision, an invariant, a gotcha or a convention, the
          paths it concerns, and why. A draft is never served as knowledge until a person runs{" "}
          <code className={INLINE_CODE}>enou accept</code>, which agents have no tool for and the Claude Code setup
          denies. Accepted records never change; a wrong one is superseded by a newer one, so the history of why
          things changed survives.
        </p>
        <p>
          Reading is deterministic. <code className={INLINE_CODE}>enou why</code> returns the records that shaped a
          file or symbol, oldest first; <code className={INLINE_CODE}>enou brief</code> says what to know before
          touching some paths and what is missing. Claude Code hooks put a module&apos;s current view in front of
          the agent when it reads a file there, and ask once at the end of a session that changed code to capture
          what was learned. The same command definitions generate the MCP server, so both give the same bytes.
        </p>
        <p>
          <code className={INLINE_CODE}>enou lint</code> runs in a pre-commit and pre-push hook and in CI: it
          catches edits to accepted records and flags modules that changed with no knowledge recorded. A commit
          that taught nothing says so with a <code className={INLINE_CODE}>Knowledge-None</code> trailer.
        </p>
        <p>
          Measurement comes before claims. Free-text search, <code className={INLINE_CODE}>enou recall</code>,
          refuses to answer until a ranker clears a bar registered before the ranker was built. An earlier version
          lost tools that returned confidently wrong output, and its benchmark figures were set aside as unreliable when the two
          baselines turned out to answer different questions.
        </p>
        <p>
          Pre-alpha: spec 001 is implemented and on <TextLink href={ENOUEMENT}>main</TextLink>, usable from a
          clone, not on npm yet. The blind evaluation of the spec&apos;s success criteria is not being run; I evaluate
          it by daily use, so no measured results are claimed here.
        </p>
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
      { label: "Repo", value: "Private", symbol: "hatch" },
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
          <code className={INLINE_CODE}>VIBECODE</code> in 2025, where my real commits take over. 56 years, one signature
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
    // From the repo's server README and DOCS.md, checked against its code.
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
      { label: "Repo", value: "Repo lost with an old account", symbol: "hatch" },
    ],
    timecode: "24:00:00:00",
    body: (
      <>
        <p>
          OldVibes is a marketplace for secondhand goods in the shape of a reel: sellers post photos and short videos
          of an item. I built it alone, end to end: the API, the web app and the mobile app.
        </p>
        <p>
          A post lives for 24 hours. It starts as pending and goes live only after staff approve it; an hourly cron
          job then archives whatever has passed its 24 hours.
        </p>
        <p>
          Buyers and sellers talk over Socket.io, one room per conversation. An offer is a message type of its own:
          the buyer names a price, the seller accepts or rejects it, and both sides see the status change live. When
          the socket drops, a REST endpoint still carries the message.
        </p>
        <p>
          The stack is Express on Bun with MongoDB, Redis and S3 behind the API, Socket.io for the live parts, Next.js
          on the web and Expo on mobile.
        </p>
      </>
    ),
  },
  {
    // Copy from the CV master only (Homelab entry).
    slug: "homelab",
    number: 4,
    title: "Homelab: self-hosted infrastructure",
    coords: HCMC,
    signal: { state: "live", label: "Running" },
    summary:
      "Three Arch Linux machines on a Tailscale mesh. The server sits behind triple NAT, so what it serves leaves through an outbound-only Cloudflare Tunnel.",
    tags: ["Arch Linux", "Docker Compose", "Tailscale", "Cloudflare Tunnel", "nftables"],
    legend: [
      { label: "Kind", value: "Self-hosted infrastructure", symbol: "point" },
      { label: "Machines", value: "3: a headless server, a workstation, a thin client", symbol: "block" },
      { label: "Stack", value: "Arch Linux, Docker Compose, Tailscale (WireGuard), Cloudflare Tunnel, nftables, systemd", symbol: "contour" },
      { label: "Status", value: "Running", symbol: "route" },
    ],
    timecode: "00:03:00:00",
    body: (
      <>
        <p>
          Three Arch Linux machines on a Tailscale mesh: a headless server, a workstation and a thin client.
        </p>
        <p>
          The server sits behind triple NAT, so its Git forge (Forgejo) and resume editor run in Docker Compose
          behind an outbound-only Cloudflare Tunnel. Git over SSH listens on the tailnet only. The web container runs
          unprivileged, with a read-only root filesystem and no Linux capabilities. A systemd timer dumps the forge
          every night.
        </p>
        <p>
          Lab changes are treated like production changes. The nftables default-drop firewall and key-only SSH went
          in behind an automatic 3-minute rollback, cancelled only after fresh connections were verified. Tunnel and
          DNS changes go through the Cloudflare API with a dry run and a config backup. Desktop configuration lives in
          a repo with drift detection; it provisioned the thin client from scratch in about 15 minutes, including a
          from-source compositor build.
        </p>
        <p>
          A 10-minute workstation freeze was memory exhaustion, not CPU load. Pressure-stall (PSI) metrics showed all
          tasks stalled on memory 41% of the time over five minutes, with no swap and 8.3 GB sitting in a RAM-backed{" "}
          <code className={INLINE_CODE}>/tmp</code>, including 135 temp directories a test suite never deleted. The fix
          was zstd zram swap and PSI-based <code className={INLINE_CODE}>systemd-oomd</code>, scoped so it can stop a
          single application but never the desktop session.
        </p>
        <p>
          A display outage in my fork of the Wayfire compositor (C++, wlroots) came down to one loop.{" "}
          <code className={INLINE_CODE}>strace</code> showed about 860 failed page-flip commits per second after a
          monitor disconnected mid-flip; stack sampling and DRM state located it: a repaint after every failed commit,
          with no backoff. I wrote a postmortem with the raw evidence and recovered with a session restart instead of
          a reboot.
        </p>
      </>
    ),
  },
  {
    // Copy from the CV master only (RAG entry).
    slug: "vietnamese-rag",
    number: 5,
    title: "Vietnamese RAG assistant (FSoft AI Academy, AIA-14)",
    coords: HCMC,
    signal: { state: "idle", label: "Filed" },
    summary:
      "A vaccination-information assistant in Vietnamese. My scope was retrieval accuracy and evaluation: what the numbers supported, and what they did not.",
    tags: ["Python", "FastAPI", "BM25", "ChromaDB", "sentence-transformers"],
    legend: [
      { label: "Kind", value: "Team project, 2026-08 to 2026-09", symbol: "point" },
      { label: "My scope", value: "Retrieval accuracy and evaluation", symbol: "route" },
      { label: "Stack", value: "Python, FastAPI, BM25, ChromaDB, sentence-transformers, AWS EC2", symbol: "contour" },
      { label: "Status", value: "Filed", symbol: "route" },
    ],
    timecode: "00:00:08:10",
    body: (
      <>
        <p>
          A Vietnamese vaccination-information RAG assistant, built as a team project at FSoft AI Academy (AIA-14).
          My scope was retrieval accuracy and evaluation.
        </p>
        <p>
          Vietnamese users commonly query without diacritics, so I shipped diacritic folding with bigram indexing.
          On a 5-question no-diacritic band, a reconstructed vanilla BM25 baseline returned nothing for 2 of the 5,
          and one further question moved from rank 4 to rank 1. One of the misses had 0.75 Jaccard token overlap with
          the correct article&apos;s title, so the failure was diacritics, not lexical overlap.
        </p>
        <p>
          An inherited cosine-similarity threshold rejected 0 of 10 off-topic queries. I replaced it with an absolute
          BM25 relevance floor derived from the corpus&apos;s measured score distribution, which rejected 8 of 10
          with no loss on in-scope queries.
        </p>
        <p>
          I reproduced and documented a cross-request defect in an LLM gateway that returned other requests&apos;
          responses: 15 of 16 replies were wrong at 12,000-character prompts, across processes sharing an API key.
          The mitigation was a token-plausibility check, a retry at an alternate prompt width, and an explicit
          warning to the user on suspect replies.
        </p>
        <p>
          The evaluation harness runs four interchangeable retrieval backends over a 287-article corpus and a
          28-question set I wrote. Then I audited the harness itself: its topic-level regex ground truth gave a
          random retriever roughly 26% Hit@5, so it measured topic match, not document match. I re-scoped the
          reported results to what the measurement supported, and committed the harness and the audit script so the
          numbers are reproducible.
        </p>
      </>
    ),
  },
  {
    // From the repo's README on main; the rule count is the modules in src/keyline/rules.
    slug: "keyline",
    number: 6,
    title: "keyline",
    coords: HCMC,
    signal: { state: "idle", label: "Pre-alpha" },
    summary: "Deterministic design checks and a render loop for AI-generated PowerPoint decks.",
    tags: ["Python", "lxml", "Pillow"],
    legend: [
      { label: "Kind", value: "Command-line tool", symbol: "point" },
      { label: "Stack", value: "Python 3.11, lxml, Pillow", symbol: "contour" },
      { label: "Status", value: "Pre-alpha", symbol: "route" },
      { label: "Repo", value: <TextLink href={KEYLINE}>tyler-void/keyline</TextLink>, symbol: "block" },
    ],
    timecode: "00:00:00:11",
    body: (
      <>
        <p>keyline is a set of deterministic design checks, and a render loop, for AI-generated PowerPoint decks.</p>
        <p>
          AI agents can already produce <code className={INLINE_CODE}>.pptx</code> files, and many skills tell them
          in prose which tells to avoid. None of them check. In testing, a rendering tool&apos;s own issue report
          found zero problems on a deck with 37–42% of its content slides left empty.
        </p>
        <p>
          keyline turns that prose into rules: stable IDs, fixtures, and a gate an agent has to pass before it hands
          over a deck. <code className={INLINE_CODE}>keyline lint</code> reads the file directly and needs no
          network, no model calls and no renderer. Findings go to stdout as JSON; exit code 0 is clean, 2 is warnings
          or errors, 1 is a deck that could not be scanned.
        </p>
        <p>
          11 rules so far, among them box overlap, text contrast, dead bands, content off the slide and a title that
          does not dominate. <code className={INLINE_CODE}>keyline render</code> writes one PNG per slide plus a
          contact sheet.
        </p>
        <p>
          It is pre-alpha: thresholds are uncalibrated, rule IDs may still change before 0.1.0, and nothing is
          published to PyPI.
        </p>
      </>
    ),
  },
  {
    // From the repo's README on main.
    slug: "truetake",
    number: 7,
    title: "truetake",
    coords: HCMC,
    signal: { state: "idle", label: "Building" },
    summary: "Real agent takes, turned into honest demo videos: every take kept, the agent's words verbatim, code checked against git.",
    tags: ["Python", "Claude Code", "asciicast", "Kokoro"],
    legend: [
      { label: "Kind", value: "Command-line tool, Claude Code plugin", symbol: "point" },
      { label: "Stack", value: "Python · asciicast, agg · Kokoro for narration", symbol: "contour" },
      { label: "Status", value: "Building", symbol: "route" },
      { label: "Repo", value: <TextLink href={TRUETAKE}>tyler-void/truetake</TextLink>, symbol: "block" },
    ],
    timecode: "00:00:00:10",
    body: (
      <>
        <p>
          truetake records fresh takes of a coding agent (Claude Code headless first), keeps every take as evidence,
          and builds a narrated demo video from them.
        </p>
        <p>
          A demo video of an agent says: this is what it did when we asked. truetake is built so that sentence stays
          true. The prompt goes in exactly as written. Several takes are recorded and all of them kept. The words on
          screen are the agent&apos;s own. The code on a card is checked against{" "}
          <code className={INLINE_CODE}>git show</code>. A report lists every take, every choice and every check.
        </p>
        <p>
          One <code className={INLINE_CODE}>truetake.yaml</code> drives it: record takes with{" "}
          <code className={INLINE_CODE}>claude -p</code> in a sandbox, select one with a reason the report quotes,
          render it to video with a code card and step captions, narrate it locally, assemble the segments onto one
          continuous audio track.
        </p>
        <p>
          <code className={INLINE_CODE}>truetake check</code> is a privacy gate over everything shown or spoken, with
          sampled frames, contact sheets, and card-cover and audio checks.
        </p>
        <p>
          The repo carries a worked example: an explainer of a detection-and-tracking paper, module by module, with
          nothing trained and every substitute named on screen.
        </p>
      </>
    ),
  },
  {
    // From the repo's README on main.
    slug: "kinda-frame",
    number: 8,
    title: "kinda-frame",
    coords: HCMC,
    signal: { state: "idle", label: "In use" },
    summary:
      "Turns a jailbroken Kindle Paperwhite 4 into a picture frame that is still a reader: a fresh frame on every sleep, rendered by a small server at home.",
    tags: ["Lua", "KOReader", "FastAPI", "Docker"],
    legend: [
      { label: "Kind", value: "E-ink picture frame", symbol: "point" },
      { label: "Stack", value: "Lua, KOReader plugin · Python, FastAPI, Docker", symbol: "contour" },
      { label: "Status", value: "In use", symbol: "route" },
      { label: "Repo", value: <TextLink href={KINDA_FRAME}>tyler-void/kinda-frame</TextLink>, symbol: "block" },
    ],
    timecode: "00:01:00:00",
    body: (
      <>
        <p>
          kinda-frame turns a jailbroken Kindle Paperwhite 4 into a picture frame that is still a reader. Every time
          it goes to sleep from KOReader, the sleep screen shows a fresh frame rendered by a small server on the home
          network: generative art, photos, or a daily dashboard.
        </p>
        <p>
          The KOReader plugin shows the last frame immediately when the device goes to sleep. Then it brings Wi-Fi up
          quietly, downloads a new frame in a child process, checks it, and swaps it into the sleep screen before the
          Kindle suspends, a window of about 60 seconds. Waking up mid-fetch cancels everything. Wi-Fi is always left
          as it was found.
        </p>
        <p>
          The server is a FastAPI renderer in Docker. It serves 16-grey PNGs at the exact screen size, in portrait or
          landscape: four generative-art generators (topographic contours, flow fields, strange attractors,
          ridgelines), photos from a folder, fitted and dithered, or a daily board with weather, calendars and the
          Kindle&apos;s battery, rendered by headless Chromium.
        </p>
        <p>51 tests cover the plugin, against a stubbed KOReader. 112 cover the server.</p>
        <p>
          It is meant for a home LAN: plain HTTP, no authentication. Not affiliated with Amazon or KOReader.
        </p>
      </>
    ),
  },
  {
    // From the repo's README on main; the browser build is published from the repo to GitHub Pages.
    slug: "cellar",
    number: 9,
    title: "cellar",
    coords: HCMC,
    signal: { state: "live", label: "Playable" },
    summary:
      "A first-person block world drawn as text in the terminal, written in Go: a per-pixel raycaster with sun shadows and ambient occlusion. It also plays in the browser.",
    tags: ["Go", "tcell", "WebAssembly", "Raycasting"],
    legend: [
      { label: "Kind", value: "Terminal game, browser build", symbol: "point" },
      { label: "Stack", value: "Go, tcell · WebAssembly", symbol: "contour" },
      { label: "Status", value: "Playable", symbol: "route" },
      { label: "Repo", value: <TextLink href={CELLAR}>tyler-void/cellar</TextLink>, symbol: "block" },
    ],
    timecode: "00:00:01:00",
    embed: {
      src: "https://tyler-void.github.io/cellar/",
      title: "cellar, playable in the browser",
      caption: (
        <>
          Click to load (about 1 MB). Arrows look, WASD move, Space jumps, F breaks, R places, Esc gives the
          keyboard back. On a phone, a recording plays instead.
        </>
      ),
    },
    body: (
      <>
        <p>
          cellar is a first-person block world drawn in the terminal: no engine, no graphics library, one
          dependency (tcell) for terminal input and output. You walk, dig, build and fly.
        </p>
        <p>
          Every pixel casts one ray through the voxel grid, an Amanatides &amp; Woo DDA. Each hit gets one hard
          shadow ray toward the sun and voxel ambient occlusion in the corners. Nothing is sampled at random, so the
          picture never flickers.
        </p>
        <p>
          It draws in text. A half-block cell holds two pixels; in kitty 0.40.0 or newer it switches to Unicode 16
          octants, 2×4 pixels per cell in two colours: four times the pixels, still text. A full-screen kitty on a
          3440×1440 display is 430×90 cells, 860×360 pixels, and a turning frame takes 12.3 ms on an i7-11800H.
        </p>
        <p>
          It writes its own terminal output: one buffer and one write per frame, only the cells that changed. One
          test fails if a frame allocates any heap memory; another replays the bytes through a strict decoder and
          checks the picture.
        </p>
        <p>
          The game here is the same Go program compiled to WebAssembly, drawn on a canvas at 120×40 cells. It takes
          the keyboard only while it has focus, and pauses when it loses it or scrolls out of view.
        </p>
        <p>
          Built spec-first with Claude Code: I set the design and approve each phase, and every number in the
          README comes from a benchmark in the repo.
        </p>
      </>
    ),
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
