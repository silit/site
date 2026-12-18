// Reads a public text file of a website a visitor asked us to check (robots.txt, llms.txt), on Cloudflare Workers.
// The same rules as api/_lib/fetch-safe.js on Vercel: only http and https, no ports, only the site's own hosts,
// redirects followed only on those hosts, bodies capped, one deadline for the whole request. Private and special
// addresses need no lookup of our own here: a Worker cannot reach them (Cloudflare refuses them), and the checker
// only takes public names (normalizeSite in api/_lib/llms.js).
export const UA = 'Mozilla/5.0 (compatible; SilitLabsTools/1.0; +https://silitlabs.com/tools/llms-txt-checker/)';

const bare = (h) => String(h || '').toLowerCase().replace(/^www\./, '');
const hostAllowed = (u, allowed) => allowed.some((a) => bare(a) === bare(u.host));
const literalIp = (host) => /^[0-9.]+$/.test(host) || host.includes(':') || host.startsWith('[');

// A name that does not resolve. In production a Worker's fetch answers 530 with Cloudflare error 1016 (or throws);
// locally the runtime throws a DNS error.
const noSuchSite = (e) => /dns|enotfound|getaddrinfo|name not resolved|no such host/i.test(String((e && (e.message || e.code)) || e));

async function readCapped(res, maxBytes, deadline) {
  if (!res.body) return { text: '', truncated: false };
  const reader = res.body.getReader();
  const chunks = [];
  let size = 0;
  let truncated = false;
  for (;;) {
    const left = deadline - Date.now();
    if (left <= 0) { reader.cancel().catch(() => {}); throw Object.assign(new Error('timeout'), { code: 'ETIMEOUT' }); }
    const { done, value } = await reader.read();
    if (done) break;
    if (size + value.length > maxBytes) {
      chunks.push(value.slice(0, Math.max(0, maxBytes - size)));
      size = maxBytes;
      truncated = true;
      reader.cancel().catch(() => {});
      break;
    }
    chunks.push(value);
    size += value.length;
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const c of chunks) { all.set(c, at); at += c.length; }
  return { text: new TextDecoder('utf-8').decode(all), truncated };
}

// GET a text file on one of `allowedHosts`. Never throws: { ok, status, url, contentType, text, truncated, error }.
// `allowPorts` is for the tests only, to reach their stand-in server.
export async function getText(url, { timeoutMs = 6000, maxBytes = 512000, allowedHosts = [], allowPorts = false } = {}) {
  const deadline = Date.now() + timeoutMs;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  let current = url;
  try {
    for (let hops = 0; hops <= 4; hops++) {
      const u = new URL(current);
      if (!/^https?:$/.test(u.protocol) || (u.port && !allowPorts) || !hostAllowed(u, allowedHosts)) return { ok: false, status: 0, url: current, error: 'redirects to another site' };
      if (literalIp(u.hostname) && !allowPorts) return { ok: false, status: 0, url: current, error: 'blocked address' };
      const res = await fetch(current, {
        method: 'GET',
        redirect: 'manual',
        signal: ctrl.signal,
        headers: { 'User-Agent': UA, Accept: 'text/plain,text/markdown;q=0.9,*/*;q=0.5' },
      });
      const location = res.headers.get('location');
      if (res.status >= 300 && res.status < 400 && location) {
        if (res.body) res.body.cancel().catch(() => {});
        current = new URL(location, current).toString();
        continue;
      }
      if (res.status === 530) {
        const body = (await res.text()).slice(0, 2000);
        if (/1016/.test(body)) return { ok: false, status: 0, url: current, error: 'no such site' };
        return { ok: false, status: 530, url: current, contentType: res.headers.get('content-type') || '', text: body, truncated: false };
      }
      const { text, truncated } = await readCapped(res, maxBytes, deadline);
      return { ok: res.status >= 200 && res.status < 300, status: res.status, url: current, contentType: res.headers.get('content-type') || '', text, truncated };
    }
    return { ok: false, status: 0, url: current, error: 'too many redirects' };
  } catch (e) {
    const timedOut = (e && (e.code === 'ETIMEOUT' || e.name === 'AbortError')) || Date.now() >= deadline;
    return { ok: false, status: 0, url: current, error: timedOut ? 'timed out' : noSuchSite(e) ? 'no such site' : 'error' };
  } finally {
    clearTimeout(timer);
  }
}
