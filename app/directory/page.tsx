import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Headline from "@/components/ui/Headline";
import Reveal from "@/components/motion/Reveal";
import QR from "@/components/ui/QR";
import { site } from "@/content/site";
import { regions } from "@/content/testimonies";
import { accentBg } from "@/lib/accent";

export const metadata: Metadata = { title: "SCOM Directory", description: "The live International SCOM Directory." };

export default function DirectoryPage() {
  return (
    <>
      <PageHero
        index="08 / Directory"
        accent="orange"
        source="Existing International SCOMs"
        title="Find a SCOM"
        intro="The list of active SCOMs changes every term, so it lives in one shared directory instead of a printed page."
      />
      <section className="wrap grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Headline kicker="Always up to date" size="lg" scribble="var(--blue)" seed={71}>
            The live directory
          </Headline>
          <p className="mt-6 max-w-xl text-lg text-paper/80">Open the International SCOM Directory to see every active SCOM, its school and its contact. Church plants: add your SCOM as soon as it launches.</p>
          <a href={site.directoryUrl} target="_blank" rel="noopener noreferrer" className="label mt-8 inline-block bg-orange px-6 py-4 text-ink transition-transform hover:-translate-y-0.5">
            Open the directory ↗
          </a>
        </div>
        <Reveal className="justify-self-start bg-paper p-6 shadow-[10px_10px_0_var(--orange)] lg:justify-self-end">
          <QR value={site.directoryUrl} />
          <p className="label mt-3 text-center text-ink">Scan for the live list</p>
        </Reveal>
      </section>
      <section className="wrap pb-16">
        <p className="label mb-4 text-paper/60">Regional coordinators</p>
        <Reveal stagger={0.05} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((r) => (
            <div key={r.id} className="flex items-center justify-between gap-4 border-2 border-paper/15 p-5">
              <div>
                <p className="text-xl font-semibold">{r.name}</p>
                <p className="text-paper/70">{r.coordinator ?? "To be confirmed"}</p>
              </div>
              <span className={`size-4 shrink-0 ${accentBg[r.accent].split(" ")[0]}`} aria-hidden="true" />
            </div>
          ))}
        </Reveal>
      </section>
    </>
  );
}
