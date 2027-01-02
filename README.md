# dankehidayat.my.id

Personal site of Danke Hidayat. One white book leaf with a short note, reading list, projects, certifications, and a blog ready for its first post.

- **Home** (`/`) — name, four short paragraphs, and margin annotations: Projects (+ Certifications + My desk setup), Reading (+ Watching + Blog), and Other links.
- **Reading** (`/reading/`) — status-first catalogue of 944 books (manga, light novels, fiction, and non-fiction), with typographic routes for Reading, Rereading, Completed, Planning, Paused, and Dropped. Each status opens with a compact Notes shelf for curated entries, then format groups with chapter-range or A–Z jump rails and compact ledger rows.
- **Watching** (`/watching/`) — the anime shelf, kept separate from books: 14 watched anime with status-aware labels and links to their notes. Cross-reference lines link Reading and Watching.
- **Reading notes** (`/reading/[slug]/`) — 35 curated book and anime entries with title, creator, medium-aware status/score/progress, a cover plate from AniList, a links margin, and a placeholder until Danke's own review is written. Anime notes keep their `/reading/[slug]/` URLs and return to Watching.
- **Projects** (`/projects/` and `/projects/[slug]/`) — eight project records grouped by year.
- **Certifications** (`/certifications/`) — eleven certificates grouped by issuer (IBM, EDUCBA, Cisco).
- **My desk setup** (`/setup/`) — keyboard notes, desk hardware, daily tools, release-version dotfiles, and old Linux desktop screenshots.
- **Blog** (`/blog/` and `/blog/[slug]/`) — year-grouped post index, MDX article pages, and `/rss.xml`; currently empty.
- **404** — a plain missing-page leaf.

No work experience, résumé, project screenshots, stock photography, video, analytics, cookies, or client-side JavaScript ship. Local images are limited to the setup archive/editor plates and reading covers, optimized through Astro and Sharp.

## Design

**Margin Notes.** Everything sits on one white sheet. Instrument Serif sets the name, page headings, and every margin annotation; Lucida Grande / Lucida Sans Unicode / Verdana set body copy, page descriptions, bibliography entries, years, group labels, metadata, and social link labels. Ink is `#2a2a2a`, rules are `#ddd`, and a single `#900` red is the only accent. Small icons come from `astro-icon` using the Simple Icons and Lucide sets. No cards, badges, shadows, rounded corners, or colored panels.

The reading column is `minmax(0, 36rem)` with a `14rem` margin column beside it. On hover or keyboard focus inside a row, its faint red vertical rule deepens and the annotation nudges four pixels. Each navigation link and arrow handles its own underline and accent on hover, without highlighting sibling links. Social links in Other links are plain (no underline and no hover change) and each icon keeps its own brand colour. Below `860px` the margin notes fold beneath their paragraphs with a hanging red rule. On desktop the home leaf fits inside a 1440x900 viewport and centers vertically on taller screens.

Inner pages share a book-title masthead: a short red tick, a large serif title, and the page description set as a sans deck beneath it, closed by one hairline. The back button is a serif label beside a small outlined arrow panel that fills red and nudges the arrow left on hover or focus. Projects, Certifications, and Blog use an annotated-bibliography layout: a sans marginal group label with its own red tick, then hanging-indent paragraphs where a bold sans title runs inline into its sans description or metadata. No rows, columns, borders, or cards. The Projects page uses short plain descriptions, not tech stacks, and does not link to Certifications.

**Reading** uses its own status-first shelf ledger: a typographic status line with book counts, a compact Notes shelf for curated book entries (with a quiet format suffix), and a collapsed `How to read the numbers` legend. Format groups use red-tick labels and compact sans rows; long groups get a pure-HTML jump rail (chapter ranges on Reading/Rereading, letters elsewhere). Titles sit on the left and quiet tabular metadata (`8.5/10 · 17/45 ch. · 1/5 vol.`) on the right. Curated note titles are red links in the ledger; Notes shelf links are ink with accent underlines and a muted `Manga`, `Light novel`, `Fiction`, or `Non-fiction` suffix. Catalogue-only rows stay plain. No covers, cards, bars, stars, or badges appear on the index. Reading notes keep their medium and status context through the back link, page title, adjacent-note pager, visible Links heading, and a bottom return-to-shelf line. **Watching** reuses the shelf typography for anime only: a `Watched 14` group of linked anime titles, no duplicate Notes shelf, and no covers. Below `860px`, metadata and shelves wrap cleanly, the status line wraps across two lines, and links keep 44px targets.

**My desk setup** has its own typography-led layout: serif section headings in a left rail, a sans keyboard story with board names, a release-version ledger for dotfiles, two Neovim theme plates, and an asymmetric Old desktops grid of seven Linux screenshots without captions. Reading detail pages add a local cover plate beside the title, credited to AniList.

