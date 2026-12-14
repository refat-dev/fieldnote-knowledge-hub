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

## Photography

All photos are free images from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license) and served from the Unsplash CDN in WebP/AVIF with responsive `srcset` and lazy loading. They are listed in `src/lib/images.ts`; replace the ids there to use your own photos.

| Image | Photographer (Unsplash) | File |
|---|---|---|
| Green field with wind turbines on the horizon | [@zacwolff](https://unsplash.com/@zacwolff) | [image](https://images.unsplash.com/photo-1675116731363-c17d957f3444) |
| Glass containers filled with rice, corn and other staples | [@ellaolsson](https://unsplash.com/@ellaolsson) | [image](https://images.unsplash.com/photo-1543352632-5a4b24e4d2a6) |
| Green plant growing from a pile of coins | [@micheile](https://unsplash.com/@micheile) | [image](https://images.unsplash.com/photo-1579621970563-ebec7560ff3e) |
| Glass jar of coins with a small plant | [@towfiqu999999](https://unsplash.com/@towfiqu999999) | [image](https://images.unsplash.com/photo-1633158829875-e5316a358c6f) |
| Modern energy-efficient house | [@giorgiotrovato](https://unsplash.com/@giorgiotrovato) | [image](https://images.unsplash.com/photo-1583345237708-add35a664d77) |
| Installer fitting a solar panel on a roof | [@wmmead](https://unsplash.com/@wmmead) | [image](https://images.unsplash.com/photo-1624397640148-949b1732bb0a) |
| Bare timber loft space ready for insulation | [@herrherrmann](https://unsplash.com/@herrherrmann) | [image](https://images.unsplash.com/photo-1553969536-e9b839932f42) |
| Woman cycling to work on a city road | [@micheile](https://unsplash.com/@micheile) | [image](https://images.unsplash.com/photo-1584278140365-2ab8bff2be82) |
| Waterfall and forest seen through a train window | [@walking_abby](https://unsplash.com/@walking_abby) | [image](https://images.unsplash.com/photo-1603270504031-4344a08b28b6) |
| Close-up of a bicycle gear set being repaired | [@tecreate](https://unsplash.com/@tecreate) | [image](https://images.unsplash.com/photo-1562615193-cbeef074a501) |
| Seasonal fruit at a market stall | [@ja_ma](https://unsplash.com/@ja_ma) | [image](https://images.unsplash.com/photo-1488459716781-31db52582fe9) |
| Wind turbines on a green field | [@publicpowerorg](https://unsplash.com/@publicpowerorg) | [image](https://images.unsplash.com/photo-1508791290064-c27cc1ef7a9a) |
| Variety of fresh vegetables | [@chantalgarnier](https://unsplash.com/@chantalgarnier) | [image](https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c) |
| Bright, calm living room | [@fromitaly](https://unsplash.com/@fromitaly) | [image](https://images.unsplash.com/photo-1560185127-6ed189bf02f4) |
| Green countryside seen on a slow journey | [@alexanderbagno](https://unsplash.com/@alexanderbagno) | [image](https://images.unsplash.com/photo-1630654171150-759544aa60d5) |
| Green plant in a clear glass vase | [@micheile](https://unsplash.com/@micheile) | [image](https://images.unsplash.com/photo-1579621970795-87facc2f976d) |
