import type { ReactNode } from "react";
import { LazyField } from "@/components/three/Lazy";
import SplitHeadline from "@/components/motion/SplitHeadline";
import Scribble from "@/components/motion/Scribble";
import Checker from "@/components/ui/Checker";
import { site, type Accent } from "@/content/site";
import { accentBg, accentHex } from "@/lib/accent";

const order: Accent[] = ["green", "pink", "orange", "yellow", "blue"];

type Props = {
  index: string;
  title: ReactNode;
  accent: Accent;
  intro?: ReactNode;
  source?: string;
  children?: ReactNode;
};

/** Interior page hero: moving brand field, kinetic headline, chapter tag. */
export default function PageHero({ index, title, accent, intro, source, children }: Props) {
  const rest = order.filter((a) => a !== accent);
  const colors = [accentHex[accent], ...rest.map((a) => accentHex[a])];
  return (
    <header className="grain relative isolate flex min-h-[78svh] items-end overflow-hidden pt-28 pb-12 md:pb-16">
      <div className="absolute inset-0 -z-10 bg-ink">
        <LazyField colors={colors} pixel={46} dark={0.5} speed={0.7} />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      </div>
      <Checker className="no-print absolute right-0 bottom-0 w-40 opacity-90 max-md:hidden md:w-64" cols={6} rows={2} colors={[accentHex[accent], "transparent"]} />
      <div className="wrap relative">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <span className={`label px-2 py-1 ${accentBg[accent]}`}>{index}</span>
          {source && <span className="label text-paper/60">From the manual: {source}</span>}
          <span className="label text-paper/40">Updated {site.lastUpdated}</span>
        </div>
        <div className="relative">
          <Scribble color={accentHex[accent]} seed={index.length * 7 + 3} immediate delay={0.5} className="absolute -left-4 top-[55%] h-[45%] w-[min(90%,900px)] -translate-y-1/2 opacity-80" />
          <SplitHeadline as="h1" immediate className="display relative max-w-[14ch] text-[clamp(3.25rem,11vw,11rem)]">
            {title}
          </SplitHeadline>
        </div>
        {intro && <div className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/85 md:text-xl">{intro}</div>}
        {children}
      </div>
    </header>
  );
}
