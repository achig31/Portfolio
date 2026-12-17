// ─────────────────────────────────────────────────────────────────────────
// CONTENT SCHEMA: the contract between content and design.
//
// Every section of the site is a folder of Markdown files under src/content/.
// One file = one entry. Add a file to add an entry; delete it to remove it.
// Files whose names start with "_" (like _template.md) are ignored.
//
// The schemas below check every file at build time. A missing required field
// or a wrong type stops the build with the file name and the field, so a typo
// can't silently ship a blank card.
//
// Rules for changing this file (see PORTFOLIO_CONTRACT.md):
//   • The content session owns the fields. Add a field here AND document it in
//     PORTFOLIO_CONTRACT.md in the same change.
//   • The design session may only add OPTIONAL fields with defaults inside a
//     collection's `design` object, so that every existing file keeps building.
// ─────────────────────────────────────────────────────────────────────────
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Shared pieces ------------------------------------------------------------

const link = z.object({
  label: z.string().min(1),
  url: z.string().min(1), // absolute URL, mailto:, or a path under public/
});

// "2024" or "2024-05". Quote it in YAML ("2024-05") so it stays a string.
const yearMonth = z
  .union([z.string(), z.number()])
  .transform(String)
  .refine((v) => /^\d{4}(-\d{2})?$/.test(v), {
    message: 'Use "YYYY" or "YYYY-MM", in quotes, e.g. "2024-05"',
  });

// A measured result, kept apart from prose so a design can show it as a
// figure or callout: { label: "Drift over a 200 m loop", value: "4.1 m → 0.9 m" }.
// Only numbers a source states; never estimates.
const metric = z.object({ label: z.string().min(1), value: z.coerce.string().min(1) });

// Extension point for the design session: design-only knobs such as an accent
// colour per project or which shape a 3D scene morphs into. Starts empty and
// accepts anything; the design session replaces it with a concrete
// z.object({...}) whose fields are all optional with defaults.
const design = z.looseObject({}).default({});

// Markdown files in a folder, ignoring _template.md and other "_" files.
const folder = (name: string) =>
  glob({ pattern: ["**/*.md", "!**/_*.md"], base: `./src/content/${name}` });

// Collections --------------------------------------------------------------

// Exactly one file: src/content/profile/profile.md. Its body is the bio.
const profile = defineCollection({
  loader: folder("profile"),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(1),
      headline: z.string().optional(), // one line: what you do (About page, under the name)
      intro: z.string().optional(), // a sentence or two for the top of the page
      location: z.string().optional(),
      email: z.email().optional(),
      availability: z.string().optional(), // e.g. "Open to internships, summer 2027"
      photo: image().optional(),
      photoAlt: z.string().optional(),
      resume: z.string().optional(), // path under public/ or a URL
      links: z.array(link).default([]),
      // Which sections appear on the home page, in this order. Remove a name
      // to hide that section. A section with no entries hides itself.
      sections: z
        .array(
          z.enum([
            "about",
            "projects",
            "experience",
            "education",
            "skills",
            "publications",
            "awards",
            "contact",
          ]),
        )
        .default(["about", "projects", "experience", "education", "skills", "contact"]),
      seo: z
        .object({ title: z.string().optional(), description: z.string().optional() })
        .default({}),
      // Design extension (design session, 2026-12-15). All optional.
      //   hero: the home page lockup, three lines in three styles:
      //     serif   → large italic serif     ("creativity")
      //     outline → outlined condensed     ("meets")
      //     display → big condensed, oxblood ("COMPUTATION.")
      //   Absent → first name / last name in the same styles.
      //     tagline → small line under the lockup, between two oxblood rules
      //               (2026-12-17). Absent → no tagline.
      design: z
        .looseObject({
          hero: z
            .object({
              serif: z.string().optional(),
              outline: z.string().optional(),
              display: z.string().optional(),
              tagline: z.string().optional(),
            })
            .optional(),
          // Filter chips on the All projects page, in this order. Each is a
          // tag ("Animation") or a label matching several tags
          // ({ label: "XR", tags: ["VR", "AR"] }). A chip no project
          // matches is not shown. Absent or empty → no filter row.
          projectFilters: z
            .array(z.union([z.string(), z.object({ label: z.string(), tags: z.array(z.string()).min(1) })]))
            .optional(),
        })
        .default({}),
    }),
});

const projects = defineCollection({
  loader: folder("projects"),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      summary: z.string().optional(), // one or two sentences; optional so a project can be just a title for now
      year: z.coerce.string().optional(), // "2026" or "2025–2026"
      role: z.string().optional(),
      status: z.string().optional(), // free text: "Published", "In progress"…
      team: z.string().optional(), // team name for a team project, e.g. "Journey" → "Team project: Team Journey"
      tags: z.array(z.string()).default([]),
      metrics: z.array(metric).default([]),
      links: z.array(link).default([]),
      cover: image().optional(), // relative path, e.g. ./my-project/cover.png
      coverAlt: z.string().optional(),
      // Wide image for the home page Featured slideshow (about 2:1). Falls back to `cover`.
      featureImage: image().optional(),
      featureImageAlt: z.string().optional(),
      featured: z.boolean().default(false),
      page: z.boolean().default(true), // false = list entry only, no detail page
      order: z.number().optional(), // lower comes first; unset = sorted by year
      draft: z.boolean().default(false), // true = visible in `npm run dev` only
      design,
    }),
});

const experience = defineCollection({
  loader: folder("experience"),
  schema: z.object({
    organization: z.string().min(1),
    role: z.string().min(1),
    start: yearMonth,
    end: yearMonth.optional(), // leave out for a current role
    location: z.string().optional(),
    kind: z.string().optional(), // "Internship", "Full-time", "Research"…
    summary: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    metrics: z.array(metric).default([]),
    links: z.array(link).default([]),
    order: z.number().optional(), // overrides the default newest-first order
    draft: z.boolean().default(false),
    design,
  }),
});

const education = defineCollection({
  loader: folder("education"),
  schema: z.object({
    institution: z.string().min(1),
    credential: z.string().min(1), // "B.Tech, Computer Science"
    start: yearMonth.optional(),
    end: yearMonth.optional(), // a future year is fine: expected graduation
    location: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    order: z.number().optional(),
    draft: z.boolean().default(false),
    design,
  }),
});

const skills = defineCollection({
  loader: folder("skills"),
  schema: z.object({
    group: z.string().min(1), // "Languages", "Machine learning"…
    items: z.array(z.string()).min(1),
    order: z.number().optional(),
    draft: z.boolean().default(false),
    design,
  }),
});

const publications = defineCollection({
  loader: folder("publications"),
  schema: z.object({
    title: z.string().min(1),
    authors: z.array(z.string()).default([]),
    venue: z.string().optional(),
    year: z.coerce.string().optional(),
    status: z.string().optional(), // "Published", "Under review"…
    links: z.array(link).default([]),
    order: z.number().optional(),
    draft: z.boolean().default(false),
    design,
  }),
});

const awards = defineCollection({
  loader: folder("awards"),
  schema: z.object({
    title: z.string().min(1),
    issuer: z.string().optional(),
    year: z.coerce.string().optional(),
    summary: z.string().optional(),
    links: z.array(link).default([]),
    order: z.number().optional(),
    draft: z.boolean().default(false),
    design,
  }),
});

export const collections = {
  profile,
  projects,
  experience,
  education,
  skills,
  publications,
  awards,
};
