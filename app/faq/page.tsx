import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Accordion from "@/components/ui/Accordion";
import Draft from "@/components/ui/Draft";
import Reveal from "@/components/motion/Reveal";
import { faqs, faqOwner } from "@/content/faq";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "FAQ", description: "Frequently asked questions about starting and running a SCOM." };

export default function FaqPage() {
  return (
    <>
      <PageHero index="07 / FAQ" accent="pink" source="Frequently Asked Questions" title="Ask us anything" intro="Straight answers to the questions every new SCOM team asks. Press ⌘K to search the whole manual." />

      <section className="wrap grid gap-14 py-20 md:py-28 lg:grid-cols-[1fr_2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="display text-7xl text-pink md:text-8xl">{faqs.length}</p>
          <p className="label mt-2 text-paper/60">Questions so far</p>
          <div className="mt-6"><Draft owner={faqOwner} inline /></div>
          <p className="mt-4 text-sm text-paper/60">Answers are drafts. Questions marked “From the manual” came from the source document.</p>
        </div>
        <Accordion
          items={faqs.map((f) => ({
            q: f.q,
            a: <p>{f.a}</p>,
            tag: f.fromManual ? <span className="label bg-paper px-1.5 py-0.5 text-[0.65rem] text-ink">From the manual</span> : undefined,
          }))}
        />
      </section>

      <section id="ask" className="wrap scroll-mt-24 pb-16">
        <Reveal className="relative overflow-hidden bg-green p-8 text-ink md:p-14">
          <p className="label">Still have a question?</p>
          <p className="display mt-4 max-w-[16ch] text-[clamp(2.5rem,7vw,6rem)]">Ask it anonymously</p>
          <p className="mt-4 max-w-xl text-lg">An anonymous form is coming. Scan or tap, send your question, and answers get posted here for everyone to benefit.</p>
          <a href={site.askFormUrl} aria-disabled="true" className="label mt-8 inline-block bg-ink px-6 py-4 text-paper">Form coming soon</a>
        </Reveal>
      </section>
    </>
  );
}
