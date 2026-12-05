import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const translations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/translations' }),
  schema: z.object({
    articleId: z.string(),
    title: z.string(),
    translationType: z.enum(['full', 'summary']),
    summary: z.string(),
    translator: z.string().default('AI 辅助翻译与人工校对'),
    updatedAt: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { translations };
