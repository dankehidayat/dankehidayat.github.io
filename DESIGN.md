# DESIGN.md — dankehidayat.my.id

**World:** Margin Notes
**Direction seed:** `7aaade9e`
**Mode:** Experience / Read
**Stack:** Astro 5 static, zero client JavaScript, Instrument Serif webfont, icon-library icons, no images

## 1. Thesis

This is a personal site typeset like one annotated book leaf. A white sheet, a serif name, plain sans-serif notes, and navigation kept in the right margin as if someone had penciled a reading pointer beside the sentences. Icons come from real icon libraries instead of hand-drawn paths. Nothing moves toward the reader except a thin red line when a margin note is called upon.

The site replaced earlier portfolio, imagery-led, and wine-paper directions. There are no project screenshots, no photos, no video, no cards, no colored fields, no monogram, and no work-experience page. Danke Hidayat's own note, reading list, projects, certifications, a blog ready for posts, and split outbound links remain.

## 2. Visual tokens

Defined in `src/styles/site.css`.

### Color

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#ffffff` | Page ground |
| `--ink` | `#2a2a2a` | Primary text (body copy uses `#333`) |
| `--ink-strong` | `#1c1c1c` | Name and display titles |
| `--muted` | `#666666` | Secondary text, metadata |
| `--faint` | `#6b6b6b` | Footer, faint metadata (AA contrast on white) |
| `--rule` | `#dddddd` | Section rules |
| `--hairline` | `#efefef` | Catalogue row dividers, margin hairline |
| `--accent` | `#900000` | Rule under name, hover states, active margin line, focus ring |

No gradients, shadows, tinted panels, dark mode, or secondary accents. The red accent is used only for hairlines, hover/focus states, and the margin rule.

### Typography

| Role | Stack | Weight / style | Size / leading |
| --- | --- | --- | --- |
| Name | `'Instrument Serif', Georgia, 'Iowan Old Style', 'Times New Roman', Times, serif` | 400 | `clamp(2.7rem, 1.4rem + 4.2vw, 4.5rem)` / 0.98, tracking `-0.02em` |
| Reading / page headings | Instrument Serif stack | 400 | List-page masthead `.page-head__title` `clamp(2.4rem, 1rem + 3.8vw, 3.9rem)` / 0.98, tracking `-0.025em`; post title `clamp(2.2rem, 1rem + 3.2vw, 3.5rem)` / 1.05; note title `clamp(1.9rem, 1rem + 2.6vw, 3rem)` |
| Page descriptions | Instrument Serif stack | 400 | `.page-head__desc` / `.page-desc` `clamp(1.32rem, 1.12rem + 0.65vw, 1.65rem)` / 1.4, max 37rem, tracking -0.005em, #444 |
| Back button | Instrument Serif label + sans icon panel | 400 label | Label 1.08rem, tracking 0.005em; arrow panel 2.15rem × 1.65rem, 1px hairline border, accent Lucide arrow |
| Reading titles in list | Instrument Serif stack | 400 | `clamp(1.12rem, 1.05rem + 0.35vw, 1.3rem)` / 1.32 |
| Body / lead | `'Lucida Grande', 'Lucida Sans Unicode', Verdana, Helvetica, Arial, sans-serif` | 400 | 16px base, line-height 1.65; lead `clamp(1.06rem, 0.97rem + 0.45vw, 1.28rem)`; leaf copy `clamp(1rem, 0.95rem + 0.2vw, 1.0625rem)` / 1.72, measure ≈ 36rem |
| Margin labels / links | Instrument Serif stack | 400 regular | Main link 1.08rem / 1.45, tracking 0.005em; Certifications sublink 1rem; description 0.98rem / 1.5; social group labels 0.95rem / 1.4, tracking 0.01em; all serif, no italics |
| Reading placeholder | Instrument Serif | 400 regular | 1.18–1.42rem, muted |
| Footer | sans stack | 400 | 0.72rem, faint ink |