Motion is CSS only: a short entrance stagger, underline, arrow, and icon transitions, a soft vertical-rule accent, and a 160ms cross-document fade where `@view-transition` is supported. Under `prefers-reduced-motion: reduce`, animation, transitions, nudges, and transforms are removed; all content is visible immediately without JavaScript.

The full system is documented in [DESIGN.md](DESIGN.md).

## Stack

- Astro 5 static output, TypeScript strict, MDX content collections for reading notes, projects, and blog posts, one typed reading catalogue data file, `@astrojs/sitemap`, `@astrojs/rss`.
- Astro `<Picture>` with Sharp for AVIF/WebP responsive image ladders on setup plates and reading covers.
- `astro-icon` with `@iconify-json/simple-icons` and `@iconify-json/lucide`; icons are inlined at build time.
- Shiki code highlighting in the `github-light` theme for blog code blocks.
- Self-hosted Instrument Serif (roman WOFF2, OFL).
- No UI framework, CSS framework, or client-side runtime dependencies.
- ESLint (JS, TypeScript, Astro), `astro check`, Prettier, Playwright (system Chrome locally, bundled Chromium in CI).

## Scripts

```bash
pnpm dev          # local dev server
pnpm build        # static build to dist/
pnpm preview      # preview the built site
pnpm lint         # eslint .
pnpm typecheck    # astro check && tsc --noEmit
pnpm test         # Playwright smoke, responsive, reduced-motion, a11y specs
pnpm test:ui      # Playwright interactive UI
```

The build emits 56 pages plus `/rss.xml` in roughly 8.7 MB total (312 files): one 32.0 KB stylesheet (~6.0 KB gzip), optimized AVIF/WebP image ladders for 35 reading covers and 9 setup plates, one font file, the favicon, and HTML. No JavaScript files are emitted.

## Content

Reading has two media tracks: books under `/reading/` and anime under `/watching/`. `src/data/reading-catalogue.ts` is the typed AniList catalogue: 941 imported book rows (886 manga from the AniList export plus 55 light novels) with title, status, format, score, chapters, and volumes. `src/lib/shelf.ts` merges them with the curated books in `src/content/shelf/*.mdx` using strict-first title and format matching plus aliases for the three renamed titles, keeping each curated title, creator, description, links, cover, and detail page while taking status, score, and progress from AniList. The merged books are 944 rows: Reading 411, Rereading 7, Completed 287, Planning 224, Paused 9, Dropped 6. The 14 curated anime entries stay out of the book counts and render on `/watching/` under `Watched 14`.

Book formats are `manga`, `light-novel`, `fiction`, and `non-fiction`; anime is a separate `medium` (`book` or `anime`), not a book format. Anime uses the same canonical status keys with medium-aware labels (`Watched`, `Watching`, `Rewatching`, `Planning`, `Paused`, `Dropped`), and its detail pages keep their existing `/reading/[slug]/` URLs while linking back to `/watching/#watching-completed`. Titles that exist as both anime and manga (Yagate Kimi ni Naru, Adachi to Shimamura, Lycoris Recoil, and others) remain separate entries and never merge across media.

Single chapter and volume numbers are counts read, not totals; a slash is `read/total` (for example Amayo no Tsuki is Reading, `10/10`, `53 ch.`). Bare zero volumes and zero/blank scores are hidden; file-level duplicates from AniList are preserved. Reading and Rereading sort by chapters read descending, then volumes read, then title; Completed, Planning, Paused, Dropped, and Watching sort alphabetically within each format. Book status routes are `/reading/` (Reading), `/reading/rereading/`, `/reading/completed/`, `/reading/planning/`, `/reading/paused/`, and `/reading/dropped/`. `catalogueSections` creates chapter-bucket or A–Z sections and `getStatusNotes` keeps note pagers within the same medium and status order.

Only the 35 curated entries have detail pages in `src/content/shelf/*.mdx`, with frontmatter validated in `src/content.config.ts`:

```yaml
title: ...
english: ...        # optional
creator: ...
medium: book | anime
format: manga | light-novel | fiction | non-fiction  # required for books, absent for anime
status: reading | rereading | completed | planning | paused | dropped
rating: 0-10        # optional fallback for curated entries without an AniList score
description: ...    # source synopsis, replaced on the site by Danke's own review
note: ...           # optional, not published
badge: favorite | all-time  # optional, not published
links:
  - label: ...
    href: ...
```

Reading detail pages show the merged medium-format and status plus score/progress when available, keep the back link, title, pager, and return link within the effective medium and status, and show a placeholder review (`My review is still to be added.`) until a body is written in the MDX file; the original synopsis is not shown. Catalogue-only rows do not generate placeholder pages or add covers.

