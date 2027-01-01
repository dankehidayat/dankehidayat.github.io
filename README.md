# dankehidayat.my.id

Personal site of Danke Hidayat. One plain note, a reading list, and a few links, set as a single annotated book leaf.

- **Home** (`/`) — name, a short first-person note, and two margin annotations: Reading and Elsewhere.
- **Reading** (`/reading/`) — a typographic list of what I have read and am reading.
- **Reading notes** (`/reading/[slug]/`) — a short description, an optional margin note, and links.
- **404** — a plain missing-page leaf.

No portfolio, work history, images, video, webfonts, analytics, cookies, or client-side JavaScript ship.

## Design

**Margin Notes.** Everything sits on one white sheet. Georgia sets the name and reading titles; Lucida Grande / Lucida Sans Unicode / Verdana set body text; small grey serif italics carry margin labels. Ink is `#2a2a2a`, rules are `#ddd`, and a single `#900` red is the only accent. No cards, badges, shadows, rounded corners, or colored panels.

The reading column is `minmax(0, 36rem)` with a `14rem` margin column beside it. On hover or keyboard focus inside a row, a thin red hairline draws across the gutter and the annotation nudges four pixels. Below `860px` the margin notes fold beneath their paragraphs with a hanging red rule. On desktop the home leaf centers vertically when the viewport is tall enough.

Motion is CSS only: a short entrance stagger, underline and arrow transitions, the gutter-line draw, and a 160ms cross-document fade where `@view-transition` is supported. Under `prefers-reduced-motion: reduce`, animation, transitions, nudges, and transforms are removed; all content is visible immediately without JavaScript.

The full system is documented in [DESIGN.md](DESIGN.md).

## Stack

- Astro 5 static output, TypeScript strict, MDX content collection for reading entries, `@astrojs/sitemap`.
- No UI framework, CSS framework, or runtime dependencies.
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

The build emits roughly 230 KB total (35 files): one 19.5 KB stylesheet and no JavaScript or image assets.

## Reading collection

Entries live in `src/content/shelf/*.mdx` with frontmatter validated in `src/content.config.ts`:

```yaml
title: ...
english: ...        # optional
creator: ...
category: manga | light-novel | anime | fiction | non-fiction | romance
status: reading | done
rating: 0-10        # optional
description: ...
note: ...           # optional footnote
badge: favorite | all-time  # optional
links:
  - label: ...
    href: ...
```

`src/lib/shelf.ts` sorts entries by category then title and groups them for `/reading/`. Entries whose title, creator, description, note, or body contains explicit `yuri` or `gl` wording are kept in the repository but left out of the public pages. There are 35 source entries and 29 public entries. Add or edit a file, then run `pnpm typecheck && pnpm build`.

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

Text and code by Danke Hidayat. Type uses the operating system's Georgia and Lucida Grande / Verdana stacks; no font files are served. No third-party artwork, photography, media, trackers, or cookies are used.
