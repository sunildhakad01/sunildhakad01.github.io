// Build-time GitHub sync: reads the repositories named in src/data/projects.ts, fetches their public metadata,
// writes src/data/github.generated.json, and fails if a curated repository is missing, archived or renamed.
// GITHUB_TOKEN is optional (rate limits) and only ever read here, at build time — it never reaches the browser.
// New repositories are NOT added to the site: the curated list in projects.ts is the source of truth.
import fs from 'node:fs';

const src = fs.readFileSync(new URL('../src/data/projects.ts', import.meta.url), 'utf8');
const owner = 'sunildhakad01';
const repos = [...new Set([...src.matchAll(/\$\{GH\}\/([A-Za-z0-9_.-]+)/g)].map((m) => m[1]))];

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'portfolio-sync' };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const out = {};
const problems = [];
for (const name of repos) {
  const r = await fetch(`https://api.github.com/repos/${owner}/${name}`, { headers });
  if (!r.ok) { problems.push(`${name}: HTTP ${r.status}`); continue; }
  const j = await r.json();
  if (j.full_name !== `${owner}/${name}`) problems.push(`${name}: now ${j.full_name} (renamed?)`);
  if (j.archived) problems.push(`${name}: archived`);
  out[name] = { description: j.description, language: j.language, stars: j.stargazers_count, pushedAt: j.pushed_at, license: j.license?.spdx_id ?? null, homepage: j.homepage || null };
}

if (Object.keys(out).length) {
  fs.writeFileSync(new URL('../src/data/github.generated.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
  console.log(`Wrote metadata for ${Object.keys(out).length} repositories.`);
}
if (problems.length) { console.error('Problems:\n  ' + problems.join('\n  ')); process.exit(1); }
