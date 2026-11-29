import Link from "next/link";
import Image from "next/image";
import { LazyField } from "@/components/three/Lazy";
import SplitHeadline from "@/components/motion/SplitHeadline";
import Scribble from "@/components/motion/Scribble";
import Reveal from "@/components/motion/Reveal";
import Marquee from "@/components/motion/Marquee";
import Magnetic from "@/components/motion/Magnetic";
import Tilt from "@/components/motion/Tilt";
import Counter from "@/components/motion/Counter";
import Headline from "@/components/ui/Headline";
import Cutout from "@/components/ui/Cutout";
import Checker from "@/components/ui/Checker";
import Stacked from "@/components/ui/Stacked";
import HorizontalGallery from "@/components/sections/HorizontalGallery";
import { nav, site } from "@/content/site";
import { scomDefinition, rizal } from "@/content/dna";
import { programSegments } from "@/content/program";
import { accentBg, accentHex } from "@/lib/accent";

const posts = [
  { src: "/images/post-john-oliver.webp", alt: "SCOM John Oliver contact person poster" },
  { src: "/images/post-back-to-school.webp", alt: "Back to school, back to mission poster" },
  { src: "/images/post-douglas-recap.webp", alt: "SCOM Douglas recap poster" },
  { src: "/images/post-sfu.webp", alt: "SCOM SFU contact person poster" },
];

