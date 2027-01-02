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

test('skip link is the first tab stop and reaches main', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => {
        const active = document.activeElement;
        if (!(active instanceof HTMLElement)) return null;
        const style = getComputedStyle(active);
        return {
            tag: active.tagName,
            className: active.className,
            href: active.getAttribute('href'),
            outlineStyle: style.outlineStyle,
            outlineWidth: style.outlineWidth
        };
    });
    expect(focused).not.toBeNull();
    expect(focused!.tag).toBe('A');
    expect(focused!.className).toContain('skip');
    expect(focused!.href).toBe('#main');
    expect(focused!.outlineStyle).not.toBe('none');
    expect(focused!.outlineWidth).not.toBe('0px');

    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
});

test('home links are reachable by keyboard with a visible focus ring', async ({ page }) => {
    await page.goto('/');
    const reading = page.locator('.margin-note--reading a[href="/reviews/"]');
    await reading.focus();
    const outline = await reading.evaluate((element) => {
        const style = getComputedStyle(element);
        return { style: style.outlineStyle, width: style.outlineWidth };
    });
    expect(outline.style).not.toBe('none');
    expect(outline.width).not.toBe('0px');
    await expect(reading).toHaveAttribute('href', '/reviews/');
});

test('every public page has one h1, a language, and accessible link names', async ({ page }) => {
    for (const path of routes) {
        await page.goto(path);
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');

        const unnamed = await page.locator('a').evaluateAll((links) =>
            links
                .filter((link) => {
                    const text = (link.textContent ?? '').replace(/\s+/g, ' ').trim();
                    const aria = link.getAttribute('aria-label')?.trim() ?? '';
                    return text.length === 0 && aria.length === 0;
                })
                .map((link) => link.outerHTML)
        );
        expect(unnamed).toEqual([]);

        const duplicateIds = await page.evaluate(() => {
            const seen = new Set<string>();
            const duplicates: string[] = [];
            for (const element of document.querySelectorAll('[id]')) {
                if (seen.has(element.id)) duplicates.push(element.id);
                seen.add(element.id);
            }
            return duplicates;
        });
        expect(duplicateIds).toEqual([]);
    }
});

test('mobile touch targets meet the 44px floor', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const homeTargets = await page.locator('.margin-note a').evaluateAll((links) =>
        links.map((link) => link.getBoundingClientRect().height)
    );
    expect(homeTargets.length).toBeGreaterThan(5);
    for (const height of homeTargets) expect(height).toBeGreaterThanOrEqual(43.5);

    const toggleHeight = await page
        .locator('.theme-toggle')
        .evaluate((button) => button.getBoundingClientRect().height);
    expect(toggleHeight).toBeGreaterThanOrEqual(43.5);

    const footerTopHeight = await page
        .locator('.site-foot__top')
        .evaluate((link) => link.getBoundingClientRect().height);
    expect(footerTopHeight).toBeGreaterThanOrEqual(43.5);

    await page.goto('/reviews/');
    const readingBack = await page
        .locator('.back-link')
        .evaluate((link) => link.getBoundingClientRect().height);
    expect(readingBack).toBeGreaterThanOrEqual(43.5);

    await page.goto('/workspace/');
    const setupTargets = await page
        .locator('.back-link, .setup-entry__link, .setup-release__name a')
        .evaluateAll((links) => links.map((link) => link.getBoundingClientRect().height));
    expect(setupTargets.length).toBeGreaterThan(5);
    for (const height of setupTargets) expect(height).toBeGreaterThanOrEqual(43.5);

    await page.goto('/certifications/');
    const certTargets = await page.locator('.back-link, .cert__link').evaluateAll((links) =>
        links.map((link) => link.getBoundingClientRect().height)
    );
    expect(certTargets.length).toBeGreaterThan(5);
    for (const height of certTargets) expect(height).toBeGreaterThanOrEqual(43.5);
});

test('footer text meets AA contrast in the active theme', async ({ page }) => {
    await page.goto('/');
    const colors = await page.evaluate(() => {
        const footer = document.querySelector('.site-foot__inner');
        if (!footer) return null;
        return {
            color: getComputedStyle(footer).color,
            background: getComputedStyle(document.body).backgroundColor
        };
    });
    expect(colors).not.toBeNull();

    const parse = (value: string) => {
        const match = value.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (!match) throw new Error(`Unparsed color: ${value}`);
        return [Number(match[1]), Number(match[2]), Number(match[3])];
    };
    const luminance = (rgb: number[]) => {
        const [r, g, b] = rgb.map((channel) => {
            const value = channel / 255;
            return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const foreground = luminance(parse(colors!.color));
    const background = luminance(parse(colors!.background));
    const ratio = (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
});

test('back link has a visible focus ring on reading pages', async ({ page }) => {
    await page.goto('/reviews/');
    const back = page.locator('.back-link');
    await back.focus();
    const outline = await back.evaluate((element) => {
        const style = getComputedStyle(element);
        return { style: style.outlineStyle, width: style.outlineWidth };
    });
    expect(outline.style).not.toBe('none');
    expect(outline.width).not.toBe('0px');
});

test('theme toggle is keyboard reachable with a visible focus ring and label', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    const toggle = page.locator('[data-theme-toggle]');
    const initial = await html.getAttribute('data-theme');
    const next = initial === 'light' ? 'dark' : 'light';
    const initialLabel = next === 'dark' ? 'Switch to dark theme' : 'Switch to light theme';
    const nextLabel = next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    await expect(toggle).toHaveAttribute('aria-label', initialLabel);
    await toggle.focus();
    const outline = await toggle.evaluate((element) => {
        const style = getComputedStyle(element);
        return { style: style.outlineStyle, width: style.outlineWidth };
    });
    expect(outline.style).not.toBe('none');
    expect(outline.width).not.toBe('0px');

    await page.keyboard.press('Enter');
    await expect(html).toHaveAttribute('data-theme', next);
    await expect(toggle).toHaveAttribute('aria-label', nextLabel);
});
