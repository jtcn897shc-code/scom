# DESIGN.md: how I design

This file describes a design process, not a brand. It is meant for any designer or agent session doing UI work in this repo, or in any other project it is copied into.

- **The brand** (colours, fonts, logos, voice) comes from the project's own brand document. In this repo that is README.md (Brand) and HANDOFF.md.
- **The method** comes from this file: how to think, the order of work, which skill to load when, and what not to ship.

---

## 1. How to use this file

1. Read this file before any UI work.
2. Read the project's brand source.
3. Follow the phases in §3 in order. Each phase names the skill to load, so the skill files are only opened when needed.
4. Before calling anything done, run the QA gate in §7.

## 2. Core beliefs

- **Content first.** Real copy goes into typed data files (for example `content/*.ts`). Pages only lay it out, and layout serves the words. Design with the real copy, because the longest real string is the one that breaks the layout.
- **Never invent silently.** When something is missing, either ask for it or draft it and mark it visibly as draft (a `<Draft>` tag or a `draft` field). A reviewer must be able to tell real content from drafted content.
- **One system, not many effects.** Choose 2–3 signature moves taken from the brand and repeat them everywhere: for example a type treatment, a photo treatment and one motif. Anything that isn't part of the system is dropped.
- **Every motion has a job.** Each animation should do one of: guide the eye, show a state change, reward an action, or set the mood once, at the hero. If an animation does none of these, delete it.
- **The brief beats the skill.** Skills hold good defaults. When the user's brief conflicts with one, the brief wins, and the override is written down (in the handoff or the PR) so nobody reverts it later.
- **Contrast is not negotiable.** Text on a bright colour uses the darkest ink. Every text-on-colour pairing is checked; none are guessed.
- **Phone is the real test.** A hover-only interaction gets a separate design for touch devices, not a fallback added afterwards.
- **Look at it.** Code that compiles proves nothing. Check every page in a real browser at phone and desktop widths, after every change.
- **Ask few questions, and only ones that change the build.** Stack, hosting, access, missing content, assets. Everything else gets a sensible default that is stated out loud.

## 3. The process

| # | Phase | Inputs → outputs | Load |
|---|---|---|---|
| 1 | **Intake** | Every source, read in full (docs, PDFs, links, screenshots) → a list of what exists, what is missing, and the 3–5 questions that change the build | taste-skill (to frame the direction) |
| 2 | **Brand extraction** | Brand PDF or site → palette (from sampled pixels, not guessed), fonts (with licence status), photo treatment, motifs, voice. Tools: `pdftotext`, `pdftoppm` previews, `pdfimages`, then convert to `.webp` | brand, ui-ux-pro-max (for pairings when the brand is thin) |
| 3 | **Direction** | The extracted brand → 2–3 signature moves, the mood of the hero, and what is deliberately left out | taste-skill, variant (to explore 2–3 directions) |
| 4 | **System** | Tokens in CSS (`@theme`), a fluid type scale, gutter, utility classes, and a **static** class map for each accent colour | design-system, better-colors, better-typography |
| 5 | **Content as data** | The source copy → typed content files, a search index built from them, and draft flags | better-writing (microcopy, empty states, errors) |
| 6 | **Layout and pages** | Content + system → routes, sections, grids, and phone-first variants | better-layout, better-ui, build-design (when there is a Figma file or mock-up) |
| 7 | **Motion layer** | Pages → small reusable motion components: reveal, split headline, marquee, magnetic, counter, page transition | gsap-core, gsap-react, gsap-scrolltrigger, gsap-timeline, gsap-plugins, lenis, better-motion |
| 8 | **3D / shader** (only when the brief asks for it) | One hero field or object, lazy loaded on the client, with a static fallback and a reduced-motion version | gsap-performance |
| 9 | **QA loop** | Screenshots at 390 / 768 / 1024 / 1440 → fix → shoot again, until clean | interface-review, better-interface |
| 10 | **Accessibility and performance** | Keyboard, focus, ARIA, contrast, reduced motion, Lighthouse | better-accessibility, web-design-guidelines, gsap-performance |
| 11 | **Ship** | Lint, build, preview deploy, public share link, promote once approved, handoff doc | — |

