import { getCollection, type CollectionEntry } from 'astro:content';
import { readingCatalogueSource, type ReadingStatus } from '../data/reading-catalogue';

export type { ReadingStatus };

export type ShelfEntry = CollectionEntry<'shelf'>;
export type ShelfMedium = 'book' | 'anime';
export type BookFormat = 'manga' | 'light-novel' | 'fiction' | 'non-fiction';
export type ShelfGroupKey = BookFormat | 'anime';

export const formatLabels: Record<BookFormat, string> = {
    manga: 'Manga',
    'light-novel': 'Light novel',
    fiction: 'Fiction',
    'non-fiction': 'Non-fiction'
};

export const groupLabels: Record<ShelfGroupKey, string> = {
    manga: 'Manga',
    'light-novel': 'Light novels',
    fiction: 'Fiction',
    'non-fiction': 'Non-fiction',
    anime: 'Anime'
};

export const bookFormatOrder: BookFormat[] = ['manga', 'light-novel', 'fiction', 'non-fiction'];
export const groupOrder: ShelfGroupKey[] = [...bookFormatOrder, 'anime'];

export const statusLabels: Record<ReadingStatus, string> = {
    reading: 'Reading',
    rereading: 'Rereading',
    completed: 'Completed',
    planning: 'Planning',
    paused: 'Paused',
    dropped: 'Dropped'
};

export const animeStatusLabels: Record<ReadingStatus, string> = {
    reading: 'Watching',
    rereading: 'Rewatching',
    completed: 'Watched',
    planning: 'Planning',
    paused: 'Paused',
    dropped: 'Dropped'
};

export function statusLabelsFor(medium: ShelfMedium, status: ReadingStatus): string {
    return medium === 'anime' ? animeStatusLabels[status] : statusLabels[status];
}

export const statusOrder: ReadingStatus[] = ['reading', 'rereading', 'completed', 'planning', 'paused', 'dropped'];

export const statusDescriptions: Record<ReadingStatus, string> = {
    reading:
        'The books and manga I’m reading right now, sorted by chapters read so the ones I keep coming back to sit near the top.',
    rereading:
        'Books and manga I’m reading again, sorted by chapters read so the ones I keep returning to sit near the top.',
    completed: 'Everything I’ve finished, from manga and light novels to fiction and non-fiction, listed alphabetically.',
    planning: 'The books and manga waiting their turn, listed alphabetically.',
    paused: 'Books and manga I’ve set aside for now, listed alphabetically.',
    dropped: 'Books and manga I decided not to finish, listed alphabetically.'
};

export const watchingDescription = 'Anime I’ve watched, am watching, and the ones I still plan to get to.';

export const progressOrderNote = 'Sorted by chapters read, most first. Ties break by volumes read, then title.';

export interface CatalogueEntry {
    id: string;
    title: string;
    status: ReadingStatus;
    medium: ShelfMedium;
    format?: BookFormat;
    group: ShelfGroupKey;
    score?: number;
    chapters?: string;
    volumes?: string;
    detailSlug?: string;
}

export interface CatalogueSection {
    key: string;
    label: string;
    jumpLabel: string;
    entries: CatalogueEntry[];
}

const rawTitleAliases: Record<string, string> = {
    'haikei-arishi-hinisaku-hanatachie': 'Haikei, Arishi Hi ni Saku Hanatachi e',
    'koharu-to-minato': 'Koharu to Minato: Watashi no Partner wa Onna no Ko',
    'shuuniichido-classmate-wo-kau-hanashi':
        'Shuuniichido Classmate wo Kau Hanashi: Futari no Jikan, Iiwake no Gosen Yen'
};

const normalizeStrict = (value: string) => value.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();
const normalizeLoose = (value: string) => normalizeStrict(value).replace(/[^\p{L}\p{N}]+/gu, '');

const positiveScore = (value: number | null | undefined): number | undefined =>
    typeof value === 'number' && value > 0 ? value : undefined;

const progressValue = (value: string): string | undefined => {
    const trimmed = value.trim();
    return !trimmed || trimmed === '0' ? undefined : trimmed;
};

const readCount = (value?: string): number => {
    if (!value) return 0;
    const parsed = Number.parseInt(value.split('/')[0], 10);
    return Number.isNaN(parsed) ? 0 : parsed;
};

