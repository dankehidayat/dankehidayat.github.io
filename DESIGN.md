# DESIGN.md — dankehidayat.my.id

**World:** Margin Notes
**Direction seed:** `7aaade9e`
**Mode:** Experience / Read
**Stack:** Astro 5 static, zero client JavaScript, Instrument Serif webfont, icon-library icons, local Astro `<Picture>` image plates for setup and reading covers

## 1. Thesis

This is a personal site typeset like one annotated book leaf. A white sheet, a serif name, plain sans-serif notes, and navigation kept in the right margin as if someone had penciled a reading pointer beside the sentences. Icons come from real icon libraries instead of hand-drawn paths. Nothing moves toward the reader except a thin red line when a margin note is called upon.

The site replaced earlier portfolio, imagery-led, and wine-paper directions. There are no project screenshots, no stock photography, no video, no cards, no colored fields, no monogram, and no work-experience page. Danke Hidayat's own note, reading list with covers, projects, certifications, My desk setup page, a blog ready for posts, and split outbound links remain.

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

No gradients, shadows, tinted panels, dark mode, or secondary accents. The red accent is used only for hairlines, hover/focus states, and the margin rule.

### Typography

| Role | Stack | Weight / style | Size / leading |
| --- | --- | --- | --- |
| Name | `'Instrument Serif', Georgia, 'Iowan Old Style', 'Times New Roman', Times, serif` | 400 | `clamp(2.7rem, 1.4rem + 4.2vw, 4.5rem)` / 0.98, tracking `0` |
| Reading / page headings | Instrument Serif stack | 400 | List-page masthead `.page-head__title` `clamp(2.4rem, 1rem + 3.8vw, 3.9rem)` / 0.98, tracking `0`; post title `clamp(2.2rem, 1rem + 3.2vw, 3.5rem)` / 1.05, tracking `0`; note title `clamp(1.9rem, 1rem + 2.6vw, 3rem)` / 1.12, tracking `0` |
| Page descriptions | Sans stack | 400 | `.page-head__desc` / `.page-desc` `clamp(1.02rem, 0.96rem + 0.25vw, 1.12rem)` / 1.65, max 40rem, #444 |
| Back button | Instrument Serif label + sans icon panel | 400 label | Label 1.08rem, tracking 0.005em; arrow panel 2.15rem × 1.65rem, 1px hairline border, accent Lucide arrow |
| Bibliography entries | Sans stack | 600 titles; 400 notes | Entry `.92rem` / 1.72; titles `.95rem` weight 600; group/year labels `.86rem` weight 600, tracking 0.02em; hanging indent 1.65rem (1.25rem mobile) |
| Body / lead | `'Lucida Grande', 'Lucida Sans Unicode', Verdana, Helvetica, Arial, sans-serif` | 400 | 16px base, line-height 1.65; lead `clamp(1.06rem, 0.97rem + 0.45vw, 1.28rem)`; leaf copy `clamp(1rem, 0.95rem + 0.2vw, 1.0625rem)` / 1.72, measure ≈ 36rem |
| Margin labels / links | Instrument Serif stack | 400 regular | Main link 1.08rem / 1.45, tracking 0.005em; Certifications/Blog sublink 1rem; social group labels 0.95rem / 1.35, tracking 0.01em; all serif, no italics |
| Reading placeholder | Instrument Serif | 400 regular | 1.18–1.42rem, muted |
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
2. **Row 1 — greeting:** “Hello, welcome to my tiny corner on the internet. I’m a software developer with a clinical research background and the occasional DevOps on the side.” Margin: **Projects** link (serif regular label plus Lucide `arrow-right`, no leading icon, no description) with **Certifications** and **My desk setup** sublinks stacked underneath.
3. **Row 2 — personal note:** yuri manga/novels/anime, AO3 writing under the pen name “Nishimiya” (AO3 inline link), favorite pairings (Saijou Claudine x Tendou Maya, Raika Suga x Miku Mahashi, Sayo Hikawa x Hina Hikawa), and multi-fandom line (Revue Starlight, BanG Dream!, Gakuen Idolmaster). Margin: **Reading** link with **Watching** and **Blog** sublinks snapped underneath. None have descriptions on the home page.
4. **Row 3 — additions and links:** “Lots of random stuff will be added gradually on my website.” and “And here are my links if you want to find me somewhere else.” Margin `<nav aria-label="Other links">`: static label **Other links**, then two groups. These are the only items with social icons:
   - `Danke Hidayat` — GitHub, Bluesky, Email.
   - `Nishimiya` — AniList, AO3, GitHub (`nishimi-ya`), teal.fm, Discord handle `nishimiya2438` (static, not a link).
   - Group labels use the margin serif (0.95rem, weight 400, line-height 1.35, letter-spacing 0.01em, muted ink), with 0.55rem between groups.
   - Social links have no underline and no hover colour/icon change; each icon takes its own brand colour via `--brand-color` (GitHub #24292f, Bluesky #0285ff, Email #900000, AniList #02a9ff, AO3 #990000, teal.fm #0d7d7d, Discord #5865f2).
5. **Footer:** `© 2027 Danke Hidayat`.

Every margin navigation link wraps its label and Lucide arrow icon in `.margin-note__inner`; a single 1px bottom rule underlines the label and arrow together (`.margin-note__sublink` for Certifications and Blog). Home menu links carry labels only — no descriptions. All margin labels, sublinks, and group labels share the serif stack (Instrument Serif) with no italics, and Certifications/Blog use the same serif at 1rem so they sit with Projects and Reading instead of standing apart. Hover accents are scoped to the hovered link only, so hovering Certifications never colours Projects (and vice versa). Icons never appear on Projects, Reading, Blog, or Certifications rows; only social icons in Other links and arrow icons remain. Rows use `--delay` 80/160/240ms on a 0.58s `leaf-in` fade/4px rise. At 1440×900 the full leaf and footer fit exactly; taller viewports center the leaf.

### Shared inner masthead, page descriptions, lists, and back buttons

Projects, Reading, Watching, Certifications, and Blog share `.page-head`: a 2.2rem red tick, a large serif title, and the page description set as a sans deck beneath the title (`.page-head__desc`: max 40rem, `clamp(1.02rem, 0.96rem + 0.25vw, 1.12rem)`, line-height 1.65, #444), closed by one hairline. The right-side description column is gone. The 404 description uses the same `.page-desc` treatment.

Every interior page begins with the redesigned `.back-link`: a serif 1.08rem label (44px minimum target) beside a 2.15rem × 1.65rem hairline-outlined arrow panel holding a red Lucide arrow. Hover or focus fills the panel red, turns the arrow white, and nudges it 2px left; the label turns red.

Project, Certification, and Blog list pages use an **annotated-bibliography** layout. Groups are spaced as airy blocks; each sans marginal group label carries its own 1.6rem red tick. Every entry is a hanging-indent paragraph: the bold sans title starts flush at the column edge, a period follows (skipped when the title already ends in punctuation), and the sans description/metadata continues inline with wrapped lines indented 1.65rem. There are no columns, row separators, arrows, or cards. Project entries read `Title. Description.`; Blog entries read `Title. Description · Date · N min read`; Certification entries put `Title. Date · Credential ID` on a hanging-indent line and the underlined `Credential ↗` link on its own following line so it never collides with wrapped metadata. Hover only turns the title accent and underlines it; entries do not shift.

### Reading `/reading/` and status routes

- Back button: arrow panel + “Danke Hidayat” on `/reading/`, or “Reading” on status subpages.
- Masthead: serif page title is the status name (`Reading`, `Rereading`, `Completed`, `Planning`, `Paused`, `Dropped`) with a sans description under it, closed by the shared hairline.
- Media model: books (`medium: book`) cover formats `manga`, `light-novel`, `fiction`, `non-fiction`; anime is its own `medium: anime` and lives on `/watching/`. The two tracks share canonical status keys with medium-aware labels.
- Status line: `.shelf-nav` sits under the masthead (negative top margin pulls it close to the rule) with six serif links and small sans tabular counts for books: Reading 411, Rereading 7, Completed 287, Planning 224, Paused 9, Dropped 6. Current status is red with a red underline; `aria-current="page"` and `aria-label="Status, N entries"` describe each link. It wraps across two lines on mobile and keeps 44px targets. A muted `.shelf-crossref` line below says “Anime is tracked separately under Watching.”
- Order note: `.shelf-order` appears only on Reading and Rereading: “Sorted by chapters read, most first. Ties break by volumes read, then title.” Reading and Rereading sort by numeric chapters read descending (before `/` or single integer), then volumes read, then title. Completed, Planning, Paused, and Dropped sort alphabetically within each format.
- Notes shelf: on Reading (17 notes) and Completed (4 notes), `.shelf-notes` sits above the ledger behind a hairline, with a red-tick sans heading `Notes` and tabular count. Curated book titles appear as ink links with an accent underline plus a muted `.shelf-note__meta` format suffix (`Manga`, `Light novel`, `Fiction`, `Non-fiction`), in two CSS columns on desktop and one 44px-row column on mobile. The other statuses have no Notes shelf.
- Legend: a collapsed native `<details class="shelf-legend">` titled `How to read the numbers` explains “Scores are out of 10. Chapters and volumes show how much I’ve read; a slash means read/total where a total is known.” No JavaScript is involved.
- Format groups: Manga, Light novels, Fiction, Non-fiction (non-empty only). `.shelf-group` is a grid with the sans semibold group label and red tick in an 8.5rem left rail and `.shelf-group__body` on the right. Groups with 25+ entries split into anchored `.shelf-section` blocks with a `.shelf-jump` pure-HTML rail: chapter buckets (`100+`, `51–99`, `26–50`, `11–25`, `6–10`, `1–5`, `0`) on Reading/Rereading, and `A`–`Z`/`#` on alphabetical statuses. Section headings are small uppercase muted sans; each section has `scroll-margin-top: 1.25rem`.
- Rows: `.shelf-row` is a compact sans flex row — bold ink title left, muted tabular metadata right (`score/10 · N ch. · N vol.`, joined with middle dots). Single chapter numbers are chapters read, slash values are read/total; bare zero volumes, zero/blank scores, and empty fields are omitted. Rows with a curated detail page are `a.shelf-row--link` with accent-red (`#900000`) underlined titles at rest and a 2px underline on hover/focus; catalogue-only rows are plain `div`s. No covers, cards, progress bars, stars, badges, row rules, or columns beyond the metadata tail. Below 860px groups stack, rows stack title over metadata, and nav/notes/jump/linked rows keep 44px targets.
- Data counts: 944 book rows from 941 AniList-imported rows (886 manga + 55 light novels) plus unmatched curated books (fiction, non-fiction, and the extra *Ura Sekai Picnic* light novel); status counts as shown above. No placeholder detail pages or covers are generated for catalogue-only rows.

### Watching `/watching/`

- One page for anime only, with the shared masthead (`Watching`), back link to the home leaf, and description “Anime I’ve watched, am watching, and the ones I still plan to get to.” A `.shelf-crossref` points back to Reading.
- All anime entries are grouped by canonical status order with presentational labels: Watching, Rewatching, Watched, Planning, Paused, Dropped. Today only `Watched 14` exists, shown as a `.shelf-group` with the label and tabular `.shelf-group__count` in the left rail and 14 alphabetical linked rows (all anime entries have detail pages). No status line, jump rail, Notes shelf, covers, cards, or badges.
- Future non-empty anime status sections reuse the same layout with section ids `watching-<status>` so detail back links can target `/watching/#watching-<status>`.

### Reading note `/reading/[slug]/`

- Back button: arrow panel + the medium-aware effective status label (`Reading`, `Completed`, `Watched`, etc.), linking to the book status route (`/reading/` or `/reading/<status>/`) or to `/watching/#watching-completed` for anime.
- Head: Instrument Serif roman title, optional roman English title, creator, single meta line starting with medium-format and medium-aware status, appending merged score/progress when present (`Manga · Reading · 10/10 · 53 ch.`, `Anime · Watched`); badges and notes are not published. Page title follows `<Title> · <Effective status> · Danke Hidayat` (for example `Yagate Kimi ni Naru · Watched · Danke Hidayat`). On desktop `.note-head--with-cover` adds an 11rem portrait cover plate to the right; on mobile it drops below the meta line at 8.5rem wide. Covers are local AVIF/WebP `<Picture>` files from `src/assets/covers/`, matched by slug in `src/lib/covers.ts` (honouring the `ura-sekai-picnic-ln` override), with alt text “Cover of …” and a small “Cover via AniList” credit. The reading index and Watching page show no images.
- Body: either the MDX body under `.prose`, or the roman placeholder “My review is still to be added.” Original synopsis/description and note fields are not displayed.
- Links margin: visible serif `<h2 class="margin-heading">Links</h2>` plus `aria-labelledby`; user-provided link labels (e.g. `Details`, `Official site`) appear as underlined links, roman.
- Pager: hairline then previous/next title links within the same effective status order (only curated linked notes), each with a Lucide `arrow-left` / `arrow-right` icon and a shared underline under icon and title; `aria-label="Adjacent <Status> notes"`.
- Return line: a small sans `.note-return` link under the pager, `Back to <Status>`, with a Lucide arrow-left and 44px touch height.
- No `<dl>` specification sheet, rating table, badges, images, or related-title grids.

### Projects `/projects/` and `/projects/[slug]/`

- Index: back button + `.page-head` with title `Projects` and sans description “These are the collection of my projects. Active or abandoned, they are all proof of the creation that I made.” No Certifications link appears on this page. Year groups (2026, 2025, 2024, 2023) use sans year labels with red ticks in the margin, followed by hanging-indent bibliography paragraphs: bold sans project title, period, then short description inline. The 2026 group holds Hatsuboshi Gakuen Tribute (Dec 2026) and Selene (Jul 2026). Tech stacks are not listed on the index; they live under `Built with` on detail pages.
- Detail: back button + “Projects”, serif title, month/year, rendered project Markdown, right margin with serif `Details` (plain facts), `Built with` (tool list), `Links`; plain previous/next pager with Lucide arrows and underline. All live site/dashboard links are labelled `Website`; repository links are `Repository`, and EcoOffice's spreadsheet is `Data`. Hatsuboshi Gakuen Tribute links its live fan site as `Website` and GitHub repository; Startpage search links `https://search.dankehidayat.my.id/` as `Website`.
- All project index descriptions, body paragraphs, and Details bullets are written in Danke's natural, outgoing first-person voice so a general reader can follow them; heavy technical terms live only in the `Built with` tool list. Hatsuboshi is voiced as an enthusiastic fan project.
- No screenshots, cards, counters, or work-experience timeline.

### My desk setup `/setup/`

- Back button + `.page-head` with title `My desk setup` and sans description: “This is where I sit to code, write, and read. No showroom here. Just a MacBook, a mouse, earphones, and a few keyboards I keep taking apart.”
- Its own typographic layout distinct from the bibliography pages. `.setup-section` uses a `9.5rem minmax(0, 1fr)` grid with serif `.setup-heading` and red tick in the left rail. Body entries stay sans.
- **Keyboards:** story-led sans lead using the owner's verbatim wording (lubing switches, modding, aching back pain, chasing a sound profile), then three sans hanging-indent board entries: CIY Tester 68, CIY Novice 100, Weikav Alice Record with MMD Holy Panda switches and stock stabilizers. A small uppercase “Spare switches” label lists Akko Matcha, Akko Lavender Purple, Aflion Holy Panda, WS Morandi, C3 Equalz Banana Split, and Akko Sakura Pink.
- **Desk:** four entries only: MacBook Pro (M1 Pro), Fantech Sakura VX7, Fantech Sakura mousepad, Moondrop Space Travel 2. Removed: Logitech M170, CCA C10, Ugreen charger, Casio watch, Tecware mouse.
- **Tools:** Brave, VS Code, Neovim, opencode, iTerm2, and Hyprland bootstrap (moved out of Dotfiles, noted as a 2024 helper). Two Neovim theme plates (Rosé Pine Dawn and Main) sit below in a two-column grid with no caption.
- **Dotfiles release ledger:** Version 1.0 / 2019 / Archrice / Older BSPWM dotfiles; Version 2.0 / 2022 / BSPWM dotfiles / Improved BSPWM setup; Version 3.0 / 2023 / Openbox dotfiles; Version 4.0 / 2024 / Hyprland dotfiles. Each row is a hairline-divided grid with small uppercase version and year in a 6.2rem rail and a serif linked repo name plus optional sans note. No pills or badges.
- **Old desktops:** asymmetric 12-column gallery of seven Linux desktop screenshots (archrice, openbox sddm, 2020, openbox desktop, 2021, 2022, pastel street) with varied spans and offsets, no captions, descriptive alt text only. Mobile collapses to a single column.
- **Readability and targets:** `.setup-content` is capped at 37rem and `.setup-note` at 35rem; micro labels (`Spare switches`, release versions) and the reading cover credit are 0.72rem; keyboard items have 0.55rem separation between boards; Tools links and Dotfile repo links keep 44px touch targets on mobile.
- Setup copy contains no em dashes. The home margin label is `My desk setup`; URL remains `/setup/`.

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

All motion is CSS; the build emits zero JavaScript files.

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

`@media (prefers-reduced-motion: reduce)` sets animations and transitions to 0.01ms/none, disables the leaf entrance, removes the red-rule transform, removes hover nudges, icon shifts, back-arrow translations, and arrow translations, and disables the view-transition fade. All notes, annotations, and pages remain visible in place. Verified by Playwright under `reducedMotion: 'reduce'`.

## 5. Accessibility

- Skip link `.skip` is the first focusable element, visually hidden until focus, moves to `#main`.
- Visible `:focus-visible` outline (2px solid accent, 4px offset) on all interactive elements.
- Single `h1` per page; reading/certification groups use `h2`; landmarks `<main>`, `<header>`, `<nav aria-label="Other links">`, asides with aria-labels, footer content info.
- External links include `target="_blank"` with `rel="noopener noreferrer"` and a screen-reader note “(opens in a new tab)”.
- Link names are always text; icons are `aria-hidden`. No icon-only controls.
- Language is `lang="en"`; all copy is English.
- 44px touch target floor on mobile for margin, catalogue, certification, back, and nav links.
- Reading list uses list semantics; margin notes appear in DOM order after their associated paragraph.
- No color-only meaning: links are underlined; margin lines are decorative.
- Footer text `#6b6b6b` on white meets AA (verified by test).

## 6. Content and voice

- **Identity:** Danke Hidayat everywhere in title, headings, footer, and metadata. Nishimiya appears only as the stated AO3 pen name and as the persona link-group label, per the owner's request. AO3 profile link is allowed; AO3 works and NSFW content are not listed.
- **Home copy:** owner-provided first-person cadence, grammar-fixed only. Includes the corrected pairing “Sayo Hikawa x Hina Hikawa”.
- **Reading and Watching copy:** book status descriptions explain each shelf in the same first-person voice; Reading and Rereading mention chapter-first sorting; Watching says “Anime I’ve watched, am watching, and the ones I still plan to get to.”; reading notes say reviews are to be added instead of showing source synopses as reviews. 944 book rows plus 14 anime rows public, 35 curated detail pages, covers on those detail pages only. Same-title works across media stay distinct and are never merged. AniList scores and progress are rendered in book metadata and detail meta lines; badges and notes are not rendered.
- **Project / certification / blog / setup / 404 copy:** plain first-person sentences, minimal punctuation, no marketing or clinical tone. Project bodies, index descriptions, and Details bullets are written in Danke's natural, outgoing voice, close to the home page's friendliness; Hatsuboshi is voiced as an enthusiastic fan project. The setup page uses storytelling with the owner's persona voice and no em dashes; the keyboard paragraph is kept verbatim. Blog description is “My article and opinion about everything”.
- **Punctuation:** curly apostrophes in HTML; em dashes not used in visible copy; no exclamation marks.
- **Outbound links:** seven links plus a Discord handle, split into `Danke Hidayat` (GitHub, Bluesky, Email) and `Nishimiya` (AniList, AO3, GitHub `nishimi-ya`, teal.fm, Discord).

## 7. Technical architecture

- `src/layouts/BaseLayout.astro` begins `<body>` with the HTML direction contract comment (THESIS/OWN-WORLD/STORY/FIRST VIEWPORT/FORM/SEED `7aaade9e`/FINISH). It renders skip link, `<main id="main">`, `<SiteFooter />`; no JS.
- `src/components/BaseHead.astro`: title, meta description, canonical, robots (`noindex, nofollow` when `PUBLIC_INDEXABLE=false` or `noindex` prop), white theme-color, Open Graph/Twitter, favicon `/favicon.svg`, sitemap link, RSS alternate link `/rss.xml`, single Instrument Serif roman preload.
- `src/components/SiteFooter.astro`: single `© year Danke Hidayat` line.
- `src/data/site-config.ts`: name, website, home-first-line description, `ao3Url`, two `linkGroups` with labels, hrefs/handles, icon names, and brand colours (seven outbound links plus the Discord handle; Nishimiya includes GitHub `nishimi-ya`).
- `src/data/projects.ts`: per-project tech arrays and links, including Hatsuboshi Gakuen Tribute's live site and GitHub repository. Website links consistently use the label `Website`; repository links use `Repository`; EcoOffice's spreadsheet uses `Data`.
- `src/data/setup.ts`: desk hardware, keyboards, spare switches, tools, and four versioned dotfile releases rendered by `src/pages/setup.astro`.
- `src/assets/setup/`: ten restored local screenshots (seven Old desktops plates plus two Neovim theme plates and one unused macOS screenshot). `src/assets/covers/`: 35 local JPG covers mapped by `src/lib/covers.ts`. Both use Astro `<Picture>` with Sharp and AVIF/WebP ladders.
- `src/data/certifications.ts`: 11 certificates with issuer, dates, optional credential ID and URL; helpers sort newest first.
- `src/data/reading-catalogue.ts`: typed 941-row AniList reading source (`ReadingStatus`, `ReadingMedium`, `BookFormat`, `ReadingSourceRecord`, `readingCatalogueSource`): 886 manga and 55 light novels with title, status, format, score, chapters, and volumes.
- `src/lib/shelf.ts`: explicit media model (`ShelfMedium = book | anime`, `BookFormat = manga | light-novel | fiction | non-fiction`, `ShelfGroupKey`). Merges `readingCatalogueSource` with curated book entries using strict-first then loose title/format matching plus aliases (`haikei…`, `koharu-to-minato`, `shuuniichido…` manga), preserving curated detail fields while taking AniList status/score/progress; unmatched anime and books keep their MDX canonical status. Exports book and anime status labels (`statusLabels`, `animeStatusLabels`, `statusLabelsFor`), `formatLabelFor`, `shelfHref` (book status route or `/watching/#watching-<status>`), medium-scoped `getStatusCounts`/`getStatusCatalogue`/`getStatusNotes`, `groupCatalogue`, `catalogueSections`, and `catalogueMeta`. Keeps `getShelf`/`groupShelf` for detail generation.
- `src/components/ReadingCatalogue.astro`: full book-status page component shared by `/reading/` and the five status routes; status nav, cross-reference to Watching, order note, Notes shelf with format suffixes, numbers legend, format groups with pure-HTML jump rails/sections, linked vs plain rows.
- `src/pages/watching.astro`: separate anime shelf page with status sections (`watching-<status>` ids), medium-aware labels, linked anime rows, and cross-reference back to Reading.
- `src/content.config.ts`: Zod schemas for `blog`, `projects`, and `shelf` collections. Shelf frontmatter uses `medium`, optional book `format`, and canonical `status` (default `completed`); 35 shelf MDX (detail pages), 8 project MD files, and `src/content/blog/_template.md` as a hidden draft template.
- `src/lib/blog.ts`: draft filtering (`PUBLIC_PREVIEW_DRAFTS`), newest-first sorting, year grouping, UTC date formatting, and reading-time estimation.
- `src/pages/blog/[slug].astro`: renders published MDX posts with metadata, description, tags, updated date, and newer/older links.
- `src/pages/rss.xml.ts`: `@astrojs/rss` feed for published posts, generated with `context.site`.
- `astro.config.mjs`: static output, `PUBLIC_SITE_URL` fallback, trailing slash always, compressed HTML, inline stylesheets auto, `markdown.shikiConfig.theme = 'github-light'`, integrations `mdx()`, `sitemap()`, `icon()`. No redirects.
- `src/styles/site.css`: only stylesheet (~32.0 KB raw, ~6.0 KB gzip, 31,999 / 6,033 bytes at last build); no `font-style: italic` rules remain.
- `public/fonts/`: Instrument Serif roman WOFF2 (15 KB) + OFL license. `public/favicon.svg`: generated from the Lucide `book-open` glyph with accent stroke (`#900000`). It is no longer the `notebook-pen` note icon.
- No video, media manifest, or script directories remain. Images are local only: 35 reading covers and 9 rendered setup plates (249 image files in `_astro`: 124 WebP, 124 AVIF, 1 JPG).
- Build output: 56 pages plus `/rss.xml`, 312 files, ~8.7 MB total including 250 files in `_astro` (images + CSS); zero JS files.
- Deployment: `vercel.json` sets framework astro, trailing slashes, security headers (nosniff, referrer policy, permissions policy, X-Frame-Options DENY, CSP frame-ancestors none, HSTS), immutable cache for `/_astro/(.*)`, and `ignoreCommand`; no redirects.
- CI: Quality (`pnpm install --frozen-lockfile`, lint, typecheck, build) and E2E (Chromium install + `pnpm test`).

## 8. Verification

- `pnpm lint` — pass.
- `pnpm typecheck` — pass (0 errors, 0 warnings, 0 hints).
- `CI=true pnpm build` — pass, 56 pages plus `/rss.xml`; no content warnings with the draft template present.
- `pnpm test` — 44 Playwright tests pass across desktop and mobile (320/390/768/1440), reduced-motion project, keyboard/a11y, footer AA contrast, smoke, roman/no-unicode-arrow checks, social-label typography, brand-coloured flat Other links, margin-label serif consistency, isolated hover accents, project link-label consistency, setup page copy/keyboards/release ledger/uncaptioned gallery/mobile target check, reading catalogue/status-count/sorting/metadata/Notes shelf/jump-rail/legend check, Watching page separation check, reading detail medium/status-context check, reading cover check, media local-only check, certification credential-link layout check, credential arrow-order check, project/certification/blog empty-state checks, RSS feed check, page-description/back-button check, 404 checks.
- Blog post route, index listing, prose styles, mobile layout, and RSS item output were verified against a temporary unpublished fixture during development, then the fixture was removed; the shipped blog is intentionally empty.
- Home measured 900px scrollHeight at 1440×900, footer bottom exactly 900.
- Screenshots inspected at 1440×900 and 390×844 for home (default and hover, with Watching sublink under Reading), projects index and detail, certifications (including mobile credential links), reading status index (Reading and Completed, Notes shelf with format suffixes, jump rail, ledger, Watching cross-reference), Watching page (Watched 14, linked anime rows, Reading cross-reference), reading notes (Amayo no Tsuki as `Manga · Reading · 10/10 · 53 ch.` and Yagate Kimi ni Naru as `Anime · Watched` with Back to Watched), My desk setup (keyboards, release ledger, gallery, mobile labels/targets), blog index (empty-state paragraph), and 404: book-title mastheads with sans page descriptions, outlined-arrow back buttons, annotated-bibliography hanging-indent paragraphs with sans titles/years/groups, horizontal serif status line with tabular counts, compact shelf rows with right-aligned metadata on desktop and stacked metadata on mobile, Lucide arrows trailing credential links, serif margin notes with Certifications and My desk setup under Projects and Watching and Blog under Reading, brand-coloured flat social icons with no underlines/hover, no italics, and the home leaf plus footer still fitting 900px.
- Impeccable detector (`detect.mjs --json`) run; see build verdict.
- Browser edge: `@view-transition` is progressive enhancement; unsupported browsers get instant navigation with no loss of content.

## 9. Known boundaries

- Typography depends on the self-hosted Instrument Serif plus operating-system sans (Lucida Grande/Verdana); Linux without Lucida falls back to Verdana/Helvetica/Arial, slightly changing texture but not layout.
- The 35 curated reading notes show placeholder reviews until Danke writes each MDX body; catalogue-only rows have no detail pages.
- The blog currently has no published posts; `src/content/blog/_template.md` is a draft template. Drafts stay hidden unless `PUBLIC_PREVIEW_DRAFTS=true`.
- AO3 works are not listed; only the profile link is included.
- Vercel deployment configuration and branch topology are present in the repository; live Vercel project linking, branch alias creation, domain cutover, and live header checks require the Vercel dashboard/CLI and were not executed here.
