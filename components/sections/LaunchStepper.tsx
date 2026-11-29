"use client";

import { useEffect, useRef, useState } from "react";
import { launchSteps, outcomes, launchOwner } from "@/content/launch";
import { accentBg, accentText, accentBorder } from "@/lib/accent";
import Draft from "@/components/ui/Draft";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export default function LaunchStepper() {
  const [i, setI] = useState(0);
  const [branch, setBranch] = useState<"approved" | "underground">("approved");
  const panel = useRef<HTMLDivElement>(null);
  const step = launchSteps[i];

  useEffect(() => {
    const apply = () => {
      const hash = window.location.hash;
      const m = hash.match(/step-(\d)/);
      if (m) setI(Math.min(Number(m[1]) - 1, launchSteps.length - 1));
      if (hash === "#outcomes") {
        setI(launchSteps.length - 1);
        setBranch("underground");
        requestAnimationFrame(() => document.getElementById("outcomes")?.scrollIntoView({ block: "center" }));
      }
    };
    const id = requestAnimationFrame(apply);
    window.addEventListener("hashchange", apply);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("hashchange", apply);
    };
  }, []);

  useGSAP(
    () => {
      if (!panel.current || prefersReducedMotion()) return;
      gsap.from(panel.current.querySelectorAll("[data-anim]"), { y: 30, autoAlpha: 0, duration: 0.7, ease: "expo.out", stagger: 0.05 });
      gsap.from(panel.current.querySelector("[data-num]"), { yPercent: 100, rotate: -8, duration: 0.9, ease: "expo.out" });
    },
    { dependencies: [i], scope: panel },
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(260px,360px)_1fr]">
      <div role="tablist" aria-label="Launch steps" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
        {launchSteps.map((s, k) => (
          <button
            key={s.n}
            id={`step-${s.n}`}
            role="tab"
            aria-selected={k === i}
            aria-controls="launch-panel"
            tabIndex={k === i ? 0 : -1}
            onClick={() => setI(k)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                e.preventDefault();
                const n = (k + 1) % launchSteps.length;
                setI(n);
                document.getElementById(`step-${n + 1}`)?.focus();
              }
              if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                e.preventDefault();
                const n = (k - 1 + launchSteps.length) % launchSteps.length;
                setI(n);
                document.getElementById(`step-${n + 1}`)?.focus();
              }
            }}
            className={`group flex min-w-[220px] items-center gap-4 border-2 p-4 text-left transition-all lg:min-w-0 ${
              k === i ? `${accentBg[s.accent]} ${accentBorder[s.accent]}` : k < i ? "border-paper/30 text-paper/70" : "border-paper/15 hover:border-paper/50"
            }`}
          >
            <span className="display text-4xl">{String(s.n).padStart(2, "0")}</span>
            <span className="font-medium leading-tight">{s.title}</span>
            {k < i && <span className="label ml-auto" aria-label="done">✓</span>}
          </button>
        ))}
        <div className="mt-2 hidden h-2 bg-paper/10 lg:block" aria-hidden="true">
          <div className="h-full bg-green transition-[width] duration-700 ease-out-expo" style={{ width: `${((i + 1) / launchSteps.length) * 100}%` }} />
        </div>
      </div>

      <div ref={panel} id="launch-panel" role="tabpanel" aria-labelledby={`step-${step.n}`} className={`relative overflow-hidden border-2 p-6 md:p-10 ${accentBorder[step.accent]}`}>
        <div className="flex items-start justify-between gap-6">
          <div>
            <p data-anim className={`label ${accentText[step.accent]}`}>Step {step.n} of {launchSteps.length}</p>
            <h3 data-anim className="display mt-3 text-[clamp(2.5rem,6vw,5.5rem)]">{step.title}</h3>
            <p data-anim className="mt-3 text-xl text-paper/80">{step.kicker}</p>
          </div>
          <div className="overflow-hidden" aria-hidden="true">
            <span data-num className={`display block text-[clamp(5rem,14vw,12rem)] leading-none ${accentText[step.accent]}`}>{step.n}</span>
          </div>
        </div>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <div data-anim>
            <p className="label mb-4 text-paper/60">From the manual</p>
            <ul className="space-y-3">
              {step.points.map((p) => (
                <li key={p} className="flex gap-3 text-lg">
                  <span className={`mt-2 size-2.5 shrink-0 ${accentBg[step.accent].split(" ")[0]}`} aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div data-anim>
            <div className="mb-4"><Draft owner={launchOwner} inline /></div>
            <ul className="space-y-3 text-paper/80">
              {step.draft.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-2.5 h-px w-4 shrink-0 bg-paper/50" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {step.n === launchSteps.length && (
          <div data-anim id="outcomes" className="mt-12 border-t border-paper/20 pt-8">
            <p className="label mb-4 text-paper/60">What happens next?</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Letter outcome">
              {(["approved", "underground"] as const).map((b) => (
                <button key={b} type="button" aria-pressed={branch === b} onClick={() => setBranch(b)} className={`label border-2 px-4 py-2 transition-colors ${branch === b ? (b === "approved" ? "border-green bg-green text-ink" : "border-orange bg-orange text-ink") : "border-paper/30 hover:border-paper"}`}>
                  {b === "approved" ? "✓ Letter approved" : "✕ Letter disapproved"}
                </button>
              ))}
            </div>
            <div className="mt-6 max-w-2xl">
              <p className="display text-4xl md:text-5xl">{outcomes[branch].title}</p>
              <p className="mt-3 text-lg text-paper/80">{outcomes[branch].body}</p>
              {branch === "underground" && <div className="mt-3"><Draft owner={launchOwner} inline /></div>}
            </div>
          </div>
        )}

        <div className="mt-10 flex justify-between gap-4">
          <button type="button" disabled={i === 0} onClick={() => setI(i - 1)} className="label border-2 border-paper/30 px-4 py-3 transition-colors enabled:hover:border-paper disabled:opacity-30">← Previous</button>
          <button type="button" disabled={i === launchSteps.length - 1} onClick={() => setI(i + 1)} className="label bg-paper px-5 py-3 text-ink transition-transform active:scale-95 disabled:opacity-30">Next step →</button>
        </div>
      </div>
    </div>
  );
}
