import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const categories = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/categories' }),
  schema: z.object({
    title: z.string(),
    titleAr: z.string(),
    icon: z.string().default('cube'),
    order: z.number().default(0),
  }),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    titleAr: z.string(),
    description: z.string(),
    descriptionAr: z.string(),
    category: z.string(),
    image: z.string().optional(),
    pdfEn: z.string().optional(),
    pdfAr: z.string().optional(),
    bodyAr: z.string().optional(),
    order: z.number().default(0),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    titleAr: z.string(),
    image: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    pdfEn: z.string().optional(),
    pdfAr: z.string().optional(),
    bodyAr: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { categories, products, projects };
