import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    project: z.string(),
    description: z.string(),
    overview: z.string(),
    role: z.string(),
    collaboration: z.string(),
    updated: z.coerce.date(),
  }),
});

export const collections = { work };
