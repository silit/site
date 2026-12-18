// The llms.txt checker's reader on Cloudflare Workers: POST { site } -> what /llms.txt, /llms-full.txt and
// /robots.txt of that site say. The same answers as api/llms-txt.js on Vercel (the rules live in api/_lib/llms.js and
// are shared); only the request, the response and the reader (worker/read-text.js) are the Workers kind.
// Requests have to come from a page of this site, and one visitor gets a limited number per ten minutes.
import { getText } from './read-text.js';
import { normalizeSite, checkLlms, checkFull, checkRobots, movedTo } from '../api/_lib/llms.js';

const LIMIT = 20; // checks per visitor ...
const WINDOW = 10 * 60 * 1000; // ... in ten minutes (per running copy of the Worker: a brake, not a meter)
const KEEP = 5 * 60 * 1000; // one site's result is reused for five minutes
const hits = new Map();
const cache = new Map();

const bare = (h) => String(h || '').toLowerCase().replace(/^www\./, '').replace(/:\d+$/, '');
const hostOf = (url) => { try { return bare(new URL(url).host); } catch (e) { return ''; } };

function fromThisSite(request) {
  const from = hostOf(request.headers.get('origin') || request.headers.get('referer') || '');
  return !!from && (from === bare(new URL(request.url).host) || from === 'silitlabs.com');
}

function allowed(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  if (list.length >= LIMIT) { hits.set(ip, list); return false; }
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW)) hits.delete(k);
  return true;
}

async function readBody(request) {
  const raw = await request.text();
  if (raw.length > 4096) return {};
  try { return JSON.parse(raw || '{}'); } catch (e) { return {}; }
}

function send(status, body, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex', ...extra },
  });
}

// Reads the three files with `get(path)` and says what they mean. -> the result, or { error } when the site did
// not answer at all (then the site itself is the problem, not its files).
export async function inspect(host, get) {
  const started = Date.now();
  const [llms, full, robots] = await Promise.all([get('/llms.txt'), get('/llms-full.txt'), get('/robots.txt')]);
  if ([llms, full, robots].every((r) => !r.status)) {
    const to = movedTo(llms) || movedTo(robots);
    if (to) return { error: `${host} sends its visitors to ${to}. Check that address instead.` };
    return { error: llms.error === 'no such site' ? `We could not find ${host}. Check the spelling, or try again in a minute.` : `We could not reach ${host} (${llms.error || 'no answer'}). Try again in a minute.` };
  }
  return { host, llms: checkLlms(llms), full: checkFull(full), robots: checkRobots(robots), ms: Date.now() - started };
}

// `read` is for the tests: a getText that may reach their stand-in server.
export async function handleLlmsTxt(request, { read = getText } = {}) {
  if (request.method !== 'POST') return send(405, { error: 'Use the form on the page.' }, { Allow: 'POST' });
  if (!fromThisSite(request)) return send(403, { error: 'This check only runs from silitlabs.com.' });
  const ip = request.headers.get('cf-connecting-ip') || String(request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (!allowed(ip)) return send(429, { error: 'That is a lot of checks in a short time. Try again in a few minutes.' });

  const body = await readBody(request);
  const site = normalizeSite(body && body.site);
  if (site.error) return send(400, { error: site.error });
  const host = site.host;

  const kept = cache.get(host);
  if (kept && Date.now() - kept.at < KEEP) return send(200, kept.data);

  const hosts = [host, host.startsWith('www.') ? host.slice(4) : 'www.' + host];
  const data = await inspect(host, (path) => read(`https://${host}${path}`, { allowedHosts: hosts, timeoutMs: 6000, maxBytes: 512000 }));
  if (data.error) return send(200, data);
  cache.set(host, { at: Date.now(), data });
  if (cache.size > 300) cache.delete(cache.keys().next().value);
  return send(200, data);
}
