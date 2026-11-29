import type { Metadata } from "next";
import PageHero from "@/components/layout/PageHero";
import Headline from "@/components/ui/Headline";
import Reveal from "@/components/motion/Reveal";
import Draft from "@/components/ui/Draft";
import Tilt from "@/components/motion/Tilt";
import Cutout from "@/components/ui/Cutout";
import { roles, ethics, teamRule, teamOwner, ethicsOwner } from "@/content/team";

export const metadata: Metadata = { title: "Core Team & Ethics", description: "SCOM core team roles and the SCOM code of ethics." };

const fills = ["hover:bg-green", "hover:bg-pink", "hover:bg-orange", "hover:bg-yellow"];

export default function TeamPage() {
  return (
    <>
      <PageHero
        index="05 / Team & Ethics"
        accent="blue"
        source="SCOM Core Team, SCOM Ethics"
        title="Who serves, and how"
        intro={teamRule}
      />

      <section id="roles" className="wrap scroll-mt-24 py-20 md:py-28">
        <div className="mb-12 grid gap-8 lg:grid-cols-2 lg:items-end">
          <Headline kicker="SCOM core team" size="lg" scribble="var(--yellow)" seed={51}>
            The roles
          </Headline>
          <div>
            <p className="text-lg text-paper/80">Every SCOM runs on a small team. Role names come from the manual. Responsibilities are being developed per person.</p>
            <div className="mt-4"><Draft owner={teamOwner} inline /></div>
          </div>
        </div>
        <Reveal stagger={0.06} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((r, i) => (
            <Tilt key={r.role} max={7} className="h-full">
              <article className={`group flex h-full flex-col border-2 border-paper/15 p-6 transition-colors duration-300 hover:border-transparent hover:text-ink ${fills[i % 4]}`}>
                <span className="label opacity-60">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display mt-6 text-3xl leading-[0.95] break-words hyphens-auto">{r.role}</h3>
                <ul className="mt-5 space-y-2 text-sm opacity-85">
                  {r.duties.map((d) => (
                    <li key={d} className="flex gap-2"><span aria-hidden="true">·</span>{d}</li>
                  ))}
                </ul>
              </article>
            </Tilt>
          ))}
        </Reveal>
      </section>

      <section id="ethics" className="scroll-mt-24 bg-paper py-20 text-ink md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.5fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Headline kicker="SCOM ethics" size="lg">
              The code
            </Headline>
            <p className="label mt-6 opacity-60">Owners: {ethicsOwner}</p>
            <Cutout src="/images/group-classroom.webp" alt="SCOM team together" color="var(--blue)" seed={29} className="mt-10 hidden aspect-[4/3] w-full lg:block" />
          </div>
          <ol className="divide-y-2 divide-ink border-y-2 border-ink">
            {ethics.map((e, i) => (
              <Reveal as="li" key={e.rule} className="grid grid-cols-[auto_1fr] gap-6 py-7">
                <span className="display text-6xl leading-none md:text-7xl" style={{ WebkitTextStroke: "2px var(--ink)", color: "transparent" }}>{i + 1}</span>
                <div>
                  <p className="text-2xl font-semibold leading-snug">{e.rule}</p>
                  {e.detail && (
                    <ul className="mt-3 space-y-1.5 text-lg opacity-80">
                      {e.detail.map((d) => (
                        <li key={d}>→ {d}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
