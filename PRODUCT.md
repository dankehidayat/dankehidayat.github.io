# PRODUCT — dankehidayat.my.id

**Owner:** Danke Hidayat
**Type:** Personal site, reading list, project archive, certifications, desk setup, blog
**Design direction:** Margin Notes — one annotated book leaf
**Platform:** Static website (Astro 5, no client JavaScript)

## What this is

A small personal site for Danke Hidayat. It opens with a plain first-person note in his own register: software development with a clinical research background and occasional DevOps; reading yuri manga, novels, and anime; writing on AO3 under the pen name Nishimiya; favorite pairings and fandoms; and random things to be added gradually. Around it sit a reading list, project records, certifications, a blog ready for its first post, and split outbound links. It is deliberately not an anime shrine or a corporate portfolio; the site itself is the artifact and typography carries it.

## Audience and jobs

- A visitor wants to know who Danke is, what he enjoys, and where to find him, in a few plain sentences.
- A reader wants the yuri reading list and, eventually, Danke's own notes on each title.
- Someone wants to see his projects or certificates, or send a note.
- A reader wants to read posts about whatever Danke has an opinion on, with dates, tags, reading time, and an RSS feed.
- A visitor exploring the links needs the two identities kept apart: personal links under `Danke Hidayat`, fandom/community links under `Nishimiya`.

## Routes

- `/` — name, four short paragraphs, margin annotations for Projects (+ Certifications + My desk setup), Reading (+ Blog), and Other links (grouped Danke Hidayat / Nishimiya).
- `/reading/` — status-first typographic catalogue of all 958 tracked books and manga, opening on Reading; status line links to `/reading/rereading/`, `/reading/completed/`, `/reading/planning/`, `/reading/paused/`, and `/reading/dropped/`. Each status opens with a Notes shelf for its curated entries, then format groups with pure-HTML jump rails (chapter ranges on Reading/Rereading, A–Z letters elsewhere) and compact ledger rows. No cover thumbnails, cards, bars, stars, or badges.
- `/reading/[slug]/` — 35 curated reading notes with title, optional English title, creator, effective category/status/score/progress line, local cover plate credited to AniList, review placeholder (or MDX body when written), visible Links heading in the margin, previous/next within the same status order, and a bottom return-to-shelf link.
- `/projects/` — eight projects grouped by year with short plain descriptions; no Certifications link on this page.
- `/projects/[slug]/` — plain-language project note, plain Details bullets, Built with tools, and links.
- `/certifications/` — eleven certificates grouped by issuer (IBM, EDUCBA, Cisco); credential links place the arrow icon after the word.
- `/setup/` — **My desk setup**: keyboard story and boards, four-item desk list, tools with the 2024 Hyprland bootstrap helper, release-version dotfiles ledger, Neovim theme plates, and an uncaptioned Old desktops gallery of seven Linux screenshots.
- `/blog/` — page description “My article and opinion about everything”; posts grouped by year, currently empty.
- `/blog/[slug]/` — post title, date, reading time, description, tags, MDX body, updated date, and newer/older links.
- `/rss.xml` — RSS feed of published posts, linked from every page head.
- 404 — plain missing-page leaf with a redesigned back button.

No work-experience timeline, résumé, project screenshots, `/work/`, colophon, tag archive pages, or redirects. Old URLs fall through to the 404 page.

## Content truth

