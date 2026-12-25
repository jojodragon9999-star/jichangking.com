import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pillars = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pillars' }),
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    description: z.string(),
    canonicalPath: z.string(),
    tier: z.enum(['S+', 'S', 'A', 'B', 'C']).default('S+'),
    categoryLabel: z.string(),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),
    answerFirst: z.string(),
    evidenceNote: z.string(),
    updatedAt: z.string().default('2026-12-25'),
    faqs: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
  }),
});

export const collections = { pillars };
