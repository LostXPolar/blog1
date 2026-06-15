import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';

// Astro 5 Content Layer: load every Markdown/MDX file in src/content/blog
// via the glob loader, with a type-safe frontmatter schema.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
