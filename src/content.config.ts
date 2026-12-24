import { connected } from './data/library';
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articleSchema = z.strictObject({
  title: z.string().trim().min(1),
  // Keep the calendar date as text to avoid YAML timestamp conversion.
  publishedAt: z.iso.date({ error: '请填写带引号的有效 YYYY-MM-DD 日期，例如 "2026-01-05"。' }),
  description: z.string().trim().min(1).optional(),
  slug: z.string().optional(),
});

function articleCollection(directory: string) {
  return defineCollection({
    loader: connected ? async () => [] : glob({
      base: `./src/content/${directory}`,
      pattern: '**/*.md',
      // Preserve each source entry so a conflicting public slug cannot overwrite it.
      generateId: ({ entry }) => entry,
    }),
    schema: articleSchema,
  });
}

export const collections = {
  reviews: articleCollection('reviews'),
  'short-posts': articleCollection('short-posts'),
};
