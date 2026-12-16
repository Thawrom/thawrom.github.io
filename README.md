# thawrom-site

Thawrom's portfolio: every project in one place, with a devlog that follows them.
Built with [Astro](https://astro.build); published to GitHub Pages by `.github/workflows/deploy.yml`.

## Run it

```
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

## Change things

| To… | Edit |
|---|---|
| Change the intro, the "Now" line or the footer links | `src/site.ts` |
| Edit a project's text, links, facts or screenshots | `src/content/projects/<slug>.md` |
| Change a project page's look | `src/styles/themes/<theme>.css` |
| Change the whole site's look | `src/styles/global.css` |
| Write the About page | `src/pages/about.astro` |

### Add a project

1. Put its art in `src/assets/projects/<slug>/` (any size; the build resizes and converts it).
2. Copy one of the files in `src/content/projects/` to `<slug>.md` and fill it in.
   `status` is one of `released`, `coming-soon`, `demo`, `in-development`, `prototype`, `paused`;
   `order` sets its place on the home page.
3. For its own look, add `src/styles/themes/<name>.css` (copy an existing one), set `theme: <name>`,
   and import the file at the top of `src/pages/projects/[slug].astro`.
4. Optional: a trailer in `public/media/` (`trailer:`), or a web build in `public/play/<slug>/` (`play:`).

### Write a devlog post

Add `src/content/devlog/YYYY-MM-DD-title.md`:

```md
---
title: The demo is out
date: 2026-12-18
summary: One line for the list and the RSS feed.
project: hero-maker   # optional: shows the post on that project's page too
---

The post, in Markdown. Link to other pages with relative links, e.g. ../../projects/hero-maker/
```

## Limits to keep in mind (GitHub Pages)

- No file over 100 MB; keep the whole site under about 1 GB. Big trailers belong on YouTube.
- Web builds that need special headers (Godot 4 threaded exports, compressed Unity builds)
  won't run as-is; export them single-threaded / uncompressed, or move the site to Cloudflare Pages.
