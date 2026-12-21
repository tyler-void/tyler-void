import {
  Button,
  Contact,
  Divider,
  Folio,
  Grain,
  Legend,
  Log,
  Sheet,
  Signal,
  Signature,
  Stroke,
  Terrain,
} from "@/components/neo-noir";
import { SiteFooter } from "@/components/site-footer";
import { SiteMasthead } from "@/components/site-masthead";
import { TextLink } from "@/components/text-link";
import { PROJECTS } from "@/lib/projects";
import { GLYPHS, HCMC, INLINE_CODE, LEAD, ME, WRAP } from "@/lib/site";


export default function Home() {
  return (
    <>
      <SiteMasthead current="Work" />

      {/* overflow-x clip: the tear Divider's slipped brush may overshoot the phone gutter */}
      <main className="overflow-x-clip">
        {/* Hero: Sheet 01 of the map */}
        <section className="nn-grainable flex min-h-[70vh] flex-col">
          <Terrain seed="hcmc" />
          <div className="tv-hero__vignette" aria-hidden="true" />
          <Stroke variant="enso" className="tv-hero__enso" />
          <Grain animate />
          <Contact
            {...ME}
            className="absolute top-6 right-8 z-4 max-[719px]:relative max-[719px]:top-auto max-[719px]:right-auto max-[719px]:mx-4 max-[719px]:mt-12 max-[719px]:max-w-[236px]"
          />
          <div className="relative z-3 mt-auto">
            <div className={`${WRAP} pt-40 pb-12`}>
              <div className="pl-6 max-[719px]:pl-0">
                <p className="coord text-ink-muted">{HCMC} · Sheet 01 · Ho Chi Minh City</p>
                <div className="mt-6 flex items-start gap-5">
                  <h1 className="title-xl tv-hero__name text-ink">Tyler</h1>
                  <Signature draw />
                </div>
                <p className="lead mt-6 max-w-(--measure-lead) text-ink-muted">{LEAD}</p>
                <p className="annotation mt-4 text-ink-muted">(code by brain, not by hand)</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5">
                  <Button variant="primary" href="#work" glyph={GLYPHS.next}>
                    Open the map
                  </Button>
                  <Signal state="live">Open to contracts</Signal>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className={`${WRAP} pt-24 max-[719px]:pt-16`}>
          {/* 01 · What I do */}
          <section>
            <Sheet number={1} title="What I do" refs={["Sheet 01", HCMC, "Revised 2026-12"]} draw />
            <Legend
              className="mt-12 max-w-212"
              scale="1:25 000"
              rows={[
                { label: "Pipelines", value: "third-party ad data into Snowflake, close to 3M rows/day", symbol: "route" },
                { label: "Internal tools", value: "an ad-sales avails-forecasting tool, partner APIs on Swagger", symbol: "block" },
                { label: "Testing", value: "a Playwright suite from 10 of 48 to 52 of 52 passing, Claude-driven test generation", symbol: "boundary" },
                { label: "Zero-to-one", value: "NewlySight, computer-vision PoC", symbol: "point" },
                { label: "Terrain", value: "self-hosted homelab behind triple NAT, rollback-guarded changes", symbol: "contour" },
                { label: "Retrieval", value: "Vietnamese RAG, measured, not demoed", symbol: "point" },
              ]}
            />
          </section>

          <Divider />

          {/* 02 · Work */}
          <section id="work">
            <Sheet number={2} title="Work" refs={["Sheet 02", HCMC, "Revised 2026-12"]} />
            <div className="mt-12 flex max-w-212 flex-col gap-6">
              {PROJECTS.map((p) => (
                <Folio
                  key={p.slug}
                  number={p.number}
                  title={p.title}
                  seed={p.slug}
                  href={`/work/${p.slug}`}
                  coords={p.coords}
                  signal={<Signal state={p.signal.state}>{p.signal.label}</Signal>}
                  tags={p.tags}
                >
                  {p.summary}
                </Folio>
              ))}
            </div>
          </section>

          <Divider />

          {/* 03 · Engagements: what the hero's "Open to contracts" means */}
          <section id="engagements">
            <Sheet number={3} title="Engagements" refs={["Sheet 03", HCMC, "UTC+7"]} />
            <Legend
              className="mt-12 max-w-212"
              title="Terms"
              rows={[
                { label: "Scope", value: "Fixed scope, up to 8 weeks, with a defined end date.", symbol: "boundary" },
                { label: "Output", value: "Scoped deliverables, not staff augmentation.", symbol: "block" },
                { label: "Hours", value: "Part-time and remote, from Ho Chi Minh City (UTC+7).", symbol: "point" },
                {
                  label: "Good fits",
                  value:
                    "data pipelines into Snowflake or Postgres, internal tools and APIs, test-automation setup, AI-assisted workflows",
                  symbol: "route",
                },
              ]}
            />
            <Contact email={ME.email} className="mt-8" />
          </section>

          <Divider variant="tear" />

          {/* 04 · Sheet 1970 */}
          <section>
            <Sheet number={4} title="Sheet 1970" refs={["Sheet 04", "0°00′N 0°00′E", "1970-01-01"]} />
            <div className="mt-12 flex max-w-(--measure-prose) flex-col gap-4 text-ink-muted">
              <p>
                Scroll my contribution graph back and you will find me committing <code className={INLINE_CODE}>UNIX</code>{" "}
                in 1970, shipping <code className={INLINE_CODE}>STAR WARS</code> in &apos;77, founding{" "}
                <code className={INLINE_CODE}>GITHUB</code> in &apos;08 and open-sourcing <code className={INLINE_CODE}>CHATGPT</code>{" "}
                in &apos;22. It started as one commit accidentally dated <code className={INLINE_CODE}>1970-01-01</code>. A
                reasonable engineer runs <code className={INLINE_CODE}>git rebase</code>; I wrote{" "}
                <TextLink href="/work/commit-art">commit-art</TextLink> and backfilled half a century.
              </p>
              <p>
                The sheet itself: <TextLink href="https://github.com/tyler-void/contribution-graph">tyler-void/contribution-graph</TextLink>
              </p>
              <p className="annotation">(GIT_AUTHOR_DATE is a suggestion, not a fact)</p>
            </div>
          </section>

          <Divider />

          {/* 05 · The log */}
          <section id="log">
            <Sheet number={5} title="The log" refs={["Sheet 05"]} />
            <Log
              className="mt-12"
              entries={[
                { hash: "54b1038", date: "2026-12", message: "Released kinda-mid 0.1.0: audio meters for Linux and Windows that move with the music.", ref: "HEAD -> main", head: true },
                { hash: "6d8de61", date: "2026-12", message: "Received a second FPT Software commendation for productivity and business results." },
                { hash: "30d8c08", date: "2026-12", message: "Published kinda-smart: a 35B model on a 6 GB laptop GPU, measured." },
                { hash: "78ad52a", date: "2026-12", message: "Took an inventory-forecast pipeline from a data owner's proof of concept to production." },
                { hash: "c4e21b9", date: "2026-11", message: "Owned a research spike for a Google Ad Manager forecast API integration." },
                { hash: "5a7d3f0", date: "2026-11", message: "Built a digital worker for FPT Master the Machine 2026." },
                { hash: "7b41c0e", date: "2026-09", message: "Completed FSoft AI Academy AIA-14. Applied AI & LLM Systems." },
                { hash: "9eb989e", date: "2026-08", message: "Received an FPT Software commendation for productivity and business results." },
                { hash: "a53f9d2", date: "2026-04", message: "Delivered a Vibe Coding workshop on spec-driven development at FPT University." },
                { hash: "e9ea67f", date: "2026-01", message: "Joined FPT Software: advertising data platform for a US client." },
                { hash: "0d8e4b7", date: "2025-08", message: "Built OldVibes, a real-time secondhand marketplace." },
                { hash: "3c1d0a2", date: "2023-12", message: "Co-founded NewlySight. Technical lead." },
              ]}
            />
          </section>

          <Divider />

          {/* 06 · The record */}
          <section id="record">
            <Sheet number={6} title="The record" refs={["Sheet 06"]} />
            <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
              <Legend
                title="Awards"
                rows={[
                  { label: "1st place", value: "FPTU Kattis Coding Contest", symbol: "point" },
                  { label: "2nd place", value: "FPTU Code Arena", symbol: "point" },
                  { label: "3rd place", value: "FPTU AI Hackathon", symbol: "point" },
                  { label: "Outstanding", value: "Student, ×2", symbol: "point" },
                  { label: "Commendation", value: "FPT Software, ×2 (2026)", symbol: "point" },
                ]}
              />
              <Legend
                title="Certifications"
                rows={[
                  { label: "Certified", value: "GitHub Copilot GH-300 · Microsoft", symbol: "point" },
                  { label: "Completed", value: "FSoft AI Academy AIA-14 · Applied AI & LLM Systems", symbol: "point" },
                  { label: "Course", value: "Claude Code in Action · Anthropic Academy", symbol: "point" },
                ]}
              />
            </div>
          </section>
        </div>
      </main>

      <SiteFooter end="End of sheet 01" />
    </>
  );
}
