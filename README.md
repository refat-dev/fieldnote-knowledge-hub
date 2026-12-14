# Fieldnote — Information Website 

> **Live demo:** https://refat-dev.github.io/fieldnote-knowledge-hub/  
> **Repository:** https://github.com/refat-dev/fieldnote-knowledge-hub

## GitHub Pages deployment

The live demo is a static build published from the `gh-pages` branch:

```bash
npm install
npm run build:pages   # static build for https://refat-dev.github.io/fieldnote-knowledge-hub/
```

`build:pages` builds the site under the `/fieldnote-knowledge-hub/` base path and runs `scripts/gh-pages.mjs`, which prefixes the base path and adds `scripts/gh-shim.js`.


A content-first knowledge hub of practical guides to sustainable living. It is built for fast, comfortable reading and clear information architecture.

## Information architecture
```
Home ─┬─ Featured guides
      ├─ Topics (5) ── /topics/[topic] ── guides
      ├─ All guides (/guides) — filter by topic + level, sort, URL-synced
      ├─ Guide (/guides/[slug]) — ToC, progress, related, prev/next
      ├─ Search (/search?q=) — full-text, topic facet, highlighted matches
      └─ About & methodology, 404
```
Content lives in `src/content/guides/*.md`. The frontmatter is validated by a Zod schema (`src/content/config.ts`), so adding a guide only means adding a Markdown file.

## Features
- **Instant search**: a ⌘K / Ctrl+K / `/` command palette with keyboard navigation, plus a full search page. Both use **Fuse.js** over a JSON index generated at build time (`/search-index.json`)
- **Reading experience**: Newsreader serif at 1.18 rem / 1.75 line height, sticky table of contents with **scroll-spy**, **reading-progress bar**, copy-link button, anchor offsets for the sticky header
- **Related content** (same topic first) and **previous/next** navigation
- **SEO**: static HTML, canonical URLs, Article JSON-LD, sitemap, robots.txt
- **Motion**: Astro View Transitions between pages, gentle GSAP reveals, card art that shifts on hover, animated palette. Reduced motion respected

## Stack
Astro 4 (fully static) · Markdown content collections · Fuse.js · GSAP + ScrollTrigger · self-hosted Newsreader + Inter. No backend, because none is needed.

## Run
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/ (static)
npm run preview
```
Deploy `dist/` to Netlify, Vercel, Cloudflare Pages or GitHub Pages. Set `SITE_URL` for correct canonical and sitemap URLs.
