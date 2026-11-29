"use client";

import { useMemo, useState } from "react";
import { games, type Game } from "@/content/games";
import Tilt from "@/components/motion/Tilt";

const energies: (Game["energy"] | "All")[] = ["All", "Chill", "Medium", "High"];
const energyColor: Record<Game["energy"], string> = { Chill: "bg-blue text-paper", Medium: "bg-yellow text-ink", High: "bg-orange text-ink" };
const cardColors = ["hover:bg-green", "hover:bg-pink", "hover:bg-orange", "hover:bg-yellow", "hover:bg-blue"];

export default function GamesLibrary() {
  const [energy, setEnergy] = useState<(typeof energies)[number]>("All");
  const [open, setOpen] = useState<string | null>(null);
  const list = useMemo(() => games.filter((g) => energy === "All" || g.energy === energy), [energy]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter games by energy">
        <span className="label mr-2 text-paper/60">Energy</span>
        {energies.map((e) => (
          <button key={e} type="button" aria-pressed={energy === e} onClick={() => setEnergy(e)} className={`label border-2 px-3 py-1.5 transition-colors ${energy === e ? "border-paper bg-paper text-ink" : "border-paper/25 hover:border-paper"}`}>
            {e}
          </button>
        ))}
        <span className="label ml-auto text-paper/50" aria-live="polite">{list.length} games</span>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((g, i) => {
          const isOpen = open === g.name;
          return (
            <li key={g.name}>
              <Tilt max={6} className="h-full">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : g.name)}
                  className={`group flex h-full w-full flex-col border-2 border-paper/15 bg-ink p-6 text-left transition-colors duration-300 hover:border-transparent hover:text-ink ${cardColors[i % 5]} ${isOpen ? "border-paper" : ""}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className={`label px-2 py-0.5 ${energyColor[g.energy]}`}>{g.energy}</span>
                    <span className="label opacity-70">{g.minutes} min · {g.group}</span>
                  </div>
                  <p className="display mt-6 text-4xl">{g.name}</p>
                  <p className="mt-3 opacity-80">{g.how}</p>
                  <div className={`grid transition-[grid-template-rows] duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <div className="mt-5 border-t border-current/20 pt-4">
                        <p className="label opacity-70">Materials</p>
                        <p className="mb-3">{g.materials}</p>
                        <p className="label opacity-70">Connect to the Word</p>
                        <p className="font-medium">{g.lesson}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="label">{g.verse}</span>
                    <span className="label opacity-70">{isOpen ? "Less −" : "More +"}</span>
                  </div>
                </button>
              </Tilt>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
