import { test, expect } from '@playwright/test';

test('home content is settled immediately with reduced motion', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('h1')).toHaveText('Danke Hidayat');

    const animationNames = await page.locator('.leaf__head, .leaf__row, .margin-note').evaluateAll((elements) =>
        elements.flatMap((element) => [
            getComputedStyle(element).animationName,
            getComputedStyle(element).transitionDuration
        ])
    );
    for (const value of animationNames) {
        expect(['none', '0s']).toContain(value);
    }

    const opacity = await page.locator('.leaf__row').first().evaluate((element) => getComputedStyle(element).opacity);
    expect(Number.parseFloat(opacity)).toBe(1);

    const ruleTransform = await page.locator('.leaf__rule').evaluate((element) => getComputedStyle(element).transform);
    expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(ruleTransform);
});

test('margin annotations do not nudge or animate under reduced motion', async ({ page }) => {
    await page.goto('/');
    const row = page.locator('.leaf__row').nth(1);
    await row.hover();
    const note = row.locator('.margin-note');
    const transform = await note.evaluate((element) => getComputedStyle(element).transform);
    expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(transform);

    const arrowTransform = await row.locator('.margin-note__arrow').first().evaluate((element) => getComputedStyle(element).transform);
    expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(arrowTransform);

    const before = await note.evaluate((element) => {
        const style = getComputedStyle(element, '::before');
        return { transitionDuration: style.transitionDuration, transform: style.transform };
    });
    expect(before.transitionDuration).toContain('0s');
    expect(['none', 'matrix(1, 0, 0, 1, 0, 0)']).toContain(before.transform);
});

test('reading pages remain readable with reduced motion', async ({ page }) => {
    await page.goto('/reading/');
    await expect(page.locator('h1')).toBeVisible();
    const rowAnimation = await page.locator('.shelf-row--link').first().evaluate((element) => getComputedStyle(element).transitionDuration);
    expect(rowAnimation).toContain('0s');

    await page.goto('/reading/yagate-kimi-ni-naru/');
    await expect(page.locator('.note-body__desc')).toBeVisible();
    const opacity = await page.locator('.note-page').evaluate((element) => getComputedStyle(element).opacity);
    expect(Number.parseFloat(opacity)).toBe(1);
});

test('projects, certifications, and blog remain visible with reduced motion', async ({ page }) => {
    for (const path of ['/projects/', '/certifications/', '/blog/']) {
        await page.goto(path);
        await expect(page.locator('h1')).toBeVisible();
        await expect(page.locator('h1')).toHaveCSS('animation-name', 'none');
    }
});
