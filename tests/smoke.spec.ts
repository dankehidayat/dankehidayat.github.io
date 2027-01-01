import { test, expect } from '@playwright/test';

const readingDetail = '/reading/yagate-kimi-ni-naru/';
const publicRoutes = [
    '/',
    '/reading/',
    readingDetail,
    '/projects/',
    '/projects/selene/',
    '/certifications/',
    '/blog/',
    '/not-a-real-page/'
];

test('home is a plain leaf for Danke Hidayat', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Danke Hidayat');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    const text = await page.locator('body').innerText();
    expect(text).toContain('Hello, welcome to my tiny corner on the internet.');
    expect(text).toContain('I really love reading yuri manga, novels, and anime.');
    expect(text).toContain('under the pen name “Nishimiya.”');
    expect(text).toContain('and Sayo Hikawa x Hina Hikawa.');
    expect(text).toContain('Lots of random stuff will be added gradually on my website.');
    expect(text).not.toMatch(/tagline|subtitle|available for|open to work|freelance|colophon|Elsewhere/i);
});

test('home links to margin notes and split Other links', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.margin-note--reading a')).toHaveAttribute('href', '/reading/');
    await expect(page.locator('.margin-note--projects a').first()).toHaveAttribute('href', '/projects/');
    await expect(page.locator('.margin-note--projects a').last()).toHaveAttribute('href', '/certifications/');
    await expect(page.locator('.margin-note--blog a')).toHaveAttribute('href', '/blog/');
    await expect(page.locator('a[href="https://archiveofourown.org/users/nishimiya"]')).not.toHaveCount(0);

    // Margin navigations use proper arrow icons rather than unicode arrows or extra leading icons.
    await expect(page.locator('svg.margin-note__arrow')).toHaveCount(4);
    await expect(page.locator('.margin-note--projects .margin-note__icon')).toHaveCount(0);
    await expect(page.locator('.margin-note--reading .margin-note__icon')).toHaveCount(0);
    await expect(page.locator('.margin-note--blog .margin-note__icon')).toHaveCount(0);

    const otherLinks = page.locator('.margin-note--links');
    await expect(otherLinks).toContainText('Other links');
    await expect(otherLinks).toContainText('Danke Hidayat');
    await expect(otherLinks).toContainText('Nishimiya');
    await expect(otherLinks).toContainText('nishimiya2438');

    const hrefs = await otherLinks.locator('a').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(hrefs).toEqual(
        expect.arrayContaining([
            'https://github.com/dankehidayat',
            'https://bsky.app/profile/dankehidayat.my.id',
            'mailto:contact@dankehidayat.my.id',
            'https://anilist.co/user/Nishihime/',
            'https://archiveofourown.org/users/nishimiya',
            'https://teal.fm/profile/nishi-miya.bsky.social'
        ])
    );
    expect(hrefs).toHaveLength(6);
    await expect(page.locator('a[href="/work/"], a[href="/colophon/"]')).toHaveCount(0);
});

test('social group labels share the link sans and keep their spacing', async ({ page }) => {
    await page.goto('/');
    const styles = await page.evaluate(() => {
        const label = document.querySelector('.link-group__label');
        const link = document.querySelector('.margin-note__list a');
        if (!label || !link) return null;
        const labelStyle = getComputedStyle(label);
        return {
            labelFamily: labelStyle.fontFamily,
            labelStyle: labelStyle.fontStyle,
            labelWeight: Number.parseInt(labelStyle.fontWeight, 10),
            labelSpacing: Number.parseFloat(labelStyle.letterSpacing),
            linkFamily: getComputedStyle(link).fontFamily
        };
    });
    expect(styles).not.toBeNull();
    expect(styles!.labelFamily).toBe(styles!.linkFamily);
    expect(styles!.labelStyle).toBe('normal');
    expect(styles!.labelWeight).toBeGreaterThanOrEqual(600);
    expect(styles!.labelSpacing).toBeGreaterThanOrEqual(0.1);
});

test('copy stays roman and arrows are icon-library glyphs', async ({ page }) => {
    await page.goto('/');
    for (const selector of ['.margin-note__link', '.margin-note__text', '.link-group__label']) {
        await expect(page.locator(selector).first()).toHaveCSS('font-style', 'normal');
    }
    const homeText = await page.locator('body').innerText();
    expect(homeText).not.toContain('→');
    expect(homeText).not.toContain('←');

    await page.goto('/reading/');
    for (const selector of ['.catalogue__kind', '.book__eng']) {
        await expect(page.locator(selector).first()).toHaveCSS('font-style', 'normal');
    }

    await page.goto(readingDetail);
    for (const selector of ['.note-head__eng', '.note-body__desc--placeholder', '.margin-heading, .note-margin__links']) {
        const locator = page.locator(selector).first();
        if ((await locator.count()) > 0) {
            await expect(locator).toHaveCSS('font-style', 'normal');
        }
    }
});

