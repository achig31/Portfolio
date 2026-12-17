# Design: "creativity meets COMPUTATION."

Design session, 2026-12-15. Source: Anoushka's Figma file "Portfolio"
(https://www.figma.com/design/g8xOfxVByg1yT4MxADwBft/Portfolio), page
"Design". The file is the direction, so there is no direction-0 comparison;
fidelity to the file wins, and gaps are filled from the file's own patterns.
Brief alongside it: "fresh look, not the old pixel-art style".

## Grounding

- **Field:** game design and development, VR, games for health and learning.
- **Readers:** studio and internship recruiters, and faculty.
- **The site's one job:** show Star Stepper (and Chef Bananas once it's
  written up) within one scroll, then the rest of the work, then contact.

## Signature

The hero lockup: a large italic serif word ("creativity"), an outlined
condensed word ("meets") behind it, and a heavy condensed oxblood word
("COMPUTATION.") on top. The same serif-plus-condensed pairing recurs in
"All *projects*", "About *me*" and "Let's create / *together*".

## Figma frames → site

Read via the Figma plugin API in the browser (signed in, read-only).

| Figma node | Site | Notes |
|---|---|---|
| Home `4:22`: nav, rule `15:5` | `SiteHeader.astro` | Nav right-aligned, current page in serif italic 35, others Inter 28, white; 5px #501513 rule at 164px in the file, raised to 120px (`--header-h`, 2026-12-17, person's request) |
| Home: creativity / meets / COMPUTATION. | `HeroLockup.astro` | Vertical offsets copied into cqw units; every line centred on one shared centre line and the lockup centred in the hero (2026-12-17; the file had them left-aligned at staggered offsets). Scaled up 1.35× as one piece (max width 600 → 810px), at the person's request. The text comes from `profile.design.hero` |
| (added) hero star field | `StarField.astro` | Home page only; see Motion below |
| Home: "Section height" (900) | `.hero` min-height | 736px under the header at 1440 |
| Home: Featured + Rectangle 2 | `sections/Projects.astro` | #352f2f, radius 50, 1223/1440 wide, centred. The file's card is empty; its content reuses the Project header (title + "[tags]") |
| Projects `24:30` | `pages/projects/index.astro` (new route `/projects/`) | "All" Anton 110 + "projects" serif 130; 3 columns, 147/129 gaps, 100px margins |
| Component `31:101` (Default / Hover) | `ProjectCard.astro` | #d9d9d9, radius 20, 315×375; hover grows to 345×405 from the top centre (scale 1.095) |
| Project `31:139` | `pages/projects/[id].astro` | Oxblood band to 283px; title Anton 90; "[tags]" Inter 30 beside it |
| Contact group `31:131` | `ContactBand.astro` | Cream 5px rule; oxblood band 213px; "Let's create" 60 / "together" 75; 4px round-capped divider, 147px tall |

### Gaps filled, and from what

- **Nav on the project page:** the Project frame has none. It sits inside the oxblood band (same positions), with no rule.
- **Right of the contact divider:** empty in the file. It holds name, location, email and LinkedIn in the nav's Inter style.
- **Body of the project page:** blank in the file. Write-ups use the file's plainest styles: Inter cream on black, H2 in Instrument Serif italic, in the 100px margin.
- **About page (`/about/`):** not drawn. The heading copies "All projects" ("About" + "*me*"); each section is the header's oxblood rule, a serif italic heading (as "Featured") and entries with Anton titles (as the project title) and Inter details. Skills reuse the "[a, b, c]" tag list.
- **Card contents:** the file's cards are blank. The title (Anton) and up to three tags sit at the bottom of the card. With a cover, the image fills the card and the text sits on a dark fade.
- **404:** "Lost *here*" in the page-title pattern.
- **Mobile:** the file has no mobile frames, so mobile is derived from desktop: the lockup scales as one unit, the grid goes 3 → 2 → 1 columns, and the contact divider turns horizontal under the lockup.

## Tokens (`src/styles/tokens.css`)

