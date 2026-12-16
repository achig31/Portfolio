// Content smoke test: proves the Markdown workflow still works under the
// current design. Run it after any change to the content schema, the
// components or the pages:   npm run check:content
//
// It checks, for every collection:
//   1. a file with a missing required field fails the build, naming the file;
//   2. adding a file makes the entry appear on the built site;
//   3. a draft entry does NOT appear on the built site;
//   4. deleting the file makes the entry disappear again.
// Temporary files are always removed, even if a check fails.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

const ROOT = process.cwd();
const CONTENT = join(ROOT, "src", "content");
const DIST = join(ROOT, "dist");
const MARK = "Smoketest Qx7";
const DRAFT_MARK = "Smoketest Draft Qx7";
const FILE = "zz-smoke-test.md";
const DRAFT_FILE = "zz-smoke-draft.md";
const BROKEN_FILE = "zz-smoke-broken.md";

// Minimal valid front matter for each collection. When you add a collection
// to src/content.config.ts, add a line here too (only its required fields).
// Folders without a line are reported as NOT COVERED.
const SAMPLES = {
  projects: (t) => `title: "${t}"\nsummary: "${t} summary"`,
  experience: (t) => `organization: "${t}"\nrole: "Tester"\nstart: "2020-01"`,
  education: (t) => `institution: "${t}"\ncredential: "Test credential"`,
  skills: (t) => `group: "${t}"\nitems: ["${t} item"]`,
  publications: (t) => `title: "${t}"`,
  awards: (t) => `title: "${t}"`,
};

const profileSrc = readFileSync(join(CONTENT, "profile", "profile.md"), "utf8");
const profile = parse(profileSrc.split(/^---$/m)[1]) ?? {};
const enabled = new Set(
  profile.sections ?? ["about", "projects", "experience", "education", "skills", "contact"],
);

const created = [];
const write = (collection, name, body) => {
  const p = join(CONTENT, collection, name);
  writeFileSync(p, `---\n${body}\n---\n`);
  created.push(p);
};
const cleanup = () => {
  for (const p of created.splice(0)) if (existsSync(p)) rmSync(p);
};

const build = () => {
  const r = spawnSync("npm", ["run", "build"], { cwd: ROOT, shell: true, encoding: "utf8" });
  return { ok: r.status === 0, out: `${r.stdout}\n${r.stderr}` };
};
const html = () => {
  const out = [];
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name.endsWith(".html")) out.push(readFileSync(p, "utf8"));
    }
  };
  if (existsSync(DIST)) walk(DIST);
  return out.join("\n");
};

const results = [];
const check = (name, pass, detail = "") => {
  results.push({ name, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

const collections = Object.keys(SAMPLES).filter((c) => existsSync(join(CONTENT, c)));
for (const d of readdirSync(CONTENT, { withFileTypes: true })) {
  if (d.isDirectory() && d.name !== "profile" && !SAMPLES[d.name]) {
    check(`collection "${d.name}" has a sample in content-smoke-test.mjs`, false, "add it to SAMPLES");
  }
}

try {
  // 1. Schema errors stop the build and name the file.
  write("projects", BROKEN_FILE, `summary: "no title here"`);
  const broken = build();
  check(
    "a project missing `title` fails the build and names the file",
    !broken.ok && broken.out.includes("zz-smoke-broken"),
    broken.ok ? "build succeeded" : "",
  );
  cleanup();

  // 2 + 3. New entries appear; drafts don't.
  for (const c of collections) {
    write(c, FILE, SAMPLES[c](`${MARK} ${c}`));
    write(c, DRAFT_FILE, `${SAMPLES[c](`${DRAFT_MARK} ${c}`)}\ndraft: true`);
  }
  const added = build();
  check("site builds with a new entry in every collection", added.ok, added.ok ? "" : added.out.slice(-1500));
  if (added.ok) {
    const site = html();
    for (const c of collections) {
      if (!enabled.has(c)) {
        console.log(`SKIP  ${c}: section not listed in profile.md \`sections\``);
        continue;
      }
      check(`new ${c} entry appears on the site`, site.includes(`${MARK} ${c}`));
      check(`draft ${c} entry is hidden`, !site.includes(`${DRAFT_MARK} ${c}`));
    }
    if (enabled.has("projects")) {
      check(
        "new project gets its own page at /projects/zz-smoke-test/",
        existsSync(join(DIST, "projects", "zz-smoke-test", "index.html")),
      );
    }
  }
  cleanup();

  // 4. Deleting the files removes the entries.
  const removed = build();
  check("site builds after removing the entries", removed.ok, removed.ok ? "" : removed.out.slice(-1500));
  if (removed.ok) check("removed entries are gone from the site", !html().includes(MARK));
} finally {
  cleanup();
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
