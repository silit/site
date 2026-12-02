import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readFileSync, readdirSync } from 'node:fs';

// The day each guide last changed (`updated` in its front matter, or else `date`), for <lastmod> in the sitemap.
// Other pages carry no date of their own, so they get no <lastmod> rather than a made-up one.
const GUIDES = new URL('./src/content/guides/', import.meta.url);
const guideDates = Object.fromEntries(
  readdirSync(GUIDES).filter((f) => f.endsWith('.md')).map((f) => {
    const head = readFileSync(new URL(f, GUIDES), 'utf8').split(/\n---\s*\n/)[0];
    const pick = (key) => (head.match(new RegExp(`^${key}:\\s*"?(\\d{4}-\\d{2}-\\d{2})"?\\s*$`, 'm')) || [])[1];
    return [f.slice(0, -3), pick('updated') || pick('date')];
  })
);

// Puts every table in a guide inside <div class="table-wrap">, so that a table wider than a phone scrolls
// sideways on its own instead of making the whole page wider (.table-wrap in global.css).
function wrapTables() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      if (child.type === 'element' && child.tagName === 'table') {
        return { type: 'element', tagName: 'div', properties: { className: ['table-wrap'] }, children: [child] };
      }
      walk(child);
      return child;
    });
  };
  return (tree) => walk(tree);
}

export default defineConfig({
  site: 'https://silitlabs.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Code blocks in guides are plain text to copy (a file, a line for the page head): styled in global.css, no colours.
  markdown: { syntaxHighlight: false, rehypePlugins: [wrapTables] },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      // The AI Visibility Report is served through rewrites (vercel.json), so Astro does not know its pages.
      customPages: ['https://silitlabs.com/ai-visibility-report', 'https://silitlabs.com/ai-visibility-report/sample'],
      serialize(item) {
        const guide = item.url.match(/\/guides\/([^/]+)\/$/);
        const day = guide && guideDates[guide[1]];
        if (day) item.lastmod = new Date(`${day}T00:00:00Z`).toISOString();
        return item;
      }
    })
  ]
});
