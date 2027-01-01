import { test, expect } from '@playwright/test';

const readingDetail = '/reading/yagate-kimi-ni-naru/';

const forbiddenOnHome = /Nishimiya|西宮|AO3|archiveofourown|colophon|D\.H\.|\byuri\b|\bwork\b|\bprojects?\b|portfolio|available for|open to work|freelance|developer|engineer/i;

test('home is a single plain leaf for Danke Hidayat', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Danke Hidayat');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(forbiddenOnHome);
    expect(text).toContain('I write software');
    expect(text).not.toMatch(/tagline|subtitle/i);
});

test('home links to the margin notes and elsewhere', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.margin-note--reading a')).toHaveAttribute('href', '/reading/');

    const hrefs = await page.locator('.margin-note--elsewhere a').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(hrefs).toEqual(
        expect.arrayContaining([
            'https://github.com/dankehidayat',
            'https://bsky.app/profile/dankehidayat.my.id',
            'https://anilist.co/user/Nishihime/',
            'mailto:contact@dankehidayat.my.id'
        ])
    );
    expect(hrefs.join(' ')).not.toMatch(/archiveofourown|ao3/i);
    await expect(page.locator('a[href="/work/"], a[href="/colophon/"]')).toHaveCount(0);
});

test('no images, video, or embeds on any public page', async ({ page }) => {
    for (const path of ['/', '/reading/', readingDetail, '/missing-page/']) {
        await page.goto(path);
        await expect(page.locator('img, video, audio, iframe, object, embed')).toHaveCount(0);
        await expect(page.locator('a[href*="youtube"], a[href*="youtu.be"], a[href*="vimeo"], a[href*="unsplash"]')).toHaveCount(0);
        await expect(page.locator('a[href*="archiveofourown"], a[href*="ao3"]')).toHaveCount(0);
    }
});

test('reading index is plain and filters out yuri wording', async ({ page }) => {
    await page.goto('/reading/');
    await expect(page).toHaveTitle('Reading · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Reading');
    await expect(page.locator('.book__link').first()).toBeVisible();

    const count = await page.locator('.book__link').count();
    expect(count).toBeGreaterThan(15);

    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(/Nishimiya|西宮|AO3|archiveofourown|colophon|\byuri\b|\bgl\b/i);
    expect(text).not.toMatch(/kissing|ship|pairing/i);
});

test('reading detail keeps the note but drops the spec table', async ({ page }) => {
    await page.goto(readingDetail);
    await expect(page).toHaveTitle(/Reading · Danke Hidayat$/);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.note-body__desc')).toBeVisible();
    await expect(page.locator('dl')).toHaveCount(0);
    await expect(page.locator('a.back-link[href="/reading/"]')).toBeVisible();
    await expect(page.locator('.note-head__meta')).toContainText(/Manga|Light novels|Anime|Fiction|Letters & non-fiction|Romance/);
    await expect(page.locator('.note-head__meta')).toContainText(/Reading|Finished/);
});

test('old work and colophon routes are gone', async ({ page }) => {
    for (const path of ['/work/', '/work/selene/', '/colophon/']) {
        const response = await page.goto(path);
        expect(response?.status()).toBe(404);
        await expect(page.locator('h1')).toHaveText('This page is not here.');
    }
});

test('each route answers with the expected status', async ({ page }) => {
    const home = await page.goto('/');
    expect(home?.status()).toBe(200);
    const reading = await page.goto('/reading/');
    expect(reading?.status()).toBe(200);
    const detail = await page.goto(readingDetail);
    expect(detail?.status()).toBe(200);
    const missing = await page.goto('/not-a-real-page/');
    expect(missing?.status()).toBe(404);
});

test('no console errors on the home and reading pages', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');
    await page.goto('/reading/');
    await page.goto(readingDetail);
    expect(errors).toEqual([]);
});
