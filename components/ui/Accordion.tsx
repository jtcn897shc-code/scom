"use client";

import { useId, useState, type ReactNode } from "react";

export default function Accordion({ items }: { items: { q: string; a: ReactNode; tag?: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <div className="border-t border-paper/20">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="border-b border-paper/20">
            <h3>
              <button
                type="button"
                id={`${base}-b-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span className="text-xl font-medium leading-snug transition-colors group-hover:text-green md:text-2xl">{it.q}</span>
                <span className={`mt-1 grid size-9 shrink-0 place-items-center border-2 transition-all duration-300 ${isOpen ? "rotate-45 border-pink bg-pink text-ink" : "border-paper/40"}`} aria-hidden="true">
                  +
                </span>
              </button>
            </h3>
            <div
              id={`${base}-p-${i}`}
              role="region"
              aria-labelledby={`${base}-b-${i}`}
              className={`grid transition-[grid-template-rows] duration-500 ease-out-expo ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className="max-w-3xl pb-8 text-lg leading-relaxed text-paper/80">
                  {it.tag && <div className="mb-3">{it.tag}</div>}
                  {it.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
