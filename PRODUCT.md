# PRODUCT — dankehidayat.my.id

**Owner:** Danke Hidayat
**Type:** Personal site, reviews shelf, project archive, certifications, workspace, blog
**Design direction:** Margin Notes — one annotated book leaf
**Platform:** Static website (Astro 5, no client JavaScript)

## What this is

A small personal site for Danke Hidayat. It opens with a plain first-person note in his own register: software development with a clinical research background and occasional DevOps; reading yuri manga, novels, and anime; writing on AO3 under the pen name Nishimiya; favorite pairings and fandoms; and random things to be added gradually. Around it sit a personal reviews shelf, project records, certifications, a workspace page, a blog ready for its first post, and split outbound links. It is deliberately not an anime shrine, a reading tracker, or a corporate portfolio; the site itself is the artifact and typography carries it.

## Audience and jobs

- A visitor wants to know who Danke is, what he enjoys, and where to find him, in a few plain sentences.
- A reader wants to see the books and manga he has loved enough to write about, and read his own notes on them.
- Someone wants to see his projects or certificates, or send a note.
- A reader wants to read posts about whatever Danke has an opinion on, with dates, tags, reading time, and an RSS feed.
- A visitor exploring the links needs the two identities kept apart: personal links under `Danke Hidayat`, fandom/community links under `Nishimiya`.

## Routes

- `/` — name, four short paragraphs, margin annotations for Projects (+ Certifications + Workspace), Reviews (+ Blog), and Other links (grouped Danke Hidayat / Nishimiya).
- `/reviews/` — the personal reviews shelf for books, manga, and anime. Intro: “A short list of things I’ve loved enough to write about.” Non-empty `Currently reading` and `Completed` sections list entries alphabetically with inline tags `#book`, `#manga`, `#anime`. Reading entries show a title and an optional one-line summary; Completed entries link to written review pages. No counts, scores, chapter/volume progress, format groups, jump rails, Notes shelf, legend, covers, cards, or badges.
- `/reviews/[slug]/` — body-gated review pages for published entries with real review prose. Top back link to `/reviews/`, title, creator byline, meta line `#tag · Status`, optional local cover plate credited to AniList, MDX review prose, and optional links margin with a visible `Links` heading. No placeholder, pager, or bottom return link. Currently zero pages exist because no published review has a body.
- `/projects/` — eight projects grouped by year with short plain descriptions; no Certifications link on this page.
- `/projects/[slug]/` — plain-language project note, plain Details bullets, Built with tools, and links.
- `/certifications/` — eleven certificates grouped by issuer (IBM, EDUCBA, Cisco); credential links sit on their own line and use the arrow icon after the word.
- `/workspace/` — **Workspace**: Danke’s verbatim two-paragraph prose description, then keyboard story and boards, four-item desk list, tools with the 2024 Hyprland bootstrap helper, release-version dotfiles ledger, Neovim theme plates, and an uncaptioned Old desktops gallery of seven Linux screenshots.
- `/blog/` — page description “My article and opinion about everything”; posts grouped by year, currently empty with an honest empty-state paragraph and RSS link.
- `/blog/[slug]/` — post title, date, reading time, description, tags, MDX body, updated date, and newer/older links.
- `/rss.xml` — RSS feed of published posts, linked from every page head.
- 404 — plain missing-page leaf with a redesigned back button.

No work-experience timeline, résumé, project screenshots, `/work/`, colophon, tag archive pages, or redirects. Removed routes (`/reading/`, `/setup/`, `/watching/`, old reading status routes) and unpublished draft detail pages fall through to the 404 page.

## Content truth

