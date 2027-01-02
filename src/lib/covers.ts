import type { ImageMetadata } from 'astro';

const covers = import.meta.glob('/src/assets/covers/*.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default'
}) as Record<string, ImageMetadata>;

export function coverFor(id: string, coverSlug?: string): ImageMetadata | undefined {
    const slug = coverSlug ?? id;
    for (const [path, image] of Object.entries(covers)) {
        if (path.replace(/\.[^.]+$/, '').endsWith(`/${slug}`)) {
            return image;
        }
    }
    return undefined;
}
