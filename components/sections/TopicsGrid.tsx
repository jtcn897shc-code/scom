"use client";

import { useState } from "react";
import { topics } from "@/content/topics";

const fills = ["bg-green text-ink", "bg-pink text-ink", "bg-orange text-ink", "bg-yellow text-ink", "bg-blue text-paper"];

export default function TopicsGrid() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <ul className="grid grid-cols-1 gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
      {topics.map((t, i) => {
        const on = active === i;
        return (
          <li key={t.category} className="bg-ink">
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setActive(on ? null : i)}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className={`flex h-full min-h-56 w-full flex-col p-5 text-left transition-colors duration-300 ${on ? fills[i % 5] : ""}`}
            >
              <span className="label opacity-60">{String(i + 1).padStart(2, "0")}</span>
              <span className="display mt-3 text-3xl leading-[0.9] break-words hyphens-auto">{t.category}</span>
              <span className={`mt-3 text-sm transition-opacity ${on ? "opacity-90" : "opacity-60"}`}>{t.idea}</span>
              <span className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {t.verses.map((v) => (
                  <span key={v} className={`label border px-1.5 py-0.5 text-[0.65rem] ${on ? "border-current" : "border-paper/25"}`}>{v}</span>
                ))}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
