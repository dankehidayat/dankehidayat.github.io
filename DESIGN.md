# DESIGN.md — dankehidayat.my.id

**World:** Margin Notes
**Direction seed:** `7aaade9e`
**Mode:** Experience / Read
**Stack:** Astro 5 static, zero client JavaScript, zero webfonts, zero images

## 1. Thesis

This is a personal site typeset like one annotated book leaf. A white sheet, a serif name, a short sans-serif note, and navigation kept in the margin as if someone had penciled a reading pointer beside the sentences. The page is small on purpose. Nothing moves toward the reader except a thin red line when a margin note is called upon.

The design replaces the previous portfolio/wine-paper direction entirely. There are no project screenshots, no images, no video, no cards, no colors fields, no monogram, no alias, no colophon, and no work or reading-of-a-fandom framing. Only the owner's name, a plain note, the reading list, and outbound links remain.

## 2. Visual tokens

Defined in `src/styles/site.css`.

### Color

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#ffffff` | Page ground |
| `--ink` | `#2a2a2a` | Primary text (body copy uses `#333`) |
| `--ink-strong` | `#1c1c1c` | Name and reading-note display titles |
| `--muted` | `#666666` | Secondary text, metadata |
| `--faint` | `#6b6b6b` | Footer, faint metadata (AA contrast on white) |
| `--rule` | `#dddddd` | Section rules |
| `--hairline` | `#efefef` | Catalogue row dividers, margin hairline |
| `--accent` | `#900000` | Rule under name/Reading heading, link hover, active margin line, focus ring (higher specificity), stamp-like emphasis is avoided |

There are no gradients, shadows, tinted panels, dark mode, or secondary accents. The red accent is used only for hairlines, hover states, and focus.

### Typography

| Role | Stack | Weight / style | Size / leading |
| --- | --- | --- | --- |
| Name | `Georgia, 'Iowan Old Style', 'Times New Roman', Times, serif` | 400 | `clamp(2.1rem, 1rem + 3.4vw, 3.5rem)` / 1.03, tracking `-0.025em` |
| Reading heading / note title | Georgia stack | 400 | Reading index `clamp(2.2rem, 1rem + 3.2vw, 3.25rem)`; note title `clamp(1.9rem, 1rem + 2.6vw, 3rem)` |
| Reading titles in list | Georgia stack | 400 | `clamp(1.05rem, 0.98rem + 0.3vw, 1.18rem)` |
| Body / lead | `'Lucida Grande', 'Lucida Sans Unicode', Verdana, Helvetica, Arial, sans-serif` | 400 | 16px base, line-height 1.65; lead `clamp(1.06rem, 0.97rem + 0.45vw, 1.28rem)`; leaf copy `clamp(1rem, 0.95rem + 0.2vw, 1.0625rem)` / 1.72, measure ≈ 36rem |
| Margin labels | Georgia stack italic | 400 italic | 1rem / 1.2; metadata 0.82rem |
| Margin prose | Georgia stack italic | 400 italic | 0.9rem / 1.45, soft ink |
| Footer | sans stack | 400 | 0.75rem, faint ink |

No webfonts are loaded. The serif/sans pairing is deliberately book-like (Georgia + Lucida/Verdana) rather than a downloaded display face; it produces zero font-loading shift and zero font payload. The local operating system provides the actual cuts, with Times New Roman / Helvetica / Arial fallbacks.

### Geometry and space

- `--pad: clamp(1.35rem, 5vw, 3.5rem)` horizontal page inset.
- `--gap: clamp(3.5rem, 7vw, 6.5rem)` horizontal gap between reading column and margin column (min 56px).
- Home `.leaf`: `max-width: 64rem`, centered; padding block uses `clamp(4.5rem, 11vh, 7.5rem)` top and bottom.
- Home leaf grid row: `grid-template-columns: minmax(0, 36rem) 14rem`.
- Inner pages (`reading-page`, `note-page`): `max-width: 64rem`; inner-head back link at top; same gutter.
- Catalogue: each group is a two-column grid `8.5rem minmax(0, 38rem)` with the category label in the margin, separated by 1px hairline rows.
- Note grid: `minmax(0, 36rem) 14rem` with body text at left and margin note/links right.
- Zero border radius, zero box shadow. Hairlines are 1px.

### Responsive behavior

- **Desktop > 1024px:** full 12-ish book grid; home leaf centers vertically when `min-height: 700px`; margin note hover line runs left across the gutter.
- **Tablet 861–1024px:** grid columns compress via fluid padding and max width; catalogue group margin label stays at `8.5rem` until 860px.
- **≤ 860px:** every margin annotation folds beneath its paragraph/description and is indented inside the reading column with a hanging 2px red vertical rule (`margin-note::before`, 32px left padding). Hover-line draw is disabled; the vertical rule is permanent. No horizontal scrolling at 320/390px.
- Touch targets: main links and annotations have `min-height: 44px` in the mobile rules; back links too.
- Reading catalogue switches to single-column stack with category label above items at ≤ 640px; long titles wrap inside the container.
- 404 and home leaf share the same geometry; 404 intentionally has no vertical centering so the message starts high.

