import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    titleAr: z.string(),
    description: z.string(),
    descriptionAr: z.string(),
    category: z.string(),
    categoryAr: z.string(),
    image: z.string().optional(),
    order: z.number().default(0),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    titleAr: z.string(),
    client: z.string().optional(),
    location: z.string(),
    locationAr: z.string(),
    year: z.number(),
    image: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { products, projects };