| Token | Value | Role |
|---|---|---|
| `--color-ground` | #000000 | every frame |
| `--color-cream` | #eee2cb | display type, contact band |
| `--color-oxblood` | #501513 | header rule, COMPUTATION., bands |
| `--color-white` | #ffffff | nav |
| `--color-card` | #352f2f | Featured card |
| `--color-placeholder` | #d9d9d9 | project card without cover |
| `--color-oxblood-text` | #a3322b | COMPUTATION. (lightened from #501513 for contrast) |

Type: Instrument Serif italic (as in Figma), **Anton in place of Impact**
(Impact can't be bundled, and it's missing on Android and Linux; chosen by
the person), and Inter. All are self-hosted via @fontsource with Latin
subsets. Sizes are the Figma px at 1440, `clamp()`ed down (see tokens.css).
Radii: card 20, feature 50. Motion: 220ms ease-out for card hover scale, and
disabled under reduced motion. The one other motion is the home hero's star
field (below).

## Hero star field (`src/components/StarField.astro`)

Added 2026-12-17, ported from a p5.js sketch to plain Canvas 2D (no library).
All tunable numbers are in `CONFIG` at the top of the component's script.

- **Grid:** faint cream dots (1px, gently twinkling) every 26px over the hero.
- **Bloom:** dots within 95px of the cursor bloom into the star, spinning
  slightly as they grow. A star is oxblood `rgb(190,62,52)` when dim and turns
  cream #eee2cb when fully lit (look C: one shape, no inner core).
- **Constellation:** 14% of dots are anchors, drawn 1.4× larger and lit at full
  strength (ordinary dots 35%). Lit anchors within 90px are joined by 0.8px
  cream lines.
- **Trail:** a lit star holds for 2 s, then fades over 1 s.
- **Idle wander:** after 2.5 s without mouse movement, and always on touch
  screens, an invisible cursor drifts around the hero on a looping path.
- **Falling on scroll:** over the first 75% of the hero's height, 85% of the
  anchors (`fallChance`; the rest stay put), staggered, fall with gravity, drift sideways, spin, trail a short tapering
  cream streak, shrink and fade out before the Featured section. Scrolling up
  reverses it.
- **Layering:** a viewport-fixed canvas at z-index −1, behind the lockup and
  the Featured card; `pointer-events: none`, `aria-hidden`. Pointer moves are
  read on `window`. On the home page the body's black is dropped so the canvas
  shows through (html keeps the same black).
- **Performance:** device pixel ratio capped at 2; drawing stops when the hero
  is off screen and every star has fallen, and while the tab is hidden; the
  grid is rebuilt on resize (debounced).
- **Reduced motion:** a still field: resting dots, anchors as small dim
  oxblood stars; no cursor reaction, no wander, no falling.

## Assets

- `design/stars/star.svg`: the person's rounded five-point star (100 × 100
  viewBox). Only its `<path>` is used, inlined in `StarField.astro`; it spins
  around the centre of its five tips (50, 53), radius 52.

## Design extensions

`profile.design.hero { serif, outline, display }`: the hero lockup's three
lines. All optional; without them it falls back to the first name and the
surname. The person agreed to it being set to the Figma wording.

## Review against defaults (aesthetics check)

- Nothing generic was added: no gradient backgrounds, no shadows, no icon
  set, no emoji, no extra accent colour. Every colour is from the file.
- Changed after screenshots: write-up H2s went from the section size (72px)
  down to 52px, because on Star Stepper they wrapped and outweighed the
  project title. The hero's empty space on mobile was reduced (min-height
  floor 300 → 200px). Long titles hyphenate instead of breaking mid-word.
- Contrast: the file's COMPUTATION. was #501513 on black (1.46:1). At the
  person's request it now uses `--color-oxblood-text` #a3322b (3.05:1, the
  large-text minimum). The rule and bands keep #501513.

## Notes for a later redesign

- The Figma file was read by script, not exported; no reference PNGs were
  saved. Re-read the file for fidelity checks.
- Anton is a little narrower than Impact; the lockup compensates with
  letter-spacing (0.045em on COMPUTATION., 0.03em on meets).
- The Featured card is built for a cover image on the right; it looks
  intentional without one, but it was designed expecting images.