Complex interactive components (steppers, wizards, multi-state cards) go through **state-machine** before any code is written: list the states and transitions first.

## 4. Skill routing

| When I need… | Load |
|---|---|
| Overall taste, anti-slop direction, a "this looks generic" fix | `taste-skill` |
| Tweens, easing, stagger, `matchMedia` | `gsap-core` |
| GSAP in React (`useGSAP`, scoping, cleanup) | `gsap-react` |
| Scroll-linked animation, pinning, scrub | `gsap-scrolltrigger` |
| Sequencing and choreography | `gsap-timeline` |
| SplitText, DrawSVG, Flip, Observer | `gsap-plugins` |
| clamp, mapRange, snap, random helpers | `gsap-utils` |
| Jank, FPS, heavy pages | `gsap-performance` |
| Smooth scroll, ScrollTrigger sync, anchors | `lenis` |
| GSAP in Vue or Svelte | `gsap-frameworks` |
| Palettes, contrast, semantic colour tokens | `better-colors` |
| Type scale, wrapping, truncation, font features | `better-typography` |
| Grouping, alignment, responsive structure | `better-layout` |
| Radius, shadows, icons, optical alignment | `better-ui` |
| Exact motion values, enter/exit recipes | `better-motion` |
| Labels, errors, empty states, voice | `better-writing` |
| WCAG 2.2, focus, ARIA, screen readers | `better-accessibility` |
| A ranked review across all of the above | `interface-review` / `better-interface` |
| A compliance audit against web interface guidelines | `web-design-guidelines` |
| Looking up styles, palettes, font pairings, UX rules | `ui-ux-pro-max` |
| Token architecture (primitive → semantic → component) | `design-system` |
| shadcn/Radix components, Tailwind patterns | `ui-styling` |
| Banners, social assets, decks, logos | `banner-design`, `slides`, `design`, `brand` |
| Turning a Figma file or image into code | `build-design` |
| Exploring alternatives side by side | `variant` |
| States and transitions for a complex component | `state-machine` |
| Explaining an interface to a stakeholder | `explain-interface` |

## 5. Rules with numbers

### Motion

- **Durations:**
  - micro feedback (hover, press): 120–200 ms;
  - UI state changes: 250–400 ms;
  - reveals: 0.8–1.2 s;
  - hero entrance: up to about 1.6 s in total.
- **Easing:** expo-out (`cubic-bezier(0.16, 1, 0.3, 1)`) for entrances, and a power ease in/out for loops. Never use linear, except for marquees and progress bars.
- **Stagger:** 0.03–0.08 s per item; cap the whole sequence at about 0.6 s.
- **Animate only `transform` and `opacity`.** Never animate layout properties.
- **Each scroll reveal fires once,** at about `top 85%`. Don't re-animate on scroll back.
- **React:** put every tween inside `useGSAP({ scope })`, and register plugins once in `lib/gsap.ts`.
- **Lenis:** create it with `autoRaf: false`, drive it from `gsap.ticker`, call `ScrollTrigger.update` on scroll, and set `lagSmoothing(0)`.
- **Reduced motion:**
  - skip the tweens and turn Lenis off;
  - zero the CSS durations;
  - the content must still render fully visible.
- **Failsafes:** any overlay or hidden-until-animated element gets a CSS fallback that reveals it if JavaScript never runs.

### Layout

- **Gutter:** `clamp(16px, 4vw, 56px)`; max content width of about 1440px.
- **Check widths:** 390, 768, 1024 and 1440. Nothing may scroll sideways at any of them.
- **Grids never leave an orphan.** Choose the column count from the item count (10 items → 5 columns, not 4).
- **Decorations never cover text or navigation.** Scribbles, checkers and stickers sit in safe zones and are hidden on phones if needed.
- **Hover-only UI** (flip cards, reveal-on-hover) gets its own phone layout that is always readable.
- **Sticky or pinned sections** are desktop only, unless they are tested on a real phone.

