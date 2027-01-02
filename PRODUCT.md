# PRODUCT — dankehidayat.my.id

**Owner:** Danke Hidayat
**Type:** Personal site, reading list, project archive, certifications, blog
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

- `/` — name, four short paragraphs, margin annotations for Projects (+ Certifications + Setup), Reading (+ Blog), and Other links (grouped Danke Hidayat / Nishimiya).
- `/reading/` — grouped typographic list of all 35 source entries.
- `/reading/[slug]/` — title, optional English title, creator, category/status line, review placeholder (or MDX body when written), links margin, previous/next.
- `/projects/` — eight projects grouped by year with short plain descriptions; no Certifications link on this page.
- `/projects/[slug]/` — plain-language project note, plain Details bullets, Built with tools, and links.
- `/certifications/` — eleven certificates grouped by issuer (IBM, EDUCBA, Cisco); credential links place the arrow icon after the word.
- `/setup/` — desk hardware, daily tools, and the public dotfile / old Linux repositories.
- `/blog/` — page description “My article and opinion about everything”; posts grouped by year, currently empty.
- `/blog/[slug]/` — post title, date, reading time, description, tags, MDX body, updated date, and newer/older links.
- `/rss.xml` — RSS feed of published posts, linked from every page head.
- 404 — plain missing-page leaf with a redesigned back button.

No work-experience timeline, résumé, project screenshots, `/work/`, colophon, tag archive pages, or redirects. Old URLs fall through to the 404 page.

## Content truth

- **Home copy** is Danke's text, lightly grammar-fixed: his greeting, background, reading taste, AO3 pen name and profile link, favorite pairings (Saijou Claudine x Tendou Maya, Raika Suga x Miku Mahashi, Sayo Hikawa x Hina Hikawa), fandoms (Revue Starlight, BanG Dream!, Gakuen Idolmaster), "Lots of random stuff will be added gradually", and a plain links sentence.
- **Reading:** 35 MDX entries in `src/content/shelf/`, all public. Descriptions in frontmatter are source synopses and are not published; every reading page currently shows `My review is still to be added.` No ratings, badges, covers, or status counters are displayed.
- **Projects:** eight records (`hatsuboshi-gakuen-tribute`, `selene`, `flowpoint-next`, `flora`, `neon`, `eco-office`, `ecobin-sorter`, `hydrolevi`), with tech stacks and outbound links. Every live site/dashboard link is labelled `Website`; repository links are `Repository` and the EcoOffice spreadsheet is `Data`. Index descriptions, body notes, and right-margin Details bullets are written in Danke's natural, outgoing first-person voice for a general audience, keeping only the tool names under Built with; Hatsuboshi Gakuen Tribute is written as an enthusiastic fan project rather than a dry summary.
- **Setup:** desk hardware (MacBook Pro, Weikav Alice Record keyboard, switches, mice, earphones, watch, charger), daily tools (Brave, VS Code, Neovim, opencode, iTerm2), and dotfile repos (Archrice, BSPWM dotfiles, Openbox branch, Hyprland dotfiles, Hyprland bootstrap).
- **Certifications:** eleven entries from `src/data/certifications.ts`, grouped IBM / EDUCBA / Cisco, newest first; nine have credential links. Intro: “These are certificates I’ve collected so far, slowly and gradually learning more experiences across the year.” Work experience is intentionally excluded.
- **Blog:** starts empty; `/blog/` shows the description “My article and opinion about everything” and no posts. `src/content/blog/_template.md` is a hidden draft; drafts stay hidden unless `PUBLIC_PREVIEW_DRAFTS=true`. Published posts are sorted newest first, grouped by year, show date, reading time, description, tags, updated date, and newer/older links, and are included in `/rss.xml`.
- **Other links:** `Danke Hidayat` — GitHub, Bluesky, Email; `Nishimiya` — AniList, AO3 profile, GitHub (`nishimi-ya`), teal.fm, Discord handle `nishimiya2438`. AO3 works and NSFW material are not listed. Each social icon uses its own brand colour; links have no underline and no hover change.
- No fabricated metrics, clients, testimonials, publications, work history, or personal routines.

## Design world