- **Home copy** is Danke's text, lightly grammar-fixed: his greeting, background, reading taste, AO3 pen name and profile link, favorite pairings (Saijou Claudine x Tendou Maya, Raika Suga x Miku Mahashi, Sayo Hikawa x Hina Hikawa), fandoms (Revue Starlight, BanG Dream!, Gakuen Idolmaster), "Lots of random stuff will be added gradually", and a plain links sentence.
- **Reviews:** Reviews live in `src/content/reviews/*.mdx` with required medium tags `book`, `manga`, or `anime`. Only three entries are published today, all `status: reading` with no body or summary yet: Koharu to Minato (`#manga`), Letters to a Young Poet (`#book`), and Max Havelaar (`#book`), listed alphabetically. Eighteen completed book entries remain `draft: true` stubs until real review prose is written; additional drafts exist for Shuukura (with supplied WIP body prose preserved verbatim), Amayo no Tsuki (`#manga`, no body), and Revue Starlight (`#anime`, no body). Published `completed` entries must have non-empty bodies (`getReviews` throws otherwise); only published entries with prose get `/reviews/[slug]/` pages via `getReviewPages()`. Scores, chapter/volume tracking, status counts, and source synopses are intentionally not published.
- **Archives:** The 941-row AniList export is preserved outside the build at `docs/archive/reading-catalogue.ts`; 13 anime stubs are archived at `docs/archive/watching/` (Revue Starlight now lives as a Reviews draft). 35 local cover images remain in `src/assets/covers/` for future published reviews; only the `ura-sekai-picnic-ln` entry carries an explicit `cover` override.
- **Projects:** eight records (`hatsuboshi-gakuen-tribute`, `selene`, `flowpoint-next`, `flora`, `neon`, `eco-office`, `ecobin-sorter`, `hydrolevi`), with tech stacks and outbound links. Every live site/dashboard link is labelled `Website`; repository links are `Repository` and the EcoOffice spreadsheet is `Data`. Index descriptions, body notes, and right-margin Details bullets are written in Danke's natural, outgoing first-person voice for a general audience, keeping only the tool names under Built with; Hatsuboshi Gakuen Tribute is written as an enthusiastic fan project rather than a dry summary.
- **Workspace:** the page-head description is Danke’s verbatim two-paragraph prose: “This is where most of my time goes—coding, writing stories, learning random new stuff, soldering a PCB, or reading (though reading in bed is still way nicer).” and “I run pretty much everything off my office MacBook. Nothing fancy going on here, just a mechanical keyboard and a dusty table.” Below it, story-led copy covers the keyboard story and desk list: MacBook Pro (M1 Pro), Fantech Sakura VX7, Fantech Sakura mousepad, and Moondrop Space Travel 2. Keyboards section uses the owner's verbatim wording about lubing switches, modding, back pain, and chasing a sound profile, with CIY Tester 68, CIY Novice 100, Weikav Alice Record (MMD Holy Panda switches, stock stabilizers), and a six-switch spare stash. Tools add Hyprland bootstrap as a 2024 helper, outside Dotfiles. Dotfiles use a release ledger: Version 1.0 (2019) Archrice, older BSPWM dotfiles; Version 2.0 (2022) BSPWM dotfiles, improved BSPWM setup; Version 3.0 (2023) Openbox dotfiles; Version 4.0 (2024) Hyprland dotfiles. The Old desktops gallery shows seven restored Linux screenshots with alt text and no captions; two Neovim theme plates sit under Tools. Reading measure is capped at 37rem, micro labels sit at 0.72rem, keyboard items have extra separation, and Tools/Dotfiles links keep 44px touch targets on mobile.
- **Review covers:** 35 local cover images restored from the previous repository (originally from AniList), mapped in `src/lib/covers.ts` with the `ura-sekai-picnic-ln` override; they render on published review pages through Astro `<Picture>` with AVIF/WebP sources and a “Cover via AniList” credit.
- **Certifications:** eleven entries from `src/data/certifications.ts`, grouped IBM / EDUCBA / Cisco, newest first; nine have credential links. Intro: “These are certificates I’ve collected so far, slowly and gradually learning more experiences across the year.” Work experience is intentionally excluded.
- **Blog:** starts empty; `/blog/` shows the description “My article and opinion about everything” and an honest empty-state paragraph (“No posts yet. New notes will appear here once they are written.”) with an RSS feed link. `src/content/blog/_template.md` is a hidden draft; drafts stay hidden unless `PUBLIC_PREVIEW_DRAFTS=true`. Published posts are sorted newest first, grouped by year, show date, reading time, description, tags, updated date, and newer/older links, and are included in `/rss.xml`.
- **Other links:** `Danke Hidayat` — GitHub, Bluesky, Email; `Nishimiya` — AniList, AO3 profile, GitHub (`nishimi-ya`), teal.fm, Discord handle `nishimiya2438`. AO3 works and NSFW material are not listed. Each social icon uses its own brand colour; links have no underline and no hover change.
- No fabricated metrics, clients, testimonials, publications, work history, or personal routines.

