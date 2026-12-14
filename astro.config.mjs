import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
// Fully static output: deploy the dist/ folder to any static host (Netlify, Vercel, GitHub Pages, S3).
export default defineConfig({ site: process.env.SITE_URL || "http://localhost:4321", integrations: [sitemap()], markdown: { shikiConfig: { theme: "github-light" } } });
