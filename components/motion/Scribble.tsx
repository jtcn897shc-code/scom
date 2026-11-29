"use client";

import { useMemo, useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Hand-drawn zig-zag scribble, as used behind headlines in the brand guide. */
export function scribblePath(seed = 7, loops = 22, w = 600, h = 120) {
  const r = rand(seed);
  let d = `M ${r() * 20} ${h / 2}`;
  for (let i = 0; i < loops; i++) {
    const x = (i / loops) * w + r() * 30;
    const y = r() > 0.5 ? r() * h * 0.25 : h - r() * h * 0.25;
    const cx = x - 20 + r() * 40;
    const cy = h / 2 + (r() - 0.5) * h;
    d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

/** Loose hand-drawn loops around a block, like the circled text in the brand guide. */
export function ellipsePath(seed = 3, loops = 2.4, w = 600, h = 120) {
  const r = rand(seed);
  const steps = Math.round(loops * 40);
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const a = (i / 40) * Math.PI * 2 - Math.PI / 2;
    const rx = w / 2 - 8 - r() * 14;
    const ry = h / 2 - 6 - r() * 10;
    const x = w / 2 + Math.cos(a) * rx;
    const y = h / 2 + Math.sin(a) * ry;
    d += `${i ? " L" : "M"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

type Props = {
  shape?: "zigzag" | "ellipse";
  color?: string;
  seed?: number;
  className?: string;
  strokeWidth?: number;
  loops?: number;
  immediate?: boolean;
  delay?: number;
};

export default function Scribble({ shape = "zigzag", color = "var(--blue)", seed = 7, className = "", strokeWidth = 6, loops = 22, immediate = false, delay = 0 }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const d = useMemo(() => (shape === "ellipse" ? ellipsePath(seed) : scribblePath(seed, loops)), [shape, seed, loops]);
  const d2 = useMemo(() => (shape === "ellipse" ? ellipsePath(seed + 5, 1.3) : scribblePath(seed + 13, Math.round(loops * 0.8))), [shape, seed, loops]);

  useGSAP(
    () => {
      if (!ref.current || prefersReducedMotion()) return;
      gsap.from(ref.current.querySelectorAll("path"), {
        drawSVG: 0,
        duration: 1.6,
        ease: "power2.inOut",
        stagger: 0.2,
        delay,
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start: "top 85%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    <svg ref={ref} viewBox="0 0 600 120" preserveAspectRatio="none" className={`pointer-events-none ${className}`} aria-hidden="true">
      <path d={d} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d2} fill="none" stroke={color} strokeWidth={strokeWidth * 0.6} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
    </svg>
  );
}
