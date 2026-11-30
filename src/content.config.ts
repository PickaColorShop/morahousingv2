import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * Bilingual articles. One Markdown file per language in src/content/articles/{en,es}/.
 * Pair translations with the same `translationKey`; the file name becomes the URL slug.
 */
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    lang: z.enum(['en', 'es']),
    translationKey: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string(),
    readingMinutes: z.number().int().positive(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
