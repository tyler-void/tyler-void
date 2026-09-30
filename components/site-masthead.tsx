import { Masthead } from "@/components/neo-noir";
import { ThemeCell } from "@/components/theme-cell";
import { ME } from "@/lib/site";

const LINKS = [
  { label: "Work", href: "/#work" },
  { label: "Log", href: "/#log" },
  { label: "Record", href: "/#record" },
] as const;

type Section = (typeof LINKS)[number]["label"];

export function SiteMasthead({ current }: { current?: Section }) {
  return (
    <Masthead sticky {...ME} links={LINKS.map((l) => ({ ...l, current: l.label === current }))}>
      <ThemeCell />
    </Masthead>
  );
}
