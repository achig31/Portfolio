# Editing your portfolio

Everything on the site comes from Markdown files in `src/content/`. You never
need to touch the design code to change what the site says.

## Add something

```bash
npm run new project "My new project"
npm run new experience "Company name"
npm run new education "University name"
npm run new skills "Group name"
npm run new publications "Paper title"
npm run new awards "Award name"
```

Each command copies that folder's `_template.md` into a new file named after
the title (`My new project` → `src/content/projects/my-new-project.md`). Open
the file and fill it in. The comments in the template explain every field.

You can also just copy any existing file in the same folder and edit it.

## Edit something

Open its file in `src/content/` and change the text. The part between the two
`---` lines is the front matter (short fields); everything below it is the
body, written in ordinary Markdown.

## Remove something

Delete its file. To hide it without deleting, set `draft: true`; drafts show
up in `npm run dev` but not on the published site.

## Reorder

- **Projects** are listed featured first, then newest first. Set `order: 1`,
  `order: 2`… on the ones you want in a fixed position.
- **Experience and education** are newest first. `order:` overrides that too.
- **Sections**: edit `sections:` in `src/content/profile/profile.md`. `projects` is the Featured block on the home page (mark projects with `featured: true`); `contact` is the band at the foot of every page; the others appear on the About page in that order.
- **Home page headline lockup**: edit `design.hero` in `profile.md` (three words: serif, outlined, big condensed).
  Remove a name to hide that section.
- **Tag filters on All projects**: edit `design.projectFilters` in `profile.md` (the filter chips, in order). An entry is a tag (`"Animation"`) or a label that matches several tags (`{ label: "XR", tags: ["VR", "AR"] }`).
- **Image sizes in a write-up**: `<figure class="small">` or `"medium"` for a single image; `<div class="gallery cols-3 medium light">` for a row (`light` puts a cream panel behind dark images).
- **Videos in a write-up**: put the `.mp4` in `public/media/<project>/` and add `<figure class="medium"><video src="../../media/<project>/clip.mp4" autoplay muted loop playsinline aria-label="What it shows"></video></figure>` (use `controls` instead of `autoplay muted loop` for longer clips with sound).
- **No main image on a project page**: add `design: { mainImage: false }` to its frontmatter. The cover still shows on the project cards.

## Images

Put an image next to the Markdown file that uses it and point to it with a
relative path. For a project with several images, give it a folder:

```
src/content/projects/my-project/index.md
src/content/projects/my-project/cover.png     ← cover: ./cover.png
```

Images are resized and compressed automatically when the site is built. Your
profile photo goes next to `profile.md` (`photo: ./photo.jpg`). Files that
should be downloaded as-is, like a résumé PDF, go in `public/` and are linked
as `/resume.pdf`.

## Check your changes

```bash
npm run dev        # preview at http://localhost:4321, updates as you save
npm run build      # the same build the deploy runs
```

If a file has a mistake (a missing required field, a date in the wrong
format), the build stops and tells you which file and which field. Dates are
written `"2024"` or `"2024-05"`, in quotes.

## Publish

Push to `main`. The workflow in `.github/workflows/deploy.yml` rebuilds and
publishes the site. See `README.md` for first-time setup.
