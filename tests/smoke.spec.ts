import { test, expect } from '@playwright/test';

const publicRoutes = [
    '/',
    '/reviews/',
    '/projects/',
    '/projects/selene/',
    '/certifications/',
    '/workspace/',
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
    await expect(page.locator('.margin-note__text')).toHaveCount(0);
});

test('margin link labels and sublinks share one serif typeface', async ({ page }) => {
    await page.goto('/');
    const families = await page
        .locator(
            '.margin-note__link, .margin-note__sublink, .margin-note__label--static, .link-group__label'
        )
        .evaluateAll((elements) => elements.map((element) => getComputedStyle(element).fontFamily));
    expect(families.length).toBeGreaterThanOrEqual(7);
    expect(new Set(families).size).toBe(1);
    expect(families[0]).toContain('Instrument Serif');
});

test('hovering a margin link only accents that link', async ({ page }) => {
    await page.goto('/');
    const projects = page.locator('.margin-note__link[href="/projects/"]');
    const certifications = page.locator('.margin-note__sublink[href="/certifications/"]');
    const accent = await page.evaluate(() => {
        const probe = document.createElement('span');
        probe.style.color = 'var(--accent)';
        document.body.appendChild(probe);
        const color = getComputedStyle(probe).color;
        probe.remove();
        return color;
    });

    const projectRest = await projects.evaluate((element) => getComputedStyle(element).color);
    const certificationRest = await certifications.evaluate((element) => getComputedStyle(element).color);

    await certifications.hover();
    await expect.poll(() => certifications.evaluate((element) => getComputedStyle(element).color)).toBe(accent);
    expect(await projects.evaluate((element) => getComputedStyle(element).color)).toBe(projectRest);

    await projects.hover();
    await expect.poll(() => projects.evaluate((element) => getComputedStyle(element).color)).toBe(accent);
    await expect
        .poll(() => certifications.evaluate((element) => getComputedStyle(element).color))
        .toBe(certificationRest);

    const connector = await projects.evaluate(
        (element) => getComputedStyle(element.closest('.margin-note')!, '::before').content
    );
    expect(connector).toBe('none');
});

test('home links to margin notes and split Other links', async ({ page }) => {
    await page.goto('/');
    const readingNote = page.locator('.margin-note--reading');
    await expect(readingNote.locator('a[href="/reviews/"]')).toContainText('Reviews');
    await expect(page.locator('a[href="/reading/"], a[href="/watching/"]')).toHaveCount(0);
    await expect(readingNote.locator('a[href="/blog/"]')).toBeVisible();
    await expect(page.locator('.margin-note--blog')).toHaveCount(0);
    await expect(page.locator('.margin-note--projects a[href="/projects/"]')).toBeVisible();
    await expect(page.locator('.margin-note--projects a[href="/certifications/"]')).toBeVisible();
    await expect(page.locator('.margin-note--projects a[href="/workspace/"]')).toBeVisible();
    await expect(page.locator('.margin-note--projects a[href="/workspace/"]')).toContainText('Workspace');
    await expect(page.locator('a[href="/setup/"]')).toHaveCount(0);
    await expect(page.locator('a[href="https://archiveofourown.org/users/nishimiya"]')).not.toHaveCount(0);

    // Margin navigations use proper arrow icons rather than unicode arrows or extra leading icons.
    await expect(page.locator('svg.margin-note__arrow')).toHaveCount(5);
    await expect(page.locator('.margin-note--projects .margin-note__icon')).toHaveCount(0);
    await expect(readingNote.locator('.margin-note__icon')).toHaveCount(0);

    const otherLinks = page.locator('.margin-note--links');
    await expect(otherLinks).toContainText('Other links');
    await expect(otherLinks).toContainText('Danke Hidayat');
    await expect(otherLinks).toContainText('Nishimiya');
    await expect(otherLinks).toContainText('nishimiya2438');
    await expect(otherLinks).not.toContainText('libre.fm');

    const hrefs = await otherLinks.locator('a').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(hrefs).toEqual(
        expect.arrayContaining([
            'https://github.com/dankehidayat',
            'https://bsky.app/profile/dankehidayat.my.id',
            'mailto:contact@dankehidayat.my.id',
            'https://anilist.co/user/Nishihime/',
            'https://archiveofourown.org/users/nishimiya',
            'https://github.com/nishimi-ya',
            'https://teal.fm/profile/nishi-miya.bsky.social'
        ])
    );
    expect(hrefs).toHaveLength(7);
    await expect(page.locator('a[href="/work/"], a[href="/colophon/"]')).toHaveCount(0);
});

