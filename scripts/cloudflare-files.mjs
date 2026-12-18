// Turns the redirects and headers of vercel.json into dist/_redirects and dist/_headers, the files Cloudflare
// Workers static assets read. vercel.json stays the one place these rules are written. Run after `astro build`
// (npm run build:cloudflare). The report's own addresses (/ai-visibility-report, /check) are left out: the Worker
// answers those (worker/index.js), and rules in _redirects never reach requests the Worker handles.
import { readFileSync, writeFileSync } from 'node:fs';

const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const DIST = new URL('../dist/', import.meta.url);
const WORKER_PATHS = /^\/(ai-visibility-report|check)(\/|$)/;

// Vercel path patterns used here: plain paths, ":name*" for the rest of a path and "(.*)" for the same.
function pattern(source) {
  const p = source.replace(/\(\.\*\)$/, '*').replace(/:[a-z]+\*$/i, '*');
  if (/[()?+]|:[a-z]/i.test(p.replace(/\*$/, ''))) throw new Error(`vercel.json pattern not handled here: ${source}`);
  return p;
}

export function redirectsFile(rules) {
  const lines = [];
  for (const r of rules) {
    if (r.has || r.missing) throw new Error(`conditional redirect not handled here: ${r.source}`);
    if (WORKER_PATHS.test(r.source)) continue;
    const code = r.statusCode || (r.permanent === false ? 307 : 308);
    lines.push(`${pattern(r.source)} ${r.destination} ${code}`);
  }
  return lines.join('\n') + '\n';
}

export function headersFile(rules) {
  const blocks = [];
  for (const h of rules) {
    if (h.has || h.missing) throw new Error(`conditional header rule not handled here: ${h.source}`);
    blocks.push([pattern(h.source), ...h.headers.map((x) => `  ${x.key}: ${x.value}`)].join('\n'));
  }
  return blocks.join('\n') + '\n';
}

if (import.meta.url === `file://${process.argv[1]}`) {
  writeFileSync(new URL('_redirects', DIST), redirectsFile(vercel.redirects || []));
  writeFileSync(new URL('_headers', DIST), headersFile(vercel.headers || []));
  console.log(`dist/_redirects: ${(vercel.redirects || []).filter((r) => !WORKER_PATHS.test(r.source)).length} rules, dist/_headers: ${(vercel.headers || []).length} rules`);
}
