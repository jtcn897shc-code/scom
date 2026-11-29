import { nav } from "./site";
import { timeline, mission, cyn } from "./dna";
import { launchSteps, strategies, outcomes } from "./launch";
import { programSegments } from "./program";
import { games } from "./games";
import { topics, exhorterEssentials } from "./topics";
import { roles, ethics } from "./team";
import { faqs } from "./faq";
import { majorEvents, regions } from "./testimonies";

export type SearchEntry = { title: string; section: string; href: string; text: string };

export const searchIndex: SearchEntry[] = [
  ...nav.map((n) => ({ title: n.label, section: "Page", href: n.href, text: n.blurb })),
  ...timeline.map((t) => ({ title: `${t.year}: ${t.title}`, section: "Our DNA", href: "/dna#history", text: t.body })),
  { title: "Our Mission", section: "Our DNA", href: "/dna#mvv", text: mission.mission },
  { title: "Our Vision", section: "Our DNA", href: "/dna#mvv", text: mission.vision },
  ...mission.plife.map((v) => ({ title: v.word, section: "Core Values · PLIFE", href: "/dna#mvv", text: v.word })),
  ...cyn.youth.map((v) => ({ title: v.word, section: "CYN Values · YOUTH", href: "/dna#cyn", text: v.word })),
  { title: "The CYN Handshake", section: "Our DNA", href: "/dna#cyn", text: cyn.handshake },
  ...launchSteps.map((s) => ({ title: `Step ${s.n}: ${s.title}`, section: "Start a SCOM", href: `/launch#step-${s.n}`, text: [...s.points, ...s.draft].join(" ") })),
  { title: "Underground status", section: "Start a SCOM", href: "/launch#outcomes", text: outcomes.underground.body },
  ...strategies.items.map((s) => ({ title: s.title, section: "Keep SCOM going", href: "/launch#strategies", text: s.body })),
  ...programSegments.map((p) => ({ title: `${p.title} (${p.minutes} min)`, section: "30-Minute Program", href: "/program", text: p.body })),
  ...games.map((g) => ({ title: g.name, section: "Games", href: "/resources#games", text: `${g.how} ${g.lesson} ${g.verse} ${g.theme}` })),
  ...topics.map((t) => ({ title: t.category, section: "Exhortation Topics", href: "/resources#topics", text: `${t.idea} ${t.verses.join(" ")}` })),
  ...exhorterEssentials.map((e) => ({ title: e.title, section: "Exhorter Essentials", href: "/resources#essentials", text: e.body })),
  ...roles.map((r) => ({ title: r.role, section: "Core Team", href: "/team#roles", text: r.duties.join(" ") })),
  ...ethics.map((e, i) => ({ title: `Ethic ${i + 1}`, section: "SCOM Ethics", href: "/team#ethics", text: [e.rule, ...(e.detail ?? [])].join(" ") })),
  ...faqs.map((f) => ({ title: f.q, section: "FAQ", href: "/faq", text: f.a })),
  ...majorEvents.map((m) => ({ title: m.name, section: "Major Events", href: "/testimonies#events", text: m.body })),
  ...regions.map((r) => ({ title: r.name, section: "Regions", href: "/testimonies#regions", text: r.coordinator ?? "Coordinator to be confirmed" })),
];
