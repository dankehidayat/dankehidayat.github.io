import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getBlogPosts } from '../lib/blog';

export async function GET(context: APIContext) {
    const posts = await getBlogPosts();

    return rss({
        title: 'Danke Hidayat — Blog',
        description: 'My article and opinion about everything.',
        site: context.site ?? 'https://dankehidayat.my.id',
        items: posts.map((post) => ({
            title: post.data.title,
            pubDate: post.data.publishDate,
            description: post.data.description,
            link: `/blog/${post.id}/`
        }))
    });
}