## Design world

- **Margin Notes, refined:** one white sheet. Instrument Serif sets the name, page headings, section headings, and all margin annotations — main links, the Certifications, Workspace, and Blog sublinks, Other links, and the Danke Hidayat / Nishimiya group labels. The home menu links have no descriptions under them. Lucida Grande / Lucida Sans Unicode / Verdana set body text, page descriptions, review entries, years, group labels, metadata, and social link labels. A small red rule sits under the name. Annotations live in a right margin column aligned to the paragraphs they annotate: Projects (+ Certifications + Workspace), Reviews (+ Blog), and Other links.
- **Inner pages and descriptions:** Projects, Reviews, Certifications, and Blog share a book-title masthead — short red tick, large serif title, and the page description set as a sans deck beneath the title (max 40rem, 1.02–1.12rem, line-height 1.65), closed by one hairline. Projects, Certifications, and Blog lists use an annotated-bibliography layout: sans marginal group labels with red ticks, then hanging-indent paragraphs with bold sans titles inline before sans descriptions or metadata. No row rules, columns, or cards; mobile reduces the hanging indent and keeps 44px entry targets.
- **Reviews shelf:** a quiet typographic list rather than a tracker. The page shows `Currently reading` first (today only), then `Completed` when written reviews exist, both as serif headings with a small red tick. Entries are flat, alphabetical hanging-indent sans paragraphs within each status; inline muted `#book` / `#manga` / `#anime` tags sit after the title. Reading rows show a bold title plus optional summary; completed rows link the title and creator. There are no counts, scores, progress, format groups, jump rails, Notes shelf, legend, cross-reference line, covers, cards, or images.
- **Review detail:** top back link to `/reviews/` is the only return navigation. Head has serif title, creator byline, and a small meta line of ordered `#tags` plus status; optional cover sits at right on desktop and below on mobile, credited to AniList. Review prose uses the shared `.prose` column; optional links live in a margin with a visible `Links` heading. No placeholder, pager, or bottom return link.
- **Workspace page:** its own typographic layout, distinct from the bibliography pages. Prose masthead description in two paragraphs, then serif section headings in a left rail; the Keyboards section is a sans hanging-indent feature with the owner's story and board names; Dotfiles reads like a release ledger with small uppercase version labels and years beside serif repo names; Old desktops is an asymmetric 12-column gallery of seven uncaptioned Linux screenshots. Neovim theme images pair under Tools.
- **Certifications and Blog:** each credential link sits on its own short line beneath the certificate title/meta so it never overlaps the credential ID on mobile; the link retains a 44px touch target at ≤640px. `/blog/` shows an honest empty-state paragraph with an RSS link while no posts exist.
- **Back button:** a serif label (1.08rem, 44px minimum target) beside a small outlined arrow panel (2.15rem × 1.65rem) with a red Lucide arrow. Hover or focus fills the panel red, turns the arrow white, and nudges it left 2px.
- **Blog post:** small sans meta line (date · reading time), large serif title, sans deck description, plain tag line, sans prose column with serif headings, lists, red-ruled quotes, light Shiki code blocks, updated date, and the shared pager.
- **Interaction:** hovering or focusing a leaf row deepens its faint vertical red rule and nudges the annotation four pixels; individual links and arrows handle their own underline and accent so hovering Certifications never highlights Projects. There is no horizontal connector line, and hovering project or reading descriptions does not move or underline the margin. On small screens the annotations fold beneath their paragraphs with a hanging red rule.
- **Icons:** `astro-icon` with Simple Icons (GitHub, Bluesky, AniList, AO3, Discord) and Lucide (mail, music, arrows) — social icons appear only in the Other links margin, and arrow icons are used for navigation links. Projects, Reviews, Blog, and Certifications have no leading icons; arrow links underline the label and arrow together. No hand-drawn interface icons. The favicon is the Lucide `book-open` glyph.
- **Palette:** white `#ffffff`, ink `#2a2a2a` (`#333` body), strong `#1c1c1c`, muted `#666666`, faint `#6b6b6b`, rules `#dddddd` / `#efefef`, accent `#900000`.
- **Typography:** self-hosted Instrument Serif roman only (OFL, ~15 KB, preloaded, `font-display: optional`) with Georgia/Iowan/Times fallback; system sans for body and metadata. No italics in interface or site copy. Fluid name scale `clamp(2.7rem, 1.4rem + 4.2vw, 4.5rem)`; all serif headings use zero tracking.
- **No decorative stock imagery or video.** Images are limited to the workspace archive/editor plates and covers on published review pages; no project screenshots, video, embeds, or third-party hotlinks.

