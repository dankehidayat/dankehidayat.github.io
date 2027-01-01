import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

function wordsIn(body: string | undefined): number {
    return (body ?? '')
        .replace(/```[\s\S]*?```/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length;
}

export async function getBlogPosts(options: { includeDrafts?: boolean } = {}): Promise<BlogPost[]> {
    const includeDrafts = options.includeDrafts ?? import.meta.env.PUBLIC_PREVIEW_DRAFTS === 'true';
    const posts = await getCollection('blog', ({ data }) => includeDrafts || !data.draft);
    return posts.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

export function readingMinutes(body: string | undefined): number {
    return Math.max(1, Math.ceil(wordsIn(body) / 200));
}

export function formatPostDate(date: Date): string {
    return new Intl.DateTimeFormat('en', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC'
    }).format(date);
}

export function groupPostsByYear(posts: BlogPost[]): { year: number; posts: BlogPost[] }[] {
    const years = [...new Set(posts.map((post) => post.data.publishDate.getUTCFullYear()))].sort((a, b) => b - a);
    return years.map((year) => ({
        year,
        posts: posts.filter((post) => post.data.publishDate.getUTCFullYear() === year)
    }));
}
