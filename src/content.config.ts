import { glob } from 'astro/loaders';
import { defineCollection, z, type ImageFunction } from 'astro:content';

const imageSchema = (image: ImageFunction) =>
    z.object({
        src: image(),
        alt: z.string().optional()
    });

const seoSchema = (image: ImageFunction) =>
    z.object({
        title: z.string().min(5).max(120).optional(),
        description: z.string().min(15).max(160).optional(),
        image: imageSchema(image).optional(),
        pageType: z.enum(['website', 'article']).default('website')
    });

const projects = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            description: z.string().optional(),
            publishDate: z.coerce.date(),
            isFeatured: z.boolean().default(false),
            facts: z.array(z.string()).default([]),
            seo: seoSchema(image).optional()
        })
});

const blog = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            description: z.string().min(10).max(300),
            publishDate: z.coerce.date(),
            updatedDate: z.coerce.date().optional(),
            tags: z.array(z.string()).default([]),
            draft: z.boolean().default(false),
            seo: seoSchema(image).optional()
        })
});

const reviews = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/reviews' }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            creator: z.string(),
            kind: z.enum(['manga', 'light-novel', 'fiction', 'non-fiction']),
            status: z.enum(['reading', 'completed']).default('completed'),
            summary: z.string().optional(),
            cover: z.string().optional(),
            tags: z.array(z.string()).default([]),
            draft: z.boolean().default(false),
            links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
            seo: seoSchema(image).optional()
        })
});

export const collections = { blog, projects, reviews };
