# Redesign — "Beyond One Discipline"

Branch: `redesign/beyond-one-discipline`. **Not merged and not deployed.** Production still serves `main`.

## 1. Audit of the existing site (`main`, commit 8bf62c0)

| Area | Finding | Decision |
|---|---|---|
| Positioning | Engineering only. The founder role was repeated in the intro, about, journey, founder section and JSON-LD | Engineering first, plus five connected dimensions. MediVault appears once as a project and once under Experience |
| Layout | Six long sections; the homepage carried the case-study depth | 13 short homepage sections; depth moved to `/work`, `/research`, `/journey` and `/beyond` |
| Typography | Newsreader with a system sans | Newsreader with Manrope (two families). The italic font was dropped for performance (§6) |
| Colour | Paper `#f4f1ea` with teal `#0b6b63` | Ivory `#f7f6f2`, forest `#174b3b`, sage, sand |
| Graphics | One hero loop diagram | Monogram, portrait frame, five-dimension graph, project line drawings, journey thread, illustrative market chart |
| Projects | Evidence grids on the homepage | Cards: domain, one sentence, one verified result, 3–5 tags. Evidence grids remain in the case studies, unchanged |
| Research | Two publications as cards | Editorial list: year, status pill, authors (name in bold), venue, DOI. Unconfirmed entries appear only in preview |
| Atlas | Skill → project | Skill → project, paper, course or role, in six groups that match the brief |
| Recruiter view | Projects, skills, publications, short education | Adds experience, education with scores, scholarships and certifications, and the resume button |
| Command palette | Sections and case studies | New pages and sections added |
| Navigation | Desktop only; hidden on mobile | Six items, plus a mobile menu button (Escape closes it) |
| Accessibility, SEO, performance | axe 0; Lighthouse 99–100 | Kept at axe 0 and Lighthouse 97–100 (§6) |
| Deploy | GitHub Actions to Pages, manual dispatch | Unchanged |

Kept as-is: all three case studies with their evidence, limitations and failed results; the evidence-link rule; the build-time resume check; the link checker; the CI workflow.

## 2. Design research

**Live research could not be done in this session.** The sandbox cannot reach the reference sites: every fetch failed DNS resolution. The notes below rely on prior knowledge of the references named in the brief and on established UX literature. **None of the reference links was confirmed reachable in this session.** Allow the hosts, or paste observations, and this section gets redone with live checks.

| Principle | Source (unverified this session) | Where it is applied |
|---|---|---|
| Progressive disclosure | nngroup.com/articles/progressive-disclosure | Homepage summaries → dedicated pages; `<details>` for certificates |
| Hick's law | lawsofux.com | Six nav items; filters only for categories that have projects |
| Aesthetic–usability effect | lawsofux.com | Restrained editorial type, so the content reads as considered |
| Gestalt: proximity, common region | — | Label column plus content column in every section head; cards grouped by tier |
| Cognitive load | Sweller | One idea per section; a single accent colour; no badge walls |
| F- and Z-pattern scanning | NN/g eye-tracking | Name, roles, headline at top left; portrait top right; CTAs in the first screen |
| Editorial long-form | lilianweng.github.io, simonwillison.net, distill.pub | Publication list, prose measure of about 64ch, numbers always with their sources |
| Personal identity in one screen | brittanychiang.com, leerob.com, rauno.me | Name, face, roles and a personal headline above the fold |
| Interaction as storytelling, used sparingly | bruno-simon.com, joshwcomeau.com | One signature motif (the thread), scroll-driven CSS only, nothing hidden without it |

Not adopted: 3D scenes, cursor effects, glassmorphism, bento grids, skill bars, scroll-jacking.

## 3. Three directions

- **A — Editorial Intelligence (chosen).** Warm ivory, forest green, graphite; serif headlines with a sans body; magazine-style asymmetry; an editorial portrait. It suits someone who writes as well as builds, and keeps engineering credible without the look of a dashboard.
- **B — Modern Research Studio.** Off-white, midnight blue, cobalt accents; architectural grids and scientific diagrams. Strong for research, but cold for the personal and Hindi editorial side, and closer to the current site.
- **C — Contemporary Personal Journal.** Warm neutrals, olive, paper texture. The most personal of the three, but it would weaken the recruiter read and the engineering credibility.

A carries both the engineering and the personal sides. Two touches are borrowed: B's diagram style for project thumbnails, and C's hand-drawn line as the journey thread.

## 4. Design system (`src/styles/global.css`)

- **Colour:** bg `#f7f6f2` · ink `#202622` · accent `#174b3b` · sage `#a9c5b5` · sand `#d9c9b4`. Dark theme ("night edition") with accent `#8fc3ab`. All text pairs pass WCAG AA (axe: 0 violations in both themes).
- **Type:** Newsreader Variable (display, opsz axis) with Manrope Variable (body). Devanagari falls back to Noto Serif/Sans Devanagari, Nirmala UI or Mangal; `[lang=hi]` sets the serif and a taller line height.
- **Tokens:** spacing `--s-1…9` (4 px base), radii `--radius-s/--radius/--radius-l`, `--border`, `--shadow`, motion `--dur-1/2/3` with `--ease`, and the type scale `--step--1…4`.
- **Motifs:**
  - the SD monogram, two letters with one underline;
  - the **thread**, one line that changes character by section: hand-drawn (education), stepped graph (experience), price-like (markets);
  - concentric "topographic" rings in the portrait frame;
  - project line drawings with a single accent.
- **Motion:**
  - entrances under 700 ms;
  - edges and threads drawn by scroll-driven CSS (`animation-timeline: view()`);
  - no JavaScript animation;
  - all motion off under `prefers-reduced-motion`;
  - without support, everything is simply visible.

