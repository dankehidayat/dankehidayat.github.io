import { getCollection, type CollectionEntry } from 'astro:content';

export type ReviewEntry = CollectionEntry<'reviews'>;
export type ReviewKind = ReviewEntry['data']['kind'];
export type ReviewStatus = ReviewEntry['data']['status'];

export const reviewKindOrder: ReviewKind[] = ['manga', 'light-novel', 'fiction', 'non-fiction'];
export const reviewStatusOrder: ReviewStatus[] = ['reading', 'completed'];

export const reviewKindLabels: Record<ReviewKind, string> = {
    manga: 'Manga',
    'light-novel': 'Light novel',
    fiction: 'Fiction',
    'non-fiction': 'Non-fiction'
};

export const reviewGroupLabels: Record<ReviewKind, string> = {
    manga: 'Manga',
    'light-novel': 'Light novels',
    fiction: 'Fiction',
    'non-fiction': 'Non-fiction'
};

export const reviewStatusLabels: Record<ReviewStatus, string> = {
    reading: 'Reading',
    completed: 'Completed'
};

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

    return published.sort((a, b) => {
        const order =
            reviewKindOrder.indexOf(a.data.kind) - reviewKindOrder.indexOf(b.data.kind);
        if (order !== 0) return order;
        return a.data.title.localeCompare(b.data.title);
    });
}

export async function getReviewPages(): Promise<ReviewEntry[]> {
    const entries = await getReviews();
    return entries.filter(reviewHasBody);
}

export function groupReviewsByKind(entries: ReviewEntry[]) {
    return reviewKindOrder
        .map((kind) => ({
            kind,
            label: reviewGroupLabels[kind],
            entries: entries.filter((entry) => entry.data.kind === kind)
        }))
        .filter((group) => group.entries.length > 0);
}

export function getStatusReviews(entries: ReviewEntry[], status: ReviewStatus) {
    return entries.filter((entry) => entry.data.status === status);
}
