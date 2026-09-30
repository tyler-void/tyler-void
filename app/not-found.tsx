import type { Metadata } from "next";
import { Button, Sheet } from "@/components/neo-noir";
import { SiteMasthead } from "@/components/site-masthead";
import { WRAP } from "@/lib/site";

export const metadata: Metadata = { title: "Off the map" };

export default function NotFound() {
  return (
    <>
      <SiteMasthead />
      <main className={`${WRAP} pt-24 pb-24 max-[719px]:pt-16 max-[719px]:pb-16`}>
        <Sheet as="h1" number={404} title="Off the map" refs={["Sheet 404", "Unsurveyed"]} draw />
        <p className="lead mt-12 text-ink-muted">Nothing surveyed at this address.</p>
        <div className="mt-8">
          <Button variant="primary" href="/">
            Back to sheet 01
          </Button>
        </div>
      </main>
    </>
  );
}
