"use client";

import { useState } from "react";

export default function FlipCard({ letter, word, color, ink = true }: { letter: string; word: string; color: string; ink?: boolean }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`${letter}: ${word}`}
      className="group aspect-[3/4] w-full [perspective:1000px]"
    >
      <span
        className={`relative block h-full w-full transition-transform duration-700 ease-out-expo [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] ${flipped ? "[transform:rotateY(180deg)]" : ""}`}
      >
        <span className="absolute inset-0 grid place-items-center border-2 border-paper/20 bg-ink [backface-visibility:hidden]">
          <span className="display text-[clamp(5rem,12vw,10rem)]" style={{ color }}>{letter}</span>
        </span>
        <span
          className={`absolute inset-0 flex flex-col justify-between p-5 text-left [backface-visibility:hidden] [transform:rotateY(180deg)] ${ink ? "text-ink" : "text-paper"}`}
          style={{ background: color }}
        >
          <span className="display text-5xl">{letter}</span>
          <span className="display text-2xl leading-[0.95] md:text-3xl">{word}</span>
        </span>
      </span>
    </button>
  );
}