Projects live in `src/content/projects/*.md` (8 files). Their descriptions, body notes, and Details bullets are written in Danke's natural, outgoing first-person voice for a general audience; technical tool names stay in the Built with list. Project links use consistent labels: `Website`, `Repository`, and `Data`; these live with tech stacks in `src/data/projects.ts`. Certifications are in `src/data/certifications.ts` and are grouped by issuer on `/certifications/`; credential links place the arrow icon after the word. Outbound links and their two groups (`Danke Hidayat` and `Nishimiya`) are in `src/data/site-config.ts`. Add or edit content, then run `pnpm typecheck && pnpm build`.

`src/data/setup.ts` holds the desk hardware, keyboards, spare switches, tools (including the 2024 Hyprland bootstrap helper), and four versioned dotfile releases (1.0 Archrice 2019, 2.0 BSPWM dotfiles 2022, 3.0 Openbox dotfiles 2023, 4.0 Hyprland dotfiles 2024). Local setup images live in `src/assets/setup/` and render through Astro `<Picture>` with AVIF/WebP sources; the Old desktops grid intentionally has no captions, with descriptive alt text instead.

Reading covers live in `src/assets/covers/` (35 local JPGs restored from the previous site) and are mapped by `src/lib/covers.ts`, honouring the `cover` override for `ura-sekai-picnic-ln`. Covers appear only on reading detail pages and carry a small “Cover via AniList” credit.

Blog posts live in `src/content/blog/*.mdx`, validated by `src/content.config.ts`:

```yaml
title: ...
description: ...     # 10–300 characters; shown on the index and post header
publishDate: 2027-01-01
updatedDate: ...     # optional
tags: [...]          # optional
draft: false         # drafts are hidden unless PUBLIC_PREVIEW_DRAFTS=true
```

`src/content/blog/_template.md` is a hidden draft template: copy it, rename it, fill the frontmatter and body, then set `draft: false`. `src/lib/blog.ts` filters drafts, sorts newest first, groups posts by year, formats dates, and computes rough reading time. `/blog/` lists published posts as annotated-bibliography entries and shows a plain empty-state note with an RSS link while none exist; `/blog/[slug]/` renders the MDX body with headings, lists, quotes, code blocks, tags, updated date, and newer/older links. `/rss.xml` is generated with `@astrojs/rss` and linked from every page head via `rel="alternate"`.

## Environment

| Variable | Purpose |
| --- | --- |
| `PUBLIC_SITE_URL` | Canonical site origin. Defaults to `https://dankehidayat.my.id`. |
| `PUBLIC_INDEXABLE` | Set to `false` to emit `noindex, nofollow` on every page (staging and previews). Production leaves it unset or `true`. |
| `PUBLIC_PREVIEW_DRAFTS` | Set to `true` locally to include `draft: true` blog posts in `/blog/`, post routes, and `/rss.xml`. Unset in deployment. |

No runtime secrets are needed.

## Deployment and branches

Vercel Git integration builds static files from this repository. Production is `main` at `dankehidayat.my.id`; `staging` is aliased at `staging.dankehidayat.my.id` with `PUBLIC_INDEXABLE=false`; `devel` and short-lived branches get preview URLs. `vercel.json` applies security headers and immutable caching for hashed `/_astro` assets, with no redirects. `scripts/vercel-ignore-build.sh` skips builds for the archived snapshot and docs-only changes.

| Branch | Role |
| --- | --- |
| `archive/v1-pre-redesign` | Tag and branch snapshot of the legacy site; never built. |
| `main` | Production. PR-only from `staging` or `hotfix/*`, no force pushes. |
| `staging` | Release-candidate alias, noindex. |
| `devel` | Integration branch. |
| `feat/`, `design/`, `motion/`, `perf/`, `content/`, `fix/`, `chore/` | Short-lived branches off `devel`; squash-merge back. |
| `hotfix/` | Branched from `main`; PR back to `main`, then back-merge. |

Promotion PRs use merge commits (`devel` → `staging` → `main`). CI (`.github/workflows/ci.yml`) runs **Quality** (`pnpm lint`, `pnpm typecheck`, `pnpm build`) and **E2E** (`pnpm exec playwright install --with-deps chromium`, `pnpm test`) on every PR and push to `devel`, `staging`, and `main`.

## Credits

Text and code by Danke Hidayat. Type uses self-hosted Instrument Serif roman (SIL Open Font License) with system Georgia/Iowan/Times and Lucida Grande/Verdana fallbacks, without italics. Icons come from Simple Icons and Lucide via `astro-icon`: social links in Other links and arrow icons for navigation. The favicon is a Lucide `book-open` glyph. Setup archive images are Danke's old desktop and editor screenshots; reading covers are local copies fetched from AniList and belong to their publishers and creators. No decorative stock photography, video, trackers, or cookies are used.
