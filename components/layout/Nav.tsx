"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { accentBg } from "@/lib/accent";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { getLenis } from "@/components/motion/SmoothScroll";

const hoverBg = {
  green: "group-hover:bg-green group-hover:text-ink",
  pink: "group-hover:bg-pink group-hover:text-ink",
  orange: "group-hover:bg-orange group-hover:text-ink",
  yellow: "group-hover:bg-yellow group-hover:text-ink",
  blue: "group-hover:bg-blue group-hover:text-paper",
} as const;

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const l = getLenis();
    if (open) l?.stop();
    else l?.start();
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  useGSAP(
    () => {
      if (!open || !panel.current || prefersReducedMotion()) return;
      gsap.from(panel.current.querySelectorAll("[data-item]"), { yPercent: 120, duration: 0.8, ease: "expo.out", stagger: 0.04 });
      gsap.from(panel.current.querySelectorAll("[data-cell]"), { scale: 0, duration: 0.5, ease: "power3.out", stagger: { amount: 0.4, from: "random" } });
    },
    { dependencies: [open], scope: panel },
  );

  return (
    <>
      <a href="#main" className="label sr-only z-[100] bg-yellow px-3 py-2 text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <header className={`no-print fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled && !open ? "bg-ink/80 backdrop-blur-md" : ""}`}>
        <div className="wrap flex h-16 items-center justify-between gap-4 md:h-20">
          <Link href="/" onClick={() => setOpen(false)} className="group flex items-baseline gap-2" aria-label="SCOM International home">
            <span className="display text-3xl tracking-[-0.06em] md:text-4xl">SCOM</span>
            <span className="label hidden text-paper/60 transition-colors group-hover:text-green sm:inline">International</span>
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {nav.slice(0, 6).map((n) => {
              const active = pathname === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={`label px-2.5 py-1.5 transition-colors ${active ? accentBg[n.accent] : "hover:bg-paper hover:text-ink"}`}
                >
                  {n.short}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("scom:search"))}
              className="label flex items-center gap-2 border border-paper/30 px-3 py-2 transition-colors hover:border-green hover:text-green"
              aria-label="Search the manual"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden text-paper/50 md:inline">⌘K</kbd>
            </button>
            <button
              ref={menuBtn}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="label bg-green px-3 py-2 text-ink transition-transform active:scale-95"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div ref={panel} id="site-menu" className="fixed inset-0 z-40 overflow-y-auto bg-ink pt-24 pb-10" data-lenis-prevent>
          <div className="pointer-events-none absolute inset-0 grid grid-cols-8 opacity-20" aria-hidden="true">
            {Array.from({ length: 48 }).map((_, i) => (
              <div key={i} data-cell className="aspect-square" style={{ background: (i + Math.floor(i / 8)) % 2 ? "transparent" : ["var(--green)", "var(--pink)", "var(--orange)", "var(--yellow)", "var(--blue)"][i % 5] }} />
            ))}
          </div>
          <nav aria-label="Full menu" className="wrap relative grid gap-x-10 md:grid-cols-2">
            {nav.map((n, i) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="group block overflow-hidden border-b border-paper/15 py-3">
                <span data-item className="flex items-baseline gap-4">
                  <span className="label w-8 text-paper/50">{String(i + 1).padStart(2, "0")}</span>
                  <span className={`display bar text-[clamp(2rem,5vw,4rem)] transition-colors ${hoverBg[n.accent]}`}>
                    {n.label}
                  </span>
                </span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
