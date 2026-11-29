"use client";

import { useState } from "react";

type Props = { letter: string; word: string; color: string; ink?: boolean };

/**
 * A core value card. Phones get a compact, always-readable row; larger screens get a flip card
 * (hover on mouse devices, tap on touch). Back-face text scales with the card via container units
 * so long values like "Faithfulness" or "Outstanding Service to Others" never overflow.
 */
export default function FlipCard({ letter, word, color, ink = true }: Props) {
  const [flipped, setFlipped] = useState(false);
  const fg = ink ? "text-ink" : "text-paper";
  // Size the back-face text so its longest single word fills (but never exceeds) the card width.
  const longest = Math.max(...word.split(/\s+/).map((w) => w.length));
  const fit = Math.min(16, 80 / (longest * 0.64));

  return (
    <>
      {/* Phones: compact row, no flip */}
      <div className={`flex min-h-20 items-center gap-4 px-4 py-3 sm:hidden ${fg}`} style={{ background: color }}>
        <span className="display w-12 shrink-0 text-center text-5xl leading-none" aria-hidden="true">
          {letter}
        </span>
        <span className="display min-w-0 text-[1.35rem] leading-[0.95] break-words hyphens-auto">{word}</span>
      </div>

      {/* Tablet & desktop: flip card */}
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={`${letter}: ${word}`}
        className="group hidden aspect-[4/5] w-full [perspective:1000px] sm:block"
      >
        <span
          className={`relative block h-full w-full transition-transform duration-700 ease-out-expo [transform-style:preserve-3d] [@media(hover:hover)]:group-hover:[transform:rotateY(180deg)] ${flipped ? "[transform:rotateY(180deg)]" : ""}`}
        >
          <span className="absolute inset-0 grid place-items-center border-2 border-paper/20 bg-ink [backface-visibility:hidden]">
            <span className="display text-[clamp(4.5rem,11vw,10rem)]" style={{ color }}>
              {letter}
            </span>
          </span>
          <span
            data-back
            className={`@container absolute inset-0 flex flex-col justify-between overflow-hidden p-[8%] text-left [backface-visibility:hidden] [transform:rotateY(180deg)] ${fg}`}
            style={{ background: color }}
          >
            <span className="display text-[clamp(2rem,26cqw,4rem)] leading-none">{letter}</span>
            <span data-word className="display block leading-[0.95] [overflow-wrap:anywhere]" style={{ fontSize: `clamp(0.95rem, ${fit.toFixed(2)}cqw, 2.6rem)` }}>
              {word}
            </span>
          </span>
        </span>
      </button>
    </>
  );
}