const stats = [
  { n: 1978, suffix: "", label: "A Bible study at PUP becomes a church", accent: "green" as const },
  { n: 15, suffix: "", label: "Students in that first study", accent: "pink" as const },
  { n: 70, suffix: "+", label: "Countries where JIL operates today", accent: "yellow" as const },
  { n: 2014, suffix: "", label: "First SCOM outside the Philippines", accent: "blue" as const },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative isolate flex min-h-svh flex-col justify-end overflow-hidden pt-24 pb-10">
        <div className="absolute inset-0 -z-10 bg-ink">
          <LazyField dark={0.52} speed={0.9} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/30" />
        </div>

        <div className="pointer-events-none absolute top-28 right-[var(--gutter)] hidden w-[min(24vw,340px)] rotate-3 lg:block" style={{ animation: "float-y 6s ease-in-out infinite" }}>
          <Cutout src="/images/group-classroom.webp" alt="SCOM students together in a classroom" color="var(--yellow)" seed={11} className="aspect-[4/3]" priority sizes="340px" />
        </div>

        <div className="wrap relative">
          <div className="mb-4 flex items-center gap-3">
            <Image src="/images/logos.png" alt="CYN and JIL logos" width={150} height={62} className="h-auto w-28 md:w-36" priority />
          </div>
          <div className="relative">
            <Scribble color="var(--pink)" seed={21} immediate delay={0.7} strokeWidth={5} className="absolute -left-6 top-1/2 h-[55%] w-[min(70vw,980px)] -translate-y-1/2" />
            <SplitHeadline as="h1" immediate className="display relative text-[clamp(5.5rem,27vw,26rem)] leading-[0.78] tracking-[-0.06em]">
              SCOM
            </SplitHeadline>
          </div>
          <p className="label mt-3 text-base text-paper/85 md:text-lg">school outreach ministry · international manual</p>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <p className="display text-[clamp(1.75rem,4.2vw,3.75rem)] leading-[0.95]">
              <span className="bar bg-green text-ink">Transforming lives.</span>
              <br />
              <span className="bar bg-pink text-ink">Transforming campuses.</span>
              <br />
              <span className="bar bg-blue">Transforming nations.</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <Magnetic>
                <Link href="/launch" className="label inline-block bg-yellow px-6 py-4 text-sm text-ink transition-transform hover:-translate-y-0.5 active:scale-95">
                  Start a SCOM →
                </Link>
              </Magnetic>
              <Magnetic>
                <Link href="/dna" className="label inline-block border-2 border-paper px-6 py-[14px] text-sm transition-colors hover:bg-paper hover:text-ink">
                  Our DNA
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="relative overflow-hidden bg-green text-ink">
        <div className="wrap grid gap-10 py-20 md:grid-cols-[1fr_1.2fr] md:py-32">
          <Headline as="h2" size="lg" kicker="Brand purpose">
            Why we exist
          </Headline>
          <Reveal className="relative">
            <Scribble shape="ellipse" color="var(--blue)" seed={4} strokeWidth={3} className="absolute -top-10 -left-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)]" />
            <p className="mono-copy relative px-4 py-6 text-lg md:px-8 md:text-2xl">{site.purpose}</p>
          </Reveal>
        </div>
        <Checker cols={16} rows={1} colors={["var(--blue)", "transparent"]} className="w-full" />
      </section>

      {/* STATS */}
      <section className="wrap py-24 md:py-32">
        <Reveal stagger={0.1} className="grid grid-cols-2 gap-px bg-paper/15 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="group relative overflow-hidden bg-ink p-6 md:p-8">
              <div className={`absolute inset-0 translate-y-[102%] transition-transform duration-500 ease-out-expo group-hover:translate-y-0 ${accentBg[s.accent].split(" ")[0]}`} aria-hidden="true" />
              <div className={`relative transition-colors duration-500 ${s.accent === "blue" ? "" : "group-hover:text-ink"}`}>
                <Counter to={s.n} suffix={s.suffix} className="display block text-[clamp(3rem,7vw,6.5rem)]" />
                <p className="label mt-3 max-w-[22ch] opacity-80">{s.label}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* WHAT IS SCOM */}
      <section className="relative overflow-hidden">
        <div className="wrap grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-28">
          <div className="relative order-2 lg:order-1">
            <Tilt max={6}>
              <Cutout src="/images/circle-room.webp" alt="Students in a circle at a SCOM gathering" color="var(--pink)" seed={5} className="aspect-[16/10] w-full" />
            </Tilt>
            <Cutout src="/images/cheer-vertical.webp" alt="Students cheering" color="var(--green)" seed={8} className="absolute -right-2 -bottom-16 aspect-[9/16] w-[34%] rotate-6 md:-right-8" sizes="240px" />
          </div>
          <div className="order-1 lg:order-2">
            <Headline kicker="What is SCOM?" scribble="var(--orange)" seed={9} size="lg">
              Faith on campus
            </Headline>
            <Reveal>
              <p className="mt-8 text-xl leading-relaxed text-paper/85">{scomDefinition}</p>
              <figure className="mt-10 border-l-4 border-yellow pl-6">
                <blockquote className="display text-3xl leading-[0.95] md:text-4xl">“{rizal.quote}”</blockquote>
                <figcaption className="label mt-3 text-paper/60">
                  {rizal.translation} — {rizal.by}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee speed={22} className="mt-16 border-y border-paper/10 bg-pink py-3 text-ink">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="display px-5 text-6xl md:text-8xl" style={i % 2 ? { WebkitTextStroke: "2px var(--ink)", color: "transparent" } : undefined}>
            SCOM ✶
          </span>
        ))}
      </Marquee>

      {/* CHAPTERS */}
      <section className="wrap py-24 md:py-36">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Headline kicker="The manual" size="lg">
            Everything you need
          </Headline>
          <p className="max-w-sm text-paper/70">
            No more yearly PDF. This is the living manual: one place for every church plant to start, run and grow a SCOM.
          </p>
        </div>
        <Reveal stagger={0.06} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {nav.map((n, i) => (
            <Tilt key={n.href} max={8}>
              <Link href={n.href} className="group relative flex min-h-64 flex-col justify-between overflow-hidden border-2 border-paper/15 p-6 transition-colors duration-300 hover:border-transparent">
                <span className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-out-expo group-hover:scale-y-100 ${accentBg[n.accent].split(" ")[0]}`} aria-hidden="true" />
                <span className={`relative flex justify-between ${n.accent === "blue" ? "" : "group-hover:text-ink"}`}>
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  <span className="label transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
                <span className={`relative ${n.accent === "blue" ? "" : "group-hover:text-ink"}`}>
                  <span className="display block text-4xl lg:text-[2.1rem] xl:text-[2.5rem]">{n.label}</span>
                  <span className="mt-2 block opacity-75">{n.blurb}</span>
                </span>
              </Link>
            </Tilt>
          ))}
        </Reveal>
      </section>

      {/* PROGRAM TEASER */}
      <section className="relative overflow-hidden bg-blue">
        <Stacked className="absolute -right-10 -top-8 text-[18vw] text-paper/[0.07]" rows={6} />
        <div className="wrap relative py-24 md:py-32">
          <Headline kicker="The 30-minute program" size="lg">
            30 minutes can change a campus
          </Headline>
          <Reveal className="mt-14">
            <div className="flex h-24 w-full overflow-hidden md:h-32" role="img" aria-label="Program timeline: invitation 2.5, games 10, introduction 2.5, Word of God 10, fellowship 5 minutes">
              {programSegments.map((s) => (
                <div key={s.title} className="group relative flex items-end p-3 text-ink transition-[flex-grow] duration-500 hover:grow-[1.6]" style={{ flexGrow: s.minutes, flexBasis: 0, background: s.accent === "blue" ? "var(--paper)" : accentHex[s.accent] }}>
                  <span className="label hidden md:block">{s.minutes}′ {s.title}</span>
                  <span className="label md:hidden">{s.minutes}′</span>
                </div>
              ))}
            </div>
            <Link href="/program" className="label mt-8 inline-block border-b-2 border-paper pb-1 transition-colors hover:border-yellow hover:text-yellow">
              See the full program →
            </Link>
          </Reveal>
        </div>
      </section>

      {/* POSTS */}
      <section className="py-24 md:py-0">
        <div className="md:flex md:h-svh md:flex-col md:justify-center">
          <div className="wrap mb-10 md:mb-12">
            <Headline kicker="One identity, every school" size="md">
              Look the part
            </Headline>
          </div>
          <HorizontalGallery>
            {posts.map((p, i) => (
              <div key={p.src} className={`relative aspect-[3/4] w-[70vw] shrink-0 overflow-hidden sm:w-[42vw] md:w-[26vw] ${i % 2 ? "md:translate-y-10" : ""}`}>
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 26vw, 70vw" className="object-cover transition-transform duration-700 hover:scale-[1.03]" />
              </div>
            ))}
            <div className="flex aspect-[3/4] w-[70vw] shrink-0 flex-col justify-between bg-yellow p-8 text-ink sm:w-[42vw] md:w-[26vw]">
              <span className="label">Brand kit</span>
              <p className="display text-5xl">Bold colours. Real moments. One SCOM.</p>
              <Link href="/about" className="label underline underline-offset-4">About the brand →</Link>
            </div>
          </HorizontalGallery>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <Checker cols={20} rows={2} colors={["var(--orange)", "transparent", "var(--pink)", "transparent"]} className="w-full" />
        <div className="wrap relative grid gap-10 py-24 lg:grid-cols-[1.6fr_1fr] lg:items-center md:py-36">
          <div>
            <Headline as="h2" size="lg" scribble="var(--green)" seed={33}>
              Your campus is next
            </Headline>
          </div>
          <Reveal>
            <p className="text-xl text-paper/80">From the PUP classroom in 1978 to a gravel field in Vancouver in 2014: it always starts with a few students who say yes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic>
                <Link href="/launch" className="label inline-block bg-green px-6 py-4 text-sm text-ink transition-transform hover:-translate-y-0.5">
                  Start a SCOM →
                </Link>
              </Magnetic>
              <Link href="/directory" className="label inline-block border-2 border-paper/40 px-6 py-[14px] text-sm transition-colors hover:border-paper">
                Find a SCOM
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