### Type

- A fluid `clamp()` scale. Display type is tight (line-height 0.85–0.95, negative tracking); body text is 1.4–1.6 line-height at 60–75 characters per line.
- **No mid-word breaks** in display type. Size it down instead of letting it break.
- When text must fit a box, size it with container-query units (`cqw`) based on the longest word.
- Split-line mask reveals are used only on display headlines, with `autoSplit` so they re-split on resize or font load.
- Self-host the fonts. When the brand font needs a paid licence, use a stand-in and leave one variable to swap it later.

### Colour

- Name tokens by role (`ink`, `paper`, `accent-*`), not by hue, in components.
- **Ink on bright colours.** Body text must reach at least 4.5:1 contrast, and large text at least 3:1.
- Secondary text on white uses ink at 70% opacity at minimum, never a pale grey.
- The same colour is never placed on the same colour (for example a blue card on a blue section).

### Interaction and accessibility

- A `:focus-visible` outline of 3px with an offset, in a colour that contrasts with every background.
- Tap targets are at least 44 × 44 px.
- Search and command palettes `autoFocus` their input, and reset when opened.
- Toggles use `aria-pressed`, accordions use `aria-expanded`, and decorative glyphs are `aria-hidden`.
- Deep links (`#step-3`) must open the matching state, and search results must link to them.

## 6. Anti-slop: I don't ship

- Purple-blue gradient blobs, glassmorphism or neon used as decoration with no reason to be there.
- Emoji used as icons.
- Everything centred.
- Three identical feature cards with icons.
- Lorem ipsum, fake stats, fake testimonials or invented quotes presented as real.
- Effects with no job: parallax on everything, cursor trails, or more than one competing hero animation.
- Class names built dynamically in Tailwind (`` `bg-${c}` ``). Use static maps.
- Text with no visible hierarchy, or more than 2 type families (plus 1 mono).
- Pale grey body text, or text sitting on a busy photo without a scrim.
- A design that only works with a mouse.
- 3D or shaders loaded on the server, or blocking the first paint.

## 7. QA gate

Before saying "done":

- [ ] `lint` and `build` are clean, and the production server has been restarted (kill the port first, so an old build doesn't keep serving).
- [ ] Full-page screenshots at 390 and 1440 for every route, each looked at and every issue fixed.
- [ ] Overflow check: for every card or text box, `scrollWidth <= clientWidth` at all 4 widths.
- [ ] Interaction run: navigation, menu, search, accordions, steppers, deep links.
- [ ] Reduced motion: everything is visible and nothing is stuck hidden.
- [ ] Keyboard only: you can reach everything, and the focus is always visible.
- [ ] Drafted content is visibly flagged.
- [ ] Lighthouse: performance at least 80 on mobile, accessibility at least 95 (or note why it fell short).

**Screenshot recipe** (headless Chromium needs SwiftShader for WebGL):

```js
const { chromium } = require('playwright');
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(url, { waitUntil: 'networkidle' });
// scroll to the bottom in steps so ScrollTrigger reveals fire, then:
await page.screenshot({ path: 'shot.png', fullPage: true });
```

**Overflow check:**

```js
await page.$$eval('[data-check]', els =>
  els.filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent));
```

## 8. Worked example: SCOM International

- **The brief overrode a skill.** The brief asked for "3D, motion, a moving background", while taste-skill restricts shaders to tech sites. The brief won: one lazy-loaded shader field in the brand colour bands, plus a globe on the testimonies page. The override was written down in HANDOFF.md, and taste-skill's other rules were kept (plain copy, real photos, one system).
- **The phone test caught a hover-only design.** The flip cards for the core values looked fine on desktop, but on phones the words overflowed and the cards flipped by accident. Following the rules above, phones got a static, always-readable row; desktops kept the flip; the back-face text was sized with `cqw` from the longest word; and the result was checked for overflow at 4 widths.

See [HANDOFF.md](HANDOFF.md) for the full build log.
