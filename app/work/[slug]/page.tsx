import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button, Divider, Legend, Sheet } from "@/components/neo-noir";
import { SiteFooter } from "@/components/site-footer";
import { SiteMasthead } from "@/components/site-masthead";
import { PROJECTS, projectBySlug } from "@/lib/projects";
import { WRAP } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projectBySlug(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

const roman = (n: number) => ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"][n - 1] ?? String(n);

export default async function ProjectPage(props: PageProps<"/work/[slug]">) {
  const { slug } = await props.params;
  const project = projectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <SiteMasthead current="Work" />

      <main className={WRAP}>
        <Divider
          variant="letterbox"
          className="tv-letterbox"
          label={`FOLIO ${roman(project.number)} · ${project.title}`}
          timecode={project.timecode}
        />

        <Sheet
          as="h1"
          className="tv-sheet--name"
          number={project.number}
          title={project.title}
          refs={[`Folio ${roman(project.number)}`, project.coords]}
          draw
        />

        <Legend className="mt-12 max-w-212" compact rows={project.legend} />

        {project.embed && (
          <figure className="mt-12 max-w-212">
            {/* Fixed shape so the lazy frame holds its place; the page inside loads nothing until a click. */}
            <iframe
              src={project.embed.src}
              title={project.embed.title}
              loading="lazy"
              allowFullScreen
              className="block aspect-3/2 w-full border border-line-strong bg-ground-sunken"
            />
            <figcaption className="coord mt-3 text-ink-muted">{project.embed.caption}</figcaption>
          </figure>
        )}

        <div className="mt-12 flex max-w-(--measure-prose) flex-col gap-4 text-ink-muted">{project.body}</div>

        <div className="mt-12">
          <Button href="/#work">Back to the map</Button>
        </div>
      </main>

      <SiteFooter end={`End of folio ${roman(project.number)}`} />
    </>
  );
}
