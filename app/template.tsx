"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const COLS = 10;
const ROWS = 6;
const palette = ["var(--green)", "var(--pink)", "var(--orange)", "var(--yellow)", "var(--blue)", "var(--ink)"];

/** Pixel checkerboard wipe that plays on every route change. */
export default function Template({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = grid.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        el.style.display = "none";
        return;
      }
      gsap.to(el.children, {
        scale: 0,
        duration: 0.55,
        ease: "power3.inOut",
        stagger: { amount: 0.45, grid: [ROWS, COLS], from: "random" },
        onComplete: () => {
          el.style.display = "none";
        },
      });
    },
    { scope: grid },
  );

  return (
    <>
      <div
        ref={grid}
        className="failsafe no-print pointer-events-none fixed inset-0 z-[70] grid"
        style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)`, gridTemplateRows: `repeat(${ROWS}, 1fr)` }}
        aria-hidden="true"
      >
        {Array.from({ length: COLS * ROWS }).map((_, i) => (
          <div key={i} className="-m-px" style={{ background: palette[(i * 7 + Math.floor(i / COLS) * 3) % palette.length] }} />
        ))}
      </div>
      {children}
    </>
  );
}
