import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import Headline from "@/components/ui/Headline";
import Reveal from "@/components/motion/Reveal";
import ProgramClock from "@/components/sections/ProgramClock";
import Cutout from "@/components/ui/Cutout";
import { programNotes } from "@/content/program";

export const metadata: Metadata = { title: "The 30-Minute Program", description: "The flow of every SCOM gathering, minute by minute." };

export default function ProgramPage() {
  return (
    <>
      <PageHero
        index="03 / The Program"
        accent="orange"
        source="SCOM Program"
        title="Thirty minutes. Five moves."
        intro="Every SCOM follows the same simple flow, so any team in any country can run it. Hover the clock or run a practice SCOM."
      />

      <section className="wrap py-20 md:py-28">
        <ProgramClock />
      </section>

      <section className="wrap grid gap-6 pb-24 md:grid-cols-2">
        <Reveal className="bg-pink p-8 text-ink md:p-10">
          <p className="label">Before you start</p>
          <p className="display mt-5 text-4xl leading-[0.95] md:text-5xl">Pray first</p>
          <p className="mt-4 text-lg">{programNotes[0]}</p>
        </Reveal>
        <Reveal delay={0.1} className="bg-blue p-8 md:p-10">
          <p className="label">As you grow</p>
          <p className="display mt-5 text-4xl leading-[0.95] md:text-5xl">Add worship</p>
          <p className="mt-4 text-lg">{programNotes[1]}</p>
        </Reveal>
      </section>

      <section className="wrap grid items-center gap-12 py-16 lg:grid-cols-2">
        <Cutout src="/images/circle-room.webp" alt="Students playing a game in a circle" color="var(--orange)" seed={23} className="aspect-[16/10] w-full" />
        <div>
          <Headline kicker="Games that point to the Word" size="md">Play with purpose</Headline>
          <p className="mt-6 text-lg text-paper/80">Choose games that highlight and connect to the Word of God. If the host isn&apos;t the exhorter, give them the topic in advance.</p>
          <Link href="/resources#games" className="label mt-8 inline-block bg-yellow px-5 py-3 text-ink transition-transform hover:-translate-y-0.5">Open the games library →</Link>
        </div>
      </section>
    </>
  );
}
