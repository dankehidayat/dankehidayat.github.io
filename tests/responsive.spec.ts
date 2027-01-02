import { test, expect } from '@playwright/test';

const routes = [
    '/',
    '/reviews/',
    '/projects/',
    '/projects/selene/',
    '/certifications/',
    '/workspace/',
    '/blog/',
    '/not-a-real-page/'
];
const viewports = [
    { width: 320, height: 720 },
    { width: 390, height: 844 },
    { width: 768, height: 1024 },
    { width: 1440, height: 900 }
];

async function horizontalOverflow(page: import('@playwright/test').Page) {
    return page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
}

for (const viewport of viewports) {
    test(`no horizontal overflow at ${viewport.width}px`, async ({ page }) => {
        await page.setViewportSize(viewport);
        for (const path of routes) {
            await page.goto(path);
            expect(await horizontalOverflow(page)).toBeLessThanOrEqual(1);
        }
    });
}

test('desktop reads as text column with margin annotations to the right', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const row = page.locator('.leaf__row').nth(1);
    const textBox = await row.locator('.leaf__text').boundingBox();
    const noteBox = await row.locator('.margin-note').boundingBox();
    expect(textBox).not.toBeNull();
    expect(noteBox).not.toBeNull();
    expect(noteBox!.x).toBeGreaterThanOrEqual(textBox!.x + textBox!.width - 1);
    expect(noteBox!.y).toBeLessThan(textBox!.y + textBox!.height);
});

test('desktop home stays close to one screen', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    expect(height).toBeLessThanOrEqual(1120);
});

test('mobile folds annotations beneath their paragraphs', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const row = page.locator('.leaf__row').nth(1);
    const textBox = await row.locator('.leaf__text').boundingBox();
    const noteBox = await row.locator('.margin-note').boundingBox();
    expect(textBox).not.toBeNull();
    expect(noteBox).not.toBeNull();
    expect(noteBox!.y).toBeGreaterThanOrEqual(textBox!.y + textBox!.height - 1);
    expect(Math.abs(noteBox!.x - textBox!.x)).toBeLessThanOrEqual(28);
});

test('home type fits at 320px and the review shelf keeps a readable measure', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto('/');
    const heading = page.locator('h1');
    const headingBox = await heading.boundingBox();
    expect(headingBox).not.toBeNull();
    expect(headingBox!.width).toBeLessThanOrEqual(320);
    const fontSize = await heading.evaluate((element) => Number.parseFloat(getComputedStyle(element).fontSize));
    expect(fontSize).toBeGreaterThan(24);

    await page.goto('/reviews/');
    const lineBox = await page.locator('.review-entry__line').first().boundingBox();
    expect(lineBox).not.toBeNull();
    expect(lineBox!.width).toBeLessThanOrEqual(320);
});

test('reading shelf keeps a book measure on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/reviews/');
    const lineBox = await page.locator('.review-entry__line').first().boundingBox();
    expect(lineBox).not.toBeNull();
    expect(lineBox!.width).toBeLessThanOrEqual(760);
    expect(lineBox!.x).toBeGreaterThan(120);
});

test('reading shelf titles wrap instead of pushing the page wide', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto('/reviews/');
    const widths = await page.locator('.review-entry__line').evaluateAll((lines) =>
        lines.map((line) => line.getBoundingClientRect().width)
    );
    expect(widths.length).toBeGreaterThanOrEqual(3);
    for (const width of widths) expect(width).toBeLessThanOrEqual(320);
});

test('entrance motion is present only when motion is allowed', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const animation = await page.locator('.leaf__head').evaluate((element) => getComputedStyle(element).animationName);
    expect(animation).not.toBe('none');
});
