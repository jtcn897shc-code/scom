# SCOM International: session handoff

Read this first if you are a new Claude session picking up this project. It covers what was built, the skills that were installed and used, how the site was made, and what is still open.

---

## 1. Project snapshot

- **What it is:** a website and web app for **JIL Church Worldwide SCOM** (School Outreach Ministry). It replaces the yearly printed manual with a living, international manual that church plants use to start and run SCOM in their local schools.
- **Brief from the user:** not boring; carries the JIL DNA; interactive, with 3D, motion, transitions and a moving background. Required sections: Home, FAQ, Testimonies, Resources, plus anything else essential. This is a **draft v1**; better media (Higgsfield) will come later.
- **Stack:** Next.js 16.4.6 (App Router, Turbopack), React 19.3, Tailwind v4, GSAP 3 + `@gsap/react`, Lenis, React Three Fiber + drei, fuse.js, qrcode.react.
- **Repository and branch:** `jtcn897shc-code/scom`, branch `claude/funny-lamport-54ad4b`. There is no PR yet.
- **Links:**
  - Production: https://scom-ten.vercel.app. This is the **first** deploy and does **not** include the mobile value-card fix.
  - Latest preview, public, with the fix: https://scom-jcwlxlcav-chandlerdestura-7505s-projects.vercel.app
- **Status:**
  - All 11 routes build and lint cleanly.
  - Playwright interaction tests passed.
  - Mobile checked at 390px.
  - Drafted copy is visibly flagged in the UI with `<Draft>` tags.

## 2. Source materials

| Source | How it was read | Notes |
|---|---|---|
| Google Doc "SCOM Manual" (ID `1Rj8PWmmTGToyAMueuSSu6xmEMa0uq5XsGJJTnAveBqk`, 19 tabs) | Google Drive connector, `read_file_content` | Verbatim text went into `content/*.ts`. One history paragraph is cut off in the doc ("…and to ent") and is kept as-is. |
| Branding PDF (`scom_branding.pdf`, uploaded in chat; not in the repo) | `pdftotext` for copy and rules; `pdftoppm` page previews to see the layouts; `pdfimages` to extract photos (converted to `.webp` in `public/images/`); hex colours taken by sampling pixels | It defines the palette, the stacked uppercase type, the jagged photo cutouts, the checkerboards and the scribbles. |
| Fonts named in the PDF | General Sans (free, Fontshare) is self-hosted as `app/fonts/GeneralSans-Variable.woff2`. Favorit Mono is paid, so **Geist Mono** stands in. | Swap point: `--font-mono` in `app/globals.css`. |

**Brand palette:**

| Colour | Hex |
|---|---|
| Green | `#70FF00` |
| Pink | `#F00BFC` |
| Orange | `#EE4714` |
| Yellow | `#F7EB00` |
| Blue | `#3B4BFF` |
| Ink | `#020202` |
| Paper | `#FFFFFF` |

Text on bright colours is always ink.

## 3. Skills

> The brand-agnostic design process, skill routing and QA gate live in [DESIGN.md](DESIGN.md).

All skills are installed in `.claude/skills/`. Each one was cloned from GitHub into a temp folder, and its skill folders were copied in. `eslint.config.mjs` ignores `.claude/**`, and `.vercelignore` keeps them out of deploys.