## 5. Information architecture

Homepage sections, in order (follows the revised brief; nav = Work · Research · Journey · Beyond Work · About · Contact):

1. Hero (portrait)
2. Identity
3. Selected work
4. Research
5. Experience
6. Education
7. Recognition and certifications
8. Leadership
9. Writing
10. Planning
11. Markets
12. Expertise (atlas)
13. About
14. Contact

| Page | Contents |
|---|---|
| `/work/` | Archive with filters: All, AI & ML, Data Science, Software Engineering, Healthcare, Quantitative Finance, Generative AI. "Research" shows only when a research project exists |
| `/work/{id}/` | Case studies (unchanged content) |
| `/research/` | Publications, research areas, research practice |
| `/journey/` | Education (with coursework once confirmed), experience, recognition, certifications, leadership |
| `/beyond/` | Writing, planning, markets |
| `/recruiter/` | One page; prints cleanly |

Writing archive: genuine samples go in `writing.samples` in `src/data/life.ts`. The archive list renders only when that array is non-empty. No sample was invented.

## 6. Testing (run 21 Dec 2026 on the production build)

**Type check and build.** `astro check`: 0 errors, 0 warnings. The production build hides every "confirm" item: the HTML contains zero "to confirm" strings. The preview build shows 24 tags.

**Links.** `node scripts/check-links.mjs`: 10 pages, 342 links, all OK. 15 skipped: ORCID, Scholar, doi.org and LinkedIn block automated clients.

**Accessibility (axe-core 4, WCAG 2.1 AA plus best-practice).** 0 violations on 10 pages in both light and dark. No console errors.

**Interaction (`qa2.cjs`, Playwright, all pass).**
- One h1 per page.
- The first Tab reaches the skip link.
- Ctrl/⌘K opens the palette; it filters, and Enter navigates.
- Atlas selection sets `aria-pressed` and updates a live region.
- The archive filter shows the right count.
- Certificate `<details>` expand.
- Mobile menu: opens; Escape closes it and returns focus.
- With JavaScript disabled, the identity list, publications and thread all render.

**Responsive.** No horizontal overflow at 360, 390, 768, 1024, 1440 or 1920 px on 7 pages. On narrow screens the portrait moves above the headline, so name, face and roles share the first screen.

**Lighthouse 12** (Chromium headless, local gzip server like GitHub Pages; simulated throttling):

| Page | Mobile P / A / BP / SEO | Mobile LCP | CLS | Desktop |
|---|---|---|---|---|
| `/` | 98 / 100 / 100 / 100 | 2.0 s | 0 | 100 ×4, LCP 0.4 s |
| `/journey/` | 97 / 100 / 100 / 100 | 2.0 s | 0.066 | 100 ×4 |
| `/work/` | 98 / 100 / 100 / 100 | 2.0 s | 0 | 100 ×4 |
| `/research/` | 98 / 100 / 100 / 100 | 1.8 s | 0.001 | 100 ×4 |
| `/beyond/` | 98 / 100 / 100 / 100 | 2.0 s | 0 | 100 ×4 |
| `/recruiter/` | 98 / 100 / 100 / 100 | 1.8 s | 0.026 | 100 ×4 |
| `/work/seva-setu/` | 98 / 100 / 100 / 100 | 2.0 s | 0.039 | 100 ×4 |

TBT is 0 ms everywhere. The live site (`main`) measured in the same setup: mobile 99, LCP 1.7 s. A first redesign build measured 92 with LCP 2.7 s, which was traced to the two new font files. Removing the 144 kB Newsreader italic brought it to 98 / 2.0 s.

**Not tested:**
- Safari and Firefox;
- real phones;
- field Web Vitals and INP (lab TBT is 0 ms);
- the live URL (not reachable from here);
- screen readers other than through axe.

Screenshots: before in `qa/screenshots/` (current live design); after in `qa/redesign/` (production build of this branch).

## 7. Deploying (needs your approval)

1. Confirm or correct the items in `docs/CONTENT-INVENTORY.md`, and upload the portrait.
2. Merge `redesign/beyond-one-discipline` into `main` (for example through a pull request).
3. In GitHub, open **Actions → Deploy to GitHub Pages → Run workflow** on `main`. The site is published from the workflow; Pages Source must stay on "GitHub Actions".
4. The CI workflow runs type check, build and the link checker on every push.

To preview unconfirmed content locally:

```bash
PUBLIC_SHOW_PENDING=1 npm run build && npx astro preview
```

## 8. Updating content later

| To change… | Edit… |
|---|---|
| Portrait | Put the photo at `src/assets/portrait.jpg` (or .png/.webp). Adjust `focus` in `src/components/Portrait.astro` to move the crop. AVIF/WebP at 360–960 px are generated at build time |
| Resume | Put the PDF at `public/resume.pdf`. Every "Download resume" button appears automatically |
| Projects | `src/data/projects.ts`: `rank` sets the order; `tier: 'flagship'` gives it a homepage card (keep to five, each with a case study); any other tier lists it under “More projects & explorations”. Add a drawing in `src/components/Thumb.astro` for a new flagship. Case studies are `src/content/work/{id}.md` |
| Publications | `src/data/research.ts`. Set `verify: 'verified'` only once the DOI or official link resolves to that title. `status` must be the real one |
| Education, recognition, certifications, experience, leadership, writing samples | `src/data/life.ts`. Use `verify: 'confirm'` or `pending: ['field']` for anything not yet checked |
| Skills | `src/data/expertise.ts`. Every skill needs at least one target |
