import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
// Fully static output: deploy the dist/ folder to any static host.
// PAGES_BASE (set by `npm run build:pages`) serves it under /<repo>/ on GitHub Pages.
const pages = process.env.PAGES_BASE;
export default defineConfig({
  site: pages ? "https://refat-dev.github.io" : process.env.SITE_URL || "http://localhost:4321",
  ...(pages && { base: pages }),
  integrations: [sitemap()],
  markdown: { shikiConfig: { theme: "github-light" } },
});