test('no images, video, or embeds on any public page', async ({ page }) => {
    for (const path of publicRoutes) {
        await page.goto(path);
        await expect(page.locator('img, video, audio, iframe, object, embed')).toHaveCount(0);
        await expect(page.locator('a[href*="youtube"], a[href*="youtu.be"], a[href*="vimeo"], a[href*="unsplash"]')).toHaveCount(0);
    }
});

test('reading index keeps all 35 entries and uses the new intro', async ({ page }) => {
    await page.goto('/reading/');
    await expect(page).toHaveTitle('Reading · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Reading');

    const count = await page.locator('.book__link').count();
    expect(count).toBeGreaterThanOrEqual(35);

    const text = await page.locator('body').innerText();
    expect(text).toMatch(/Yuri manga, novels, and anime/);
    expect(text).toMatch(/my own reviews as I go/);
    await expect(page.locator('a[href="/reading/watashi-no-yuri-mo-eigyou-da-to-omotta/"]')).toBeVisible();
});

test('reading detail shows the review placeholder instead of the synopsis', async ({ page }) => {
    await page.goto(readingDetail);
    await expect(page).toHaveTitle(/Reading · Danke Hidayat$/);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.note-body__desc')).toBeVisible();
    await expect(page.locator('.note-body__desc')).toHaveText('My review is still to be added.');
    await expect(page.locator('dl')).toHaveCount(0);
    await expect(page.locator('a.back-link[href="/reading/"]')).toBeVisible();
    await expect(page.locator('.note-head__meta')).toContainText(/Manga|Light novels|Anime|Fiction|Letters & non-fiction|Romance/);
    await expect(page.locator('.note-head__meta')).toContainText(/Reading|Finished/);
});

test('projects index and detail keep the project records', async ({ page }) => {
    await page.goto('/projects/');
    await expect(page).toHaveTitle('Projects · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Projects');
    await expect(page.locator('.projects-page .book__link')).toHaveCount(7);
    await expect(page.locator('.projects-page')).toContainText('These are my projects.');
    await expect(page.locator('.projects-page .book__desc')).toHaveCount(7);
    await expect(page.locator('.projects-page')).toContainText(
        'Real-time smart energy and climate monitoring for ESP32 sensor fleets'
    );
    await expect(page.locator('.projects-page')).not.toContainText('React · TypeScript · Fastify');

    await page.goto('/projects/selene/');
    await expect(page).toHaveTitle('Selene · Projects · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Selene');
    await expect(page.locator('.note-body')).toContainText('Selene is the successor');
    await expect(page.locator('.margin-heading')).toContainText(['Details', 'Built with', 'Links']);
    await expect(page.locator('a.back-link[href="/projects/"]')).toBeVisible();
    await expect(page.locator('a[href="/work/"]')).toHaveCount(0);
});

test('certifications are grouped by issuer', async ({ page }) => {
    await page.goto('/certifications/');
    await expect(page).toHaveTitle('Certifications · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Certifications');
    await expect(page.locator('.catalogue__kind')).toHaveText(['IBM', 'EDUCBA', 'Cisco']);
    await expect(page.locator('.cert')).toHaveCount(11);
    await expect(page.locator('.cert-page')).toContainText('Introduction to DevOps');
    await expect(page.locator('.cert-page')).toContainText('IoT Enabled Farming');
    await expect(page.locator('.cert-page')).toContainText('Cisco Certified Network Associate Cyber Ops (CCNA)');
    const credentialLinks = await page.locator('.cert__link').count();
    expect(credentialLinks).toBe(9);
});

test('blog is present and empty', async ({ page }) => {
    await page.goto('/blog/');
    await expect(page).toHaveTitle('Blog · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Blog');
    await expect(page.locator('.blog-page')).toContainText('Nothing here yet. I’m starting from zero.');
});

test('old work and colophon routes are gone', async ({ page }) => {
    for (const path of ['/work/', '/work/selene/', '/colophon/']) {
        const response = await page.goto(path);
        expect(response?.status()).toBe(404);
        await expect(page.locator('h1')).toHaveText('This page is not here.');
    }
});

test('each route answers with the expected status', async ({ page }) => {
    for (const path of publicRoutes) {
        const response = await page.goto(path);
        const expected = path === '/not-a-real-page/' ? 404 : 200;
        expect(response?.status()).toBe(expected);
    }
});

test('no console errors on the public pages', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));

    for (const path of publicRoutes) {
        if (path === '/not-a-real-page/') continue;
        await page.goto(path);
    }
    expect(errors).toEqual([]);
});
