# SCOM International

The living manual for the **School Outreach Ministry (SCOM)** of Jesus Is Lord Church Worldwide. Church plants use it to start and run SCOMs on their campuses. It replaces the yearly "SCOM International Manual" document.

> Transforming lives. Transforming campuses. Transforming nations.

**Picking this up in a new session?** Start with [HANDOFF.md](HANDOFF.md): it lists the skills used, the build process, the gotchas, the deploy recipes and the open items. For the design process and which skill to use when, see [DESIGN.md](DESIGN.md).

## Editing content

All copy lives in typed files in `content/`. Change the text there; you don't need to touch any components.

| File | Page |
|---|---|
| `content/dna.ts` | Our DNA: history, timeline, MVV, CYN |
| `content/launch.ts` | Start a SCOM: 6 steps, outcomes, retention strategies |
| `content/program.ts` | The 30-minute program |
| `content/games.ts`, `content/topics.ts` | Resources: games library, exhortation topics, prayers |
| `content/team.ts` | Core team roles and ethics |
| `content/testimonies.ts` | Regions, coordinators, testimonies, major events |
| `content/faq.ts` | FAQ |
| `content/about.ts` | Speeches, credits, reporting & budget |
| `content/site.ts` | Navigation, tagline, directory link, last-updated date |

Copy written for this draft (not taken from the source manual) is marked on the site with a yellow **DRAFT · review: owner** tag. Each page owner should review it.

## Stack

Next.js (App Router), Tailwind CSS v4, GSAP (ScrollTrigger, SplitText, DrawSVG), Lenis smooth scroll, React Three Fiber (hero shader and testimony globe) and Fuse.js (⌘K search).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Brand

Colours: Bright Green `#70FF00`, Bold Pink `#F00BFC`, Vibrant Orange `#EE4714`, Vivid Yellow `#F7EB00`, Cobalt Blue `#3B4BFF`, Jet Black `#020202`. They are defined as tokens in `app/globals.css`.

Headlines use General Sans (Fontshare, self-hosted in `app/fonts`). The brand guide specifies Favorit Mono, but its PDF used an unlicensed trial copy, so Geist Mono stands in. To switch once the font is licensed, point `--font-mono` in `app/globals.css` at it.

Photos in `public/images` were extracted from the SCOM branding guide.
