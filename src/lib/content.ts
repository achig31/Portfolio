// ─────────────────────────────────────────────────────────────────────────
// CONTENT ACCESS: the only place that decides what is published and in what
// order. Components and pages read content through these helpers and never
// call getCollection() themselves, so drafts, sorting and the base path work
// the same way under every design.
// ─────────────────────────────────────────────────────────────────────────
import { getCollection, getEntry, type CollectionEntry } from "astro:content";

const SHOW_DRAFTS = import.meta.env.DEV;

const published = <T extends { data: { draft?: boolean } }>(e: T) =>
  SHOW_DRAFTS || !e.data.draft;

// "2024-05" → sortable number 202405; "2024" → 202400; missing → +Infinity
// (so a role with no end date counts as ongoing and sorts first).
const ym = (v?: string) => (v ? Number(v.replace("-", "").padEnd(6, "0")) : Infinity);

// Explicit `order` wins (lowest first); otherwise newest first.
function byOrderThen<T extends { data: { order?: number } }>(fallback: (a: T, b: T) => number) {
  return (a: T, b: T) => {
    const ao = a.data.order ?? Infinity;
    const bo = b.data.order ?? Infinity;
    return ao !== bo ? ao - bo : fallback(a, b);
  };
}

const yearOf = (y?: string) => Number((y ?? "").match(/\d{4}/g)?.pop() ?? 0);

export async function getProfile() {
  const entry = await getEntry("profile", "profile");
  if (!entry) throw new Error("Missing src/content/profile/profile.md");
  return entry;
}

export async function getProjects() {
  const all = (await getCollection("projects")).filter(published);
  return all.sort(
    byOrderThen<CollectionEntry<"projects">>(
      (a, b) =>
        Number(b.data.featured) - Number(a.data.featured) ||
        yearOf(b.data.year) - yearOf(a.data.year) ||
        a.data.title.localeCompare(b.data.title),
    ),
  );
}

/** Projects that get their own page at /projects/<id>/ */
export async function getProjectPages() {
  return (await getProjects()).filter((p) => p.data.page);
}

/**
 * Projects for the home page's Featured block (design session helper).
 * The featured ones, in the usual order; if none is marked featured, the
 * first project, so the block never shows an empty card.
 */
export async function getFeaturedProjects() {
  const all = await getProjects();
  const featured = all.filter((p) => p.data.featured);
  return featured.length ? featured : all.slice(0, 1);
}

export async function getExperience() {
  const all = (await getCollection("experience")).filter(published);
  return all.sort(
    byOrderThen<CollectionEntry<"experience">>(
      (a, b) => ym(b.data.end) - ym(a.data.end) || ym(b.data.start) - ym(a.data.start),
    ),
  );
}

export async function getEducation() {
  const all = (await getCollection("education")).filter(published);
  return all.sort(
    byOrderThen<CollectionEntry<"education">>((a, b) => ym(b.data.end) - ym(a.data.end)),
  );
}

export async function getSkills() {
  const all = (await getCollection("skills")).filter(published);
  return all.sort(
    byOrderThen<CollectionEntry<"skills">>((a, b) => a.data.group.localeCompare(b.data.group)),
  );
}

export async function getPublications() {
  const all = (await getCollection("publications")).filter(published);
  return all.sort(
    byOrderThen<CollectionEntry<"publications">>(
      (a, b) => yearOf(b.data.year) - yearOf(a.data.year),
    ),
  );
}

export async function getAwards() {
  const all = (await getCollection("awards")).filter(published);
  return all.sort(
    byOrderThen<CollectionEntry<"awards">>((a, b) => yearOf(b.data.year) - yearOf(a.data.year)),
  );
}

// Formatting --------------------------------------------------------------

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2024-05" → "May 2024", "2024" → "2024" */
export function formatYearMonth(v?: string) {
  if (!v) return "";
  const [y, m] = v.split("-");
  return m ? `${MONTHS[Number(m) - 1]} ${y}` : y;
}

/** "May 2024 – Jul 2024", "May 2024 – Present", "2023 – 2027" */
export function formatRange(start?: string, end?: string, ongoing = "Present") {
  if (!start && !end) return "";
  if (!start) return formatYearMonth(end);
  return `${formatYearMonth(start)} – ${end ? formatYearMonth(end) : ongoing}`;
}

// Links -------------------------------------------------------------------

/**
 * Prefix an internal path with the site's base path, so links keep working
 * when the site is served from a subfolder (user.github.io/<repo>/).
 * External URLs, mailto:, tel: and #anchors pass through unchanged.
 */
export function url(path = "/") {
  if (/^([a-z]+:|#|\/\/)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}

export const isExternal = (href: string) => /^https?:\/\//i.test(href);

export type Project = CollectionEntry<"projects">;
export type Job = CollectionEntry<"experience">;
export type School = CollectionEntry<"education">;
export type SkillGroup = CollectionEntry<"skills">;
export type Publication = CollectionEntry<"publications">;
export type Award = CollectionEntry<"awards">;