test('Other links have no underline or hover change and use brand icon colours', async ({ page }) => {
    await page.goto('/');
    const links = page.locator('.margin-note__list a');
    const info = await links.evaluateAll((elements) =>
        elements.map((element) => {
            const style = getComputedStyle(element);
            const icon = element.querySelector('.margin-note__icon');
            const iconStyle = getComputedStyle(icon!);
            return {
                color: style.color,
                decoration: style.textDecorationLine,
                iconColor: iconStyle.color,
                iconTransform: iconStyle.transform
            };
        })
    );
    expect(info.length).toBe(7);
    for (const item of info) {
        expect(item.decoration).toBe('none');
        expect(item.iconColor).not.toBe('rgb(102, 102, 102)');
    }
    expect(new Set(info.map((item) => item.iconColor)).size).toBeGreaterThanOrEqual(4);

    const first = links.first();
    const read = () =>
        first.evaluate((element) => {
            const icon = element.querySelector('.margin-note__icon');
            const iconStyle = getComputedStyle(icon!);
            return {
                color: getComputedStyle(element).color,
                decoration: getComputedStyle(element).textDecorationLine,
                iconColor: iconStyle.color,
                iconTransform: iconStyle.transform
            };
        });
    const rest = await read();
    await first.hover();
    await page.waitForTimeout(150);
    expect(await read()).toEqual(rest);
});

test('social group labels use the margin serif with room to breathe', async ({ page }) => {
    await page.goto('/');
    const styles = await page.evaluate(() => {
        const label = document.querySelector('.link-group__label');
        const marginLink = document.querySelector('.margin-note__link');
        if (!label || !marginLink) return null;
        const labelStyle = getComputedStyle(label);
        return {
            labelFamily: labelStyle.fontFamily,
            labelStyle: labelStyle.fontStyle,
            labelWeight: Number.parseInt(labelStyle.fontWeight, 10),
            labelSize: Number.parseFloat(labelStyle.fontSize),
            labelSpacing: Number.parseFloat(labelStyle.letterSpacing),
            linkFamily: getComputedStyle(marginLink).fontFamily
        };
    });
    expect(styles).not.toBeNull();
    expect(styles!.labelFamily).toBe(styles!.linkFamily);
    expect(styles!.labelFamily).toContain('Instrument Serif');
    expect(styles!.labelStyle).toBe('normal');
    expect(styles!.labelWeight).toBe(400);
    expect(styles!.labelSize).toBeGreaterThanOrEqual(14);
    expect(styles!.labelSpacing).toBeGreaterThanOrEqual(0.1);
});

test('copy stays roman and arrows are icon-library glyphs', async ({ page }) => {
    await page.goto('/');
    for (const selector of ['.margin-note__link', '.margin-note__sublink', '.link-group__label']) {
        await expect(page.locator(selector).first()).toHaveCSS('font-style', 'normal');
    }
    const homeText = await page.locator('body').innerText();
    expect(homeText).not.toContain('→');
    expect(homeText).not.toContain('←');

    await page.goto('/reviews/');
    for (const selector of ['.review-entry__title', '.review-tag']) {
        await expect(page.locator(selector).first()).toHaveCSS('font-style', 'normal');
    }
});

test('theme toggle switches, persists, and updates its accessible label', async ({ page }) => {
    await page.goto('/');
    const html = page.locator('html');
    const toggle = page.locator('[data-theme-toggle]');
    const initial = await html.getAttribute('data-theme');
    expect(['light', 'dark']).toContain(initial);
    const next = initial === 'light' ? 'dark' : 'light';
    const initialLabel = next === 'dark' ? 'Switch to dark theme' : 'Switch to light theme';
    const nextLabel = next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    const initialMeta = initial === 'light' ? '#ffffff' : '#171614';
    const nextMeta = next === 'light' ? '#ffffff' : '#171614';
    const nextBackground = next === 'light' ? 'rgb(255, 255, 255)' : 'rgb(23, 22, 20)';

    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-label', initialLabel);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', initialMeta);

    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', next);
    await expect(toggle).toHaveAttribute('aria-label', nextLabel);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', nextMeta);
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(nextBackground);

    await page.reload();
    await expect(html).toHaveAttribute('data-theme', next);
    await expect(toggle).toHaveAttribute('aria-label', nextLabel);
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', nextMeta);

    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', initial);
    await expect(toggle).toHaveAttribute('aria-label', initialLabel);

    await page.goto('/reviews/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', initial);
    await expect(page.locator('[data-theme-toggle]')).toBeVisible();
});