| Skill(s) | Source | Used? |
|---|---|---|
| `gsap-core`, `gsap-frameworks`, `gsap-performance`, `gsap-plugins`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-utils`, `llms.txt` | github.com/greensock/gsap-skills | **Yes**, see below. |
| `lenis` | github.com/darkroomengineering/lenis | **Yes**, see below. |
| `taste-skill` | github.com/Leonxlnx/taste-skill | **Read, then partly overridden.** Its anti-slop rules (plain copy, one idea per section, real photos) were followed. Its limits on shaders and 3D for non-tech sites were deliberately set aside, because the user explicitly asked for 3D, motion and a moving background. |
| `web-design-guidelines` | vercel-labs/agent-skills (`skills/web-design-guidelines/SKILL.md`) | Installed only; there was no formal audit run. |
| `ui-ux-pro-max`, `design`, `design-system`, `brand`, `banner-design`, `slides`, `ui-styling` | github.com/nextlevelbuilder/ui-ux-pro-max-skill | Installed only. |
| `afk`, `better-accessibility`, `better-colors`, `better-interface`, `better-layout`, `better-motion`, `better-typography`, `better-ui`, `better-writing`, `break`, `build-design`, `explain-interface`, `interface-review`, `state-machine`, `upskill`, `variant` | github.com/jakubkrehel/skills | Installed only. |
| React Bits | github.com/DavidHDev/react-bits | The repo has no skills, so there was nothing to install. |
| **React Bits Pro, `skill-cinematic`** | `npx shadcn@latest add @reactbits-pro/skill-cinematic` | **Pending.** shadcn reports the `@reactbits-pro` registry as unknown. The user must supply the registry URL and API key, which go in `components.json` under `registries`. |

**How GSAP and Lenis were applied:**

- `lib/gsap.ts` registers ScrollTrigger, SplitText and DrawSVGPlugin once, and re-exports `gsap`, `useGSAP` and `prefersReducedMotion()`.
- Every animation runs inside `useGSAP({ scope })`, so it is cleaned up on unmount.
- `SplitHeadline` uses SplitText with `mask: "lines"` and `autoSplit: true`, which re-splits when the fonts load or the page resizes.
- `components/motion/SmoothScroll.tsx` creates Lenis with `autoRaf: false` and drives it from `gsap.ticker`, calling `lenis.on("scroll", ScrollTrigger.update)` and `gsap.ticker.lagSmoothing(0)`. It exports `getLenis()` for anchor scrolling.
- Reduced motion turns Lenis off and skips the tweens. The CSS also zeroes durations.

**Good next uses:**

- `better-accessibility` or `interface-review` for an audit pass.
- `web-design-guidelines` against `app/**`.
- `gsap-performance` if the shader pages feel heavy on low-end phones.

## 4. Decisions made with the user

1. **Missing content:** draft it and flag it. Drafted text is wrapped or marked with `<Draft>` and listed under §9.
2. **Access:** a public link for now. Vercel SSO protection was turned **off** for project `scom`. Gate the site once leadership approves it.
3. **Stack and host:** Next.js on Vercel.
4. **Photos:** taken from the branding PDF until the Higgsfield media is ready.
5. **Mobile value cards (PLIFE and YOUTH):**
   - Phones (`<sm`) get a plain, always-readable row instead of a flip card.
   - Larger screens get a flip card that flips on hover (mouse) or on tap (touch). The back-face text size is computed from the longest word, so "Faithfulness" and "Outstanding Service to Others" fit.

## 5. Build process (the order actually followed)

1. **Read everything:** all 19 doc tabs and the PDF (text, page previews, images, colours).
2. **Plan,** then ask the user the four questions in §4.
3. **Scaffold:** `create-next-app` (TypeScript, Tailwind, App Router). Read `node_modules/next/dist/docs/`, because `AGENTS.md` warns that Next 16 differs from training data. Added the dependencies.
4. **Brand layer:** tokens in `app/globals.css` (`@theme inline`), the General Sans and Geist Mono fonts, and the utility classes `.display`, `.label`, `.mono-copy`, `.bar`, `.grain`, `.checker` and `.bw`.
5. **Content as data:** every piece of copy lives in typed `content/*.ts` files, verbatim from the doc where possible. Pages only lay it out. `content/search.ts` builds the ⌘K index from those files.
6. **Motion layer:** `components/motion/*` (SmoothScroll, SplitHeadline, Reveal, Scribble, Marquee, Magnetic, Tilt, Counter), plus the checkerboard page transition in `app/template.tsx`.
7. **3D:**
   - `HeroField` is a full-screen GLSL shader: fbm domain warp, quantized into the brand colour bands, with pixelation, grain and a mouse influence.
   - `Globe` has Fibonacci points, region pins, bezier arcs from the Philippines and an atmosphere shader.
   - Both load through `components/three/Lazy.tsx` with `dynamic(..., { ssr: false })`.
8. **Pages:** Home, `/dna`, `/launch`, `/program`, `/resources`, `/team`, `/testimonies`, `/faq`, `/directory`, `/reporting`, `/about`, and a 404.
9. **Screenshot QA loop:** Playwright full-page shots at 1440 and 390 wide. Each one was checked, fixed and shot again (the fixes are in §7).
10. **Lint and build clean:** this needed fixes for the React 19 hook rules.
11. **Interaction tests in Playwright:** ⌘K search and navigation, the launch stepper and its hash links, the menu, the FAQ accordion, and reduced motion.
12. **Deploy:** a Vercel preview through the CLI. The first deploy became production at `scom-ten.vercel.app`.
13. **Mobile value-card fix** (from a user screenshot), checked for overflow at 4 widths, then redeployed.
14. **Public access:** PATCHed the project with `{"ssoProtection": null}`.

## 6. Architecture map

```
app/
  layout.tsx          fonts, SmoothScroll, Nav, CommandPalette, <main id="main">, Footer
  template.tsx        checkerboard page-transition overlay (has a .failsafe CSS fallback)
  globals.css         tokens, utility classes, keyframes, reduced-motion + print rules
  page.tsx            home
  <route>/page.tsx    dna, launch, program, resources, team, testimonies, faq,
                      directory, reporting, about
content/              ALL copy: site, dna, launch, program, games, topics, team,
                      testimonies, faq, about, search
lib/gsap.ts           plugin registration + prefersReducedMotion()
lib/accent.ts         static Tailwind class maps per brand colour (never build class names dynamically)
components/
  layout/   Nav (full-screen menu), PageHero, CommandPalette (⌘K, fuse.js), Footer
  motion/   SmoothScroll, SplitHeadline, Reveal, Scribble, Marquee, Magnetic, Tilt, Counter
  three/    HeroField (shader), Globe, Lazy (client-only dynamic imports)
  ui/       Draft, Cutout (jagged photo), Headline, Stacked, Checker, Accordion,
            FlipCard, PrintButton, QR
  sections/ LaunchStepper, ProgramClock, GamesLibrary, TopicsGrid,
            RegionsExplorer, HorizontalGallery
public/images/        photos taken from the PDF (.webp) + logos.png
```

**Rules for editing content:**

- Change the copy in `content/*.ts` only, never inside the page files. `README.md` has a table of which file feeds which page.
- Text that was **not** in the manual must stay marked with `<Draft>` (or the content file's `draft` field) until the content owner approves it.
- The launch stepper reads `#step-N` and `#outcomes` from the URL, and the search index links to them. Keep those anchors if you restructure the page.

## 7. Gotchas learned

- **Next 16 is not the Next you know.** Read `node_modules/next/dist/docs/` before using an API. `cacheComponents` is on. The layout uses `LayoutProps<"/">`. `next dev` rewrites `AGENTS.md`, so commit that change rather than fighting it.
- **Restart the server after a build.** `pkill` missed `next-server`, and the old build kept serving 500 errors. Use `fuser -k 3100/tcp`, then `next start -p 3100`.
- **No dynamic Tailwind classes** (for example `` `group-hover:${x}` ``). Use static maps like `lib/accent.ts`.
- **React 19 lint rules:**
  - `react-hooks/set-state-in-effect`: use lazy `useState`, event handlers, or a rAF or `hashchange` callback instead of setting state in an effect.
  - `react-hooks/immutability`: compute derived arrays at module level (see the `arcs` reduce in ProgramClock).
- **⌘K search:** the input needs `autoFocus`, or the first keystrokes are lost. `show()` resets the query.
- **Visual problems fixed during screenshot QA:**
  - a scribble covering text;
  - "CAMPUS" breaking mid-word;
  - a blue element on a blue section;
  - an orphan card in a 10-card grid (now `lg:grid-cols-5`);
  - the checker overlapping the nav;
  - kickers invisible on white sections (`opacity-70`).
  Check every page at **390px and 1440px**.
- **Fallbacks:**
  - SplitText and Reveal render visible text when JS or GSAP is unavailable.
  - The transition overlay has a pure-CSS `.failsafe` that hides it after 2.2 seconds if JS never runs.
- **Flip cards on phones** overflowed and were unusable. Phones now get a static row (`components/ui/FlipCard.tsx`), and the back face uses container-query units.
- **Production deploys:** `vercel deploy --prod` was **blocked by the session's permission classifier**. Deploy previews instead, and promote them in the Vercel dashboard (or ask the user to allow prod deploys explicitly).
- **Ignore files:** `.claude/` must stay in `.vercelignore` and in the ESLint ignores, or uploads and lint runs blow up.

## 8. QA and deploy recipes

```bash
npm run lint && npm run build
fuser -k 3100/tcp; npx next start -p 3100 &
```

**Playwright screenshots** (pre-installed Chromium). WebGL needs SwiftShader:

```js
const { chromium } = require('playwright');
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
// viewport 1440x900 and 390x844; scroll the page first so ScrollTrigger reveals fire,
// then page.screenshot({ fullPage: true })
```

**Vercel**, from a cloud session: the agent proxy injects the credentials for `api.vercel.com`, so pass a dummy token.

- Team: `chandlerdestura-7505s-projects` (`team_d9Q2LskiYrT3WFPJt15bF0YY`).
- Project: `scom` (`prj_f6dBONLKHts84eW5Fjn4E26U3UBx`).

```bash
# preview deploy
npx vercel@latest deploy --yes --token=dummy --scope=chandlerdestura-7505s-projects

# promote a preview to production (needs the user's OK)
npx vercel@latest promote <deployment-url> --token=dummy --scope=chandlerdestura-7505s-projects

# re-enable protection later (gate the site)
curl -X PATCH "https://api.vercel.com/v9/projects/prj_f6dBONLKHts84eW5Fjn4E26U3UBx?teamId=team_d9Q2LskiYrT3WFPJt15bF0YY" \
  -H "Content-Type: application/json" \
  -d '{"ssoProtection":{"deploymentType":"all_except_custom_domains"}}'
```

(The Vercel account has no 2FA. The user was sent the link to set it up.)

## 9. Open items / next steps

- [ ] **Content owner review** of everything marked `<Draft>`:
  - game write-ups (`content/games.ts`);
  - exhorter prayers;
  - core team duties;
  - extra FAQs;
  - the launch-step "draft" bullets.
- [ ] **Testimonies:** only Vancouver is real. Other regions show "pending" (`content/testimonies.ts`).
- [ ] **Speeches** on `/about` are placeholders.
- [ ] **History paragraph** is cut off in the source doc ("…and to ent"); get the full text.
- [ ] **Anonymous question form:** `askFormUrl` in `content/site.ts` is `#ask`. Wire it to a real form (Google Form, or a Supabase table).
- [ ] **Directory** links to the Google Sheet. Confirm its sharing settings.
- [ ] **Favorit Mono licence:** buy it, then swap `--font-mono`.
- [ ] **Higgsfield media:** replace the PDF photos and add video or 3D hero assets.
- [ ] **React Bits Pro `skill-cinematic`:** needs the registry URL and key.
- [ ] **Promote** the latest preview to `scom-ten.vercel.app`, so production gets the card fix.
- [ ] **Lighthouse and performance pass** (not run yet). Watch the shader cost on low-end Android.
- [ ] **Accessibility audit** with the installed `better-accessibility` / `web-design-guidelines` skills.
- [ ] **Gate the site** (Vercel protection or auth) once it is approved; then open a PR to the default branch.
