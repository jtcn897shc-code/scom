import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/layout/PageHero";
import Headline from "@/components/ui/Headline";
import Reveal from "@/components/motion/Reveal";
import Marquee from "@/components/motion/Marquee";
import { manualMeta, speeches, credits } from "@/content/about";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "About this Manual", description: "Dedication, personalized speeches and the team behind the SCOM International Manual." };

const swatches = [
  { name: "Bright Green", hex: "#70FF00", ink: true },
  { name: "Bold Pink", hex: "#F00BFC", ink: true },
  { name: "Vibrant Orange", hex: "#EE4714", ink: true },
  { name: "Vivid Yellow", hex: "#F7EB00", ink: true },
  { name: "Cobalt Blue", hex: "#3B4BFF", ink: false },
  { name: "Jet Black", hex: "#020202", ink: false },
];

export default function AboutPage() {
  return (
    <>
      <PageHero index="10 / About" accent="blue" source="Cover, Opening Remarks, Personalized Speeches, Special Thanks" title="A living manual" intro={`The ${manualMeta.title}, rebuilt as a website so it never goes out of date. Prepared by the ${manualMeta.preparedBy}.`} />

      <section className="wrap py-20 md:py-28">
        <Headline kicker="Opening remarks & personalized speeches" size="md">A word from our leaders</Headline>
        <Reveal stagger={0.1} className="mt-12 grid gap-4 md:grid-cols-2">
          {speeches.map((s) => (
            <div key={s.from} className="flex min-h-64 flex-col justify-between border-2 border-dashed border-paper/30 p-8">
              <span className="label w-fit bg-yellow px-1.5 py-0.5 text-ink">{s.status}</span>
              <div>
                <p className="display text-4xl">{s.from}</p>
                <p className="label mt-3 text-paper/60">Coordinated by {s.owner}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      <section className="bg-paper py-20 text-ink md:py-28">
        <div className="wrap">
          <Headline kicker="Brand" size="md">One identity</Headline>
          <p className="mt-6 max-w-2xl text-lg">{site.purpose}</p>
          <Reveal stagger={0.05} className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {swatches.map((s) => (
              <div key={s.name} className={`flex aspect-square flex-col justify-end p-4 ${s.ink ? "text-ink" : "text-paper"}`} style={{ background: s.hex }}>
                <p className="label">{s.name}</p>
                <p className="label opacity-70">{s.hex}</p>
              </div>
            ))}
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="border-2 border-ink p-6">
              <p className="display text-6xl normal-case">Aa</p>
              <p className="label mt-2">General Sans · headlines</p>
            </div>
            <div className="border-2 border-ink p-6">
              <p className="font-mono text-6xl">Aa</p>
              <p className="label mt-2">Favorit Mono · body (Geist Mono stand-in until licensed)</p>
            </div>
          </div>
        </div>
      </section>

      <Marquee speed={45} className="border-y border-paper/10 py-4">
        {credits.map((c) => (
          <span key={c.name} className="display px-6 text-4xl md:text-6xl">
            {c.name} <span className="text-pink">✶</span>
          </span>
        ))}
      </Marquee>

      <section className="wrap py-20 md:py-28">
        <Headline kicker="Back page / special thanks" size="md" scribble="var(--green)" seed={81}>BC SCOM Core Team</Headline>
        <Reveal stagger={0.04} as="ul" className="mt-12 grid gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {credits.map((c) => (
            <li key={c.name} className="bg-ink p-5">
              <p className="text-lg font-semibold">{c.name}</p>
              <p className="label text-paper/60">{c.role ?? "Core Team"}</p>
            </li>
          ))}
        </Reveal>
        <div className="mt-12 flex flex-wrap items-center gap-6">
          <Image src="/images/logos.png" alt="CYN and JIL logos" width={220} height={92} className="h-auto w-48" />
          <p className="label text-paper/60">To be approved by {manualMeta.approval} · Project Manager {manualMeta.projectManager} · Project Coordinator {manualMeta.coordinator}</p>
        </div>
      </section>
    </>
  );
}