function bookFormatFor(entry: ShelfEntry): BookFormat {
    if (entry.data.medium !== 'book' || !entry.data.format) {
        throw new Error(`Shelf entry ${entry.id} must declare a book format.`);
    }
    return entry.data.format;
}

function groupForEntry(entry: ShelfEntry): ShelfGroupKey {
    return entry.data.medium === 'anime' ? 'anime' : bookFormatFor(entry);
}

export function formatLabelFor(entry: { medium: ShelfMedium; format?: BookFormat }): string {
    if (entry.medium === 'anime') return 'Anime';
    return formatLabels[entry.format ?? 'manga'];
}

export function statusPath(status: ReadingStatus): string {
    return status === 'reading' ? '/reading/' : `/reading/${status}/`;
}

export function shelfHref(medium: ShelfMedium, status: ReadingStatus): string {
    return medium === 'anime' ? `/watching/#watching-${status}` : statusPath(status);
}

export async function getShelf(): Promise<ShelfEntry[]> {
    const entries = await getCollection('shelf');
    return entries.sort((a, b) => {
        const aGroup = groupForEntry(a);
        const bGroup = groupForEntry(b);
        const order = aGroup === bGroup ? 0 : groupOrder.indexOf(aGroup) - groupOrder.indexOf(bGroup);
        if (order !== 0) return order;
        return a.data.title.localeCompare(b.data.title);
    });
}

export function groupShelf(entries: ShelfEntry[]) {
    return groupOrder
        .map((group) => ({
            group,
            label: groupLabels[group],
            entries: entries.filter((entry) => groupForEntry(entry) === group)
        }))
        .filter((group) => group.entries.length > 0);
}

let cataloguePromise: Promise<CatalogueEntry[]> | null = null;

async function buildCatalogue(): Promise<CatalogueEntry[]> {
    const shelf = await getShelf();
    const bookEntries = shelf.filter((entry) => entry.data.medium === 'book');

    const rawMatches = new Map<number, ShelfEntry>();
    const matchedShelfIds = new Set<string>();

    const matchRaw = (normalize: (value: string) => string) => {
        readingCatalogueSource.forEach((record, index) => {
            if (rawMatches.has(index)) return;
            const matches = bookEntries
                .filter(
                    (entry) =>
                        !matchedShelfIds.has(entry.id) &&
                        entry.data.format === record.format &&
                        [entry.data.title, rawTitleAliases[entry.id]]
                            .filter((title): title is string => Boolean(title))
                            .some((title) => normalize(title) === normalize(record.title))
                );
            if (matches.length === 1) {
                rawMatches.set(index, matches[0]);
                matchedShelfIds.add(matches[0].id);
            }
        });
    };

    matchRaw(normalizeStrict);
    matchRaw(normalizeLoose);

    const entries: CatalogueEntry[] = [];
    let rawIndex = 0;

    readingCatalogueSource.forEach((record, index) => {
        const existing = rawMatches.get(index);
        if (existing) {
            entries.push({
                id: `detail:${existing.id}`,
                title: existing.data.title,
                status: record.status,
                medium: 'book',
                format: record.format,
                group: record.format,
                score: positiveScore(record.score) ?? positiveScore(existing.data.rating),
                chapters: progressValue(record.chapters),
                volumes: progressValue(record.volumes),
                detailSlug: existing.id
            });
            return;
        }

        entries.push({
            id: `catalogue:${rawIndex++}`,
            title: record.title,
            status: record.status,
            medium: 'book',
            format: record.format,
            group: record.format,
            score: positiveScore(record.score),
            chapters: progressValue(record.chapters),
            volumes: progressValue(record.volumes)
        });
    });

    for (const entry of shelf) {
        if (matchedShelfIds.has(entry.id)) continue;
        const medium = entry.data.medium;
        entries.push({
            id: `detail:${entry.id}`,
            title: entry.data.title,
            status: entry.data.status,
            medium,
            format: medium === 'book' ? bookFormatFor(entry) : undefined,
            group: groupForEntry(entry),
            score: positiveScore(entry.data.rating),
            detailSlug: entry.id
        });
    }

    return entries;
}

export function getCatalogue(): Promise<CatalogueEntry[]> {
    if (!cataloguePromise) cataloguePromise = buildCatalogue();
    return cataloguePromise;
}

