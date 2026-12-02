import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Guides: SEO articles in Markdown. One file per guide in src/content/guides.
// `product` links the guide to a product page (a kit id or a template id); `tool` links it to a free tool
// (an id from TOOLS in src/data/report.js) and puts that tool's form under the guide; `category` groups guides on /guides/.
// `seoTitle` is the <title> when it should differ from the heading (`title` stays the H1 and the name in every list).
// `related` names up to four other guides (their file names) for the "Read next" list at the foot of the guide;
// without it the list takes the newest guides of the same category.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['Clinic documents', 'Clinic marketing', 'Webflow', 'AI search']),
    product: z.string().optional(),
    tool: z.string().optional(),
    related: z.array(z.string()).max(4).optional(),
    readMinutes: z.number()
  })
});

export const collections = { guides };
