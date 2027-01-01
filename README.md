# dankehidayat.my.id

Personal site of Danke Hidayat. One white book leaf with a short note, reading list, projects, certifications, and an empty blog waiting for its first post.

- **Home** (`/`) — name, four short paragraphs, and margin annotations: Projects, Certifications, Reading, Blog, and Other links.
- **Reading** (`/reading/`) — a grouped typographic list of all 35 yuri manga, light novels, anime, and other books kept in the collection.
- **Reading notes** (`/reading/[slug]/`) — title, creator, category and status, a links margin, and a placeholder until Danke's own review is written.
- **Projects** (`/projects/` and `/projects/[slug]/`) — seven project records grouped by year.
- **Certifications** (`/certifications/`) — eleven certificates grouped by issuer (IBM, EDUCBA, Cisco).
- **Blog** (`/blog/`) — intentionally empty.
- **404** — a plain missing-page leaf.

No work experience, résumé, project screenshots, images, video, analytics, cookies, or client-side JavaScript ship.

## Design

**Margin Notes.** Everything sits on one white sheet. Instrument Serif sets the name, page headings, reading titles, and every margin annotation; Lucida Grande / Lucida Sans Unicode / Verdana set body copy, list metadata, and social link labels. Ink is `#2a2a2a`, rules are `#ddd`, and a single `#900` red is the only accent. Small icons come from `astro-icon` using the Simple Icons and Lucide sets. No cards, badges, shadows, rounded corners, or colored panels.

The reading column is `minmax(0, 36rem)` with a `14rem` margin column beside it. On hover or keyboard focus inside a row, its faint red vertical rule deepens and the annotation nudges four pixels. Each link and arrow handles its own underline and accent on hover, without highlighting sibling links. Below `860px` the margin notes fold beneath their paragraphs with a hanging red rule. On desktop the home leaf fits inside a 1440x900 viewport and centers vertically on taller screens.

Motion is CSS only: a short entrance stagger, underline, arrow, and icon transitions, a soft vertical-rule accent, and a 160ms cross-document fade where `@view-transition` is supported. Under `prefers-reduced-motion: reduce`, animation, transitions, nudges, and transforms are removed; all content is visible immediately without JavaScript.

The full system is documented in [DESIGN.md](DESIGN.md).

## Stack

- Astro 5 static output, TypeScript strict, MDX content collections for reading entries and projects, `@astrojs/sitemap`.
- `astro-icon` with `@iconify-json/simple-icons` and `@iconify-json/lucide`; icons are inlined at build time.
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

The build emits 48 pages in roughly 450 KB total (54 files): one 18.3 KB stylesheet (~4.0 KB gzip), one font file, the favicon, and HTML. No JavaScript files are emitted.

## Content

Reading entries live in `src/content/shelf/*.mdx` with frontmatter validated in `src/content.config.ts`:

```yaml
title: ...
english: ...        # optional
creator: ...
category: manga | light-novel | anime | fiction | non-fiction | romance
status: reading | done
rating: 0-10        # optional, not published
description: ...    # source synopsis, replaced on the site by Danke's own review
note: ...           # optional, not published
badge: favorite | all-time  # optional, not published
links:
  - label: ...
    href: ...
```

`src/lib/shelf.ts` sorts all 35 entries by category then title and groups them for `/reading/`. Reading detail pages show a placeholder review (`My review is still to be added.`) until a body is written in the MDX file; the original synopsis is not shown.

Projects live in `src/content/projects/*.md` (7 files). Their descriptions, body notes, and Details bullets are written in plain first-person language for a general audience; technical tool names stay in the Built with list. Tech stacks and links are in `src/data/projects.ts`. Certifications are in `src/data/certifications.ts` and are grouped by issuer on `/certifications/`. Outbound links and their two groups (`Danke Hidayat` and `Nishimiya`) are in `src/data/site-config.ts`. Add or edit content, then run `pnpm typecheck && pnpm build`.

## Environment

| Variable | Purpose |
| --- | --- |
| `PUBLIC_SITE_URL` | Canonical site origin. Defaults to `https://dankehidayat.my.id`. |
| `PUBLIC_INDEXABLE` | Set to `false` to emit `noindex, nofollow` on every page (staging and previews). Production leaves it unset or `true`. |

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

Text and code by Danke Hidayat. Type uses self-hosted Instrument Serif roman (SIL Open Font License) with system Georgia/Iowan/Times and Lucida Grande/Verdana fallbacks, without italics. Icons come from Simple Icons and Lucide via `astro-icon`: social links in Other links and arrow icons for navigation. The favicon is a Lucide `notebook-pen` glyph. No third-party artwork, photography, media, trackers, or cookies are used.