## 3. Page compositions

### Home `/`

A single white sheet (`<article class="leaf">`), composed of:

1. **Book head:** `<h1>Danke Hidayat</h1>` in Georgia, followed by a short red rule spanning 44px (`.leaf__rule`) and a faint full-width hairline underneath. No subtitle, role, eyebrow, portrait, or logo.
2. **Row 1 — plain note:** sans lead "I write software, and I stay close to the systems that keep it running." followed by one short paragraph on development and operations side by side. No margin note.
3. **Row 2 — reading:** short paragraph on reading mostly manga, with anime and light novels beside it, keeping a plain list. Margin annotation: underlined italic serif `Reading →` plus an italic sans line "What I’ve read, and what’s still open." Links to `/reading/`.
4. **Row 3 — closing and elsewhere:** short paragraph "This page is small on purpose. No feed, no news, nothing that needs checking. The margin has the rest." Margin annotation: italic serif `Elsewhere`, a two-column list of GitHub, Bluesky, AniList, Email (underlined, sans, small).
5. **Footer:** `© 2027 Danke Hidayat` aligned to the 64rem container, faint small sans.

The name, rule, and three rows enter with a 0.58s `leaf-in` fade/4px rise, staggered 80ms/160ms/240ms via `--delay`.

### Reading `/reading/`

- Back link `← Danke Hidayat`.
- Heading `Reading` in Georgia with red rule/hairline.
- Intro: one short line about mostly manga, some anime and light novels; finished and still reading kept in one place.
- Groups by category (manga, light novels, anime, fiction, letters & non-fiction, romance — only non-empty groups). Group label is italic serif in the left margin; entries are a one-column list (`<ol role="list">`), each row a link with Georgia title, optional italic sans English title, and creator in soft sans. Rows separated by 1px hairlines. No covers, ratings, badges, counts, or numbered counters.
- Filtering: `src/lib/shelf.ts` excludes entries whose title/creator/description/note/body match `\byuri\b|\bgl\b` before sorting. 28 of 35 source entries are public.
- Footer as on home.

### Reading note `/reading/[slug]/`

- Back link `← Reading`.
- Head: Georgia title (moderate display size, not poster-scale), optional italic English title, creator in sans, single meta line `Category · Reading|Finished` (ratings and badges deliberately hidden from public output).
- Body: description as a serif? No — description is set in sans at a book-like measure (`--ink`, ~1.125rem/1.65), max 36rem. Optional MDX body under `.prose` with matching measure; optional note appears in right margin as italic serif (same styles as margin notes, with a red hairline). Links list appears under the margin note with underlined sans links (44px touch target).
- Pager: bottom hairline then previous/next title links at each end; no cards or thumbnails.
- No specification `<dl>`, rating table, badges, images, or related-title grids.

### 404

- Reuses `.leaf.leaf--missing`: Georgia `This page is not here.`, red rule, one plain sentence, `← Back to Danke Hidayat` text link. `noindex` meta.

## 4. Motion

All motion is CSS; there is no JavaScript file in the build.

| Motion | Implementation | Timing / curve |
| --- | --- | --- |
| Page entrance | `@keyframes leaf-in` opacity 0→1, translateY 4px→0 | 0.58s `cubic-bezier(.22,1,.36,1)`; `animation-fill-mode: both`; delays 0/80/160/240ms |
| Underline links | `background-size` / `text-decoration` transitions on `.margin-note__link`, `.book__link`, `.margin-note__list a` | 0.2s–0.28s `var(--ease)` |
| Margin hairline | `.margin-note::before` scaleX(0)→1 on `.leaf__row:hover/focus-within` | 0.45s `var(--ease)` |
| Annotation nudge | `.margin-note` translateX 0→4px on row hover/focus-within | 0.45s `var(--ease)` |
| Cross-document fade | `@view-transition { navigation: auto }` and `::view-transition-old/new(root)` opacity transition | 160ms ease |
| Reading link arrow | `.margin-note__arrow` translateX 2px on hover/focus | 0.22s `var(--ease)` |

Transform, opacity, clip/paint and background-size only. No JS, no scroll listeners, no requestAnimationFrame, no libraries.

### Reduced motion

`@media (prefers-reduced-motion: reduce)` in `site.css` sets animations and transitions to 0.01ms/none, disables the leaf entrance, removes the red-rule transform (scaleX 1 always), removes all hover nudges and arrow translations, and disables the view-transition fade. All notes and annotations remain visible in place. Verified by Playwright under `reducedMotion: 'reduce'`.

## 5. Accessibility

