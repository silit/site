// Tests for silitlabs.com on Cloudflare Workers (worker/, scripts/cloudflare-files.mjs). Run: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { readFileSync } from 'node:fs';
import worker, { reportHeaders, passToReport } from '../worker/index.js';
import { handleLlmsTxt } from '../worker/llms-txt.js';
import { getText } from '../worker/read-text.js';
import { redirectsFile, headersFile } from '../scripts/cloudflare-files.mjs';

const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));
const SITE = 'https://silitlabs.com';
const assets = { calls: [], fetch(req) { this.calls.push(new URL(req.url).pathname); return new Response('asset', { status: 200 }); } };

test('every redirect of vercel.json is in _redirects, permanent ones as 308, the report\'s left to the Worker', () => {
  const file = redirectsFile(vercel.redirects);
  for (const r of vercel.redirects) {
    const line = `${r.source} ${r.destination} 308`;
    if (/^\/(ai-visibility-report|check)(\/|$)/.test(r.source)) assert.ok(!file.includes(`${r.source} `), 'left out: ' + r.source);
    else assert.ok(file.split('\n').includes(line), 'missing: ' + line);
  }
});

test('the cache headers of vercel.json are in _headers', () => {
  const file = headersFile(vercel.headers);
  for (const h of vercel.headers) {
    const path = h.source.replace(/\(\.\*\)$/, '*');
    assert.ok(file.includes(path + '\n'), 'missing path: ' + path);
    for (const x of h.headers) assert.ok(file.includes(`  ${x.key}: ${x.value}`), 'missing header on ' + path);
  }
});

test('the report\'s redirects answer 308 and keep the query string', async () => {
  for (const [from, to] of [['/ai-visibility-report/', '/ai-visibility-report'], ['/ai-visibility-report/sample/', '/ai-visibility-report/sample'], ['/check', '/ai-visibility-report'], ['/check/', '/ai-visibility-report']]) {
    const res = await worker.fetch(new Request(SITE + from + '?ref=x'), { ASSETS: assets });
    assert.equal(res.status, 308, from);
    assert.equal(res.headers.get('location'), to + '?ref=x');
  }
});

test('other paths are static files', async () => {
  assets.calls.length = 0;
  const res = await worker.fetch(new Request(SITE + '/guides/'), { ASSETS: assets });
  assert.equal(await res.text(), 'asset');
  assert.deepEqual(assets.calls, ['/guides/']);
});

test('the report gets the visitor\'s address, its own path under /_vr, the method and the body', async () => {
  let seen;
  const env = { ASSETS: assets, REPORT: { async fetch(req) { seen = { url: req.url, method: req.method, headers: Object.fromEntries(req.headers), body: await req.text() }; return new Response('{"ok":true}', { status: 201, headers: { 'Set-Cookie': 'a=b' } }); } } };
  const req = new Request(SITE + '/check/start?x=1', { method: 'POST', body: '{"site":"example.com"}', headers: { origin: SITE, 'content-type': 'application/json', 'cf-connecting-ip': '203.0.113.9', 'cf-ray': 'abc', 'x-forwarded-for': '6.6.6.6' } });
  const res = await worker.fetch(req, env);
  assert.equal(res.status, 201);
  assert.equal(res.headers.get('set-cookie'), 'a=b');
  assert.equal(new URL(seen.url).pathname + new URL(seen.url).search, '/_vr/check/start?x=1');
  assert.equal(seen.method, 'POST');
  assert.equal(seen.body, '{"site":"example.com"}');
  assert.equal(seen.headers['x-forwarded-for'], '203.0.113.9', 'the visitor, not a spoofed header');
  assert.equal(seen.headers.origin, SITE);
  assert.ok(!('cf-ray' in seen.headers) && !('cf-connecting-ip' in seen.headers));
});

