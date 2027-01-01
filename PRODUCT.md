# PRODUCT — dankehidayat.my.id

**Owner:** Danke Hidayat
**Type:** Personal site and reading list
**Design direction:** Margin Notes — one annotated book leaf
**Platform:** Static website (Astro 5, no client JavaScript)

## What this is

A small personal page for Danke Hidayat: a short note about writing software and operations work, side by side, and reading mostly manga with some anime and light novels. It is deliberately not a portfolio, CV, project archive, blog, or anime shrine. The site itself is the artifact: typography, spacing, and a single margin-note interaction.

## Audience and jobs

- A visitor wants to know who Danke is and what he does, in a few sentences.
- A reader wants the reading list and a short note on a title.
- Someone wants a plain way to reach out or follow: GitHub, Bluesky, AniList, email.

Success is a calm, readable visit where the name, note, and links are unmistakable and nothing asks to be maintained or checked.

## Routes

- `/` — name, short note, Reading margin annotation, Elsewhere links.
- `/reading/` — grouped typographic list of public reading entries.
- `/reading/[slug]/` — reading note: title, English title when present, creator, category and status line, description, optional note, optional body, links, previous/next.
- 404 — plain missing-page leaf.

No `/work/`, project pages, colophon, archive, tag pages, or redirects. Old URLs fall through to the 404 page.

## Content truth

- First-person facts only: development and operations side by side; reading mostly manga with anime and light novels; a plain list of what is finished and in progress.
- Reading collection: 35 MDX entries in `src/content/shelf/`. Entries whose title, creator, description, note, or body contains explicit yuri or GL wording are filtered out of public pages in `src/lib/shelf.ts`, leaving 29 public entries. Ratings, badges, and favourite flags may exist in content data but are not displayed on the public reading index or note pages.
- Links: GitHub `https://github.com/dankehidayat`, Bluesky `https://bsky.app/profile/dankehidayat.my.id`, AniList `https://anilist.co/user/Nishihime/`, Email `mailto:contact@dankehidayat.my.id`.
- No fabricated metrics, clients, testimonials, projects, publications, or personal routines.

## Design world

- **Margin Notes:** a single white sheet. The name sits at the head of a reading column in Georgia serif, followed by a short red rule. Body text is Lucida Grande / Lucida Sans Unicode / Verdana. Two annotations live in the right margin, aligned to the sentences they annotate: **Reading** and **Elsewhere**.
- **Interaction:** hovering or focusing a leaf row draws a thin red hairline across the gutter and nudges the annotation a few pixels. On small screens the annotations fold beneath their paragraphs with a hanging red rule.
- **Palette:** white `#ffffff`, ink `#2a2a2a` (`#333` body copy), strong `#1c1c1c`, muted `#666666`, faint `#8b8b8b`, rules `#dddddd` / `#efefef`, accent `#900000`.
- **Type:** Georgia / Iowan Old Style / Times New Roman serif stack for name and reading titles; Lucida Grande / Lucida Sans Unicode / Verdana / Helvetica / Arial sans stack for body and links. No webfonts, no font downloads.
- **No images, icons, illustration, video, or decorative graphics.** No webfont files. No monogram, seal, or logo.

## Non-negotiable constraints

- No taglines, subtitles, role lists, eyebrow labels, or hero slogans.
- No live/status dots, pulsing indicators, badges, or pills.
- No neon, glow, aurora gradients, glassmorphism, particles, rainbow cards, shadows, or rounded-card grids.
- No uniform repeating card grids, symmetrical Bento stacks, or SaaS-style alternation. Asymmetry comes from a book column and margin notes, not decoration.
- No corporate or clinical framing; no inventing personal memories, daily routines, or reading notes not present in content.
- No pen name, alias, AO3 link, project screenshots, work history, résumé, or colophon. Only Danke Hidayat.
- No third-party art, wallpapers, lilies, stock photography, embeds, analytics, cookies, or hotlinks.
- No client-side JavaScript, no framework, no CSS framework, no animation library.
- Content must be complete and legible without JavaScript. Reduced motion settles all content immediately with no transforms or transitions.

## Voice

Plain, close, unhurried first person. Short declaratives mixed with one longer interior sentence. Concrete and modest about work; reading is described without performance or review-column grandiosity. Clean punctuation, minimal dashes, no exclamation marks or marketing cadence.

## Technical contract

- Static Astro build; `trailingSlash: always`; one stylesheet in `src/styles/site.css` (~19.5 KB raw, ~3.1 KB gzip).
- Zero runtime JS; total `dist/` around 230 KB across 35 files.
- Motion is CSS-only: `leaf-in` entrance stagger, underline/arrow transitions, gutter hairline draw and 4px annotation nudge on hover/focus, 160ms `@view-transition` fade where supported, all removed under `prefers-reduced-motion: reduce`.
- Responsive: desktop two-column leaf; annotations fold below `860px`; no horizontal overflow from 320px up; 44px minimum touch targets on links.
- Semantics: one `h1` per page, skip link, visible focus outline, `lang="en"`, labelled navigation landmarks, accessible link names.
- Verification: `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test` (Playwright: smoke, responsive, reduced-motion, keyboard/a11y), Impeccable detector, desktop/mobile screenshots.

## Out of scope

Work/project pages, experience timeline, certifications, résumé downloads, media pipeline, dark mode, theme toggle, search, CMS, comments, newsletter, analytics, social embeds, old-route redirects.
