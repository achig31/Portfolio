// Create a new content entry from a collection's _template.md.
//
//   npm run new project "My new project"     → src/content/projects/my-new-project.md
//   npm run new experience "Acme Corp"       → src/content/experience/acme-corp.md
//   npm run new skills "Cloud"               → src/content/skills/cloud.md
//
// Then open the new file and fill it in. To remove an entry, delete its file.
import { existsSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const ALIASES = {
  project: "projects", projects: "projects",
  job: "experience", work: "experience", experience: "experience",
  school: "education", education: "education",
  skill: "skills", skills: "skills",
  paper: "publications", publication: "publications", publications: "publications",
  award: "awards", awards: "awards",
};

const [kind, ...titleParts] = process.argv.slice(2);
const title = titleParts.join(" ").trim();
const root = join(process.cwd(), "src", "content");

// Folders added later (by you or the content session) work too, as long as
// they have a _template.md.
const folders = readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(join(root, d.name, "_template.md")))
  .map((d) => d.name);
const collection = ALIASES[kind?.toLowerCase()] ?? (folders.includes(kind) ? kind : undefined);

if (!collection || !title) {
  console.error('Usage: npm run new <collection> "<title>"');
  console.error(`Collections: ${folders.join(", ")}`);
  process.exit(1);
}

const slug = title
  .normalize("NFKD").replace(/[̀-ͯ]/g, "")
  .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const target = join(root, collection, `${slug}.md`);
if (existsSync(target)) {
  console.error(`Already exists: ${target}`);
  process.exit(1);
}

// Put the title into the template's first identifying field and drop the
// template's instruction comments at the top.
const template = readFileSync(join(root, collection, "_template.md"), "utf8");
const filled = template
  .replace(/^---\n(?:#.*\n)+/, "---\n")
  .replace(/^(title|organization|institution|group):\s*".*?"/m, `$1: ${JSON.stringify(title)}`);
writeFileSync(target, filled);
console.log(`Created ${target}`);
