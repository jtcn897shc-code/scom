import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Headline from "@/components/ui/Headline";
import Reveal from "@/components/motion/Reveal";
import Draft from "@/components/ui/Draft";
import { reporting } from "@/content/about";

export const metadata: Metadata = { title: "Reporting & Budget", description: "How to report a SCOM and request a budget through your local MIS." };

export default function ReportingPage() {
  return (
    <>
      <PageHero index="09 / Reporting" accent="yellow" source="SCOM Reporting & Budgeting" title="Report it. Fund it." intro="Faithful reporting helps your local church see the harvest and resource it well." />
      <section className="wrap py-20 md:py-28">
        <Draft owner={reporting.owner} inline />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {[
            { title: "Reporting a SCOM", items: reporting.report, cls: "bg-blue" },
            { title: "Requesting a budget", items: reporting.budget, cls: "bg-yellow text-ink" },
          ].map((b) => (
            <Reveal key={b.title} className={`p-8 md:p-12 ${b.cls}`}>
              <Headline as="h2" size="md">{b.title}</Headline>
              <ol className="mt-8 space-y-5">
                {b.items.map((it, i) => (
                  <li key={it} className="grid grid-cols-[auto_1fr] gap-4 text-lg">
                    <span className="display text-4xl leading-none">{i + 1}</span>
                    {it}
                  </li>
                ))}
              </ol>
            </Reveal>
          ))}
        </div>
        <p className="label mt-8 text-paper/60">All reporting goes through your local church MIS.</p>
      </section>
    </>
  );
}