- Skip link `.skip` is the first focusable element, visually hidden until focus, moves to `#main`.
- Visible `:focus-visible` outline (2px solid accent, 4px offset) on all interactive elements.
- Single `h1` per page; reading groups use `h2`; landmarks `<main>`, `<header>`, `<nav aria-label="Elsewhere">`, `<aside aria-label="Reading">`, footer content info.
- External links include `target="_blank"` with `rel="noopener noreferrer"` and a screen-reader note "(opens in a new tab)".
- Link names are always text; no icon-only controls.
- Language is `lang="en"`; no mixed-language copy is visible.
- 44px touch target floor on mobile for margin links and back/book links.
- Reading list uses real ordered-list semantics; margin notes are asides that appear in DOM order after their associated paragraph, which matches both visual and screen-reader reading order.
- No color-only meaning: link underlines are persistent; margin line is decorative (`aria-hidden` on the rule).
- Metadata and pagination remain plain text and tabs order naturally.

## 6. Content and voice

- **Name:** Danke Hidayat only in all visible copy and metadata. No pen name, alias, monogram, or seal is displayed. External profile URLs (such as the AniList account link) may contain the owner's account handle; only the plain service label is shown.
- **Home copy:** three short paragraphs built only from verified facts — software and operations; reading mostly manga, some anime and light novels; small page. No taglines, role lists, slogans, or invented memory.
- **Reading copy:** category, title, English title, creator, status. Descriptions/notes come from the content collection; they are not rewritten with invented detail. Entries mentioning yuri/GL are excluded from public pages.
- **Error copy:** plain: "This page is not here. It may have moved, or the link may have been wrong."
- **Punctuation:** standard curly apostrophes in rendered HTML (`&rsquo;`); em dashes are not used in visible copy; no exclamation marks.
- **Outbound links:** GitHub, Bluesky, AniList, email — labelled plainly by service; no other identities or profiles.

## 7. Technical architecture

- `src/layouts/BaseLayout.astro` begins `<body>` with the HTML direction contract comment (THESIS/OWN-WORLD/STORY/FIRST VIEWPORT/FORM/SEED/FINISH). It renders skip link, `<main id="main">`, `<SiteFooter />`; no JS.
- `src/components/BaseHead.astro`: title, meta description, canonical, robots (`noindex, nofollow` when `PUBLIC_INDEXABLE=false` or `noindex` prop), white theme-color, Open Graph/Twitter, favicon `/favicon.svg`, sitemap link. No font preloads, no external requests.
- `src/components/SiteFooter.astro`: single `© year Danke Hidayat` line.
- `src/data/site-config.ts`: name, website, description, four links (GitHub, Bluesky, AniList, Email).
- `src/content.config.ts`: glob loader on `src/content/shelf` with Zod schema; only the `shelf` collection remains.
- `src/lib/shelf.ts`: public filter, sorting by category order/title, category labels and grouping.
- `src/styles/site.css`: the only stylesheet (~19.5 KB raw, ~3.1 KB gzip). No Tailwind, no CSS modules, no utility framework.
- `public/favicon.svg`: abstract white sheet with ink lines and a red vertical margin rule; no monogram or text.
- No images, media manifest, video, fonts, or scripts directories remain.
- Build output: 31 pages, 35 files, ~232 KB total. Index HTML ~1.9 KB gzip, Reading index ~3.1 KB gzip, CSS ~3.1 KB gzip, zero JS.
- Deployment: `vercel.json` sets framework astro, trailing slashes, security headers (nosniff, referrer policy, permissions policy, X-Frame-Options DENY, CSP frame-ancestors none, HSTS), immutable cache for `/_astro/(.*)`, and the `ignoreCommand`. No redirects.
- CI: Quality (`pnpm install --frozen-lockfile`, lint, typecheck, build) and E2E (Chromium install + `pnpm test`).

## 8. Verification

- `pnpm lint` — pass.
- `pnpm typecheck` — pass (0 errors, 0 warnings, 0 hints).
- `CI=true pnpm build` — pass, 31 pages.
- `pnpm test` — 28 Playwright tests pass across desktop, mobile viewports (320/390/768/1440), reduced-motion project, keyboard/a11y, footer AA contrast, smoke, and 404 checks.
- Screenshots inspected at 1440×900 and 390×844 for home (default and hover), Reading index, reading note, and 404.
- Impeccable detector (`detect.mjs --json`) run at finish; see build verdict in the final report.
- Browser edge: `@view-transition` is progressive enhancement; unsupported browsers get instant navigation with no loss of content.

## 9. Known boundaries

- Typography depends on operating-system fonts (Georgia, Lucida Grande/Verdana); Linux without the Lucida stacks falls back to Verdana/Helvetica/Arial, which changes texture slightly but not layout.
- 6 source reading entries are intentionally excluded from public output by the wording filter; they remain in `src/content/shelf/` but generate no pages.
- Vercel deployment configuration and branch topology are present in the repository; live Vercel project linking, branch alias creation, domain cutover, and live header checks require the Vercel dashboard/CLI and were not executed here.
