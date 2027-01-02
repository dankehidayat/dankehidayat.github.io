# DESIGN.md — dankehidayat.my.id

**World:** Margin Notes
**Direction seed:** `7aaade9e`
**Mode:** Experience / Read
**Stack:** Astro 5 static, one tiny inline head theme script (no standalone JS files), Instrument Serif webfont, icon-library icons, local Astro `<Picture>` image plates for workspace and published review covers

## 1. Thesis

This is a personal site typeset like one annotated book leaf. A white sheet, a serif name, plain sans-serif notes, and navigation kept in the right margin as if someone had penciled a reading pointer beside the sentences. Icons come from real icon libraries instead of hand-drawn paths. Nothing moves toward the reader except a thin red line when a margin note is called upon.

The site replaced earlier portfolio, imagery-led, and wine-paper directions. There are no project screenshots, no stock photography, no video, no cards, no colored fields, no monogram, and no work-experience page. Danke Hidayat's own note, a personal literature review shelf with covers on published reviews, projects, certifications, Workspace page, a blog ready for posts, and split outbound links remain.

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
| `--accent-contrast` | `#ffffff` | Text/icons on accent fills |

Semantic tokens also carry body/muted/desc text (`#333333`, `#222222`, `#3c3c3c`, `#444444`, `#555555`, `#4a4a4a`), underlines (`#a8a8a8`, `#bdbdbd`, `#c7c7c7`), code/quote surfaces (`#f6f2ef`, `#faf7f4`), and soft red rules (`#e6c7c7`, `#f0dddd`).

Dark theme (`:root[data-theme='dark']`): paper `#171614`, ink `#d7d1c7`, strong `#f0ebe1`, muted `#a7a196`, faint `#9c968b`, rules `#3a3530` / `#2b2824`, accent `#ea9480`, accent contrast `#171614`, body/lead/soft/desc/muted/margin text `#cbc5bb` / `#ded8ce` / `#c1bbb1` / `#c5bfb5` / `#b4aea3` / `#bab4aa`, underlines `#6d665e` / `#57514a` / `#5e5750`, code `#201e1b`, quote `#1c1a18`, soft red rules `#4b2c29` / `#392422`; dark social icons use `--brand-color-dark`. No gradients, shadows, or secondary accents; the accent stays reserved for hairlines, hover/focus states, active markers, and the theme toggle fill.

### Typography

| Role | Stack | Weight / style | Size / leading |
| --- | --- | --- | --- |
| Name | `'Instrument Serif', Georgia, 'Iowan Old Style', 'Times New Roman', Times, serif` | 400 | `clamp(2.7rem, 1.4rem + 4.2vw, 4.5rem)` / 0.98, tracking `0` |
| Reviews / page headings | Instrument Serif stack | 400 | List-page masthead `.page-head__title` `clamp(2.4rem, 1rem + 3.8vw, 3.9rem)` / 0.98, tracking `0`; post title `clamp(2.2rem, 1rem + 3.2vw, 3.5rem)` / 1.05, tracking `0`; note title `clamp(1.9rem, 1rem + 2.6vw, 3rem)` / 1.12, tracking `0` |
| Page descriptions | Sans stack | 400 | `.page-head__desc` / `.page-desc` `clamp(1.02rem, 0.96rem + 0.25vw, 1.12rem)` / 1.65, max 40rem, #444 |
| Back button | Instrument Serif label + sans icon panel | 400 label | Label 1.08rem, tracking 0.005em; arrow panel 2.15rem × 1.65rem, 1px hairline border, accent Lucide arrow |
| Bibliography entries | Sans stack | 600 titles; 400 notes | Entry `.92rem` / 1.72; titles `.95rem` weight 600; group/year labels `.86rem` weight 600, tracking 0.02em; hanging indent 1.65rem (1.25rem mobile) |
| Body / lead | `'Lucida Grande', 'Lucida Sans Unicode', Verdana, Helvetica, Arial, sans-serif` | 400 | 16px base, line-height 1.65; lead `clamp(1.06rem, 0.97rem + 0.45vw, 1.28rem)`; leaf copy `clamp(1rem, 0.95rem + 0.2vw, 1.0625rem)` / 1.72, measure ≈ 36rem |
| Margin labels / links | Instrument Serif stack | 400 regular | Main link 1.08rem / 1.45, tracking 0.005em; Certifications/Blog sublink 1rem; social group labels 0.95rem / 1.35, tracking 0.01em; all serif, no italics |
| Review shelf | Sans stack; Instrument Serif status | 600 titles / 400 notes | `.review-entry__line` `.92rem` / 1.72, hanging indent 1.65rem (1.25rem mobile), titles `.95rem` weight 600; inline `.review-tag` muted sans `.74rem`; `.reviews-status__heading` serif `clamp(1.45rem, 1.2rem + 0.8vw, 1.85rem)` / 1 with red tick |
| Serif tracking | Instrument Serif headings | — | No negative tracking: `.leaf__name`, `.page-head__title`, `.setup-heading`, `.setup-release__name`, `.note-head__title`, `.prose h2`, and `.post-head__title` all use `letter-spacing: 0` for natural spacing (kerning remains CSS default). |
| Footer | sans stack | 400 | 0.72rem, faint ink |

