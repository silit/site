// silitlabs.com on Cloudflare Workers. The static Astro build (dist/) is served by Workers static assets, with the
// redirects and cache headers of vercel.json turned into dist/_redirects and dist/_headers at build time
// (scripts/cloudflare-files.mjs). This Worker only runs for the paths in run_worker_first (wrangler.jsonc):
// - /api/llms-txt: the llms.txt checker's reader (worker/llms-txt.js)
// - /ai-visibility-report and /check: passed on to the AI Visibility Report, under /_vr, as the Vercel rewrites did.
//   In production that is the report's own Worker through the REPORT service binding, so the visitor's address
//   arrives with the request. REPORT_ORIGIN (an address on the internet) is only for trying the site before the
//   report has moved: a proxy in between hides the visitor's address, and the report's limits count by it.
import { handleLlmsTxt } from './llms-txt.js';

const REPORT = /^\/(ai-visibility-report|check)(\/|$)/;
// The report's redirects from vercel.json (permanent, 308): they run before the rewrites there, so here too.
const REPORT_REDIRECTS = {
  '/ai-visibility-report/': '/ai-visibility-report',
  '/ai-visibility-report/sample/': '/ai-visibility-report/sample',
  '/check': '/ai-visibility-report',
  '/check/': '/ai-visibility-report',
};

function redirect(url, to) {
  return new Response(null, { status: 308, headers: { Location: to + url.search } });
}

// The headers a request keeps on its way to the report: the visitor's own, minus the ones the platform sets,
// plus the visitor's address where the report reads it (x-forwarded-for).
export function reportHeaders(request) {
  const headers = new Headers();
  for (const [k, v] of request.headers) {
    const key = k.toLowerCase();
    if (key === 'host' || key.startsWith('cf-') || key.startsWith('x-forwarded-') || key === 'x-real-ip') continue;
    headers.set(k, v);
  }
  const ip = request.headers.get('cf-connecting-ip');
  if (ip) {
    headers.set('x-forwarded-for', ip);
    headers.set('x-real-ip', ip);
  }
  headers.set('x-forwarded-host', new URL(request.url).host);
  headers.set('x-forwarded-proto', 'https');
  return headers;
}

export async function passToReport(request, env) {
  const url = new URL(request.url);
  const init = { method: request.method, headers: reportHeaders(request), redirect: 'manual' };
  if (request.method !== 'GET' && request.method !== 'HEAD') Object.assign(init, { body: request.body, duplex: 'half' });
  if (env.REPORT) {
    // The report's Worker reads the path after /_vr, as it did behind the Vercel rewrite.
    return env.REPORT.fetch(new Request(`https://report.internal/_vr${url.pathname}${url.search}`, init));
  }
  const origin = String(env.REPORT_ORIGIN || '').replace(/\/+$/, '');
  if (!origin) return new Response('The report is not connected.', { status: 503, headers: { 'Cache-Control': 'no-store' } });
  const res = await fetch(`${origin}/_vr${url.pathname}${url.search}`, init);
  return new Response(res.body, res);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const to = REPORT_REDIRECTS[url.pathname];
    if (to) return redirect(url, to);
    if (url.pathname === '/api/llms-txt') return handleLlmsTxt(request);
    if (REPORT.test(url.pathname)) return passToReport(request, env);
    return env.ASSETS.fetch(request);
  },
};