- **Home copy** is Danke's text, lightly grammar-fixed: his greeting, background, reading taste, AO3 pen name and profile link, favorite pairings (Saijou Claudine x Tendou Maya, Raika Suga x Miku Mahashi, Sayo Hikawa x Hina Hikawa), fandoms (Revue Starlight, BanG Dream!, Gakuen Idolmaster), "Lots of random stuff will be added gradually", and a plain links sentence.
- **Reading:** 958 public catalogue rows merged from an AniList export (941 rows: 886 manga and 55 light novels) and 35 curated `src/content/shelf/*.mdx` entries. Status counts: Reading 411, Rereading 7, Completed 301, Planning 224, Paused 9, Dropped 6. AniList status, score, chapters, and volumes override older shelf `done`/`reading` values; single chapter/volume numbers are counts read, slash values are read/total (Amayo no Tsuki is Reading, 10/10, 53 chapters). Bare zero volumes and zero/blank scores are hidden; duplicate AniList rows stay separate. Reading and Rereading sort by chapters read descending, then volumes read, then title; the other statuses sort alphabetically within format groups (Manga, Light novels, Anime, Fiction, Letters & non-fiction, Romance). Status pages show a compact Notes shelf (Reading 17, Completed 18; none on the other statuses), a collapsed `How to read the numbers` legend, and jump rails for groups of 25+ entries (chapter buckets on Reading/Rereading, A–Z/# on alphabetical statuses). Deleting or editing a curated entry updates the merged row through title/format matching; catalogue-only rows have no creators, descriptions, covers, or detail pages. Existing detail pages show merged status/score/progress, keep back link/title/pager/return within the effective status, add a visible Links heading, and still show `My review is still to be added.` until reviewed; badges and notes are not rendered.
- **Projects:** eight records (`hatsuboshi-gakuen-tribute`, `selene`, `flowpoint-next`, `flora`, `neon`, `eco-office`, `ecobin-sorter`, `hydrolevi`), with tech stacks and outbound links. Every live site/dashboard link is labelled `Website`; repository links are `Repository` and the EcoOffice spreadsheet is `Data`. Index descriptions, body notes, and right-margin Details bullets are written in Danke's natural, outgoing first-person voice for a general audience, keeping only the tool names under Built with; Hatsuboshi Gakuen Tribute is written as an enthusiastic fan project rather than a dry summary.
- **My desk setup:** story-led copy in Danke's outgoing voice with no em dashes. Desk list reduced to MacBook Pro (M1 Pro), Fantech Sakura VX7, Fantech Sakura mousepad, and Moondrop Space Travel 2 (Logitech M170, CCA C10, Ugreen charger, Casio watch, and Tecware mouse removed). Keyboards section uses the owner's verbatim wording about lubing switches, modding, back pain, and chasing a sound profile, with CIY Tester 68, CIY Novice 100, Weikav Alice Record (MMD Holy Panda switches, stock stabilizers), and a six-switch spare stash. Tools add Hyprland bootstrap as a 2024 helper, outside Dotfiles. Dotfiles use a release ledger: Version 1.0 (2019) Archrice, older BSPWM dotfiles; Version 2.0 (2022) BSPWM dotfiles, improved BSPWM setup; Version 3.0 (2023) Openbox dotfiles; Version 4.0 (2024) Hyprland dotfiles. The Old desktops gallery shows seven restored Linux screenshots with alt text and no captions; two Neovim theme plates sit under Tools. Reading measure is capped at 37rem, micro labels (Spare switches, Version labels, cover credit) sit at 0.72rem, keyboard items have extra separation, and Tools/Dotfiles links keep 44px touch targets on mobile.
- **Reading covers:** 35 local cover images restored from the previous repository (originally from AniList), mapped in `src/lib/covers.ts` with the `ura-sekai-picnic-ln` override, shown only on reading detail pages with a “Cover via AniList” credit and local AVIF/WebP responsive sources.
- **Certifications:** eleven entries from `src/data/certifications.ts`, grouped IBM / EDUCBA / Cisco, newest first; nine have credential links. Intro: “These are certificates I’ve collected so far, slowly and gradually learning more experiences across the year.” Work experience is intentionally excluded.
- **Blog:** starts empty; `/blog/` shows the description “My article and opinion about everything” and an honest empty-state paragraph (“No posts yet. New notes will appear here once they are written.”) with an RSS feed link. `src/content/blog/_template.md` is a hidden draft; drafts stay hidden unless `PUBLIC_PREVIEW_DRAFTS=true`. Published posts are sorted newest first, grouped by year, show date, reading time, description, tags, updated date, and newer/older links, and are included in `/rss.xml`.
- **Other links:** `Danke Hidayat` — GitHub, Bluesky, Email; `Nishimiya` — AniList, AO3 profile, GitHub (`nishimi-ya`), teal.fm, Discord handle `nishimiya2438`. AO3 works and NSFW material are not listed. Each social icon uses its own brand colour; links have no underline and no hover change.
- No fabricated metrics, clients, testimonials, publications, work history, or personal routines.

## Design world

- **Margin Notes, refined:** one white sheet. Instrument Serif sets the name, page headings, and all margin annotations — main links, the Certifications and Blog sublinks, Other links, and the Danke Hidayat / Nishimiya group labels. The home menu links have no descriptions under them. Lucida Grande / Lucida Sans Unicode / Verdana set body text, page descriptions, bibliography entries, years, group labels, metadata, and social link labels. A small red rule sits under the name. Annotations live in a right margin column aligned to the paragraphs they annotate: Projects (+ Certifications), Reading (+ Blog), and Other links.
- **Inner pages and descriptions:** Projects, Reading, Certifications, and Blog share a book-title masthead — short red tick, large serif title, and the page description set as a sans deck beneath the title (max 40rem, 1.02–1.12rem, line-height 1.65), closed by one hairline. Projects, Certifications, and Blog lists use an annotated-bibliography layout: sans marginal group labels with red ticks, then hanging-indent paragraphs with bold sans titles inline before sans descriptions or metadata. No row rules, columns, or cards; mobile reduces the hanging indent and keeps 44px entry targets.
- **Reading catalogue:** a status-first shelf ledger rather than a bibliography. A serif status line sits under the masthead with sans tabular counts (Reading 411, Rereading 7, Completed 301, Planning 224, Paused 9, Dropped 6); the active status is red and underlined. Reading/Rereading add one muted line explaining the chapter-first order. A compact `Notes` shelf at the top of Reading (17) and Completed (18) lists every curated detail page alphabetically in two columns on desktop and one column at 44px per row on mobile. A collapsed `How to read the numbers` legend explains score and progress notation. Format groups keep red-tick labels at left; long groups (25+ entries) open with a pure-HTML jump rail and chapter-range or letter section headings. Rows are compact sans flex lines with a bold title left and muted metadata tail right (`8.5/10 · 17/45 ch. · 1/5 vol.`). Curated rows are `shelf-row--link` with red underlined titles (Notes shelf links are ink with accent underline); catalogue-only rows are plain. Below 860px rows stack title over metadata, the status line wraps, and nav/note/jump/linked rows keep 44px targets.
- **My desk setup page:** its own typographic layout, distinct from the bibliography pages. Serif section headings sit in a left rail; the Keyboards section is a sans hanging-indent feature with the owner's story and board names; Dotfiles reads like a release ledger with small uppercase version labels and years beside serif repo names; Old desktops is an asymmetric 12-column gallery of seven uncaptioned Linux screenshots. Neovim theme images pair under Tools.
- **Reading detail cover:** a portrait cover plate sits to the right of the title/meta block on desktop and below it on mobile, edged with a hairline and credited to AniList. No cover appears on the reading index. Reading note pages keep their effective status in the back link, page title, pager order and bottom return link, show a visible `Links` heading in the margin, and title the pager for that status.
- **Certifications and Blog:** each credential link sits on its own short line beneath the certificate title/meta so it never overlaps the credential ID on mobile; the link retains a 44px touch target at ≤640px. `/blog/` shows an honest empty-state paragraph with an RSS link while no posts exist.
- **Back button:** a serif label (1.08rem, 44px minimum target) beside a small outlined arrow panel (2.15rem × 1.65rem) with a red Lucide arrow. Hover or focus fills the panel red, turns the arrow white, and nudges it left 2px.
- **Blog post:** small sans meta line (date · reading time), large serif title, sans deck description, plain tag line, sans prose column with serif headings, lists, red-ruled quotes, light Shiki code blocks, updated date, and the shared pager.
- **Interaction:** hovering or focusing a leaf row deepens its faint vertical red rule and nudges the annotation four pixels; individual links and arrows handle their own underline and accent so hovering Certifications never highlights Projects. There is no horizontal connector line, and hovering project or reading descriptions does not move or underline the margin. On small screens the annotations fold beneath their paragraphs with a hanging red rule.
- **Icons:** `astro-icon` with Simple Icons (GitHub, Bluesky, AniList, AO3, Discord) and Lucide (mail, music, arrows) — social icons appear only in the Other links margin, and arrow icons are used for navigation links. Projects, Reading, Blog, and Certifications have no leading icons; arrow links underline the label and arrow together. No hand-drawn interface icons. The favicon is the Lucide `book-open` glyph.
- **Palette:** white `#ffffff`, ink `#2a2a2a` (`#333` body), strong `#1c1c1c`, muted `#666666`, faint `#6b6b6b`, rules `#dddddd` / `#efefef`, accent `#900000`.
- **Typography:** self-hosted Instrument Serif roman only (OFL, ~15 KB, preloaded, `font-display: optional`) with Georgia/Iowan/Times fallback; system sans for body and metadata. No italics in interface or site copy. Fluid name scale `clamp(2.7rem, 1.4rem + 4.2vw, 4.5rem)`.
- **No decorative stock imagery or video.** Images are limited to the setup archive/editor plates and local reading covers; no project screenshots, video, embeds, or third-party hotlinks.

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

## Voice

First person, neutral and plain, in Danke's own cadence: short declaratives braided with one longer sentence, close attention to what is in front of him, no performance or marketing cadence. Site-written copy (home, reading intro, project intro, certifications intro, blog, 404) stays close to his wording; grammar is corrected only for readability. Em dashes are not used in visible copy; no exclamation marks.

## Technical contract

- Static Astro build; `trailingSlash: always`; one stylesheet in `src/styles/site.css` (~31.6 KB raw, ~6.0 KB gzip).
- Zero runtime JS; 55 pages plus `/rss.xml`; `dist/` roughly 8.7 MB across 311 files, including Sharp-generated AVIF/WebP image ladders for reading covers and setup plates; static build includes blog index, empty post collection, and draft template.
- Motion is CSS-only: `leaf-in` entrance stagger, underline/arrow transitions, back-arrow nudge, vertical-rule accent and 4px annotation nudge on hover/focus, 160ms `@view-transition` fade where supported, all removed under `prefers-reduced-motion: reduce`.
- Home fits inside 1440x900 (footer bottom at 900); centered on taller desktops; annotations fold below `860px`; no horizontal overflow from 320px up; 44px minimum touch targets on mobile.
- Semantics: one `h1` per page, skip link, visible focus outline, `lang="en"`, labelled landmarks, accessible link names, external links tagged in screen-reader text.
- Verification: `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test` (43 Playwright tests: smoke, responsive, reduced-motion, keyboard/a11y), desktop/mobile screenshots.

## Out of scope

Work experience timeline, résumé downloads, project screenshots, decorative stock photography, video, dark mode, theme toggle, search, CMS, comments, newsletter, analytics, social embeds, AO3 works listing, tag archive pages, old-route redirects.
