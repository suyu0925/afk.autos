import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const commonFields = {
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  date: z.iso.date(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
};

const httpUrl = z.url({ protocol: /^https?$/ });

export const collections = {
  posts: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
    schema: z.object(commonFields),
  }),
  notes: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
    schema: z.object(commonFields),
  }),
  projects: defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: z.object({
      ...commonFields,
      featured: z.boolean().default(false),
      status: z.enum(['制作中', '已上线', '已归档']),
      link: httpUrl.optional(),
      repository: httpUrl.optional(),
    }),
  }),
};
