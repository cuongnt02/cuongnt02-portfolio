import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.date(),
    description: z.string().optional(),
    draft: z.boolean().optional().default(false),
  }),
});

const projects = defineCollection({
  schema: z.object({
    name: z.string(),
    description: z.string(),
    status: z.enum(['active', 'wip', 'archived']).default('wip'),
    link: z.string().optional(),
    draft: z.boolean().optional().default(false),
  }),
});

export const collections = { blog, projects };