test.describe('theme default at night in Tokyo', () => {
    test.use({ timezoneId: 'Asia/Tokyo' });

    test('defaults to dark during local evening hours', async ({ page }) => {
        await page.clock.setFixedTime(new Date('2027-01-02T14:00:00Z'));
        await page.goto('/');
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
        await expect(page.locator('[data-theme-toggle]')).toHaveAttribute('aria-label', 'Switch to light theme');
        await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#171614');
    });
});

test.describe('theme default during the day in New York', () => {
    test.use({ timezoneId: 'America/New_York' });

    test('defaults to light during local daytime hours', async ({ page }) => {
        await page.clock.setFixedTime(new Date('2027-01-02T14:00:00Z'));
        await page.goto('/');
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
        await expect(page.locator('[data-theme-toggle]')).toHaveAttribute('aria-label', 'Switch to dark theme');
        await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#ffffff');
    });
});

test('dark theme keeps social brand icons readable', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    const github = page.locator('a[href="https://github.com/dankehidayat"] .margin-note__icon');
    expect(await github.evaluate((element) => getComputedStyle(element).color)).toBe('rgb(201, 209, 217)');
});

test('footer is a fixed bottom bar with back to top', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/workspace/');
    const footer = page.locator('.site-foot');
    await expect(footer).toBeVisible();
    expect(await footer.evaluate((element) => getComputedStyle(element).position)).toBe('fixed');
    const before = await footer.boundingBox();
    expect(before).not.toBeNull();
    expect(Math.round(before!.y + before!.height)).toBe(900);
    expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeGreaterThan(900);

    await page.evaluate(() => window.scrollTo(0, 700));
    const after = await footer.boundingBox();
    expect(after).not.toBeNull();
    expect(Math.round(after!.y + after!.height)).toBe(900);

    const top = footer.locator('.site-foot__top');
    await expect(top).toHaveText('Back to top');
    await expect(top).toHaveAttribute('href', '#main');
    await top.click();
    await expect(page).toHaveURL(/#main$/);
});

test('media stays local and only setup plates use images on public pages', async ({ page }) => {
    const imageRoutes = new Set(['/workspace/']);
    for (const path of publicRoutes) {
        await page.goto(path);
        await expect(page.locator('video, audio, iframe, object, embed')).toHaveCount(0);
        await expect(page.locator('a[href*="youtube"], a[href*="youtu.be"], a[href*="vimeo"], a[href*="unsplash"]')).toHaveCount(0);

        const images = page.locator('img');
        if (!imageRoutes.has(path)) {
            await expect(images).toHaveCount(0);
            continue;
        }
        const count = await images.count();
        expect(count).toBeGreaterThan(0);
        const issues = await images.evaluateAll((nodes) =>
            nodes
                .filter((img) => {
                    const src = img.getAttribute('src') ?? '';
                    return (
                        !src.startsWith('/_astro/') ||
                        !img.getAttribute('alt') ||
                        !img.getAttribute('width') ||
                        !img.getAttribute('height')
                    );
                })
                .map((img) => img.outerHTML)
        );
        expect(issues).toEqual([]);
    }
});

test('reading is a personal review shelf with only reading entries published', async ({ page }) => {
    await page.goto('/reviews/');
    await expect(page).toHaveTitle('Reviews · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Reviews');
    await expect(page.locator('.page-head__desc')).toHaveText('A short list of things I’ve loved enough to write about.');

    await expect(page.locator('.reviews-status__heading')).toHaveText(['Currently reading']);
    await expect(page.locator('.reviews-group')).toHaveCount(0);
    await expect(page.locator('.review-tag')).toHaveText(['#manga', '#book', '#book']);
    await expect(page.locator('.review-entry')).toHaveCount(3);
    await expect(page.locator('.review-entry__title')).toHaveText([
        'Koharu to Minato.',
        'Letters to a Young Poet.',
        'Max Havelaar.'
    ]);
    await expect(page.locator('.review-entry__link')).toHaveCount(0);

    const text = await page.locator('.reviews-page').innerText();
    expect(text).not.toContain('Amayo no Tsuki');
    expect(text).not.toContain('Ura Sekai Picnic');
    expect(text).not.toContain('My review is still to be added.');
    expect(text).not.toContain('Completed');
    expect(text).not.toContain('10/10');
    expect(text).not.toContain(' ch.');
    await expect(page.locator('.reviews-page img')).toHaveCount(0);
    await expect(page.locator('.shelf-nav, .shelf-notes, .shelf-jump, .shelf-legend, .shelf-order')).toHaveCount(0);
});

