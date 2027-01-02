import { getCollection, type CollectionEntry } from 'astro:content';

export type ReviewEntry = CollectionEntry<'reviews'>;
export type ReviewTag = ReviewEntry['data']['tags'][number];
export type ReviewStatus = ReviewEntry['data']['status'];

export const reviewTagOrder: ReviewTag[] = ['book', 'manga', 'anime'];
export const reviewStatusOrder: ReviewStatus[] = ['reading', 'completed'];

export const reviewStatusLabels: Record<ReviewStatus, string> = {
    reading: 'Reading',
    completed: 'Completed'
};

export function orderedReviewTags(tags: readonly ReviewTag[]): ReviewTag[] {
    return reviewTagOrder.filter((tag) => tags.includes(tag));
}

export function reviewHasBody(entry: ReviewEntry): boolean {
    return Boolean(entry.body?.trim());
}

export async function getReviews(): Promise<ReviewEntry[]> {
    const entries = await getCollection('reviews');
    const published = entries.filter((entry) => !entry.data.draft);

    for (const entry of published) {
        if (entry.data.status === 'completed' && !reviewHasBody(entry)) {
            throw new Error(
                `Published completed review "${entry.id}" needs review text in its body or draft: true.`
            );
        }
    }

    return published.sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export async function getReviewPages(): Promise<ReviewEntry[]> {
    const entries = await getReviews();
    return entries.filter(reviewHasBody);
}

export function getStatusReviews(entries: ReviewEntry[], status: ReviewStatus) {
    return entries.filter((entry) => entry.data.status === status);
}