## Non-negotiable constraints

- No taglines, subtitles, role lists, eyebrow labels, or hero slogans under the name.
- No live/status dots, pulsing indicators, badges, or pills.
- No neon, glow, aurora gradients, glassmorphism, particles, rainbow cards, shadows, or rounded-card grids.
- No uniform repeating card grids, symmetrical Bento stacks, or SaaS-style alternation. Asymmetry comes from the book column and margin notes.
- No corporate or clinical framing; no inventing personal memories, routines, or reviews not present in content.
- Danke Hidayat is the site identity. Nishimiya is his stated AO3 pen name and the label for persona links; it is never used as the site title or as a substitute for his name.
- No AO3 works list or NSFW content, no work experience or résumé, no project screenshots, no third-party art, wallpapers, stock photography, embeds, analytics, cookies, or hotlinks.
- No client-side JavaScript, no framework, no CSS framework, no animation library.
- Content must be complete and legible without JavaScript. Reduced motion settles all content immediately with no transforms or transitions.
- Reviews list only what Danke has chosen to write about. No tracker imports, scores, chapter/volume counts, placeholder reviews, or anime watch lists.

## Voice

First person, neutral and plain, in Danke's own cadence: short declaratives braided with one longer sentence, close attention to what is in front of him, no performance or marketing cadence. Site-written copy (home, reviews intro, project intro, certifications intro, blog, 404) stays close to his wording; grammar is corrected only for readability. The Workspace masthead copy is Danke’s verbatim prose and contains an em dash; other site copy avoids em dashes and exclamation marks. Reviews are Danke’s own prose, never generated summaries or polished drafts.

## Technical contract

- Static Astro build; `trailingSlash: always`; one stylesheet in `src/styles/site.css` (~27.9 KB raw, ~5.5 KB gzip).
- Zero runtime JS; 15 pages plus `/rss.xml`; `dist/` roughly 6.5 MB across 110 files, including Sharp-generated AVIF/WebP workspace plates. Cover images stay in `src/assets/covers/` until a review is published. No published review has a body yet, so no `/reviews/[slug]/` pages are emitted yet.
- Motion is CSS-only: `leaf-in` entrance stagger, underline/arrow transitions, back-arrow nudge, vertical-rule accent and 4px annotation nudge on hover/focus, 160ms `@view-transition` fade where supported, all removed under `prefers-reduced-motion: reduce`.
- Home fits inside 1440x900 (footer bottom at 900); centered on taller desktops; annotations fold below `860px`; no horizontal overflow from 320px up; 44px minimum touch targets on mobile.
- Semantics: one `h1` per page, skip link, visible focus outline, `lang="en"`, labelled landmarks, accessible link names, external links tagged in screen-reader text.
- Verification: `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test` (42 Playwright tests: smoke, responsive, reduced-motion, keyboard/a11y), desktop/mobile screenshots.

## Out of scope

Work experience timeline, résumé downloads, project screenshots, decorative stock photography, video, dark mode, theme toggle, search, CMS, comments, newsletter, analytics, social embeds, AO3 works listing, tag archive pages, old-route redirects, reading trackers, scores, progress counters, anime watch lists.
