// Builds an llms.txt file from what a visitor types in the llms.txt generator (src/pages/tools/llms-txt-generator.astro).
// The output follows the proposal at llmstxt.org, the same rules the llms.txt checker applies (api/_lib/llms.js):
// "# Title", "> summary", optional plain text, then "## Section" headings over lists of "- [Title](https://address): note".
// A path such as /pricing is joined to the site's address, so every link in the file is a full address.
// No network and no browser APIs, so the page and the tests (tests/llms-txt.test.mjs) use the same code.

const one = (s) => String(s == null ? '' : s).replace(/\s+/g, ' ').trim();

// 'yourbusiness.com' or 'https://yourbusiness.com/about' -> 'https://yourbusiness.com'. '' when it is not a web address.
export function siteBase(input) {
  let s = one(input);
  if (!s) return '';
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(s)) s = 'https://' + s;
  try {
    const u = new URL(s);
    if (!/^https?:$/.test(u.protocol) || !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(u.hostname)) return '';
    return `${u.protocol}//${u.host}`;
  } catch (e) {
    return '';
  }
}

// A page address as typed -> the address to write. '/pricing' and 'pricing' are joined to the site,
// 'www.example.com/a' gets https://, a full address is kept. Without a site, a path stays as typed.
export function fullUrl(input, base = '') {
  const s = one(input).replace(/\s/g, '');
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) return s;
  // 'about.html' is a page of the site, not a domain
  const file = !s.includes('/') && /\.(html?|php|aspx?|md|txt|pdf|xml|json)([?#]|$)/i.test(s);
  if (!file && /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$)/i.test(s)) return 'https://' + s;
  if (!base) return s;
  return base + (s.startsWith('/') ? s : '/' + s);
}

// Text that would break a Markdown line: brackets in a link title, parentheses and spaces in an address,
// and a # or > at the start of a line, which would make it a heading or a summary.
const titleText = (s) => one(s).replace(/[[\]]/g, '');
const urlText = (s) => s.replace(/\(/g, '%28').replace(/\)/g, '%29');
const plainLine = (s) => one(s).replace(/^[#>]+\s*/, '');

// fields: { name, site, summary, details, sections: [{ name, links: [{ title, url, note }] }] }
// -> the text of the file, ending with a newline. A section is written only when it has at least one link with
// an address; a link without a title takes its address as the title.
export function buildLlms(fields = {}) {
  const base = siteBase(fields.site);
  const lines = [];
  const name = plainLine(fields.name);
  if (name) lines.push(`# ${name}`, '');
  const summary = plainLine(fields.summary);
  if (summary) lines.push(`> ${summary}`, '');
  const details = String(fields.details || '').split(/\n\s*\n/).map(plainLine).filter(Boolean);
  for (const p of details) lines.push(p, '');
  for (const sec of fields.sections || []) {
    const links = (sec.links || [])
      .map((l) => ({ url: fullUrl(l.url, base), title: titleText(l.title), note: one(l.note) }))
      .filter((l) => l.url);
    if (!links.length) continue;
    lines.push(`## ${plainLine(sec.name) || 'Pages'}`, '');
    for (const l of links) lines.push(`- [${l.title || l.url.replace(/^https?:\/\//i, '')}](${urlText(l.url)})${l.note ? `: ${l.note}` : ''}`);
    lines.push('');
  }
  while (lines.length && lines[lines.length - 1] === '') lines.pop();
  return lines.length ? lines.join('\n') + '\n' : '';
}
