// @ts-check
import { defineConfig } from "astro/config";

// SITE_URL and BASE_PATH are set by the deploy workflow (see
// .github/workflows/deploy.yml). Locally they are unset, so the site is
// served from "/". A GitHub project site lives at user.github.io/<repo>/,
// which is why every internal link goes through url() in src/lib/content.ts
// instead of being written as a bare "/path".
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || "/",
  trailingSlash: "ignore",
});