`@font-face` loads Instrument Serif roman only from `/fonts/instrument-serif-roman.woff2` with `font-display: optional`, preloaded in `BaseHead.astro`. The italic file is not shipped and no interface or site copy is italicised. Fallback metrics keep the system Georgia/Iowan/Times ghost close enough to avoid visible swap shift; no other webfonts are shipped.

### Geometry and space

- `--pad: clamp(1.35rem, 5vw, 3.5rem)` horizontal page inset.
- `--gap: clamp(3.5rem, 7vw, 6.5rem)` gap between reading column and margin column.
- Home `.leaf`: `max-width: 64rem`, centered; desktop block padding tightened so the whole leaf and footer fit a 1440×900 viewport (measured scrollHeight 900).
- Home leaf row: `grid-template-columns: minmax(0, 36rem) 14rem`; desktop row gap `0.75rem`, head margin `1.6rem`, and leaf block padding `clamp(1.1rem, 1.8vh, 1.75rem)`.
- Inner pages (`reading-page`, `note-page`, `post-page`): `max-width: 64rem`; back button at top; same gutter.
- Catalogue / ledger lists: each group is `8.5rem minmax(0, 40rem)` with the marginal label and a 1.6rem red tick above it; rows are borderless and use a two-column grid (title plus 14.5rem metadata column; 13.5rem title + description for Projects; title + 17rem description/meta for Blog). Groups are separated by `clamp(2rem, 4.5vw, 3.25rem)`.
- Note grid: `minmax(0, 36rem) 14rem` with body at left and links/notes at right. Post body: 40rem column.
- Zero border radius, zero box shadow. Hairlines are 1px.

### Responsive behavior

- **Desktop > 1024px:** full book grid; home leaf fits 900px height and centers vertically on taller screens; the faint red vertical rule beside a margin note deepens and the note nudges four pixels on row hover/focus. There is no horizontal connector line.
- **Tablet 861–1024px:** fluid padding and max width; catalogue margin label holds until 860px.
- **≤ 860px:** every margin annotation folds beneath its paragraph with a hanging 1px red vertical rule and 32px left padding; row nudges are disabled and individual links still highlight on hover/focus. Other links wrap as compact icon+label rows. No horizontal scrolling at 320/390px.
- Touch targets on mobile: main links, margin links, certification links, and back buttons have `min-height: 44px`.
- Catalogue / ledger lists switch to a single column at ≤ 860px with the group label and red tick above items; long titles wrap inside the container and entries stack title above metadata. Certification rows stack at ≤ 640px.

## 3. Page compositions

### Home `/`

A single white sheet (`<article class="leaf">`):