`@font-face` loads Instrument Serif roman only from `/fonts/instrument-serif-roman.woff2` with `font-display: optional`, preloaded in `BaseHead.astro`. The italic file is not shipped and no interface or site copy is italicised. Fallback metrics keep the system Georgia/Iowan/Times ghost close enough to avoid visible swap shift; no other webfonts are shipped.

### Geometry and space

- `--pad: clamp(1.35rem, 5vw, 3.5rem)` horizontal page inset.
- `--gap: clamp(3.5rem, 7vw, 6.5rem)` gap between reading column and margin column.
- Home `.leaf`: `max-width: 64rem`, centered; desktop block padding tightened so the whole leaf and footer fit a 1440×900 viewport (measured scrollHeight 900).
- Home leaf row: `grid-template-columns: minmax(0, 36rem) 14rem`; desktop row gap `0.75rem`, head margin `1.6rem`, and leaf block padding `clamp(1.1rem, 1.8vh, 1.75rem)`.
- Inner pages (`reading-page`, `note-page`, `post-page`): `max-width: 64rem`; back button at top; same gutter.
- Bibliography groups: each group is `8.5rem minmax(0, 40rem)` with the sans marginal label and a 1.6rem red tick above it; entries are hanging-indent paragraphs (`padding-left: 1.65rem; text-indent: -1.65rem; line-height: 1.72`) with no columns or row rules. Groups are separated by `clamp(2rem, 4.5vw, 3.25rem)`.
- Note grid: `minmax(0, 36rem) 14rem` with body at left and links/notes at right. Post body: 40rem column.
- Zero border radius, zero box shadow. Hairlines are 1px.

### Responsive behavior

- **Desktop > 1024px:** full book grid; home leaf fits 900px height and centers vertically on taller screens; the faint red vertical rule beside a margin note deepens and the note nudges four pixels on row hover/focus. There is no horizontal connector line.
- **Tablet 861–1024px:** fluid padding and max width; catalogue margin label holds until 860px.
- **≤ 860px:** every margin annotation folds beneath its paragraph with a hanging 1px red vertical rule and 32px left padding; row nudges are disabled and individual links still highlight on hover/focus. Other links wrap as compact icon+label rows. No horizontal scrolling at 320/390px.
- Touch targets on mobile: main links, margin links, certification links, and back buttons have `min-height: 44px`.
- Bibliography groups switch to a single column at ≤ 860px with the sans group label and red tick above items; entries reduce the hanging indent to 1.25rem and keep `min-height: 44px` for touch. Long titles wrap inside the container. Certification links reach 44px at ≤ 640px.

## 3. Page compositions

### Home `/`

A single white sheet (`<article class="leaf">`):

