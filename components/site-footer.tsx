import { Contact, Divider, Signature } from "@/components/neo-noir";
import { ME, WRAP } from "@/lib/site";

/* The closing line: the page's one flourish, contact, the sign-off. */
export function SiteFooter({ end }: { end: string }) {
  return (
    <>
      <div className={WRAP}>
        <Divider variant="flourish" />
      </div>
      <footer className="bg-ground-sunken">
        <div className={`${WRAP} py-16`}>
          <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-8">
            <p className="lead flex items-center gap-4 text-ink">
              <span>— Tyler</span>
              <Signature vertical={false} size={24} />
            </p>
            <Contact {...ME} />
          </div>
          <p className="coord mt-12 text-ink-faint">{end}</p>
        </div>
      </footer>
    </>
  );
}