1. **Book head:** `<h1>Danke Hidayat</h1>` in Instrument Serif, followed by a short red rule and a faint full-width hairline. No subtitle, role, eyebrow, portrait, or logo.
2. **Row 1 — greeting:** “Hello, welcome to my tiny corner on the internet. I’m a software developer with a clinical research background and the occasional DevOps on the side.” Margin: **Projects** link (serif regular label plus Lucide `arrow-right`, no leading icon) and “A collection of projects I’ve created during my college years and outside of college.”, plus a **Certifications** sublink with an arrow icon and no leading icon.
3. **Row 2 — personal note:** yuri manga/novels/anime, AO3 writing under the pen name “Nishimiya” (AO3 inline link), favorite pairings (Saijou Claudine x Tendou Maya, Raika Suga x Miku Mahashi, Sayo Hikawa x Hina Hikawa), and multi-fandom line (Revue Starlight, BanG Dream!, Gakuen Idolmaster). Margin: **Reading** link, “Collection of books that I’ve read across the year.”, then a **Blog** sublink snapped underneath with “My article and opinion about everything”.
4. **Row 3 — additions and links:** “Lots of random stuff will be added gradually on my website.” and “And here are my links if you want to find me somewhere else.” Margin `<nav aria-label="Other links">`: static label **Other links**, then two groups. These are the only items with social icons:
   - `Danke Hidayat` — GitHub, Bluesky, Email.
   - `Nishimiya` — AniList, AO3, GitHub (`nishimi-ya`), teal.fm, Discord handle `nishimiya2438` (static, not a link).
   - Group labels use the margin serif (0.95rem, weight 400, line-height 1.35, letter-spacing 0.01em, muted ink), with 0.55rem between groups.
   - Social links have no underline and no hover colour/icon change; each icon takes its own brand colour via `--brand-color` (GitHub #24292f, Bluesky #0285ff, Email #900000, AniList #02a9ff, AO3 #990000, teal.fm #0d7d7d, Discord #5865f2).
5. **Footer:** `© 2027 Danke Hidayat`.

Every margin navigation link wraps its label and Lucide arrow icon in `.margin-note__inner`; a single 1px bottom rule underlines the label and arrow together (`.margin-note__sublink` for Certifications and Blog). All margin labels, sublinks, descriptions, and group labels share the serif stack (Instrument Serif) with no italics, and Certifications/Blog use the same serif at 1rem so they sit with Projects and Reading instead of standing apart. Hover accents are scoped to the hovered link only, so hovering Certifications never colours Projects (and vice versa). Icons never appear on Projects, Reading, Blog, or Certifications rows; only social icons in Other links and arrow icons remain. Rows use `--delay` 80/160/240ms on a 0.58s `leaf-in` fade/4px rise. At 1440×900 the full leaf and footer fit exactly; taller viewports center the leaf.

### Shared inner masthead, page descriptions, lists, and back buttons

Projects, Reading, Certifications, and Blog share `.page-head`: a 2.2rem red tick, a large serif title, and the page description set as a serif standfirst beneath the title (`.page-head__desc`: max 37rem, `clamp(1.32rem, 1.12rem + 0.65vw, 1.65rem)`, line-height 1.4, #444), closed by one hairline. The right-side description column is gone. The 404 description uses the same `.page-desc` treatment.

Every interior page begins with the redesigned `.back-link`: a serif 1.08rem label (44px minimum target) beside a 2.15rem × 1.65rem hairline-outlined arrow panel holding a red Lucide arrow. Hover or focus fills the panel red, turns the arrow white, and nudges it 2px left; the label turns red.

List pages drop the old border-per-row catalogue. Groups are spaced as airy blocks; each marginal group label carries its own 1.6rem red tick. Entries use a ledger layout — serif title in one column and sans metadata/description in a second column on desktop — with no row separators. Reading rows place the English title and creator in the right column; Project rows place the short description there; Blog rows place description, date, and reading time there; Certifications keep the title/meta block left and the Credential link right. On mobile every entry collapses to a stacked title and metadata block. Hover shifts the entry 3px and underlines the title in accent; no horizontal rules or cards.

### Reading `/reading/`

- Back button: arrow panel + “Danke Hidayat”.
- Masthead: title `Reading` with page description below as serif standfirst — “Collection of books that I’ve read across the year. I’m writing my own reviews as I go, so some pages only have a title and a name for now.”
- Groups by category (manga, light novels, anime, fiction, letters & non-fiction, romance — non-empty only). Group label is roman serif in the left margin with a red tick above; entries form a borderless ledger with serif title left and English title + creator in the right column. No covers, ratings, badges, counts, or numbered counters.
- All 35 source entries are public; `src/lib/shelf.ts` no longer filters wording.

### Reading note `/reading/[slug]/`

- Back button: arrow panel + “Reading”.
- Head: Instrument Serif roman title, optional roman English title, creator, single meta line `Category · Reading|Finished` (ratings and badges not published).
- Body: either the MDX body under `.prose`, or the roman placeholder “My review is still to be added.” Original synopsis/description and note fields are not displayed.
- Links margin: `Links` as an aria-label only; user-provided link labels (e.g. `Details`, `Official site`) appear as underlined links, roman.
- Pager: hairline then previous/next title links, each with a Lucide `arrow-left` / `arrow-right` icon and a shared underline under icon and title.
- No `<dl>` specification sheet, rating table, badges, images, or related-title grids.

### Projects `/projects/` and `/projects/[slug]/`

- Index: back button + `.page-head` with title `Projects` and serif standfirst description “These are the collection of my projects. Active or abandoned, they are all proof of the creation that I made.” No Certifications link appears on this page. Year groups (2026, 2025, 2024, 2023) use borderless ledger rows: roman year with red tick in the margin, project title in the middle column, short description in the right column. The 2026 group now holds Hatsuboshi Gakuen Tribute (Dec 2026) and Selene (Jul 2026). Tech stacks are not listed on the index; they live under `Built with` on detail pages.
- Detail: back button + “Projects”, serif title, month/year, rendered project Markdown, right margin with serif `Details` (plain facts), `Built with` (tool list), `Links`; plain previous/next pager with Lucide arrows and underline. Hatsuboshi Gakuen Tribute links its live site and GitHub repository; Startpage search links `https://search.dankehidayat.my.id/` and its repository.
- All project index descriptions, body paragraphs, and Details bullets are written in Danke's plain first-person voice so a general reader can follow them; heavy technical terms live only in the `Built with` tool list.
- No screenshots, cards, counters, or work-experience timeline.

### Certifications `/certifications/`

- Back button + `.page-head`: title `Certifications` with serif standfirst “These are certificates I’ve collected so far, slowly and gradually learning more experiences across the year.”
- Groups IBM, EDUCBA, Cisco with the shared red-tick marginal label; certificates sorted newest first in borderless ledger rows with serif title and sans meta on the left and a `Credential` link with Lucide `arrow-up-right` and a shared underline on the right for the nine entries with URLs. No resume, education, or work history.

### Blog `/blog/` and `/blog/[slug]/`

- Index: back button + `.page-head` with title `Blog` and serif standfirst “My article and opinion about everything”. Published posts are grouped by year as borderless ledger rows (serif title left; description, date, and reading time right). With no published posts yet, the page ends cleanly after the masthead.
- Post page: back button + `.post-head` with meta line (date · reading time), large serif title, serif standfirst description, plain tag line, then `.post-body` prose (serif headings, lists, red-ruled blockquote, light Shiki code blocks), optional updated date, and newer/older pager.
- Blog system: MDX content collection with title, description, publishDate, updatedDate, tags, draft, seo; `src/content/blog/_template.md` is a hidden draft template; drafts are hidden unless `PUBLIC_PREVIEW_DRAFTS=true`; `src/lib/blog.ts` handles sorting, filtering, date formatting, grouping, and reading time; `/rss.xml` is generated through `@astrojs/rss` and linked from every page head.
- No post is published yet; the blog starts from zero.

### 404

- Reuses `.leaf.leaf--missing`: Instrument Serif `This page is not here.`, red rule, serif standfirst description “I might have moved it around while tidying up, or the link could be wrong. You can head back to the front page.” via `.page-desc`, and the redesigned back button labelled “Back to Danke Hidayat”. `noindex`.

## 4. Motion

All motion is CSS; the build emits zero JavaScript files.

| Motion | Implementation | Timing / curve |
| --- | --- | --- |
| Page entrance | `@keyframes leaf-in` opacity 0→1, translateY 4px→0 | 0.58s `cubic-bezier(.22,1,.36,1)`; fill both; delays 0/80/160/240ms |
| Underline / color links | 1px bottom-rule and color transitions; underline runs under label and arrow together; scoped to the hovered link only | 0.22s ease |
| Vertical rule | Home margin note's faint red left rule deepens on row hover/focus-within; no horizontal connector line | 0.3s ease |
| Annotation nudge | Home `.margin-note` translateX 0→4px on row hover/focus-within; inner-page `.note-margin` stays still | 0.45s `var(--ease)` |
| Arrow nudge | `.margin-note__arrow` (Lucide SVG) translateX 3px on its own link's hover/focus; social `.margin-note__icon` nudges 1px on its link | 0.42–0.45s `var(--ease)` |
| Back button | Arrow panel fills accent, arrow turns white and translates -2px; label turns accent | 0.22s ease / 0.42s `var(--ease)` |
| Cross-document fade | `@view-transition { navigation: auto }` and old/new root animations | 160–220ms ease |

Transform, opacity, and paint transitions only. No JS, no scroll listeners, no requestAnimationFrame, no libraries.

### Reduced motion

`@media (prefers-reduced-motion: reduce)` sets animations and transitions to 0.01ms/none, disables the leaf entrance, removes the red-rule transform, removes hover nudges, icon shifts, back-arrow translations, and arrow translations, and disables the view-transition fade. All notes, annotations, and pages remain visible in place. Verified by Playwright under `reducedMotion: 'reduce'`.

## 5. Accessibility

- Skip link `.skip` is the first focusable element, visually hidden until focus, moves to `#main`.
- Visible `:focus-visible` outline (2px solid accent, 4px offset) on all interactive elements.
- Single `h1` per page; reading/certification groups use `h2`; landmarks `<main>`, `<header>`, `<nav aria-label="Other links">`, asides with aria-labels, footer content info.
- External links include `target="_blank"` with `rel="noopener noreferrer"` and a screen-reader note “(opens in a new tab)”.
- Link names are always text; icons are `aria-hidden`. No icon-only controls.
- Language is `lang="en"`; all copy is English.
- 44px touch target floor on mobile for margin, catalogue, certification, back, and nav links.
- Reading list uses list semantics; margin notes appear in DOM order after their associated paragraph.
- No color-only meaning: links are underlined; margin lines are decorative.
- Footer text `#6b6b6b` on white meets AA (verified by test).

## 6. Content and voice

- **Identity:** Danke Hidayat everywhere in title, headings, footer, and metadata. Nishimiya appears only as the stated AO3 pen name and as the persona link-group label, per the owner's request. AO3 profile link is allowed; AO3 works and NSFW content are not listed.
- **Home copy:** owner-provided first-person cadence, grammar-fixed only. Includes the corrected pairing “Sayo Hikawa x Hina Hikawa”.
- **Reading copy:** index intro in the same voice; reading notes say reviews are to be added instead of showing source synopses as reviews. 35 entries public. Ratings, badges, and notes are not rendered.
- **Project / certification / blog / 404 copy:** plain first-person sentences, minimal punctuation, no marketing or clinical tone. Project bodies, index descriptions, and Details bullets are general-audience prose; blog description is “My article and opinion about everything”.
- **Punctuation:** curly apostrophes in HTML; em dashes not used in visible copy; no exclamation marks.
- **Outbound links:** seven links plus a Discord handle, split into `Danke Hidayat` (GitHub, Bluesky, Email) and `Nishimiya` (AniList, AO3, GitHub `nishimi-ya`, teal.fm, Discord).

## 7. Technical architecture

- `src/layouts/BaseLayout.astro` begins `<body>` with the HTML direction contract comment (THESIS/OWN-WORLD/STORY/FIRST VIEWPORT/FORM/SEED `7aaade9e`/FINISH). It renders skip link, `<main id="main">`, `<SiteFooter />`; no JS.
- `src/components/BaseHead.astro`: title, meta description, canonical, robots (`noindex, nofollow` when `PUBLIC_INDEXABLE=false` or `noindex` prop), white theme-color, Open Graph/Twitter, favicon `/favicon.svg`, sitemap link, RSS alternate link `/rss.xml`, single Instrument Serif roman preload.
- `src/components/SiteFooter.astro`: single `© year Danke Hidayat` line.
- `src/data/site-config.ts`: name, website, home-first-line description, `ao3Url`, two `linkGroups` with labels, hrefs/handles, icon names, and brand colours (seven outbound links plus the Discord handle; Nishimiya includes GitHub `nishimi-ya`).
- `src/data/projects.ts`: per-project tech arrays and links, including Hatsuboshi Gakuen Tribute's live site and GitHub repository.
- `src/data/certifications.ts`: 11 certificates with issuer, dates, optional credential ID and URL; helpers sort newest first.
- `src/content.config.ts`: Zod schemas for `blog`, `projects`, and `shelf` collections. 35 shelf MDX, 8 project MD files, and `src/content/blog/_template.md` as a hidden draft template.
- `src/lib/shelf.ts`: sorting by category order/title, labels, grouping.
- `src/lib/blog.ts`: draft filtering (`PUBLIC_PREVIEW_DRAFTS`), newest-first sorting, year grouping, UTC date formatting, and reading-time estimation.
- `src/pages/blog/[slug].astro`: renders published MDX posts with metadata, description, tags, updated date, and newer/older links.
- `src/pages/rss.xml.ts`: `@astrojs/rss` feed for published posts, generated with `context.site`.
- `astro.config.mjs`: static output, `PUBLIC_SITE_URL` fallback, trailing slash always, compressed HTML, inline stylesheets auto, `markdown.shikiConfig.theme = 'github-light'`, integrations `mdx()`, `sitemap()`, `icon()`. No redirects.
- `src/styles/site.css`: only stylesheet (~21.0 KB raw, ~4.5 KB gzip, 21,016 / 4,480 bytes at last build); no `font-style: italic` rules remain.
- `public/fonts/`: Instrument Serif roman WOFF2 (15 KB) + OFL license. `public/favicon.svg`: generated from the Lucide `book-open` glyph with accent stroke (`#900000`). It is no longer the `notebook-pen` note icon.
- No images, media manifest, video, or script directories remain.
- Build output: 49 pages plus `/rss.xml`, 56 files, ~468 KB total; zero JS files.
- Deployment: `vercel.json` sets framework astro, trailing slashes, security headers (nosniff, referrer policy, permissions policy, X-Frame-Options DENY, CSP frame-ancestors none, HSTS), immutable cache for `/_astro/(.*)`, and `ignoreCommand`; no redirects.
- CI: Quality (`pnpm install --frozen-lockfile`, lint, typecheck, build) and E2E (Chromium install + `pnpm test`).

## 8. Verification

- `pnpm lint` — pass.
- `pnpm typecheck` — pass (0 errors, 0 warnings, 0 hints).
- `CI=true pnpm build` — pass, 49 pages plus `/rss.xml`; no content warnings with the draft template present.
- `pnpm test` — 39 Playwright tests pass across desktop and mobile (320/390/768/1440), reduced-motion project, keyboard/a11y, footer AA contrast, smoke, roman/no-unicode-arrow checks, social-label typography, brand-coloured flat Other links, margin-label serif consistency, isolated hover accents, project/certification/blog checks, RSS feed check, page-description/back-button check, 404 checks.
- Blog post route, index listing, prose styles, mobile layout, and RSS item output were verified against a temporary unpublished fixture during development, then the fixture was removed; the shipped blog is intentionally empty.
- Home measured 900px scrollHeight at 1440×900, footer bottom exactly 900.
- Screenshots inspected at 1440×900 and 390×844 for home (default and hover), projects index and detail, certifications, reading index and note, blog index and post template, and 404: book-title mastheads with serif standfirst descriptions, outlined-arrow back buttons, borderless ledger rows, Lucide arrows inside shared underlines, serif margin notes with Blog nested under Reading, brand-coloured flat social icons with no underlines/hover, no italics, and the home leaf plus footer still fitting 900px.
- Impeccable detector (`detect.mjs --json`) run; see build verdict.
- Browser edge: `@view-transition` is progressive enhancement; unsupported browsers get instant navigation with no loss of content.

## 9. Known boundaries

- Typography depends on the self-hosted Instrument Serif plus operating-system sans (Lucida Grande/Verdana); Linux without Lucida falls back to Verdana/Helvetica/Arial, slightly changing texture but not layout.
- Reading reviews are placeholders until Danke writes each MDX body.
- The blog currently has no published posts; `src/content/blog/_template.md` is a draft template. Drafts stay hidden unless `PUBLIC_PREVIEW_DRAFTS=true`.
- AO3 works are not listed; only the profile link is included.
- Vercel deployment configuration and branch topology are present in the repository; live Vercel project linking, branch alias creation, domain cutover, and live header checks require the Vercel dashboard/CLI and were not executed here.
