// Checks every link in the built site (dist/). Run after `npm run build`.
// Internal links must resolve to a built file or a known anchor; external links must answer < 400.
// Exit code 1 if anything is broken, so it can gate CI.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const pages = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p); else if (p.endsWith('.html')) pages.push(p);
});
walk(dist);

const ids = new Map();
const links = [];
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  const route = '/' + path.relative(dist, file).replace(/index\.html$/, '').replace(/\.html$/, '');
  ids.set(route, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  for (const m of html.matchAll(/\shref="([^"]+)"/g)) links.push({ from: route, href: m[1].replace(/&amp;/g, '&') });
}

const broken = [];
const external = new Map();
for (const { from, href } of links) {
  if (href.startsWith('mailto:')) continue;
  if (/^https?:\/\//.test(href)) { if (!external.has(href)) external.set(href, from); continue; }
  const [p, hash] = href.split('#');
  if (p === '') { if (hash && !ids.get(from)?.has(hash)) broken.push(`${from} → ${href} (missing #${hash})`); continue; }
  const target = p === '' ? from : p.endsWith('/') || !path.extname(p) ? p.replace(/\/?$/, '/') : p;
  const file = path.join(dist, target.endsWith('/') ? target + 'index.html' : target);
  if (!fs.existsSync(file)) { broken.push(`${from} → ${href} (missing file)`); continue; }
  if (hash && target.endsWith('/') && !ids.get(target)?.has(hash)) broken.push(`${from} → ${href} (missing #${hash})`);
}

const skip = (u) => /\/\/localhost|sunildhakad01\.github\.io|linkedin\.com|scholar\.google\.com|orcid\.org|doi\.org|sslip\.io|streamlit\.app/.test(u); // own domain; streamlit.app (EpiSense demo, redirects through a cookie check); sslip.io (Seva Setu demo host, unreachable from CI sandbox); LinkedIn, Google Scholar, ORCID and IEEE Xplore (via doi.org) block bots
const results = await Promise.all([...external].map(async ([url, from]) => {
  if (skip(url)) return { url, from, status: 'skipped' };
  try {
    const r = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'portfolio-link-check' } });
    return { url, from, status: r.status };
  } catch (e) { return { url, from, status: `error: ${e.cause?.code ?? e.message}` }; }
}));
for (const r of results) if (r.status !== 'skipped' && !(typeof r.status === 'number' && r.status < 400)) broken.push(`${r.from} → ${r.url} (${r.status})`);

console.log(`${pages.length} pages, ${links.length} links, ${external.size} unique external (${results.filter((r) => r.status === 'skipped').length} skipped).`);
if (broken.length) { console.log('\nBroken:\n' + broken.map((b) => '  ' + b).join('\n')); process.exit(1); }
console.log('All links OK.');
