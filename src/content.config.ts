import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categories } from './data/categories';

const categoryIds = categories.map((category) => category.id) as [string, ...string[]];

const articles = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(categoryIds),
    level: z.enum(['inicial', 'intermedio']),
    lastReviewed: z.coerce.date(),
    relatedArticles: z.array(reference('articles')).max(3).default([]),
    keywords: z.array(z.string()).default([]),
    glossary: z
      .array(
        z.object({
          term: z.string(),
          definition: z.string(),
          sectionId: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
          aliases: z.array(z.string()).optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { articles };
