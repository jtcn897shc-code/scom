export const site = {
  name: "SCOM International",
  short: "SCOM",
  full: "School Outreach Ministry",
  church: "Jesus Is Lord Church Worldwide",
  tagline: ["Transforming lives.", "Transforming campuses.", "Transforming nations."],
  purpose:
    "To create a welcoming and recognizable space that connects students across different schools, bringing together faith, community, and shared experiences under one identity.",
  lastUpdated: "November 29, 2026",
  directoryUrl:
    "https://docs.google.com/spreadsheets/d/1UwzY0DE1GfwjUJ21p3Zm5sunZFEIlWOW_eYtVTg6tcQ/edit?usp=sharing",
  // Placeholder until the team creates the anonymous question form (FAQ tab, "QR Code Concept").
  askFormUrl: "#ask",
};

export type Accent = "green" | "pink" | "orange" | "yellow" | "blue";

export const accents: Accent[] = ["green", "pink", "orange", "yellow", "blue"];

export const nav: { href: string; label: string; short: string; accent: Accent; blurb: string }[] = [
  { href: "/dna", label: "Our DNA", short: "DNA", accent: "green", blurb: "Where we came from and what we carry." },
  { href: "/launch", label: "Start a SCOM", short: "Launch", accent: "pink", blurb: "Six steps from prayer to first gathering." },
  { href: "/program", label: "The 30-Minute Program", short: "Program", accent: "orange", blurb: "The flow of every SCOM, minute by minute." },
  { href: "/resources", label: "SCOM Resources", short: "Resources", accent: "yellow", blurb: "Games, exhortation topics and prayers." },
  { href: "/team", label: "Core Team & Ethics", short: "Team", accent: "blue", blurb: "Who serves, and how we carry ourselves." },
  { href: "/testimonies", label: "Testimonies", short: "Stories", accent: "green", blurb: "What God is doing on campuses worldwide." },
  { href: "/faq", label: "FAQ", short: "FAQ", accent: "pink", blurb: "Straight answers to the hard questions." },
  { href: "/directory", label: "SCOM Directory", short: "Directory", accent: "orange", blurb: "Find an active SCOM near you." },
  { href: "/reporting", label: "Reporting & Budget", short: "Reporting", accent: "yellow", blurb: "Report a SCOM. Request a budget." },
  { href: "/about", label: "About this Manual", short: "About", accent: "blue", blurb: "Dedication, speeches and the team behind it." },
];
