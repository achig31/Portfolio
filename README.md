# Anoushka Chigullapalli: portfolio

Personal portfolio site built with [Astro](https://astro.build). All content
is Markdown in `src/content/`; see **[HOW_TO_EDIT.md](HOW_TO_EDIT.md)** to add,
change or remove projects, jobs and the rest.

## Run it locally

Needs Node.js 22.23.4 or newer (`node --version` to check).

```bash
npm install
npm run dev            # http://localhost:4321
npm run build          # static site in dist/
npm run check:content  # proves add/remove/draft still work
```

## Deploy

Host not chosen yet. GitHub Pages is ready to go: `.github/workflows/deploy.yml`
builds and publishes on every push to `main` once the repo is on GitHub (with
`package-lock.json` committed) and Settings → Pages → Source is set to
**GitHub Actions**. Pages needs a public repo on GitHub's free plan. For a
private repo, use Netlify, Vercel or Cloudflare Pages instead: build command
`npm run build`, output `dist`, env `SITE_URL` = final URL, Node 22.23.4+.

## How this was built

Two Claude Code sessions with the portfolio-builder skill: a content session
(schema, Markdown, build, deploy) and a design session (everything visual).
`PORTFOLIO_CONTRACT.md` is the agreement between them; `design/DESIGN.md`
records the design decisions. To redesign, start a new session and ask for a
redesign: content stays untouched.