test('review-only routes replace tracker and anime lists', async ({ page }) => {
    for (const path of [
        '/reading/',
        '/setup/',
        '/reading/rereading/',
        '/reading/completed/',
        '/reading/planning/',
        '/reading/paused/',
        '/reading/dropped/',
        '/watching/',
        '/reviews/rereading/',
        '/reviews/completed/',
        '/reviews/planning/',
        '/reviews/paused/',
        '/reviews/dropped/',
        '/reviews/amayo-no-tsuki/',
        '/reviews/shuuniichido-classmate-wo-kau-hanashi-ln/'
    ]) {
        const response = await page.goto(path);
        expect(response?.status()).toBe(404);
        await expect(page.locator('h1')).toHaveText('This page is not here.');
    }
});

test('projects index and detail keep the project records', async ({ page }) => {
    await page.goto('/projects/');
    await expect(page).toHaveTitle('Projects · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Projects');
    await expect(page.locator('.projects-page .book__link')).toHaveCount(8);
    await expect(page.locator('.projects-page')).toContainText(
        'These are the collection of my projects. Active or abandoned, they are all proof of the creation that I made.'
    );
    await expect(page.locator('.projects-page .book__desc')).toHaveCount(8);
    await expect(page.locator('.projects-page')).toContainText(
        'A dashboard that keeps an eye on temperature, humidity, and electricity use as it changes.'
    );
    await expect(page.locator('.projects-page')).toContainText('Hatsuboshi Gakuen Tribute');
    await expect(page.locator('.projects-page')).not.toContainText('React · TypeScript · Fastify');
    await expect(page.locator('.projects-page a[href="/certifications/"]')).toHaveCount(0);

    await page.goto('/projects/selene/');
    await expect(page).toHaveTitle('Selene · Projects · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Selene');
    await expect(page.locator('.note-body')).toContainText('Selene is the next chapter');
    await expect(page.locator('.note-body')).not.toContainText('MQTT');
    await expect(page.locator('.note-margin__links')).toContainText('Website');
    await expect(page.locator('.note-margin__links')).toContainText('Repository');
    await expect(page.locator('.note-margin__links')).not.toContainText('Live dashboard');
    await expect(page.locator('.margin-list')).toContainText('economical, normal, or wasteful');
    await expect(page.locator('.margin-list')).not.toContainText('Mamdani');
    await expect(page.locator('.margin-heading')).toContainText(['Details', 'Built with', 'Links']);
    await expect(page.locator('a.back-link[href="/projects/"]')).toBeVisible();
    await expect(page.locator('a[href="/work/"]')).toHaveCount(0);

    await page.goto('/projects/hatsuboshi-gakuen-tribute/');
    await expect(page).toHaveTitle('Hatsuboshi Gakuen Tribute · Projects · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Hatsuboshi Gakuen Tribute');
    await expect(page.locator('.note-body')).toContainText('fan-made tribute');
    await expect(page.locator('.note-margin__links')).toContainText('Website');
    await expect(
        page.locator('a[href="https://hatsuboshi-gakuen-tribute.vercel.app/"]')
    ).toBeVisible();
    await expect(
        page.locator('a[href="https://github.com/dankehidayat/hatsuboshi-gakuen-tribute"]')
    ).toBeVisible();

    await page.goto('/projects/neon/');
    await expect(page).toHaveTitle('Startpage search · Projects · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Startpage search');
    await expect(page.locator('a[href="https://search.dankehidayat.my.id/"]')).toBeVisible();
});

test('project detail links use consistent Website naming', async ({ page }) => {
    const slugs = [
        'hatsuboshi-gakuen-tribute',
        'selene',
        'flowpoint-next',
        'flora',
        'neon',
        'eco-office',
        'ecobin-sorter',
        'hydrolevi'
    ];
    for (const slug of slugs) {
        await page.goto(`/projects/${slug}/`);
        const labels = await page.locator('.note-margin__links a').evaluateAll((links) =>
            links.map((link) => (link.textContent ?? '').replace('(opens in a new tab)', '').trim())
        );
        for (const label of labels) {
            expect(['Website', 'Repository', 'Data']).toContain(label);
        }
        expect(labels.join(' ')).not.toMatch(/live|link site/i);
    }
});