export async function getCatalogueEntry(slug: string): Promise<CatalogueEntry | undefined> {
    const entries = await getCatalogue();
    return entries.find((entry) => entry.detailSlug === slug);
}

export function getStatusCounts(entries: CatalogueEntry[], medium: ShelfMedium = 'book'): Record<ReadingStatus, number> {
    const counts = Object.fromEntries(statusOrder.map((status) => [status, 0])) as Record<ReadingStatus, number>;
    for (const entry of entries) {
        if (entry.medium === medium) counts[entry.status] += 1;
    }
    return counts;
}

export function getStatusCatalogue(
    entries: CatalogueEntry[],
    status: ReadingStatus,
    medium: ShelfMedium = 'book'
): CatalogueEntry[] {
    const filtered = entries.filter((entry) => entry.status === status && entry.medium === medium);

    if (medium === 'book' && (status === 'reading' || status === 'rereading')) {
        return filtered.sort((a, b) => {
            const chapters = readCount(b.chapters) - readCount(a.chapters);
            if (chapters !== 0) return chapters;
            const volumes = readCount(b.volumes) - readCount(a.volumes);
            if (volumes !== 0) return volumes;
            return a.title.localeCompare(b.title);
        });
    }

    return filtered.sort((a, b) => a.title.localeCompare(b.title));
}

export function groupCatalogue(entries: CatalogueEntry[]) {
    return bookFormatOrder
        .map((format) => ({
            format,
            label: groupLabels[format],
            entries: entries.filter((entry) => entry.group === format)
        }))
        .filter((group) => group.entries.length > 0);
}

const chapterBuckets = [
    { key: '100plus', label: '100+ chapters', jumpLabel: '100+', min: 100, max: Infinity },
    { key: '51-99', label: '51–99 chapters', jumpLabel: '51–99', min: 51, max: 99 },
    { key: '26-50', label: '26–50 chapters', jumpLabel: '26–50', min: 26, max: 50 },
    { key: '11-25', label: '11–25 chapters', jumpLabel: '11–25', min: 11, max: 25 },
    { key: '6-10', label: '6–10 chapters', jumpLabel: '6–10', min: 6, max: 10 },
    { key: '1-5', label: '1–5 chapters', jumpLabel: '1–5', min: 1, max: 5 },
    { key: '0', label: 'No chapters yet', jumpLabel: '0', min: 0, max: 0 }
];

function alphabeticalBucket(title: string) {
    const first = title.normalize('NFKC').match(/[\p{L}\p{N}]/u)?.[0]?.toUpperCase();
    if (first && first >= 'A' && first <= 'Z') {
        return { key: first.toLowerCase(), label: first, jumpLabel: first };
    }
    return { key: 'hash', label: '#', jumpLabel: '#' };
}

export function catalogueSections(entries: CatalogueEntry[], status: ReadingStatus): CatalogueSection[] {
    if (status === 'reading' || status === 'rereading') {
        return chapterBuckets
            .map((bucket) => ({
                key: bucket.key,
                label: bucket.label,
                jumpLabel: bucket.jumpLabel,
                entries: entries.filter((entry) => {
                    const count = readCount(entry.chapters);
                    return count >= bucket.min && count <= bucket.max;
                })
            }))
            .filter((section) => section.entries.length > 0);
    }

    const buckets = new Map<string, CatalogueSection>();
    for (const entry of entries) {
        const bucket = alphabeticalBucket(entry.title);
        const existing = buckets.get(bucket.key);
        if (existing) {
            existing.entries.push(entry);
            continue;
        }
        buckets.set(bucket.key, { ...bucket, entries: [entry] });
    }

    return [...buckets.values()].sort((a, b) => {
        if (a.key === 'hash') return 1;
        if (b.key === 'hash') return -1;
        return a.key.localeCompare(b.key);
    });
}

export function getStatusNotes(
    entries: CatalogueEntry[],
    status: ReadingStatus,
    medium: ShelfMedium = 'book'
): CatalogueEntry[] {
    return getStatusCatalogue(entries, status, medium).filter((entry) => entry.detailSlug);
}

export function catalogueMeta(entry: CatalogueEntry): string {
    const parts: string[] = [];
    if (entry.score) parts.push(`${entry.score}/10`);
    if (entry.chapters) parts.push(`${entry.chapters} ch.`);
    if (entry.volumes) parts.push(`${entry.volumes} vol.`);
    return parts.join(' · ');
}
