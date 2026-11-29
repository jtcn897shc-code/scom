import Link from "next/link";
import Image from "next/image";
import { nav, site } from "@/content/site";
import Marquee from "@/components/motion/Marquee";

export default function Footer() {
  return (
    <footer className="no-print relative mt-24 overflow-hidden border-t border-paper/10 bg-ink">
      <Marquee speed={40} className="border-b border-paper/10 py-4">
        {site.tagline.concat(site.tagline).map((t, i) => (
          <span key={i} className={`display px-6 text-5xl md:text-7xl ${["text-green", "text-pink", "text-yellow", "text-orange", "text-blue", "text-paper"][i % 6]}`}>
            {t}
          </span>
        ))}
      </Marquee>
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-6xl md:text-8xl">SCOM</p>
          <p className="label mt-2 text-paper/60">{site.full} · {site.church}</p>
          <Image src="/images/logos.png" alt="Christian Youth for the Nations and Jesus Is Lord Church logos" width={240} height={100} className="mt-8 h-auto w-48 opacity-90" />
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2 md:col-span-2 md:grid-cols-3">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="label py-1 text-paper/75 underline-offset-4 transition-colors hover:text-green hover:underline">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="wrap flex flex-col gap-2 border-t border-paper/10 py-6 md:flex-row md:justify-between">
        <p className="label text-paper/50">Prepared by the BC SCOM Core Team · Draft for approval</p>
        <p className="label text-paper/50">Last updated {site.lastUpdated}</p>
      </div>
    </footer>
  );
}