- **Margin Notes, refined:** one white sheet. Instrument Serif sets the name, page headings, and all margin annotations — main links, the Certifications and Blog sublinks, Other links, and the Danke Hidayat / Nishimiya group labels. The home menu links have no descriptions under them. Lucida Grande / Lucida Sans Unicode / Verdana set body text, page descriptions, bibliography entries, years, group labels, metadata, and social link labels. A small red rule sits under the name. Annotations live in a right margin column aligned to the paragraphs they annotate: Projects (+ Certifications), Reading (+ Blog), and Other links.
- **Inner pages and descriptions:** Projects, Reading, Certifications, and Blog share a book-title masthead — short red tick, large serif title, and the page description set as a sans deck beneath the title (max 40rem, 1.02–1.12rem, line-height 1.65), closed by one hairline. Lists use an annotated-bibliography layout: sans marginal group labels with red ticks, then hanging-indent paragraphs with bold sans titles inline before sans descriptions or metadata. No row rules, columns, or cards; mobile reduces the hanging indent and keeps 44px entry targets.
- **Back button:** a serif label (1.08rem, 44px minimum target) beside a small outlined arrow panel (2.15rem × 1.65rem) with a red Lucide arrow. Hover or focus fills the panel red, turns the arrow white, and nudges it left 2px.
- **Blog post:** small sans meta line (date · reading time), large serif title, sans deck description, plain tag line, sans prose column with serif headings, lists, red-ruled quotes, light Shiki code blocks, updated date, and the shared pager.
- **Interaction:** hovering or focusing a leaf row deepens its faint vertical red rule and nudges the annotation four pixels; individual links and arrows handle their own underline and accent so hovering Certifications never highlights Projects. There is no horizontal connector line, and hovering project or reading descriptions does not move or underline the margin. On small screens the annotations fold beneath their paragraphs with a hanging red rule.
- **Icons:** `astro-icon` with Simple Icons (GitHub, Bluesky, AniList, AO3, Discord) and Lucide (mail, music, arrows) — social icons appear only in the Other links margin, and arrow icons are used for navigation links. Projects, Reading, Blog, and Certifications have no leading icons; arrow links underline the label and arrow together. No hand-drawn interface icons. The favicon is the Lucide `book-open` glyph.
- **Palette:** white `#ffffff`, ink `#2a2a2a` (`#333` body), strong `#1c1c1c`, muted `#666666`, faint `#6b6b6b`, rules `#dddddd` / `#efefef`, accent `#900000`.
- **Typography:** self-hosted Instrument Serif roman only (OFL, ~15 KB, preloaded, `font-display: optional`) with Georgia/Iowan/Times fallback; system sans for body and metadata. No italics in interface or site copy. Fluid name scale `clamp(2.7rem, 1.4rem + 4.2vw, 4.5rem)`.
- **No images, video, illustration, or decorative graphics.** No project screenshots, artwork, or media pipeline.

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

- Static Astro build; `trailingSlash: always`; one stylesheet in `src/styles/site.css` (~20.8 KB raw, ~4.4 KB gzip).
- Zero runtime JS; 50 pages plus `/rss.xml`; `dist/` roughly 484 KB across 57 files; static build includes blog index, empty post collection, and draft template.
- Motion is CSS-only: `leaf-in` entrance stagger, underline/arrow transitions, back-arrow nudge, vertical-rule accent and 4px annotation nudge on hover/focus, 160ms `@view-transition` fade where supported, all removed under `prefers-reduced-motion: reduce`.
- Home fits inside 1440x900 (footer bottom at 900); centered on taller desktops; annotations fold below `860px`; no horizontal overflow from 320px up; 44px minimum touch targets on mobile.
- Semantics: one `h1` per page, skip link, visible focus outline, `lang="en"`, labelled landmarks, accessible link names, external links tagged in screen-reader text.
- Verification: `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test` (41 Playwright tests: smoke, responsive, reduced-motion, keyboard/a11y), Impeccable detector, desktop/mobile screenshots.

## Out of scope

Work experience timeline, résumé downloads, media pipeline or images, dark mode, theme toggle, search, CMS, comments, newsletter, analytics, social embeds, AO3 works listing, tag archive pages, old-route redirects.