test('my desk setup tells the keyboard story and tracks dotfile releases', async ({ page }) => {
    await page.goto('/workspace/');
    await expect(page).toHaveTitle('Workspace · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Workspace');

    const bodyText = await page.locator('.setup-page').innerText();
    expect(bodyText).toContain(
        'This is where most of my time goes—coding, writing stories, learning random new stuff, soldering a PCB, or reading (though reading in bed is still way nicer).'
    );
    expect(bodyText).toContain(
        'I run pretty much everything off my office MacBook. Nothing fancy going on here, just a mechanical keyboard and a dusty table.'
    );
    expect(bodyText).not.toContain('No showroom here.');
    expect(bodyText).not.toContain('This is where I sit to code');
    expect(bodyText).toContain('I love lubing switches and modding my keyboards');
    expect(bodyText).toContain('the aching back pain I get... trying out different switches... is rewarding');
    for (const removed of ['Logitech M170', 'CCA C10', 'Ugreen', 'G-SHOCK', 'Tecware']) {
        expect(bodyText).not.toContain(removed);
    }
    for (const kept of [
        'MacBook Pro (M1 Pro)',
        'Fantech Sakura VX7',
        'Fantech Sakura mousepad',
        'Moondrop Space Travel 2',
        'CIY Tester 68',
        'CIY Novice 100',
        'Weikav Alice Record',
        'Akko Sakura Pink'
    ]) {
        expect(bodyText).toContain(kept);
    }

    await expect(page.locator('.keyboard-item')).toHaveCount(3);
    await expect(page.locator('.setup-entry')).toHaveCount(10);
    await expect(page.locator('.setup-release')).toHaveCount(4);
    await expect(page.locator('.setup-release__version')).toHaveText([
        'Version 1.0',
        'Version 2.0',
        'Version 3.0',
        'Version 4.0'
    ]);
    await expect(page.locator('.setup-release__year')).toHaveText(['2019', '2022', '2023', '2024']);
    await expect(page.locator('.setup-release__name')).toHaveText([
        /Archrice/,
        /BSPWM dotfiles/,
        /Openbox dotfiles/,
        /Hyprland dotfiles/
    ]);
    await expect(page.locator('.setup-release').nth(0)).toContainText('Older BSPWM dotfiles.');
    await expect(page.locator('.setup-release').nth(1)).toContainText('Improved BSPWM setup.');
    await expect(page.locator('.setup-release').nth(2)).not.toContainText('Hyprland bootstrap');
    await expect(page.locator('.setup-releases a[href*="hyprland-bootstrap"]')).toHaveCount(0);

    await expect(page.locator('a[href="https://github.com/nishimi-ya/Archrice"]')).toBeVisible();
    await expect(page.locator('a[href="https://github.com/nishimi-ya/dotfiles"]')).toBeVisible();
    await expect(page.locator('a[href="https://github.com/nishimi-ya/dotfiles/tree/openbox"]')).toBeVisible();
    await expect(page.locator('a[href="https://github.com/nishimi-ya/hyprland-dotfiles"]')).toBeVisible();
    await expect(page.locator('a[href="https://github.com/nishimi-ya/hyprland-bootstrap"]')).toBeVisible();
    await expect(page.locator('.setup-page')).toContainText('A small helper from 2024');

    await expect(page.locator('.setup-shot')).toHaveCount(7);
    await expect(page.locator('.setup-tool-plate')).toHaveCount(2);
    await expect(page.locator('.setup-page img')).toHaveCount(9);
    await expect(page.locator('.setup-page picture source[type="image/avif"]').first()).toHaveCount(1);
    await expect(page.locator('.setup-page picture source[type="image/webp"]').first()).toHaveCount(1);
    await expect(page.locator('.setup-page figcaption')).toHaveCount(0);
});

