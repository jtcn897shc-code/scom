"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** Pins its section and scrolls the track sideways as you scroll down. Falls back to native horizontal scroll. */
export default function HorizontalGallery({ children, className = "" }: { children: ReactNode; className?: string }) {
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!section.current || !track.current || prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px)", () => {
        const t = track.current!;
        const dist = () => t.scrollWidth - window.innerWidth;
        gsap.to(t, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${dist()}`,
            scrub: 0.8,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
        return () => ScrollTrigger.refresh();
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <div ref={section} className={`overflow-hidden ${className}`}>
      <div ref={track} className="flex w-max gap-6 overflow-x-auto px-[var(--gutter)] pb-4 md:overflow-visible md:pb-0">
        {children}
      </div>
    </div>
  );
}
