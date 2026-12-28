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
| Change the intro, the "Now" line, the contact email or the footer links | `src/site.ts` |
| Choose which project gets the big banner on the home page | `featured: true` in that project's `.md` |
| Leave a project out of the press kit | `presskit: false` in that project's `.md` |
| Edit a project's text, links, facts or screenshots | `src/content/projects/<slug>.md` |
| Change a project page's look | `src/styles/themes/<theme>.css` |
| Change the whole site's look | `src/styles/global.css` |
| Write the About page | `src/pages/about.astro` |

### Add a project

1. Put its art in `src/assets/projects/<slug>/` (any size; the build resizes and converts it).
2. Copy one of the files in `src/content/projects/` to `<slug>.md` and fill it in.
   `status` is one of `released`, `coming-soon`, `demo`, `in-development`, `prototype`, `paused`;
   `order` sets its place on the home page. `kind: tool` (or `rpg`) puts it under Tools instead of
   Projects, and its web build gets "Use it here" wording instead of "Play".
3. For its own look, add `src/styles/themes/<name>.css` (copy an existing one), set `theme: <name>`,
   and import the file at the top of `src/pages/projects/[slug].astro`.
4. Optional: a trailer in `public/media/` (`trailer:`, and any others under `moreTrailers:`, each with a `title:`), or a web build in `public/play/<slug>/` (`play:`).
   A web build also puts a "Play it here" button on the project's home page card.
5. Optional: a short, silent clip that plays when someone hovers the card on the home page
   (`preview:` under `trailer:`, or on its own if there's no trailer yet). Cut one from the trailer with ffmpeg, e.g. 14 seconds from 1:02:
   ```
   ffmpeg -ss 62 -t 14 -i public/media/<slug>-trailer.mp4 -an -vf "scale=720:-2,fps=24" -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart public/media/<slug>-preview.mp4
   ```

### Press kit

`/press/` is built from the project files: each project's facts, description, logo, cover, banner and
screenshots, its trailer, and a zip of everything in `src/assets/projects/<slug>/`. Nothing to maintain
separately; just keep the project files current.

### Write a devlog post

Add `src/content/devlog/YYYY-MM-DD-title.md`:

```md
---
title: The demo is out
date: 2026-12-18
summary: One line for the list and the RSS feed.
project: hero-maker   # optional: shows the post on that project's page too, and tags it
cover: ../../assets/devlog/demo-out.png   # optional: picture at the top and in lists
coverAlt: The demo's title screen
---

The post, in Markdown. Link to other pages with relative links, e.g. ../../projects/hero-maker/

![Pictures go in src/assets/devlog/](../../assets/devlog/new-planner.png)
```

The file name becomes the post's address (`/devlog/2026-12-18-demo-out/`); `date` sets the order.
Posts without a `cover` show their project's cover in lists. Push to `main` and the site rebuilds.

## Visitor stats

Stats are at https://thawrom.goatcounter.com (cookie-free, so no consent banner). Only the published
site counts; `npm run dev` and `npm run preview` don't. Besides page views it records these events:

| Event | When |
|---|---|
| `link: <address>` | Someone follows a link off the site (Steam, itch.io…) |
| `email` | Someone clicks the email link |
| `download: <file>` | A press kit zip or trailer is downloaded |
| `play-badge: <slug>` / `play: <slug>` | The "Play it here" badge is clicked / a browser game is started |

Steam links also get `?utm_source=thawrom-site&utm_content=<page>` added, so Steamworks
(its UTM Analytics report) shows the visits and wishlists the site brings in.
Both are set in `src/site.ts`.

## Limits to keep in mind (GitHub Pages)

- No file over 100 MB; keep the whole site under about 1 GB. Big trailers belong on YouTube.
- Web builds that need special headers (Godot 4 threaded exports, compressed Unity builds)
  won't run as-is; export them single-threaded / uncompressed, or move the site to Cloudflare Pages.
