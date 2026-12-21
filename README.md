# Sunil Dhakad — portfolio

Static site built with [Astro](https://astro.build). Concept: **Beyond One Discipline**. Engineering first, with research, writing, planning and markets around it. Every number links to the file it comes from.

- `docs/REDESIGN.md`: audit, design system, information architecture, test results, deploy steps
- `docs/CONTENT-INVENTORY.md`: every fact on the site, with its source and verification status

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
| `src/data/profile.ts` | Name, positioning, links, first-person biography |
| `src/data/projects.ts` | Projects: order (`rank`), homepage slot (`tier`), card fields, evidence with source links, architecture layers |
| `src/data/research.ts` | Publications with real status and a `verify` flag; research areas; research practice |
| `src/data/life.ts` | Education, recognition, certifications, experience, leadership, writing, planning, markets |
| `src/data/expertise.ts` | Engineering atlas (skill → project, paper, course or role) |
| `src/content/work/*.md` | Case studies |
| `src/lib/verify.ts` | Hides `verify: 'confirm'` items and `pending` fields unless `PUBLIC_SHOW_PENDING=1` |
| `src/styles/global.css` | Design tokens |
| `src/assets/portrait.*` | The portrait (optional; a placeholder holds the frame until it exists) |

## Updating content

See section 8 of `docs/REDESIGN.md`. In short: edit the data file, mark anything unchecked with `verify: 'confirm'`, and preview it with `PUBLIC_SHOW_PENDING=1 npm run build && npx astro preview`.

## Deploy

Any static host works (`dist/`). Set `SITE_URL` at build time to the real domain (canonical URLs, sitemap, Open Graph).

**GitHub Pages:** create a repository named `sunildhakad01.github.io`, push, then *Settings → Pages → Source: GitHub Actions*, and run the **Deploy to GitHub Pages** workflow (manual by design). For a custom domain, set the repository variable `SITE_URL` and add the domain under Pages settings.

**Netlify / Vercel / Cloudflare Pages:** build command `npm run build`, output `dist`, environment variable `SITE_URL`.
