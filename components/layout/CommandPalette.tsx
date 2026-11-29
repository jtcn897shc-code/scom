"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";
import { searchIndex } from "@/content/search";
import { getLenis } from "@/components/motion/SmoothScroll";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const fuse = useMemo(() => new Fuse(searchIndex, { keys: [{ name: "title", weight: 2 }, "text", "section"], threshold: 0.38, ignoreLocation: true }), []);
  const results = useMemo(() => (q.trim() ? fuse.search(q).slice(0, 8).map((r) => r.item) : searchIndex.slice(0, 8)), [q, fuse]);

  const show = () => {
    setQ("");
    setActive(0);
    setOpen(true);
  };

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) setOpen(false);
        else show();
      }
      if (e.key === "/" && !open && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        show();
      }
    };
    const ev = () => show();
    window.addEventListener("keydown", key);
    window.addEventListener("scom:search", ev);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("scom:search", ev);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      getLenis()?.stop();
    } else {
      getLenis()?.start();
    }
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center bg-ink/70 px-4 pt-[12vh] backdrop-blur-sm" onClick={() => setOpen(false)} data-lenis-prevent>
      <div role="dialog" aria-modal="true" aria-label="Search the SCOM manual" className="w-full max-w-2xl border-2 border-green bg-ink shadow-[8px_8px_0_var(--pink)]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-paper/15 px-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input
            ref={input}
            autoFocus
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, results.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter" && results[active]) {
                go(results[active].href);
              } else if (e.key === "Escape") {
                setOpen(false);
              }
            }}
            placeholder="Search games, topics, steps, FAQ…"
            className="h-14 w-full bg-transparent font-mono text-base uppercase outline-none placeholder:text-paper/40"
            role="combobox"
            aria-expanded="true"
            aria-controls="search-results"
            aria-activedescendant={results[active] ? `sr-${active}` : undefined}
          />
          <kbd className="label text-paper/40">Esc</kbd>
        </div>
        <ul id="search-results" role="listbox" className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 && <li className="label p-4 text-paper/60">Nothing found. Try “games”, “underground” or “prayer”.</li>}
          {results.map((r, i) => (
            <li key={`${r.href}-${r.title}`} id={`sr-${i}`} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onClick={() => go(r.href)}
                className={`flex w-full flex-col items-start gap-1 px-3 py-2.5 text-left ${i === active ? "bg-green text-ink" : ""}`}
              >
                <span className="label opacity-70">{r.section}</span>
                <span className="font-medium">{r.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
