import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Headline from "@/components/ui/Headline";
import Reveal from "@/components/motion/Reveal";
import Draft from "@/components/ui/Draft";
import Cutout from "@/components/ui/Cutout";
import RegionsExplorer from "@/components/sections/RegionsExplorer";
import { majorEvents, submissionGuide, testimoniesOwner } from "@/content/testimonies";

export const metadata: Metadata = { title: "Testimonies", description: "SCOM international testimonies, regions and major events." };

const eventColors = ["bg-green text-ink", "bg-pink text-ink", "bg-orange text-ink", "bg-yellow text-ink"];

export default function TestimoniesPage() {
  return (
    <>
      <PageHero
        index="06 / Testimonies"
        accent="green"
        source="SCOM International Testimonies & Major Events"
        title="What God is doing"
        intro="Stories from campuses around the world. Spin the globe to meet each region."
      />

      <section id="regions" className="wrap scroll-mt-24 py-20 md:py-28">
        <RegionsExplorer />
      </section>

      <section id="events" className="wrap scroll-mt-24 py-16 md:py-24">
        <Headline kicker="Major events" size="lg" scribble="var(--orange)" seed={61}>
          Big moments
        </Headline>
        <Reveal stagger={0.08} className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {majorEvents.map((e, i) => (
            <article key={e.name} className={`flex min-h-72 flex-col justify-between p-6 ${eventColors[i]}`}>
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="display text-4xl">{e.name}</h3>
                <p className="mt-3 opacity-85">{e.body}</p>
              </div>
            </article>
          ))}
        </Reveal>
        <div className="mt-4"><Draft owner={testimoniesOwner} inline /></div>
      </section>

      <section className="wrap grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
        <Cutout src="/images/joint-room.webp" alt="Students worshipping together" color="var(--pink)" seed={37} className="aspect-[16/9] w-full" />
        <div className="border-2 border-paper/20 p-8 md:p-10">
          <p className="label text-green">Share your story</p>
          <p className="display mt-4 text-5xl leading-[0.95]">Got a testimony?</p>
          <p className="mt-4 text-lg text-paper/80">Send it to your regional coordinator. {submissionGuide.max}, covering:</p>
          <ol className="mt-5 space-y-2">
            {submissionGuide.include.map((s, i) => (
              <li key={s} className="flex items-center gap-3 text-lg">
                <span className="label grid size-7 place-items-center bg-green text-ink">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
