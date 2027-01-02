import { test, expect } from '@playwright/test';

const readingDetail = '/reading/yagate-kimi-ni-naru/';
const readingRoutes = [
    '/reading/',
    '/reading/rereading/',
    '/reading/completed/',
    '/reading/planning/',
    '/reading/paused/',
    '/reading/dropped/'
];
const publicRoutes = [
    '/',
    ...readingRoutes,
    '/watching/',
    readingDetail,
    '/projects/',
    '/projects/selene/',
    '/certifications/',
    '/setup/',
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
    const accent = 'rgb(144, 0, 0)';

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
    await expect(readingNote.locator('a[href="/reading/"]')).toBeVisible();
    await expect(readingNote.locator('a[href="/watching/"]')).toHaveText('Watching');
    await expect(readingNote.locator('a[href="/blog/"]')).toBeVisible();
    await expect(page.locator('.margin-note--blog')).toHaveCount(0);
    await expect(page.locator('.margin-note--projects a[href="/projects/"]')).toBeVisible();
    await expect(page.locator('.margin-note--projects a[href="/certifications/"]')).toBeVisible();
    await expect(page.locator('.margin-note--projects a[href="/setup/"]')).toBeVisible();
    await expect(page.locator('.margin-note--projects a[href="/setup/"]')).toContainText('My desk setup');
    await expect(page.locator('a[href="https://archiveofourown.org/users/nishimiya"]')).not.toHaveCount(0);

    // Margin navigations use proper arrow icons rather than unicode arrows or extra leading icons.
    await expect(page.locator('svg.margin-note__arrow')).toHaveCount(6);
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

    await page.goto('/reading/');
    for (const selector of ['.shelf-group__label', '.shelf-row__title']) {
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

test('media stays local and only setup and reading covers use images', async ({ page }) => {
    const imageRoutes = new Set(['/setup/', readingDetail]);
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

test('reading catalogue groups every tracked book by status', async ({ page }) => {
    await page.goto('/reading/');
    await expect(page).toHaveTitle('Reading · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Reading');

    const statusLinks = page.locator('.shelf-nav__link');
    await expect(statusLinks).toHaveCount(6);
    await expect(page.locator('.shelf-nav__link--current')).toContainText('Reading');
    await expect(page.locator('.shelf-nav__link[href="/reading/"] .shelf-nav__count')).toHaveText('411');
    await expect(page.locator('.shelf-nav__link[href="/reading/completed/"] .shelf-nav__count')).toHaveText('287');
    await expect(page.locator('.shelf-nav__link[href="/reading/planning/"] .shelf-nav__count')).toHaveText('224');
    await expect(page.locator('.shelf-crossref a[href="/watching/"]')).toHaveText('Watching');
    await expect(page.locator('.shelf-group__label')).toHaveText(['Manga', 'Light novels', 'Fiction', 'Non-fiction']);

    const count = await page.locator('.shelf-row').count();
    expect(count).toBe(411);

    const text = await page.locator('.shelf').innerText();
    expect(text).toContain('Amayo no Tsuki.');
    expect(text).toContain('10/10');
    expect(text).toContain('53 ch.');
    await expect(page.locator('.shelf-order')).toContainText('Sorted by chapters read, most first');
    await expect(page.locator('.shelf-row').first()).toContainText('Kusanagi-sensei wa Tamesareteiru.');
    await expect(page.locator('.shelf-row').first()).toContainText('286/360 ch.');
    await expect(page.locator('a.shelf-row--link[href="/reading/amayo-no-tsuki/"]')).toHaveCount(1);
    await expect(page.locator('.shelf-row', { hasText: 'Amayo no Tsuki' }).locator('.shelf-row__meta')).toHaveText(
        '10/10 · 53 ch.'
    );
    await expect(page.locator('a[href="/reading/watashi-no-yuri-mo-eigyou-da-to-omotta/"]')).toHaveCount(0);

    await expect(page.locator('.shelf-notes__count')).toHaveText('17');
    await expect(page.locator('.shelf-note').first()).toHaveAttribute('href', '/reading/amayo-no-tsuki/');
    await expect(page.locator('.shelf-note').first().locator('.shelf-note__meta')).toHaveText('Manga');
    await expect(page.locator('.shelf-notes__list a')).toHaveCount(17);
    await expect(page.locator('.shelf-legend summary')).toHaveText('How to read the numbers');
    await expect(page.locator('.shelf-jump').first()).toBeVisible();
    const jumpTargets = await page.locator('.shelf-jump__link').evaluateAll((links) =>
        links.map((link) => {
            const href = link.getAttribute('href') ?? '';
            return { href, found: Boolean(document.querySelector(href)) };
        })
    );
    expect(jumpTargets.length).toBeGreaterThan(3);
    expect(jumpTargets.every((target) => target.found)).toBe(true);

    const linkedTitleColor = await page
        .locator('a.shelf-row--link[href="/reading/amayo-no-tsuki/"] .shelf-row__title')
        .evaluate((element) => getComputedStyle(element).color);
    expect(linkedTitleColor).toBe('rgb(144, 0, 0)');
});

test('reading status pages keep counts, order, and metadata tidy', async ({ page }) => {
    const pages = [
        { path: '/reading/rereading/', title: 'Rereading · Reading · Danke Hidayat', heading: 'Rereading', count: 7 },
        { path: '/reading/completed/', title: 'Completed · Reading · Danke Hidayat', heading: 'Completed', count: 287 },
        { path: '/reading/planning/', title: 'Planning · Reading · Danke Hidayat', heading: 'Planning', count: 224 },
        { path: '/reading/paused/', title: 'Paused · Reading · Danke Hidayat', heading: 'Paused', count: 9 },
        { path: '/reading/dropped/', title: 'Dropped · Reading · Danke Hidayat', heading: 'Dropped', count: 6 }
    ];

    for (const item of pages) {
        await page.goto(item.path);
        await expect(page).toHaveTitle(item.title);
        await expect(page.locator('h1')).toHaveText(item.heading);
        await expect(page.locator('.shelf-nav__link--current')).toContainText(item.heading);
        expect(await page.locator('.shelf-row').count()).toBe(item.count);
        await expect(page.locator('a.back-link[href="/reading/"]')).toBeVisible();
    }

    await expect(page.locator('.shelf-order')).toHaveCount(0);
    await expect(page.locator('.shelf-row', { hasText: 'Bougo no Grey' }).locator('.shelf-row__meta')).toHaveText('6.5/10 · 4/11 ch. · 0/2 vol.');

    await page.goto('/reading/completed/');
    await expect(page.locator('.shelf-order')).toHaveCount(0);
    await expect(page.locator('.shelf-notes__count')).toHaveText('4');
    await expect(page.locator('.shelf-note__meta')).toHaveText(['Manga', 'Manga', 'Light novel', 'Light novel']);
    await expect(page.locator('.shelf-row', { hasText: 'Yagate Kimi ni Naru.' })).toHaveCount(1);
    await expect(page.locator('a.shelf-row--link[href="/reading/yagate-kimi-ni-naru/"]')).toHaveCount(0);

    await page.goto('/reading/planning/');
    await expect(page.locator('.shelf-notes')).toHaveCount(0);
    await expect(page.locator('.shelf-row', { hasText: 'Hana Monogatari' })).toBeVisible();

    await page.goto('/reading/paused/');
    await expect(page.locator('.shelf-row', { hasText: 'Sankakkei no Kowashikata' })).toBeVisible();

    await page.goto('/reading/rereading/');
    await expect(page.locator('.shelf-order')).toContainText('Sorted by chapters read, most first');
    await expect(page.locator('.shelf-row', { hasText: 'Maitsuki Niwa-tsuki Ooya-tsuki' })).toBeVisible();
});

test('reading detail shows the review placeholder instead of the synopsis', async ({ page }) => {
    await page.goto(readingDetail);
    await expect(page).toHaveTitle('Yagate Kimi ni Naru · Watched · Danke Hidayat');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('.note-body__desc')).toBeVisible();
    await expect(page.locator('.note-body__desc')).toHaveText('My review is still to be added.');
    await expect(page.locator('dl')).toHaveCount(0);
    await expect(page.locator('a.back-link[href="/watching/#watching-completed"]')).toContainText('Watched');
    await expect(page.locator('h2.margin-heading')).toHaveText('Links');
    await expect(page.locator('.note-return__link[href="/watching/#watching-completed"]')).toContainText('Back to Watched');
    await expect(page.locator('.note-pager')).toHaveAttribute('aria-label', 'Adjacent Watched notes');
    await expect(page.locator('.note-head__meta')).toContainText(/Manga|Light novel|Anime|Fiction|Non-fiction/);
    await expect(page.locator('.note-head__meta')).toContainText('Watched');
    await expect(page.locator('.note-cover img')).toBeVisible();
    await expect(page.locator('.note-cover img')).toHaveAttribute('alt', 'Cover of Yagate Kimi ni Naru');
    await expect(page.locator('.note-cover picture source[type="image/avif"]')).toHaveCount(1);
    await expect(page.locator('.note-cover picture source[type="image/webp"]')).toHaveCount(1);
    await expect(page.locator('.note-cover__credit')).toContainText('AniList');

    await page.goto('/reading/amayo-no-tsuki/');
    await expect(page).toHaveTitle('Amayo no Tsuki · Reading · Danke Hidayat');
    await expect(page.locator('.note-head__meta')).toHaveText('Manga · Reading · 10/10 · 53 ch.');
    await expect(page.locator('.back-link[href="/reading/"]')).toContainText('Reading');
    await expect(page.locator('.note-return__link[href="/reading/"]')).toContainText('Back to Reading');

    await page.goto('/reading/');
    await expect(page.locator('img')).toHaveCount(0);
});

test('watching separates anime from the reading catalogue', async ({ page }) => {
    await page.goto('/watching/');
    await expect(page).toHaveTitle('Watching · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('Watching');
    await expect(page.locator('.shelf-row')).toHaveCount(14);
    await expect(page.locator('#watching-completed-heading')).toContainText('Watched');
    await expect(page.locator('.shelf-group__count')).toHaveText('14');
    await expect(page.locator('.shelf-row', { hasText: 'Yagate Kimi ni Naru.' })).toHaveCount(1);
    await expect(page.locator('a.shelf-row--link[href="/reading/yagate-kimi-ni-naru/"]')).toHaveCount(1);
    await expect(page.locator('.shelf-notes')).toHaveCount(0);
    await expect(page.locator('.shelf-crossref a[href="/reading/"]')).toHaveText('Reading');
    await expect(page.locator('img')).toHaveCount(0);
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
    await page.goto('/setup/');
    await expect(page).toHaveTitle('My desk setup · Danke Hidayat');
    await expect(page.locator('h1')).toHaveText('My desk setup');

    const bodyText = await page.locator('.setup-page').innerText();
    expect(bodyText).toContain('No showroom here.');
    expect(bodyText).toContain('I love lubing switches and modding my keyboards');
    expect(bodyText).toContain('the aching back pain I get... trying out different switches... is rewarding');
    expect(bodyText).not.toContain('—');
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