1. **Book head:** `<h1>Danke Hidayat</h1>` in Instrument Serif, followed by a short red rule and a faint full-width hairline. No subtitle, role, eyebrow, portrait, or logo.
2. **Row 1 — greeting:** “Hello, welcome to my tiny corner on the internet. I’m a software developer with a clinical research background and the occasional DevOps on the side.” Margin: **Projects** link (serif regular label plus Lucide `arrow-right`, no leading icon, no description) with **Certifications** and **Workspace** sublinks stacked underneath.
3. **Row 2 — personal note:** yuri manga/novels/anime, AO3 writing under the pen name “Nishimiya” (AO3 inline link), favorite pairings (Saijou Claudine x Tendou Maya, Raika Suga x Miku Mahashi, Sayo Hikawa x Hina Hikawa), and multi-fandom line (Revue Starlight, BanG Dream!, Gakuen Idolmaster). Margin: **Reviews** link with the **Blog** sublink snapped underneath. Neither has a description on the home page.
4. **Row 3 — additions and links:** “Lots of random stuff will be added gradually on my website.” and “And here are my links if you want to find me somewhere else.” Margin `<nav aria-label="Other links">`: static label **Other links**, then two groups. These are the only items with social icons:
   - `Danke Hidayat` — GitHub, Bluesky, Email.
   - `Nishimiya` — AniList, AO3, GitHub (`nishimi-ya`), teal.fm, Discord handle `nishimiya2438` (static, not a link).
   - Group labels use the margin serif (0.95rem, weight 400, line-height 1.35, letter-spacing 0.01em, muted ink), with 0.55rem between groups.
   - Social links have no underline and no hover colour/icon change; each icon takes its own brand colour via `--brand-color` (GitHub #24292f, Bluesky #0285ff, Email #900000, AniList #02a9ff, AO3 #990000, teal.fm #0d7d7d, Discord #5865f2).
5. **Fixed footer:** a bottom bar (z-index 20, hairline top border, paper background) with left `© 2027 Danke Hidayat` and right underlined `Back to top` link to `#main`. A `--footer-height` token reserves body padding (`2.2rem` desktop, `3.5rem` mobile with a 44px link target).

A fixed top-right 44px square `.theme-toggle` (z-index 30, hairline border matching the back-arrow panel) offers the light/dark switch. On first visit the inline head script chooses dark between 18:00 and 06:00 local time and light otherwise; `localStorage` `theme` overrides it, and the label/title swaps between “Switch to dark theme” and “Switch to light theme”. The button shows Lucide `sun` in light mode and `moon` in dark mode, swapping with a 0.45s rotate-and-scale plus 0.25s opacity transition; it stays hidden until the script adds `theme-ready` so there is no flash of an inactive control.

Every margin navigation link wraps its label and Lucide arrow icon in `.margin-note__inner`; a single 1px bottom rule underlines the label and arrow together (`.margin-note__sublink` for Certifications and Blog). Home menu links carry labels only — no descriptions. All margin labels, sublinks, and group labels share the serif stack (Instrument Serif) with no italics, and Certifications/Blog use the same serif at 1rem so they sit with Projects and Reviews instead of standing apart. Hover accents are scoped to the hovered link only, so hovering Certifications never colours Projects (and vice versa). Icons never appear on Projects, Reviews, Blog, or Certifications rows; only social icons in Other links and arrow icons remain. Rows use `--delay` 80/160/240ms on a 0.58s `leaf-in` fade/4px rise. At 1440×900 the full leaf and footer fit exactly; taller viewports center the leaf.

### Shared inner masthead, page descriptions, lists, and back buttons

Projects, Reviews, Certifications, and Blog share `.page-head`: a 2.2rem red tick, a large serif title, and the page description set as a sans deck beneath the title (`.page-head__desc`: max 40rem, `clamp(1.02rem, 0.96rem + 0.25vw, 1.12rem)`, line-height 1.65, #444), closed by one hairline. The right-side description column is gone. The 404 description uses the same `.page-desc` treatment.

Every interior page begins with the redesigned `.back-link`: a serif 1.08rem label (44px minimum target) beside a 2.15rem × 1.65rem hairline-outlined arrow panel holding a red Lucide arrow. Hover or focus fills the panel red, turns the arrow white, and nudges it 2px left; the label turns red.

Project, Certification, and Blog list pages use an **annotated-bibliography** layout. Groups are spaced as airy blocks; each sans marginal group label carries its own 1.6rem red tick. Every entry is a hanging-indent paragraph: the bold sans title starts flush at the column edge, a period follows (skipped when the title already ends in punctuation), and the sans description/metadata continues inline with wrapped lines indented 1.65rem. There are no columns, row separators, arrows, or cards. Project entries read `Title. Description.`; Blog entries read `Title. Description · Date · N min read`; Certification entries put `Title. Date · Credential ID` on a hanging-indent line and the underlined `Credential ↗` link on its own following line so it never collides with wrapped metadata. Hover only turns the title accent and underlines it; entries do not shift.

### Reviews `/reviews/`

- One personal review shelf page; no status routes. Back button: arrow panel + “Danke Hidayat”.
- Masthead: title `Reviews`, sans page description “A short list of things I’ve loved enough to write about.”, closed by the shared hairline. Base description: “Reviews of books, manga, and anime that Danke Hidayat has loved.”
- Content comes from `src/content/reviews/*.mdx` (22 files: 3 published Currently reading entries with titles only, 18 hidden Completed book drafts, and 1 hidden Completed anime draft). No tracker counts, scores, chapter/volume progress, jump rails, legend, Notes shelf, crossref, or images.
- Status sections appear only when non-empty, in order Currently reading (canonical `reading`, displayed label `Currently reading`) then Completed (`completed`). `.reviews` stacks sections with gap `clamp(2.5rem, 5vw, 3.75rem)`. Lists are flat and alphabetical by title (no format groups), capped at `.reviews-list { max-width: 40rem }`.
- Section heading `.reviews-status__heading` is serif `clamp(1.45rem, 1.2rem + 0.8vw, 1.85rem)` / 1, tracking 0, with a 1.8rem red tick above; ids `reviews-reading` and `reviews-completed`.
- Entries `.reviews-list` are hanging-indent paragraphs `.review-entry__line` (sans .92rem/1.72 #555, padding-left 1.65rem, text-indent -1.65rem; period appended unless the title ends in punctuation). Currently reading entries show the bold title (`.review-entry__title` .95rem 600 ink-strong) plus optional inline `.review-entry__summary`, linking the title only if a review body exists. Completed entries show an inline `.review-entry__link` around bold title and muted `.review-entry__meta` creator, pointing to `/reviews/[slug]/`.
- Every entry ends with inline medium tags `.review-entry__tags` containing `.review-tag` spans in muted sans .74rem (`#book`, `#manga`, `#anime`, ordered book, manga, anime), separated by .35rem. Tags are text labels, not pills or chips.
- No empty Completed stub is listed; if both sections were empty `.reviews-empty` says “No reviews yet. New notes will appear here once they are written.” Published Completed entries without body are rejected by `getReviews()`.
- No images on the index; covers appear only on published review detail pages. Below 860px the hanging indent becomes 1.25rem and section headings drop to 1.55rem.

### Review note `/reviews/[slug]/`

- Exists only for published entries with a non-empty MDX body (`getReviewPages()`); drafts and stub Completed entries generate no page and return 404.
- Back button: arrow panel + “Reviews”, linking to `/reviews/`. No second bottom return link.
- Head: Instrument Serif roman title, creator byline, single meta line of ordered tags plus status (for example `#manga · Completed` or `#book · Reading`); no English subtitle, score, chapter/volume metadata, badges, or notes. Page title `<Title> · Reviews · Danke Hidayat`.
- Cover: `.note-head--with-cover` adds an 11rem portrait cover plate (8.5rem below the meta line on mobile) from `src/assets/covers/`, matched by slug in `src/lib/covers.ts` with the `ura-sekai-picnic-ln` override, rendered through AVIF/WebP `<Picture>` with alt text “Cover of …” and a small “Cover via AniList” credit. Cover optional.
- Body: the MDX review prose under `.prose`; no placeholder or synopsis.
- Links margin: optional aside with a visible serif `<h2 class="margin-heading">Links</h2>` plus `aria-labelledby`; user-provided link labels (e.g. `Details`, `Official site`) appear as underlined links, roman.
- No pager, `<dl>` specification sheet, ratings, images grid, or related-title grids.

### Projects `/projects/` and `/projects/[slug]/`

- Index: back button + `.page-head` with title `Projects` and sans description “These are the collection of my projects. Active or abandoned, they are all proof of the creation that I made.” No Certifications link appears on this page. Year groups (2026, 2025, 2024, 2023) use sans year labels with red ticks in the margin, followed by hanging-indent bibliography paragraphs: bold sans project title, period, then short description inline. The 2026 group holds Hatsuboshi Gakuen Tribute (Dec 2026) and Selene (Jul 2026). Tech stacks are not listed on the index; they live under `Built with` on detail pages.
- Detail: back button + “Projects”, serif title, month/year, rendered project Markdown, right margin with serif `Details` (plain facts), `Built with` (tool list), `Links`; plain previous/next pager with Lucide arrows and underline. All live site/dashboard links are labelled `Website`; repository links are `Repository`, and EcoOffice's spreadsheet is `Data`. Hatsuboshi Gakuen Tribute links its live fan site as `Website` and GitHub repository; Startpage search links `https://search.dankehidayat.my.id/` as `Website`.
- All project index descriptions, body paragraphs, and Details bullets are written in Danke's natural, outgoing first-person voice so a general reader can follow them; heavy technical terms live only in the `Built with` tool list. Hatsuboshi is voiced as an enthusiastic fan project.
- No screenshots, cards, counters, or work-experience timeline.

### Workspace `/workspace/`

- Back button + `.page-head` with title `Workspace` and two sans description paragraphs:
  “This is where most of my time goes—coding, writing stories, learning random new stuff, soldering a PCB, or reading (though reading in bed is still way nicer).”

  “I run pretty much everything off my office MacBook. Nothing fancy going on here, just a mechanical keyboard and a dusty table.”
- Its own typographic layout distinct from the bibliography pages. `.setup-section` uses a `9.5rem minmax(0, 1fr)` grid with serif `.setup-heading` and red tick in the left rail. Body entries stay sans.
- **Keyboards:** story-led sans lead using the owner's verbatim wording (lubing switches, modding, aching back pain, chasing a sound profile), then three sans hanging-indent board entries: CIY Tester 68, CIY Novice 100, Weikav Alice Record with MMD Holy Panda switches and stock stabilizers. A small uppercase “Spare switches” label lists Akko Matcha, Akko Lavender Purple, Aflion Holy Panda, WS Morandi, C3 Equalz Banana Split, and Akko Sakura Pink.
- **Desk:** four entries only: MacBook Pro (M1 Pro), Fantech Sakura VX7, Fantech Sakura mousepad, Moondrop Space Travel 2. Removed: Logitech M170, CCA C10, Ugreen charger, Casio watch, Tecware mouse.
- **Tools:** Brave, VS Code, Neovim, opencode, iTerm2, and Hyprland bootstrap (moved out of Dotfiles, noted as a 2024 helper). Two Neovim theme plates (Rosé Pine Dawn and Main) sit below in a two-column grid with no caption.
- **Dotfiles release ledger:** Version 1.0 / 2019 / Archrice / Older BSPWM dotfiles; Version 2.0 / 2022 / BSPWM dotfiles / Improved BSPWM setup; Version 3.0 / 2023 / Openbox dotfiles; Version 4.0 / 2024 / Hyprland dotfiles. Each row is a hairline-divided grid with small uppercase version and year in a 6.2rem rail and a serif linked repo name plus optional sans note. No pills or badges.
- **Old desktops:** asymmetric 12-column gallery of seven Linux desktop screenshots (archrice, openbox sddm, 2020, openbox desktop, 2021, 2022, pastel street) with varied spans and offsets, no captions, descriptive alt text only. Mobile collapses to a single column.
- **Readability and targets:** `.setup-content` is capped at 37rem and `.setup-note` at 35rem; micro labels (`Spare switches`, release versions) and the reading cover credit are 0.72rem; keyboard items have 0.55rem separation between boards; Tools links and Dotfile repo links keep 44px touch targets on mobile.
- Workspace copy is author-provided prose, including the em dash in “goes—coding”; the home margin label is `Workspace`; URL is `/workspace/`.

### Certifications `/certifications/`

- Back button + `.page-head`: title `Certifications` with sans description “These are certificates I’ve collected so far, slowly and gradually learning more experiences across the year.”
- Groups IBM, EDUCBA, Cisco with the shared red-tick sans marginal label; certificates sorted newest first. Each `.cert` holds a hanging-indent `.cert__line` (bold sans title + sans date/credential ID) and a discrete underlined `.cert__link` (`Credential` plus Lucide `arrow-up-right` after the word) on its own line, indented to the continuation edge (1.65rem desktop, 1.25rem mobile) with a 1.9rem desktop / 44px mobile target, for the nine entries with URLs. No resume, education, or work history.

### Blog `/blog/` and `/blog/[slug]/`

- Index: back button + `.page-head` with title `Blog` and sans description “My article and opinion about everything”. Published posts are grouped by year as hanging-indent bibliography paragraphs (bold sans title, period, description, middle dots, date, and reading time). With no published posts yet, a `.blog-empty` paragraph reads “No posts yet. New notes will appear here once they are written. You can follow along through the RSS feed.” with a link to `/rss.xml`.
- Post page: back button + `.post-head` with meta line (date · reading time), large serif title, sans description, plain tag line, then `.post-body` prose (serif headings, lists, red-ruled blockquote, light Shiki code blocks), optional updated date, and newer/older pager.
- Blog system: MDX content collection with title, description, publishDate, updatedDate, tags, draft, seo; `src/content/blog/_template.md` is a hidden draft template; drafts are hidden unless `PUBLIC_PREVIEW_DRAFTS=true`; `src/lib/blog.ts` handles sorting, filtering, date formatting, grouping, and reading time; `/rss.xml` is generated through `@astrojs/rss` and linked from every page head.
- No post is published yet; the blog starts from zero.

### 404

- Reuses `.leaf.leaf--missing`: Instrument Serif `This page is not here.`, red rule, sans description “I might have moved it around while tidying up, or the link could be wrong. You can head back to the front page.” via `.page-desc`, and the redesigned back button labelled “Back to Danke Hidayat”. `noindex`.

## 4. Motion

All motion is CSS; the build emits no standalone JavaScript files (one tiny inline head script handles the theme preference and toggle).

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

`@media (prefers-reduced-motion: reduce)` sets animations and transitions to 0.01ms/none, disables the leaf entrance, removes the red-rule transform, removes hover nudges, icon shifts, back-arrow translations, arrow translations, and theme-toggle icon transforms, and disables the view-transition fade. All notes, annotations, and pages remain visible in place. Verified by Playwright under `reducedMotion: 'reduce'`.

## 5. Accessibility

- Skip link `.skip` is the first focusable element, visually hidden until focus, moves to `#main`.
- Visible `:focus-visible` outline (2px solid accent, 4px offset) on all interactive elements.
- Single `h1` per page; review statuses and certification groups use `h2`; landmarks `<main>`, `<header>`, `<nav aria-label="Other links">`, asides with aria-labelledby, footer content info. The theme toggle is a real button with an action label and 44px target.
- External links include `target="_blank"` with `rel="noopener noreferrer"` and a screen-reader note “(opens in a new tab)”.
- Link names are always text; icons are `aria-hidden`. No icon-only controls.
- Language is `lang="en"`; all copy is English.
- 44px touch target floor on mobile for margin, catalogue, certification, back, and nav links.
- Review lists use list semantics; margin notes appear in DOM order after their associated paragraph.
- No color-only meaning: links are underlined; margin lines are decorative.
- Footer text meets AA contrast in the active light or dark theme (verified by test).

## 6. Content and voice

- **Identity:** Danke Hidayat everywhere in title, headings, footer, and metadata. Nishimiya appears only as the stated AO3 pen name and as the persona link-group label, per the owner's request. AO3 profile link is allowed; AO3 works and NSFW content are not listed.
- **Home copy:** owner-provided first-person cadence, grammar-fixed only. Includes the corrected pairing “Sayo Hikawa x Hina Hikawa”.
- **Reviews copy:** “A short list of things I’ve loved enough to write about.” frames the shelf as personal reviews rather than a tracker. Only works with written reviews publish in Completed; Currently reading entries show title, optional honest summary, and inline tags. Three reading entries (Koharu to Minato `#manga`, Letters to a Young Poet `#book`, Max Havelaar `#book`) are public with titles only; 19 Completed drafts (18 books + Shoujo☆Kageki Revue Starlight `#anime`) remain hidden until review prose exists, with Shuukura draft holding the author’s raw WIP text verbatim. The other 13 anime stubs and 941-row AniList catalogue are archived under `docs/archive/`; anime is not a public track. No scores, chapter/volume progress, badges, or notes are rendered.
- **Project / certification / blog / workspace / 404 copy:** plain first-person sentences, minimal punctuation, no marketing or clinical tone. Project bodies, index descriptions, and Details bullets are written in Danke's natural, outgoing voice, close to the home page's friendliness; Hatsuboshi is voiced as an enthusiastic fan project. The Workspace masthead uses Danke's two-paragraph prose verbatim (including the em dash in “goes—coding”); keyboard copy stays verbatim. Blog description is “My article and opinion about everything”.
- **Punctuation:** curly apostrophes in HTML; em dashes not used in visible copy; no exclamation marks.
- **Outbound links:** seven links plus a Discord handle, split into `Danke Hidayat` (GitHub, Bluesky, Email) and `Nishimiya` (AniList, AO3, GitHub `nishimi-ya`, teal.fm, Discord).

## 7. Technical architecture

- `src/layouts/BaseLayout.astro` begins `<body>` with the HTML direction contract comment (THESIS/OWN-WORLD/STORY/FIRST VIEWPORT/FORM/SEED `7aaade9e`/FINISH). It renders skip link, fixed top-right `.theme-toggle` button with Lucide sun/moon icons, `<main id="main">`, `<SiteFooter />`; no external JS.
- `src/components/BaseHead.astro`: title, meta description, canonical, robots (`noindex, nofollow` when `PUBLIC_INDEXABLE=false` or `noindex` prop), `color-scheme` light dark, theme-color (`#ffffff` / `#171614`), inline no-flash theme script (localStorage `theme` override, local-time default 18:00–06:00 dark, `data-theme`/`theme-ready` on `<html>`, label/title sync, delegated click toggle), Open Graph/Twitter, favicon `/favicon.svg`, sitemap link, RSS alternate link `/rss.xml`, single Instrument Serif roman preload.
- `src/components/SiteFooter.astro`: fixed footer with `© year Danke Hidayat` and `Back to top` link to `#main`.
- `src/data/site-config.ts`: name, website, home-first-line description, `ao3Url`, two `linkGroups` with labels, hrefs/handles, icon names, and brand colours (seven outbound links plus the Discord handle; Nishimiya includes GitHub `nishimi-ya`).
- `src/data/projects.ts`: per-project tech arrays and links, including Hatsuboshi Gakuen Tribute's live site and GitHub repository. Website links consistently use the label `Website`; repository links use `Repository`; EcoOffice's spreadsheet uses `Data`.
- `src/data/setup.ts`: desk hardware, keyboards, spare switches, tools, and four versioned dotfile releases rendered by `src/pages/workspace.astro`.
- `src/assets/setup/`: ten restored local screenshots (seven Old desktops plates plus two Neovim theme plates and one unused macOS screenshot). `src/assets/covers/`: 35 local JPG covers mapped by `src/lib/covers.ts`. Both use Astro `<Picture>` with Sharp and AVIF/WebP ladders.
- `src/data/certifications.ts`: 11 certificates with issuer, dates, optional credential ID and URL; helpers sort newest first.
- `src/lib/reviews.ts`: typed review helpers (`ReviewEntry`, `ReviewTag`, `ReviewStatus`): tag order `book`, `manga`, `anime`; status order `reading`, `completed`; status labels, `orderedReviewTags`, `reviewHasBody`, `getReviews()` (filters drafts, enforces body on published Completed entries, sorts alphabetically by title), `getReviewPages()` (published reviews with body), and `getStatusReviews`.
- `src/pages/reviews/index.astro`: single Reviews shelf; Currently reading and Completed sections, flat alphabetical lists, hanging-indent review lines, inline `#book`/`#manga`/`#anime` tags, optional summary on reading entries, completed links, `.reviews-empty` fallback.
- `src/pages/reviews/[slug].astro`: body-gated review page via `getReviewPages()`; title `… · Reviews · Danke Hidayat`, top back link to `/reviews/` only, optional cover, title/creator/`#tag · Status` meta, prose body, optional visible Links margin; no pager, placeholder, or bottom return.
- `src/content/reviews/`: 22 MDX review files — 3 published Currently reading entries (no body/summary yet), 18 Completed book drafts and 1 Completed anime draft (all `draft: true`) hidden by `getReviews`; Shuukura draft holds the supplied raw WIP body verbatim. `docs/archive/reading-catalogue.ts` holds the frozen 941-row AniList export; `docs/archive/watching/` holds the 13 remaining archived anime stubs. `src/assets/covers/` retains all 35 local covers for future published reviews.
- `src/content.config.ts`: Zod schemas for `blog`, `projects`, and `reviews` collections. Review frontmatter: title, creator, required tags (`book | manga | anime`, min 1), status (`reading | completed`, default `completed`), optional summary/cover, links, draft flag, optional seo; no kind/category field. 8 project MD files and `src/content/blog/_template.md` as a hidden draft template.
- `src/lib/blog.ts`: draft filtering (`PUBLIC_PREVIEW_DRAFTS`), newest-first sorting, year grouping, UTC date formatting, and reading-time estimation.
- `src/pages/blog/[slug].astro`: renders published MDX posts with metadata, description, tags, updated date, and newer/older links.
- `src/pages/rss.xml.ts`: `@astrojs/rss` feed for published posts, generated with `context.site`.
- `astro.config.mjs`: static output, `PUBLIC_SITE_URL` fallback, trailing slash always, compressed HTML, inline stylesheets auto, `markdown.shikiConfig.themes = { light: 'github-light', dark: 'github-dark' }`, integrations `mdx()`, `sitemap()`, `icon()`. No redirects.
- `src/styles/site.css`: only stylesheet (~31.6 KB raw, ~6.2 KB gzip, 31,563 / 6,241 bytes at last build); no `font-style: italic` rules remain.
- `public/fonts/`: Instrument Serif roman WOFF2 (15 KB) + OFL license. `public/favicon.svg`: generated from the Lucide `book-open` glyph with accent stroke (`#900000`). It is no longer the `notebook-pen` note icon.
- No video, media manifest, or script directories remain. Local images: 35 reading covers retained for future reviews (none rendered yet because no review body exists) and 9 rendered setup plates (54 files in `_astro` at last build).
- Build output: 15 pages plus `/rss.xml`, 110 files, ~6.6 MB total including 89 files in `_astro`; no standalone JS files (one tiny inline theme script).
- Deployment: `vercel.json` sets framework astro, trailing slashes, security headers (nosniff, referrer policy, permissions policy, X-Frame-Options DENY, CSP frame-ancestors none, HSTS), immutable cache for `/_astro/(.*)`, and `ignoreCommand`; no redirects.
- CI: Quality (`pnpm install --frozen-lockfile`, lint, typecheck, build) and E2E (Chromium install + `pnpm test`).

## 8. Verification

- `pnpm lint` — pass.
- `pnpm typecheck` — pass (0 errors, 0 warnings, 0 hints).
- `CI=true pnpm build` — pass, 15 pages plus `/rss.xml`; no content warnings with the draft template present. No review detail pages are generated until a review body exists.
- `pnpm test` — 48 Playwright tests pass across desktop and mobile (320/390/768/1440), reduced-motion project, keyboard/a11y, footer AA contrast in the active theme, smoke, roman/no-unicode-arrow checks, social-label typography, brand-coloured flat Other links, margin-label serif consistency, isolated hover accents, project link-label consistency, Workspace copy/keyboards/release ledger/uncaptioned gallery/mobile target check, review shelf publishing/draft-hiding/no-tracker test, removed tracker and watching routes returning 404, media local-only check, certification credential-link layout check, credential arrow-order check, blog empty-state check, RSS feed check, page-description/back-button check, 404 checks, theme toggle switch/persist/label and dark brand icons, timezone default tests (Asia/Tokyo dark, America/New_York light), fixed footer and Back to top behaviour, theme keyboard focus/Enter and mobile target checks.
- Blog post route, index listing, prose styles, mobile layout, and RSS item output were verified against a temporary unpublished fixture during development, then the fixture was removed; the shipped blog is intentionally empty.
- Home measured 900px scrollHeight at 1440×900 with the fixed footer spanning 863.8–900; mobile footer 56px tall, width 390 with no overflow.
- Screenshots inspected at 1440×900 and 390×844 for home (light and dark, default and hover, Reviews + Blog only), projects index and detail, certifications (including mobile credential links), the single Reviews shelf (Currently reading + 3 alphabetical entries with #manga/#book tags, no images or tracker chrome), Workspace (verbatim prose, keyboards, release ledger, gallery, mobile labels/targets, light and dark), blog index (empty-state paragraph), and 404: book-title mastheads with sans page descriptions, outlined-arrow back buttons, annotated-bibliography hanging-indent paragraphs with sans titles/years/groups, serif review status headings with red ticks, inline #manga/#book tags, Lucide arrows trailing credential links, serif margin notes with Certifications and Workspace under Projects and Blog under Reviews, brand-coloured flat social icons with no underlines/hover (dark variants visible on dark paper), fixed footer bar with Back to top, top-right sun/moon toggle, no italics, and the home leaf plus fixed footer still fitting 900px. No review detail page exists yet because no review body is written.
- Impeccable detector (`detect.mjs --json`) run; see build verdict.
- Browser edge: `@view-transition` is progressive enhancement; unsupported browsers get instant navigation with no loss of content.

## 9. Known boundaries

- Typography depends on the self-hosted Instrument Serif plus operating-system sans (Lucida Grande/Verdana); Linux without Lucida falls back to Verdana/Helvetica/Arial, slightly changing texture but not layout.
- The 3 published Currently reading entries have no review wording yet and no detail pages; 19 Completed drafts (18 books + Shoujo☆Kageki Revue Starlight) are hidden until Danke writes review prose. The other 13 anime stubs and the 941-row AniList export live only under `docs/archive/` and are not built.
- Theme default is local-clock based (dark 18:00–06:00, light otherwise) and does not follow OS appearance changes; an explicit toggle choice is stored in `localStorage`. The inline head script is the only JavaScript and is absent-safe: without it, the page stays light and the toggle stays hidden.
- The blog currently has no published posts; `src/content/blog/_template.md` is a draft template. Drafts stay hidden unless `PUBLIC_PREVIEW_DRAFTS=true`.
- AO3 works are not listed; only the profile link is included.
- Vercel deployment configuration and branch topology are present in the repository; live Vercel project linking, branch alias creation, domain cutover, and live header checks require the Vercel dashboard/CLI and were not executed here.
