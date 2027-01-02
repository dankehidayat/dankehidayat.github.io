# dankehidayat.my.id

Personal site of Danke Hidayat. One white book leaf with a short note, a personal literature review shelf, projects, certifications, and a blog ready for its first post.

- **Home** (`/`) — name, four short paragraphs, and margin annotations: Projects (+ Certifications + My desk setup), Reading (+ Blog), and Other links.
- **Reading** (`/reading/`) — a personal literature review shelf: Reading and Completed sections grouped by Manga, Light novels, Fiction, and Non-fiction. Reading entries show a title and optional one-line summary; Completed entries link to their review once one is written. No counts, scores, chapter tracking, jump rails, or placeholders.
- **Review notes** (`/reading/[slug]/`) — generated only for published entries with review prose: title, creator, format and status, optional cover plate from AniList, the review, and a links margin. Pages are body-gated, so no placeholders ship; none are published yet because no review body has been written.
- **Projects** (`/projects/` and `/projects/[slug]/`) — eight project records grouped by year.
- **Certifications** (`/certifications/`) — eleven certificates grouped by issuer (IBM, EDUCBA, Cisco).
- **My desk setup** (`/setup/`) — keyboard notes, desk hardware, daily tools, release-version dotfiles, and old Linux desktop screenshots.
- **Blog** (`/blog/` and `/blog/[slug]/`) — year-grouped post index, MDX article pages, and `/rss.xml`; currently empty.
- **404** — a plain missing-page leaf.

No work experience, résumé, project screenshots, stock photography, video, analytics, cookies, or client-side JavaScript ship. Images rendered on public pages are limited to the setup archive/editor plates, optimized through Astro and Sharp; local reading covers stay ready for future review pages.

## Design

**Margin Notes.** Everything sits on one white sheet. Instrument Serif sets the name, page headings, and every margin annotation; Lucida Grande / Lucida Sans Unicode / Verdana set body copy, page descriptions, bibliography entries, years, group labels, metadata, and social link labels. Ink is `#2a2a2a`, rules are `#ddd`, and a single `#900` red is the only accent. Small icons come from `astro-icon` using the Simple Icons and Lucide sets. No cards, badges, shadows, rounded corners, or colored panels.

The reading column is `minmax(0, 36rem)` with a `14rem` margin column beside it. On hover or keyboard focus inside a row, its faint red vertical rule deepens and the annotation nudges four pixels. Each navigation link and arrow handles its own underline and accent on hover, without highlighting sibling links. Social links in Other links are plain (no underline and no hover change) and each icon keeps its own brand colour. Below `860px` the margin notes fold beneath their paragraphs with a hanging red rule. On desktop the home leaf fits inside a 1440x900 viewport and centers vertically on taller screens.

Inner pages share a book-title masthead: a short red tick, a large serif title, and the page description set as a sans deck beneath it, closed by one hairline. The back button is a serif label beside a small outlined arrow panel that fills red and nudges the arrow left on hover or focus. Projects, Certifications, and Blog use an annotated-bibliography layout: a sans marginal group label with its own red tick, then hanging-indent paragraphs where a bold sans title runs inline into its sans description or metadata. No rows, columns, borders, or cards. The Projects page uses short plain descriptions, not tech stacks, and does not link to Certifications.

**Reading** is a quiet review shelf rather than a tracker. Below the masthead and intro (“A short list of things I’ve loved enough to write about.”), serif section headings mark Currently reading and Completed when they have entries. Format groups (Manga, Light novels, Fiction, Non-fiction) use sans red-tick labels in an 8.5rem left rail. Entries are hanging-indent sans paragraphs: Reading shows a bold title plus an optional summary; Completed links the title and creator to the review. There are no counts, status tabs, scores, chapter metadata, jump rails, Notes shelf, legend, or placeholders. Review notes keep the shared book-leaf layout with a top back link to Reading, cover plate when available, creator, `Format · Status` meta line, review prose, and a visible Links heading; there is no bottom return link or pager.