test('certifications are grouped by issuer', async ({ page }) => {
    await page.goto('/certifications/');
    await expect(page).toHaveTitle('Certifications · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Certifications');
    await expect(page.locator('.catalogue__kind')).toHaveText(['IBM', 'EDUCBA', 'Cisco']);
    await expect(page.locator('.cert')).toHaveCount(11);
    await expect(page.locator('.cert-page')).toContainText(
        'These are certificates I’ve collected so far, slowly and gradually learning more experiences across the year.'
    );
    await expect(page.locator('.cert-page')).toContainText('Introduction to DevOps');
    await expect(page.locator('.cert-page')).toContainText('IoT Enabled Farming');
    await expect(page.locator('.cert-page')).toContainText('Cisco Certified Network Associate Cyber Ops (CCNA)');
    const credentialLinks = await page.locator('.cert__link').count();
    expect(credentialLinks).toBe(9);
    const arrowIsLast = await page
        .locator('.cert__link-inner')
        .first()
        .evaluate((element) => element.lastElementChild?.tagName.toLowerCase());
    expect(arrowIsLast).toBe('svg');
});

test('certification credential links sit clear of their metadata on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/certifications/');
    const positions = await page.locator('.cert').evaluateAll((items) =>
        items.flatMap((item) => {
            const line = item.querySelector('.cert__line');
            const link = item.querySelector('.cert__link');
            if (!line || !link) return [];
            const lineBox = line.getBoundingClientRect();
            const linkBox = link.getBoundingClientRect();
            const itemBox = item.getBoundingClientRect();
            return [
                {
                    lineBottom: lineBox.bottom,
                    linkTop: linkBox.top,
                    linkHeight: linkBox.height,
                    linkRight: linkBox.right,
                    itemRight: itemBox.right
                }
            ];
        })
    );
    expect(positions).toHaveLength(9);
    for (const position of positions) {
        expect(position.linkTop).toBeGreaterThanOrEqual(position.lineBottom - 1);
        expect(position.linkHeight).toBeGreaterThanOrEqual(43.5);
        expect(position.linkRight).toBeLessThanOrEqual(position.itemRight + 1);
    }
});

test('blog is present and starts empty with the new description', async ({ page }) => {
    await page.goto('/blog/');
    await expect(page).toHaveTitle('Blog · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Blog');
    await expect(page.locator('.blog-page')).toContainText('My article and opinion about everything');
    await expect(page.locator('.blog-empty')).toContainText('No posts yet.');
    await expect(page.locator('.blog-empty a[href="/rss.xml"]')).toContainText('RSS feed');
    await expect(page.locator('.blog-page .book__link')).toHaveCount(0);
});

test('blog feed is generated', async ({ page }) => {
    const response = await page.request.get('/rss.xml');
    expect(response.status()).toBe(200);
    const body = await response.text();
    expect(body).toContain('<rss');
    expect(body).toContain('Danke Hidayat');
});

test('page descriptions and back buttons use the new editorial styling', async ({ page }) => {
    await page.goto('/projects/');
    const desc = await page.locator('.page-head__desc').evaluate((element) => {
        const style = getComputedStyle(element);
        return { family: style.fontFamily, size: Number.parseFloat(style.fontSize) };
    });
    expect(desc.family).toContain('Lucida Grande');
    expect(desc.size).toBeGreaterThan(15);

    const groupLabel = await page.locator('.catalogue__kind').first().evaluate((element) => ({
        family: getComputedStyle(element).fontFamily,
        weight: Number.parseInt(getComputedStyle(element).fontWeight, 10)
    }));
    expect(groupLabel.family).toContain('Lucida Grande');
    expect(groupLabel.weight).toBeGreaterThanOrEqual(600);

    const entryTitle = await page.locator('.book__title').first().evaluate((element) => ({
        family: getComputedStyle(element).fontFamily,
        indent: Number.parseFloat(getComputedStyle(element.closest('.book__link')!).textIndent)
    }));
    expect(entryTitle.family).toContain('Lucida Grande');
    expect(entryTitle.indent).toBeLessThan(0);

    const back = await page.locator('a.back-link').evaluate((element) => {
        const label = element.querySelector('.back-link__label');
        const icon = element.querySelector('.back-link__icon');
        return {
            size: Number.parseFloat(getComputedStyle(label!).fontSize),
            family: getComputedStyle(label!).fontFamily,
            iconWidth: icon!.getBoundingClientRect().width,
            height: element.getBoundingClientRect().height
        };
    });
    expect(back.family).toContain('Instrument Serif');
    expect(back.size).toBeGreaterThan(16);
    expect(back.iconWidth).toBeGreaterThan(30);
    expect(back.height).toBeGreaterThanOrEqual(44);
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
