import { getCollection, type CollectionEntry } from 'astro:content';

export type ShelfEntry = CollectionEntry<'shelf'>;
export type ShelfCategory = ShelfEntry['data']['category'];

export const categoryLabels: Record<ShelfCategory, string> = {
    manga: 'Manga',
    'light-novel': 'Light novels',
    anime: 'Anime',
    fiction: 'Fiction',
    'non-fiction': 'Letters & non-fiction',
    romance: 'Romance'
};

export const categoryOrder: ShelfCategory[] = ['manga', 'light-novel', 'anime', 'fiction', 'non-fiction', 'romance'];

const keptOutOfPublicList = /\byuri\b|\bgl\b/i;

function isPublicEntry(entry: ShelfEntry): boolean {
    const text = [
        entry.data.title,
        entry.data.english ?? '',
        entry.data.creator,
        entry.data.description,
        entry.data.note ?? '',
        entry.body ?? ''
    ].join(' ');
    return !keptOutOfPublicList.test(text);
}

export async function getShelf(): Promise<ShelfEntry[]> {
    const entries = (await getCollection('shelf')).filter(isPublicEntry);
    return entries.sort((a, b) => {
        const order =
            a.data.category === b.data.category
                ? 0
                : categoryOrder.indexOf(a.data.category) - categoryOrder.indexOf(b.data.category);
        if (order !== 0) return order;
        return a.data.title.localeCompare(b.data.title);
    });
}

export function groupShelf(entries: ShelfEntry[]) {
    return categoryOrder
        .map((category) => ({
            category,
            label: categoryLabels[category],
            entries: entries.filter((entry) => entry.data.category === category)
        }))
        .filter((group) => group.entries.length > 0);
}
