import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Headline from "@/components/ui/Headline";
import Reveal from "@/components/motion/Reveal";
import Draft from "@/components/ui/Draft";
import PrintButton from "@/components/ui/PrintButton";
import Cutout from "@/components/ui/Cutout";
import LaunchStepper from "@/components/sections/LaunchStepper";
import { launchSteps, strategies, launchOwner } from "@/content/launch";
import { accentHex } from "@/lib/accent";

export const metadata: Metadata = { title: "Start a SCOM", description: "The six-step SCOM launching process, from spiritual mapping to your first gathering." };

export default function LaunchPage() {
  return (
    <>
      <PageHero
        index="02 / Start a SCOM"
        accent="pink"
        source="SCOM Launching Process, SCOM Strategies"
        title="From prayer to first gathering"
        intro="Six steps every church plant follows to open a SCOM on a new campus. Click through each one."
      />

      <section className="wrap py-20 md:py-28">
        <LaunchStepper />
      </section>

      {/* STRATEGIES */}
      <section id="strategies" className="relative overflow-hidden bg-yellow text-ink">
        <div className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Headline kicker="SCOM strategic approaches (retention)" size="md">
              Keep it going
            </Headline>
            <ul className="mt-6 space-y-1">
              {strategies.prompts.map((p) => (
                <li key={p} className="label">→ {p}</li>
              ))}
            </ul>
            <div className="mt-6"><Draft owner={strategies.owner} inline /></div>
            <Cutout src="/images/joint-room.webp" alt="Students at a joint SCOM gathering" color="var(--ink)" seed={19} className="mt-10 hidden aspect-[16/9] w-full lg:block" />
          </div>
          <Reveal stagger={0.08} className="grid gap-4 sm:grid-cols-2">
            {strategies.items.map((s, i) => (
              <div key={s.title} className="group border-2 border-ink p-6 transition-colors hover:bg-ink hover:text-paper">
                <span className="display text-5xl transition-colors" style={{ WebkitTextStroke: "2px currentColor", color: "transparent" }}>{String(i + 1).padStart(2, "0")}</span>
                <p className="display mt-4 text-3xl">{s.title}</p>
                <p className="mt-2 opacity-80">{s.body}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CHECKLIST */}
      <section className="wrap print-plain py-24 md:py-32">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <Headline kicker="Printable" size="md">Launch checklist</Headline>
          <PrintButton />
        </div>
        <ol className="grid gap-px bg-paper/15 md:grid-cols-2">
          {launchSteps.map((s) => (
            <li key={s.n} className="flex gap-5 bg-ink p-6">
              <span className="mt-1 size-6 shrink-0 border-2" style={{ borderColor: accentHex[s.accent] }} aria-hidden="true" />
              <div>
                <p className="label text-paper/60">Step {s.n}</p>
                <p className="text-xl font-semibold">{s.title}</p>
                <ul className="mt-2 space-y-1 text-paper/75">
                  {s.points.map((p) => (
                    <li key={p}>· {p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <p className="label mt-6 text-paper/50">Owners: {launchOwner}</p>
      </section>
    </>
  );
}
