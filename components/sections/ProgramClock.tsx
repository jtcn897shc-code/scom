"use client";

import { useEffect, useRef, useState } from "react";
import { programSegments } from "@/content/program";
import { accentHex, accentBg, accentText } from "@/lib/accent";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const TOTAL = programSegments.reduce((a, s) => a + s.minutes, 0) * 60;
const R = 42;

const arcs = programSegments.reduce<(typeof programSegments[number] & { start: number; end: number })[]>((list, s) => {
  const start = list.length ? list[list.length - 1].end : 0;
  return [...list, { ...s, start, end: start + s.minutes * 60 }];
}, []);
const C = 2 * Math.PI * R;

function fmt(s: number) {
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
}

export default function ProgramClock() {
  const [hover, setHover] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [fast, setFast] = useState(false);
  const svg = useRef<SVGSVGElement>(null);

  const current = arcs.findIndex((a) => elapsed >= a.start && elapsed < a.end);
  const focus = hover ?? (running || elapsed > 0 ? current : null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setElapsed((e) => {
        const n = e + (fast ? 30 : 1);
        if (n >= TOTAL) {
          setRunning(false);
          return TOTAL;
        }
        return n;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, fast]);

  useGSAP(
    () => {
      if (!svg.current || prefersReducedMotion()) return;
      gsap.from(svg.current.querySelectorAll("[data-arc]"), {
        strokeDashoffset: (_i, el) => Number((el as SVGCircleElement).dataset.len),
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: svg.current, start: "top 80%", once: true },
      });
    },
    { scope: svg },
  );

  return (
    <div className="grid items-center gap-12 lg:grid-cols-2">
      <div className="relative mx-auto aspect-square w-full max-w-[560px]">
        <svg ref={svg} viewBox="0 0 100 100" className="h-full w-full -rotate-90" role="img" aria-label="30-minute program clock">
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
          {arcs.map((a, k) => {
            const len = ((a.end - a.start) / TOTAL) * C - 0.6;
            const off = (a.start / TOTAL) * C;
            return (
              <circle
                key={a.title}
                data-arc
                data-len={len}
                cx="50"
                cy="50"
                r={R}
                fill="none"
                stroke={accentHex[a.accent]}
                strokeWidth={focus === k ? 15 : 12}
                strokeDasharray={`${len} ${C}`}
                strokeDashoffset={-off}
                opacity={focus === null || focus === k ? 1 : 0.35}
                className="cursor-pointer transition-[stroke-width,opacity] duration-300"
                onMouseEnter={() => setHover(k)}
                onMouseLeave={() => setHover(null)}
              />
            );
          })}
          {elapsed > 0 && (
            <line x1="50" y1="50" x2={50 + Math.cos((elapsed / TOTAL) * Math.PI * 2) * 49} y2={50 + Math.sin((elapsed / TOTAL) * Math.PI * 2) * 49} stroke="white" strokeWidth="0.8" strokeLinecap="round" />
          )}
        </svg>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div>
            {focus !== null ? (
              <>
                <p className={`display text-[clamp(3rem,9vw,6.5rem)] ${accentText[arcs[focus].accent]}`}>{arcs[focus].minutes}<span className="text-[0.4em]">min</span></p>
                <p className="label mt-1 max-w-[16ch] text-paper/80">{arcs[focus].title}</p>
              </>
            ) : (
              <>
                <p className="display text-[clamp(3.5rem,10vw,7rem)]">30</p>
                <p className="label text-paper/70">minutes. that&apos;s it.</p>
              </>
            )}
            {elapsed > 0 && <p className="label mt-3 text-yellow" aria-live="polite">{fmt(TOTAL - elapsed)} left</p>}
          </div>
        </div>
      </div>

      <div>
        <ol className="space-y-2">
          {arcs.map((a, k) => (
            <li key={a.title}>
              <div
                onMouseEnter={() => setHover(k)}
                onMouseLeave={() => setHover(null)}
                className={`flex gap-5 border-l-4 p-4 transition-colors ${focus === k ? `${accentBg[a.accent]}` : "border-paper/15"}`}
                style={{ borderColor: accentHex[a.accent] }}
              >
                <span className="display w-20 shrink-0 text-4xl">{a.minutes}′</span>
                <div>
                  <p className="text-xl font-semibold">{a.title}</p>
                  <p className={focus === k ? "opacity-85" : "text-paper/70"}>{a.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => setRunning((r) => !r)} className="label bg-green px-5 py-3 text-ink transition-transform active:scale-95">
            {running ? "❚❚ Pause" : elapsed > 0 ? "▶ Resume" : "▶ Run a practice SCOM"}
          </button>
          <button type="button" onClick={() => { setRunning(false); setElapsed(0); }} className="label border-2 border-paper/30 px-4 py-2.5 hover:border-paper">Reset</button>
          <label className="label flex cursor-pointer items-center gap-2 text-paper/70">
            <input type="checkbox" checked={fast} onChange={(e) => setFast(e.target.checked)} className="size-4 accent-[var(--pink)]" />
            Demo speed (30×)
          </label>
        </div>
      </div>
    </div>
  );
}
