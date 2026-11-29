import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Headline from "@/components/ui/Headline";
import Reveal from "@/components/motion/Reveal";
import Cutout from "@/components/ui/Cutout";
import Draft from "@/components/ui/Draft";
import FlipCard from "@/components/ui/FlipCard";
import Stacked from "@/components/ui/Stacked";
import HorizontalGallery from "@/components/sections/HorizontalGallery";
import { history, timeline, mission, cyn, scomDefinition, rizal } from "@/content/dna";
import { accentBg, accentHex } from "@/lib/accent";

export const metadata: Metadata = { title: "Our DNA", description: "The history, mission, vision and values of JIL, CYN and SCOM." };

const colors = ["#70FF00", "#F00BFC", "#EE4714", "#F7EB00", "#3B4BFF"];

export default function DnaPage() {
  return (
    <>
      <PageHero
        index="01 / Our DNA"
        accent="green"
        source="History / DNA, MVV"
        title="Born on a campus"
        intro="Jesus Is Lord Church began in a classroom. SCOM carries that same DNA into every school it enters."
      />

      {/* HISTORY */}
      <section id="history" className="wrap grid gap-14 py-24 lg:grid-cols-[1fr_1.1fr] lg:py-32">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Headline kicker="History" size="md" scribble="var(--blue)" seed={12}>
            Five minutes before class
          </Headline>
          <Cutout src="/images/field-gathering.webp" alt="Students gathered on a school field" color="var(--green)" seed={14} className="mt-10 aspect-[16/7] w-full" />
        </div>
        <Reveal stagger={0.12} className="space-y-7 text-lg leading-relaxed text-paper/85 md:text-xl">
          {history.paragraphs.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
          <div className="border-l-4 border-yellow pl-5">
            <Draft owner={history.owner} inline />
            <p className="mt-3 text-paper/70">{history.unfinished}</p>
            <p className="label mt-2 text-yellow">This paragraph is unfinished in the source manual.</p>
          </div>
        </Reveal>
      </section>

      {/* TIMELINE */}
      <section aria-label="Timeline" className="md:flex md:h-svh md:flex-col md:justify-center">
        <div className="wrap mb-10">
          <Headline kicker="Timeline" size="md">From 15 students to 70+ nations</Headline>
        </div>
        <HorizontalGallery>
          {timeline.map((t, i) => (
            <article key={t.title} className={`relative flex h-[min(56svh,460px)] w-[78vw] shrink-0 flex-col justify-between p-7 sm:w-[46vw] md:w-[30vw] ${accentBg[t.accent]}`}>
              <span className="label">{String(i + 1).padStart(2, "0")} / {String(timeline.length).padStart(2, "0")}</span>
              <div>
                <p className="display text-[clamp(3rem,6vw,5.5rem)]">{t.year}</p>
                <h3 className="display mt-4 text-3xl">{t.title}</h3>
                <p className="mt-3 opacity-85">{t.body}</p>
              </div>
            </article>
          ))}
        </HorizontalGallery>
      </section>

      {/* MVV */}
      <section id="mvv" className="py-24 md:py-32">
        <div className="wrap">
          <Headline kicker="The JIL Mission, Vision & Core Values" size="lg" scribble="var(--pink)" seed={2}>
            The heart of every JIL member
          </Headline>
          <p className="mt-8 max-w-2xl text-xl text-paper/80">{mission.intro}</p>
        </div>
        <div className="wrap mt-14 grid gap-4 md:grid-cols-2">
          <Reveal className="bg-pink p-8 text-ink md:p-12">
            <p className="label">Our Mission</p>
            <p className="mt-6 text-2xl font-medium leading-snug md:text-3xl">{mission.mission}</p>
          </Reveal>
          <Reveal delay={0.1} className="bg-blue p-8 md:p-12">
            <p className="label">Our Vision</p>
            <p className="mt-6 text-2xl font-medium leading-snug md:text-3xl">{mission.vision}</p>
          </Reveal>
        </div>
        <div className="wrap mt-20">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h3 className="display text-5xl md:text-7xl">PLIFE</h3>
            <p className="label text-paper/60"><span className="sm:hidden">Our core values</span><span className="max-sm:hidden">Our core values · tap or hover a card</span></p>
          </div>
          <Reveal stagger={0.08} className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-3 sm:[&>button]:w-[calc((100%-1.5rem)/3)] lg:grid lg:grid-cols-5 lg:[&>button]:w-auto">
            {mission.plife.map((v, i) => (
              <FlipCard key={v.letter + i} letter={v.letter} word={v.word} color={colors[i]} ink={i !== 4} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* CYN */}
      <section id="cyn" className="relative overflow-hidden bg-orange text-ink">
        <Stacked word="CYN" rows={5} className="absolute -right-8 top-0 text-[26vw] text-ink/10" />
        <div className="wrap relative grid gap-12 py-24 md:py-32 lg:grid-cols-2">
          <div>
            <Headline kicker="Christian Youth for the Nations" size="md">
              Dynamic. Different. Daring.
            </Headline>
            <p className="mt-8 text-lg leading-relaxed">{cyn.intro}</p>
          </div>
          <Reveal stagger={0.1} className="space-y-4 self-end">
            <div className="bg-ink p-7 text-paper">
              <p className="label text-orange">Mission</p>
              <p className="mt-3 text-xl">{cyn.mission}</p>
            </div>
            <div className="bg-ink p-7 text-paper">
              <p className="label text-orange">Vision</p>
              <p className="mt-3 text-xl">{cyn.vision}</p>
            </div>
          </Reveal>
        </div>
        <div className="wrap relative pb-24">
          <div className="mb-8 flex items-end justify-between gap-6">
            <h3 className="display text-5xl md:text-7xl">YOUTH</h3>
            <p className="label">Our values</p>
          </div>
          <Reveal stagger={0.08} className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-3 sm:[&>button]:w-[calc((100%-1.5rem)/3)] lg:grid lg:grid-cols-5 lg:[&>button]:w-auto">
            {cyn.youth.map((v, i) => (
              <FlipCard key={v.letter} letter={v.letter} word={v.word} color={[colors[4], colors[1], colors[0], colors[3], colors[4]][i]} ink={i !== 0 && i !== 4} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* HANDSHAKE + SCOM */}
      <section className="wrap grid gap-14 py-24 md:py-32 lg:grid-cols-2">
        <Reveal className="relative self-start border-2 border-yellow p-8 md:p-12">
          <p className="label text-yellow">The CYN Handshake</p>
          <p className="display mt-6 text-4xl leading-[0.95] md:text-5xl">An unbreakable bond</p>
          <p className="mt-6 text-xl text-paper/85">{cyn.handshake}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["Unity", "Brotherly love", "Strength", "Prayer"].map((w, i) => (
              <span key={w} className="label px-3 py-1.5 text-ink" style={{ background: colors[i] }}>{w}</span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="label text-green">School Outreach Ministries (SCOM)</p>
          <p className="display mt-6 text-4xl leading-[0.95] md:text-5xl">Transforming lives. Transforming campuses. Transforming nations.</p>
          <p className="mt-6 text-lg text-paper/80">{scomDefinition}</p>
          <figure className="mt-10 bg-paper p-6 text-ink">
            <blockquote className="display text-3xl leading-[0.95]">“{rizal.quote}”</blockquote>
            <figcaption className="label mt-3">{rizal.translation} — {rizal.by}</figcaption>
          </figure>
        </Reveal>
      </section>
      <div className="h-2 w-full" style={{ background: `linear-gradient(90deg, ${Object.values(accentHex).join(",")})` }} aria-hidden="true" />
    </>
  );
}