test('without the report binding the test address is used, and without that the answer is 503', async () => {
  const real = globalThis.fetch;
  let target;
  globalThis.fetch = async (url) => { target = String(url); return new Response('report page', { status: 200 }); };
  try {
    const res = await passToReport(new Request(SITE + '/ai-visibility-report/sample'), { REPORT_ORIGIN: 'https://report.example/' });
    assert.equal(target, 'https://report.example/_vr/ai-visibility-report/sample');
    assert.equal(await res.text(), 'report page');
    assert.equal((await passToReport(new Request(SITE + '/ai-visibility-report'), {})).status, 503);
  } finally { globalThis.fetch = real; }
});

test('reportHeaders keeps the visitor\'s own headers', () => {
  const h = reportHeaders(new Request(SITE + '/ai-visibility-report', { headers: { cookie: 'vr=1', 'user-agent': 'UA', 'cf-connecting-ip': '198.51.100.4' } }));
  assert.equal(h.get('cookie'), 'vr=1');
  assert.equal(h.get('user-agent'), 'UA');
  assert.equal(h.get('x-real-ip'), '198.51.100.4');
  assert.equal(h.get('x-forwarded-host'), 'silitlabs.com');
});

test('the llms.txt reader on Workers: POST only, from this site only, and the same answers', async () => {
  assert.equal((await handleLlmsTxt(new Request(SITE + '/api/llms-txt'))).status, 405);
  const post = (body, headers) => new Request(SITE + '/api/llms-txt', { method: 'POST', body: JSON.stringify(body), headers });
  assert.equal((await handleLlmsTxt(post({ site: 'example.com' }, { origin: 'https://elsewhere.com' }))).status, 403);
  assert.equal((await handleLlmsTxt(post({ site: 'localhost' }, { origin: SITE }))).status, 400);
  const files = { '/llms.txt': '# Example\n\n> A shop.\n\n## Pages\n\n- [Home](https://example.com/)\n', '/llms-full.txt': null, '/robots.txt': 'User-agent: *\nAllow: /\n' };
  const read = async (url) => {
    const path = new URL(url).pathname;
    return files[path] ? { ok: true, status: 200, url, contentType: 'text/plain', text: files[path] } : { ok: false, status: 404, url, contentType: 'text/html', text: '<html></html>' };
  };
  const res = await handleLlmsTxt(post({ site: 'example.com' }, { origin: SITE, 'cf-connecting-ip': '192.0.2.1' }), { read });
  const data = await res.json();
  assert.equal(res.status, 200);
  assert.equal(data.host, 'example.com');
  assert.equal(data.llms.state, 'valid');
  assert.equal(res.headers.get('x-robots-tag'), 'noindex');
});

test('the reader follows redirects only on the site itself, caps the size and keeps its deadline', async () => {
  const server = http.createServer((req, res) => {
    if (req.url === '/moved') { res.writeHead(301, { Location: '/llms.txt' }); return res.end(); }
    if (req.url === '/away') { res.writeHead(302, { Location: 'https://elsewhere.example/llms.txt' }); return res.end(); }
    if (req.url === '/big') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('x'.repeat(5000)); }
    if (req.url === '/slow') { setTimeout(() => { res.writeHead(200); res.end('late'); }, 1500); return; }
    if (req.url === '/llms.txt') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('# Title\n'); }
    res.writeHead(404); res.end('nope');
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  const opts = { allowedHosts: [`127.0.0.1:${server.address().port}`], allowPorts: true };
  try {
    const moved = await getText(base + '/moved', opts);
    assert.equal(moved.ok, true);
    assert.equal(moved.text, '# Title\n');
    assert.equal((await getText(base + '/away', opts)).error, 'redirects to another site');
    const big = await getText(base + '/big', { ...opts, maxBytes: 1000 });
    assert.equal(big.text.length, 1000);
    assert.equal(big.truncated, true);
    assert.equal((await getText(base + '/slow', { ...opts, timeoutMs: 300 })).error, 'timed out');
    assert.equal((await getText(base + '/missing', opts)).status, 404);
    assert.equal((await getText(base + '/llms.txt', { allowedHosts: opts.allowedHosts })).error, 'redirects to another site', 'a port is refused outside the tests');
  } finally { server.close(); }
});
