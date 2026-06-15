# Personal Blog

A fast, modern personal blog built with [Astro](https://astro.build). Posts are
written in Markdown, and the site builds to a fully static bundle that can be
hosted anywhere (nginx/Apache on a VM, Netlify, Vercel, GitHub Pages, …).

## Tech

- **Astro 5** with the Content Layer API (type-safe Markdown collections)
- **TypeScript** (strict)
- Zero client-side JavaScript by default — just HTML + CSS
- Built-in **RSS feed** (`/rss.xml`) and **sitemap**
- Light/dark theme via `prefers-color-scheme`

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:4321
npm run build    # build the static site into ./dist
npm run preview  # preview the production build locally
```

## Writing a post

Add a Markdown file to `src/content/blog/`:

```markdown
---
title: 'My new post'
description: 'A one-line summary for listings and SEO.'
pubDate: 2026-06-15
tags: ['example']
draft: false
---

Your content here…
```

Set `draft: true` to keep a post out of the build until it's ready.

## Project structure

```
src/
├── components/      Reusable .astro components (head, header, footer, date)
├── content/blog/    Your Markdown posts
├── layouts/         Page + blog-post layouts
├── pages/           Routes (/, /blog, /blog/[slug], /about, /rss.xml)
├── styles/          Global CSS (design tokens, light/dark)
├── consts.ts        Site title, description, nav links
└── content.config.ts  Content collection schema
```

## Configuration

Before deploying, update:

- `astro.config.mjs` → set `site` to your real domain (used for canonical
  URLs, sitemap and RSS).
- `src/consts.ts` → site title, description, author and nav links.

## Deploying

`npm run build` produces a static site in `dist/`. Copy that to your web
server's root (e.g. `/usr/share/nginx/html` or `/var/www/html`) or connect the
repo to a static host.

---

Built with Astro. 🚀
