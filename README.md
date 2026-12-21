# Sunil Dhakad — portfolio

Static site built with [Astro](https://astro.build). Theme: **Intelligence. Engineered.** — every claim on the site links to the file it comes from.

## Run

```bash
npm install
npm run dev          # http://localhost:4321
npm run check        # type & template checks
npm run build        # static output in dist/
npm run verify:links # every internal anchor and external link in dist/
```

## Where things live

| Path | What |
|---|---|
| `src/data/projects.ts` | **Source of truth** for projects: curated order (`rank`), evidence with source links, architecture layers |
| `src/data/profile.ts` | Name, positioning, links, about text, founder section. `null` links are hidden |
| `src/data/research.ts` | Publications (empty until verified), research areas, research practice |
| `src/data/expertise.ts` | Expertise areas and the Engineering Atlas (skill → projects) |
| `src/data/journey.ts` | Milestones |
| `src/content/work/*.md` | Case studies (frontmatter: role, collaboration, overview) |
| `src/components/` | UI: Hero, SelectedWork (filters), Expertise (atlas), InsideTheSystem (architecture), CommandPalette, … |
| `scripts/` | `check-links.mjs`, `sync-github.mjs` (build-time GitHub metadata, fails on renamed/archived repos), `og.cjs` (social image) |

## Updating content

- **Add a publication:** add an entry to `publications` in `src/data/research.ts` with its real status (`published`, `accepted`, `under-review`, `preprint`). The section and recruiter view pick it up automatically.
- **Add the resume:** put the file at `public/resume.pdf`. Download links appear on the next build; until then they are not rendered.
- **Add an email / Scholar / ORCID:** fill the `null` fields in `src/data/profile.ts`.
- **Add a project:** add it to `projects.ts`. It only appears in the default view if it has a `rank`. A filter tab appears only when at least one project has that category.

## Deploy

Any static host works (`dist/`). Set `SITE_URL` at build time to the real domain (canonical URLs, sitemap, Open Graph).

**GitHub Pages:** create a repository named `sunildhakad01.github.io`, push, then *Settings → Pages → Source: GitHub Actions*, and run the **Deploy to GitHub Pages** workflow (manual by design). For a custom domain, set the repository variable `SITE_URL` and add the domain under Pages settings.

**Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output `dist`, environment variable `SITE_URL`.
