import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Headline from "@/components/ui/Headline";
import Reveal from "@/components/motion/Reveal";
import Draft from "@/components/ui/Draft";
import Marquee from "@/components/motion/Marquee";
import GamesLibrary from "@/components/sections/GamesLibrary";
import TopicsGrid from "@/components/sections/TopicsGrid";
import { gamesRules } from "@/content/games";
import { exhorterEssentials, topicsOwner } from "@/content/topics";

export const metadata: Metadata = { title: "SCOM Resources", description: "Games library, exhortation topics with Bible verses, and exhorter essentials." };

const jump = [
  { href: "#games", label: "Games library" },
  { href: "#topics", label: "Exhortation topics" },
  { href: "#essentials", label: "Exhorter essentials" },
];

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        index="04 / Resources"
        accent="yellow"
        source="SCOM Games, Exhortation Topics"
        title="Your SCOM toolkit"
        intro="Games that connect to the Word, topics with verses ready to preach, and the prayers every exhorter should know by heart."
      >
        <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-2">
          {jump.map((j) => (
            <a key={j.href} href={j.href} className="label border-2 border-paper/40 px-4 py-2 transition-colors hover:border-yellow hover:bg-yellow hover:text-ink">
              {j.label} ↓
            </a>
          ))}
        </nav>
      </PageHero>

      {/* GAMES */}
      <section id="games" className="wrap scroll-mt-24 py-20 md:py-28">
        <div className="mb-12 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <Headline kicker="SCOM games" size="lg" scribble="var(--pink)" seed={41}>
            Games library
          </Headline>
          <div>
            <ul className="space-y-2 text-lg text-paper/85">
              {gamesRules.map((r) => (
                <li key={r} className="flex gap-3"><span className="text-yellow">→</span>{r}</li>
              ))}
            </ul>
            <div className="mt-4"><Draft owner="Kemuel Balolong & Brandon Colico" inline /></div>
          </div>
        </div>
        <GamesLibrary />
      </section>

      <Marquee speed={35} reverse className="border-y border-paper/10 bg-green py-3 text-ink">
        {["Prayer", "Family", "Purpose", "Friendships", "Salvation", "Leadership", "Healing", "Victorious Life"].map((w) => (
          <span key={w} className="display px-6 text-5xl md:text-7xl">{w} ✶</span>
        ))}
      </Marquee>

      {/* TOPICS */}
      <section id="topics" className="wrap scroll-mt-24 py-20 md:py-28">
        <div className="mb-12 grid gap-8 lg:grid-cols-2 lg:items-end">
          <Headline kicker="Exhortation topics with Bible verses" size="lg">
            Preach it
          </Headline>
          <div>
            <p className="text-lg text-paper/80">All BC SCOM Belt Heads are to hand in at least 10 topics with related Bible verses in these categories. The verses and talk ideas below are starters.</p>
            <div className="mt-4"><Draft owner={topicsOwner} inline /></div>
          </div>
        </div>
        <TopicsGrid />
      </section>

      {/* ESSENTIALS */}
      <section id="essentials" className="scroll-mt-24 bg-pink py-20 text-ink md:py-28">
        <div className="wrap">
          <Headline kicker="All exhorters should know how to" size="lg">
            Exhorter essentials
          </Headline>
          <div className="mt-4"><Draft owner={topicsOwner} inline /></div>
          <Reveal stagger={0.1} className="mt-12 grid gap-4 lg:grid-cols-3">
            {exhorterEssentials.map((e, i) => (
              <article key={e.title} className="flex flex-col bg-ink p-7 text-paper md:p-8">
                <span className="display text-6xl text-pink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-5 text-3xl">{e.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-paper/85">{e.body}</p>
                <p className="label mt-6 text-yellow">{e.verse}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
