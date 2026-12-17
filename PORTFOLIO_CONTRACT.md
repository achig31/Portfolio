# Portfolio contract

This file is the handoff between the two build sessions. The **content
session** builds the content layer and writes this file. The **design
session** reads it and builds the look on top, without changing how content
works. Either session, and any later one, must update this file when it
changes something described here.

## Status

| | |
|---|---|
| Person | Anoushka Chigullapalli |
| Content session | 2026-12-15: done (one draft placeholder project, no images yet; see gaps) |
| Design session | 2026-12-15: done, from the Figma file (see design/DESIGN.md) |
| Deploy target | undecided (GitHub Pages workflow left in place as the default) |
| Site URL | not deployed (old site: https://anoushkachig.wixstudio.com/portfolio) |

Open content gaps (things only the person can supply):
- **Chef Bananas**: written up 2026-12-15 from the itch.io page and the GitHub write-up. Confirm the year (2026) and the "Leading the team" paragraph; add in-page screenshots if wanted.
- **All images**: the person will supply them. No covers, no photo. The old Wix site has ~40 (Star Stepper process art, Bhaasha Stack art, Whisper Wood, Riddle Me This, animation stills/videos, pixel-art avatar and icons) that could be re-exported.
- Teaching assistant role: confirm the organization (assumed "The University of Texas at Austin"; the résumé heading only says "Undergraduate Assistant").
- Riddle Me This: confirm engine (tagged Unity, inferred from Rigidbody/Scriptable Objects) and whether it was solo.
- Project years and roles for Riddle Me This, Whisper Wood VR, Animation, Bhaasha Stack, Star Stepper (none stated in sources).
- Animation: the old site had videos for each piece; need files or YouTube/Vimeo links.
- Availability line (what roles / when), if wanted.
- Design: cover images. The Featured card and project cards are built to take them (`cover:` + `coverAlt:` in a project file).

## Who owns what

| Path | Owner | Rule |
|---|---|---|
| `src/content/**/*.md` | the person | Real content. The design session never edits these, except to add `design:` values the person agreed to. |
| `src/content.config.ts` | content session | Fields and types. The design session may only add optional fields with defaults inside a collection's `design` object. |
| `src/lib/content.ts` | content session | What's published and in what order. The design session may add helpers, but must not change draft or sorting behaviour. |
| `src/components/`, `src/layouts/`, `src/styles/`, `public/` (except files the content references) | design session | Rewrite freely. |
| `src/pages/` | shared | The design session owns the markup; the routes (`/`, `/projects/`, `/projects/<id>/`, `/about/`, `/404`) stay. |
| `scripts/`, `.github/`, `astro.config.mjs` | content session | Change only for a stated reason, recorded below. |
| `design/` | design session | Inputs, `DESIGN.md`, reference screenshots. |

## Invariants: must hold after every session

1. `npm run build` succeeds.
2. `npm run check:content` passes: adding a Markdown file adds an entry,
   deleting it removes it, drafts stay hidden, and a malformed file fails the
   build with its name.
3. No content is hard-coded in components. Every name, sentence, date, link
   and project comes from `src/content/`. UI words such as section headings
   ("Projects") and "Skip to content" may live in components.
4. Components and pages read content only through `src/lib/content.ts`.
5. Internal links go through `url()` from `src/lib/content.ts`, so the site
   still works when served from a subfolder.
6. A section with no entries renders nothing (no empty heading).
7. Every optional field can be absent without breaking the layout.

## Sections and collections

Section order comes from `sections:` in `src/content/profile/profile.md`. Since the design session, `projects` renders as Featured on the home page (full list at `/projects/`), `contact` is the band at the foot of every page, and the rest render on `/about/` in that order.

| Section | Collection folder | One file is… | Own page? |
|---|---|---|---|
| hero + about + contact | `profile/` | the single `profile.md` (body = bio) | no |
| projects | `projects/` | one project | yes, `/projects/<file-name>/`, unless `page: false` |
| experience | `experience/` | one role | no |
| education | `education/` | one school / degree | no |
| skills | `skills/` | one group of skills | no |
| publications | `publications/` | one paper | no (empty; not in `sections`) |
| awards | `awards/` | one award | no (empty; not in `sections`) |

### Fields

Required fields are **bold**. Everything else may be missing; design for that.
The authoritative definitions, with comments, are in `src/content.config.ts`.

**profile**: **name**, headline, intro, location, email, availability,
photo (image), photoAlt, resume, links[{label,url}], sections[], seo{title,
description}, design{}. Body: the bio (Markdown).

**projects**: **title**, summary, featureImage, featureImageAlt, year, role, status, team, tags[],
metrics[{label,value}], links[{label,url}], cover (image), coverAlt, featured (default false), page
(default true), order, draft, design{}. Body: the write-up (Markdown).
Typical counts: 5 published projects (+1 draft), 1 featured published (2 once Chef Bananas is filled), summaries ~20–30 words,
0 with cover images (yet).

**experience**: **organization**, **role**, **start** ("YYYY" or "YYYY-MM"),
end (absent = current), location, kind, summary, highlights[],
metrics[{label,value}], links[],
order, draft, design{}. Body: optional longer description.

**education**: **institution**, **credential**, start, end, location,
highlights[], order, draft, design{}.

**skills**: **group**, **items[]** (at least one), order, draft, design{}.

**publications**: **title**, authors[], venue, year, status, links[], order,
draft, design{}.

**awards**: **title**, issuer, year, summary, links[], order, draft, design{}.

### Content shape notes for the designer

- Longest project title: "Whisper Wood VR" / "Riddle Me This" (15 / 14 characters): all titles are short
- Longest headline / intro: headline 87 characters; intro ~260 characters (two sentences, kept verbatim from the old site)
- Images available: none yet. Design must look complete with no images, and must also suit image-heavy project pages later (Star Stepper alone had ~30 process images on the old site).
- Measured results (`metrics`): 0 of 5. Sources give no measured results; don't design around metric callouts.
- What's most impressive about this person, in their words: "the intersection of technical development and immersive design": games for health (Star Stepper, stroke rehab with motion capture) and learning (Bhaasha Stack, IDORI).
- Emphasise: Star Stepper (long case-study write-up with H2 sections: the page template must make long project pages readable) and Chef Bananas. Experience is early-career (TA + 2 internships); education ends May 2027. Old Wix site used a pixel-art avatar, star motifs and a laptop/pencil/cursor icon set; the person wants a fresh look, not that style.

## Design extensions

<!-- DESIGN SESSION: list every field you added inside a `design` object,
     its default, and what it does. Example:
     | projects | design.accent | string, default "" | colour for this project's page header |
-->

| Collection | Field | Type and default | What it does |
|---|---|---|---|
| profile | design.hero | `{ serif?, outline?, display? }`, default absent | Home hero lockup lines ("creativity" / "meets" / "COMPUTATION."); absent → first name / surname |

## Change log

<!-- Each session adds one line per change to anything above. -->
- 2026-12-15: content session: scaffolded from portfolio-builder; content migrated from the Wix site (project write-ups kept close to word-for-word, light grammar fixes) and the résumé (experience, education, skills). Contact: Gmail + Austin, TX only (no UT email, no résumé PDF, per the person). Skills split into two groups from the résumé's single list. Old Wix tags (Animation, Art Design, Game Development, UI/UX Design) mapped into `tags`.
- 2026-12-15: content session: person asked for a fresh look (recorded in design/inputs.md).
- 2026-12-15: design session: built from the Figma file (Home, Projects, Project frames + card component). Added routes `/projects/` and `/about/` (person chose a separate About page); About, Experience, Education, Skills, Publications and Awards moved there. Added `profile.design.hero` and set it in profile.md (person agreed). Added `getFeaturedProjects()` helper to content.ts (no change to drafts/sorting). Fonts: Instrument Serif, Anton (stands in for Impact, person's choice), Inter, all self-hosted via @fontsource. Removed `Hero.astro` and `sections/Contact.astro` (replaced by `HeroLockup.astro` and `ContactBand.astro`).
- 2026-12-15: design session: COMPUTATION. lightened to #a3322b (3.05:1 on black) at the person's request; new token `--color-oxblood-text`.
- 2026-12-15: maintenance: About page no longer lists experience, education or skills (removed from `profile.sections`; the files are kept). About shows a résumé button that reads "coming soon" until `resume:` is set in profile.md. Home Featured became an auto-advancing slideshow (cover image fills the card; crossfade every 5s; pauses on hover/focus; no auto-play under reduced motion; title-only stand-in when a project has no cover). Added `portfolio-dev` to .claude/launch.json.
- 2026-12-15: maintenance: projects `summary` made optional (project page hides it when absent). Chef Bananas published with title only (no longer draft; has its own page). Featured slideshow: bottom ←/→ replaced by a small round next arrow on the card's right edge; dots kept below.
- 2026-12-15: maintenance: hero lockup lines spaced evenly (box 600/280). Contact band shows "Email | LinkedIn" with line icons; name and location removed from it. Profile `headline` made optional (person removed it). About page gets an optional pixel-art avatar column from `public/about/{avatar,laptop,cursor,pencil}.png` (served unprocessed, `image-rendering: pixelated`): on hover/focus the avatar shrinks to 0.86 and the three objects pop in. This brings back the old site's pixel-art avatar, at the person's request.
- 2026-12-15: maintenance: tab titles are "<seo.title> | <page>" (home = "Home"); seo.title set to "Anoushka C". New optional project fields `featureImage` / `featureImageAlt`: a wide (~2:1) image for the Featured slideshow, falling back to `cover`.
- 2026-12-15: maintenance: project cards redesigned from the person's Figma mockup: polaroid-style cream card, cover as a rounded square on top, uppercase Anton title centred below; no tags or year. `cover` is now card-only (square works best) and no longer shown on the project page.
- 2026-12-16: maintenance: Star Stepper media re-exported from the old Wix page (30 images, full-size originals, in `src/content/projects/star-stepper/`), placed in the write-up where they sat on the old site, with captions. `cover.png` is a square crop of the title screen (`hero.png`, also the feature image). New prose styles in global.css: `<figure>` + `<figcaption>` and `<div class="gallery cols-2|cols-3">` rows (cols-3 drops to 2 under 40rem). The in-engine trail GIF builds to an animated WebP.
- 2026-12-16: maintenance (person's requests): tags are outlined chips everywhere (Tags.astro). All projects page has filter chips under the heading (old-site style): the tags listed in profile.md `design.projectFilters` that some project uses; click to toggle, a project shows if it has any pressed tag. Project page order: band = title, summary, tag chips; then "← All projects" (Anton + serif, like the page heading), the main image (`featureImage`, else `cover`), then the write-up. Year/role/status/metrics and links sit after the write-up's first section (before its second `##`; placed by CSS grid order, as Astro 7's default Markdown engine runs no remark plugins), links in `--color-link` #e8907f at body size. Write-up uses the page width: text in a centred 60rem column, figures and image rows wider (rows up to 75rem). Star Stepper trimmed: character concept/model, guide and trail images removed (team art, not the person's), those paragraphs cut to one line, and the 2D-to-3D modelling challenge removed.
- 2026-12-16: maintenance: project facts (role in a large size; year/status/metrics) and links moved to directly under the main image, aligned with the text column. `design.projectFilters` entries may be a tag or `{ label, tags[] }`; chips are now Game Development, Game Design, XR (XR/VR/AR), UI/UX (UI/UX, UI/UX Design), Animation. Chef Bananas tagged "Game Design". Write-up figure classes: `<figure class="small|medium">`, `<div class="gallery … small|medium light">` (light = cream panel). Star Stepper: exercise row on a light panel, UX flow redrawn as `ux-flow.svg` (original PNG was 512px and blurry), star counter / font / button images shown smaller.
- 2026-12-16: maintenance: Year no longer shown on project pages (still sorts). New optional project field `team` (team name): shows "Team project — Team <name>" under the main image; set for Star Stepper (Journey), Chef Bananas (Monkey Business), Bhaasha Stack (PRSHR-Cooked, replacing its `status`). Only those three are team projects, per the person. Bhaasha Stack media re-exported from the old Wix page (5 images in `bhaasha-stack/`; title screen = feature image, square crop = cover).
- 2026-12-16: maintenance: Star Stepper tagged "Game Design". Chef Bananas gets a short "How the timing works" section from the person's GitHub write-up (dspTime clock, MIDI ticks → seconds, early throw + 4p(1−p) arc, two C# snippets); the "Beat sync" paragraph it replaces was removed. Code blocks in write-ups get padding and rounded corners (global.css).
- 2026-12-16: maintenance: Chef Bananas reworked: link renamed "Full technical write-up"; five-person-team sentence removed; media from the itch.io page (gameplay, cutscene and score-screen GIFs → animated WebP; 5 cabinet photos); new "Designing the score rankings" section with the rank table (from the person's write-up); "Leading the team" rewritten (Notion kanban board, sprints, assignee + reviewer per task; overseeing the process), kept low-key; "Showcase" section: "Showcased at Audio Pixel Collider 2026" + photo row. Bold lead-ins in write-ups use a colon ("**Arcade integration:**"), changed in all projects. New prose styles: `.gallery.cols-5`, tables.
- 2026-12-16: maintenance: project cards warm from cream to `--color-card-hover` #efcdbd (soft rose, toward the oxblood) on hover/focus, alongside the existing scale; black title stays at 14:1 contrast.
- 2026-12-16: maintenance: new project Violet Haze (order 4; Riddle/Whisper/Animation shifted to 5/6/7), built from the person's Canva documentation (linked as "Full documentation"): character, enemy, environment, items, effects and review sections; ~35 images/GIFs in `violet-haze/` (character GIFs cropped to content), 7 videos in `public/media/violet-haze/`. Animation gets the old site's three videos (`public/media/animation/`, with posters) and a cover/feature from the 2D walk cycle; title kept "Animation". Videos in write-ups: raw `<video>` in Markdown with a path relative to the page (`../../media/...`, works under the GitHub Pages base path); looping ones autoplay muted and are paused with controls under reduced motion; styled in [id].astro.
- 2026-12-16: maintenance: project pages can hide the main image with `design: { mainImage: false }` (cover and featureImage still used for cards and the home page); turned off on Violet Haze and Animation. Violet Haze summary shortened. Gameplay videos cropped in CSS (`class="crop"` + inline aspect-ratio/object-position) to drop the Construct 3 title bar and black bars; the files are unchanged.
- 2026-12-16: maintenance: order is now Chef Bananas, Star Stepper, Violet Haze, Bhaasha Stack, Whisper Wood VR, Animation, Riddle Me This (1-7). Animation cover is a square crop of the 3D walk cycle frame; Violet Haze cover recropped from the game area only (no black bars). Violet Haze has no role line (solo project).
- 2026-12-16: maintenance: Violet Haze documentation link removed. Whisper Wood VR and Riddle Me This get covers, main images (old-site title cards), the old site's videos (720p, in `public/media/<project>/`) and three stills each taken from Wix's video poster frames; Whisper Wood stills and video cropped to drop a thin black border. Riddle Me This tags confirmed Unity + C# (Rigidbody, Scriptable Objects).
- 2026-12-16: maintenance: main image turned off on Riddle Me This and Whisper Wood VR (video sits right under the header); their unused title.png files removed.
- 2026-12-17: maintenance (person's request): project cards show the project's main tags as small chips under the title: the profile.md `design.projectFilters` labels it matches (Game Development, Game Design, XR, UI/UX, Animation), in that order.
- 2026-12-17: maintenance (person's requests): project card title gets more room above it. About page résumé button moved down (margin 4rem). New Contact page `/contact/` (nav: home · projects · about · contact), from the person's mockup: black page, "Let's create together!" on one centred line in the page-title style with "create" in `--color-oxblood-text`, Email | LinkedIn centred well below it; the contact band is left off that page (ContactBand `variant="page"`, Base `contactBand={false}`).
- 2026-12-17: maintenance: contact band reads "Let's create / together!" on every page.