**My desk setup** has its own typography-led layout: serif section headings in a left rail, a sans keyboard story with board names, a release-version ledger for dotfiles, two Neovim theme plates, and an asymmetric Old desktops grid of seven Linux screenshots without captions. Reading detail pages add a local cover plate beside the title, credited to AniList.

Motion is CSS only: a short entrance stagger, underline, arrow, and icon transitions, a soft vertical-rule accent, and a 160ms cross-document fade where `@view-transition` is supported. Under `prefers-reduced-motion: reduce`, animation, transitions, nudges, and transforms are removed; all content is visible immediately without JavaScript.

The full system is documented in [DESIGN.md](DESIGN.md).

## Stack

- Astro 5 static output, TypeScript strict, MDX content collections for reviews, projects, and blog posts, `@astrojs/sitemap`, `@astrojs/rss`.
- Astro `<Picture>` with Sharp for AVIF/WebP responsive image ladders on setup plates and, when reviews are published, reading covers.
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

The build emits 15 pages plus `/rss.xml` in roughly 6.5 MB total (110 files): one 28.3 KB stylesheet (~5.5 KB gzip), optimized AVIF/WebP image ladders for 9 setup plates, one font file, the favicon, and HTML. No JavaScript files are emitted. Review pages and reading covers are only built when a published review has body prose.

## Content

Reviews live in `src/content/reviews/*.mdx` with frontmatter validated in `src/content.config.ts`:

```yaml
title: ...
creator: ...
kind: manga | light-novel | fiction | non-fiction
status: reading | completed
summary: ...        # optional one-line note for a Reading entry
cover: ...          # optional cover slug override
tags: [...]         # optional
draft: false        # drafts stay hidden
links:
  - label: ...
    href: ...
```

`src/lib/reviews.ts` filters drafts, sorts published entries by format order then title, groups by format, and enforces the review-only rule: a published Completed entry must have non-empty body prose or the build throws. `/reading/` currently shows the three published Reading entries — Koharu to Minato (manga), Max Havelaar (fiction), and Letters to a Young Poet (non-fiction) — with titles only. The other 18 book entries are kept as `draft: true` until Danke writes their reviews, so Completed is omitted on the shelf for now. Detail pages at `/reading/[slug]/` are generated only by `getReviewPages()` from published entries with body prose; no placeholder review pages ship.

The old tracking layer was archived outside the build: `docs/archive/reading-catalogue.ts` holds the 941-row AniList export (886 manga and 55 light novels), and `docs/archive/watching/` holds the 14 anime detail stubs. The 35 restored cover images remain in `src/assets/covers/` and are mapped by `src/lib/covers.ts`, honouring the `cover` override for `ura-sekai-picnic-ln`; they appear on published review detail pages with a small “Cover via AniList” credit.

Projects live in `src/content/projects/*.md` (8 files). Their descriptions, body notes, and Details bullets are written in Danke's natural, outgoing first-person voice for a general audience; technical tool names stay in the Built with list. Project links use consistent labels: `Website`, `Repository`, and `Data`; these live with tech stacks in `src/data/projects.ts`. Certifications are in `src/data/certifications.ts` and are grouped by issuer on `/certifications/`; credential links place the arrow icon after the word. Outbound links and their two groups (`Danke Hidayat` and `Nishimiya`) are in `src/data/site-config.ts`. Add or edit content, then run `pnpm typecheck && pnpm build`.

`src/data/setup.ts` holds the desk hardware, keyboards, spare switches, tools (including the 2024 Hyprland bootstrap helper), and four versioned dotfile releases (1.0 Archrice 2019, 2.0 BSPWM dotfiles 2022, 3.0 Openbox dotfiles 2023, 4.0 Hyprland dotfiles 2024). Local setup images live in `src/assets/setup/` and render through Astro `<Picture>` with AVIF/WebP sources; the Old desktops grid intentionally has no captions, with descriptive alt text instead.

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
