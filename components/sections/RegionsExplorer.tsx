"use client";

import { useState } from "react";
import { regions, testimonies } from "@/content/testimonies";
import { LazyGlobe } from "@/components/three/Lazy";
import { accentBg, accentText } from "@/lib/accent";

export default function RegionsExplorer() {
  const [selected, setSelected] = useState<string | null>("ca");
  const region = regions.find((r) => r.id === selected) ?? null;
  const story = testimonies.find((t) => t.region === selected && !t.pending);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
      <div className="relative mx-auto aspect-square w-full max-w-[640px] cursor-grab active:cursor-grabbing">
        <LazyGlobe regions={regions} selected={selected} onSelect={setSelected} />
        <p className="label pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-paper/40">Drag to spin · tap a pin</p>
      </div>
      <div>
        <ul className="flex flex-wrap gap-2" aria-label="Regions">
          {regions.map((r) => (
            <li key={r.id}>
              <button type="button" aria-pressed={selected === r.id} onClick={() => setSelected(r.id)} className={`label border-2 px-3 py-2 transition-colors ${selected === r.id ? `${accentBg[r.accent]} border-transparent` : "border-paper/25 hover:border-paper"}`}>
                {r.name}
              </button>
            </li>
          ))}
        </ul>
        {region && (
          <div className="mt-8 border-l-4 pl-6" style={{ borderColor: `var(--${region.accent})` }} aria-live="polite">
            <p className={`label ${accentText[region.accent]}`}>{region.status === "active" ? "Regional SCOM coordinator" : "Coordinator to be confirmed"}</p>
            <p className="display mt-2 text-5xl md:text-6xl">{region.name}</p>
            <p className="mt-3 text-xl">{region.coordinator ?? "Is there a SCOM here? Let the team know."}</p>
            {story ? (
              <div className="mt-6 space-y-4 text-paper/85">
                <p className="text-lg font-semibold">{story.title}</p>
                <p><span className="label mr-2 text-green">Started</span>{story.started}</p>
                <p><span className="label mr-2 text-orange">Roadblocks</span>{story.roadblocks}</p>
                <p><span className="label mr-2 text-pink">Breakthrough</span>{story.victories}</p>
              </div>
            ) : (
              <p className="mt-6 text-paper/60">Testimony coming soon from this region.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
