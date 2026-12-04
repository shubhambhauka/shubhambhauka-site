// Content collections. A blog post = one Markdown file in src/content/writing/.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    // draft: true → not built at all (keep work-in-progress here).
    draft: z.boolean().default(false),
    // sample: true → built, but shows a "sample post, replace me" banner and is noindex.
    sample: z.boolean().default(false),
  }),
});

export const collections = { writing };
