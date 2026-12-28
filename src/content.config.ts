import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per project in src/content/projects/.
// The front matter is the project's card and header; the body is its "About" text.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.enum(['game', 'writing', 'rpg', 'tool', 'other']).default('game'),
      tagline: z.string(),
      summary: z.string(),
      status: z.enum(['released', 'coming-soon', 'demo', 'in-development', 'prototype', 'paused']),
      statusNote: z.string().optional(),
      order: z.number().default(100),
      // Show this project in the big banner at the top of the home page (the first one marked wins).
      featured: z.boolean().default(false),
      // Give this project a section on the press kit page, /press/.
      presskit: z.boolean().default(true),
      updated: z.coerce.date(),
      // Which look the project page uses: src/styles/themes/<theme>.css
      theme: z.string(),
      cover: image(),
      coverAlt: z.string(),
      banner: image(),
      logo: image().optional(),
      links: z
        .array(z.object({ label: z.string(), url: z.string().url(), primary: z.boolean().default(false) }))
        .default([]),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      // preview: a short, silent clip that plays when someone hovers the project's card on the home page.
      // title: a caption, for a project with more than one trailer.
      trailer: z
        .object({ src: z.string(), poster: z.string(), preview: z.string().optional(), title: z.string().optional() })
        .optional(),
      // Any others, shown under the first.
      moreTrailers: z.array(z.object({ src: z.string(), poster: z.string(), title: z.string() })).default([]),
      // The same hover clip, for a project that doesn't have a trailer yet.
      preview: z.string().optional(),
      play: z
        .object({
          src: z.string(),
          width: z.number(),
          height: z.number(),
          note: z.string().optional(),
        })
        .optional(),
      steamAppId: z.number().optional(),
      screenshots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

// Devlog posts. `project` ties a post to a project page, so each page
// collects its own history.
const devlog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/devlog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.string(),
      project: reference('projects').optional(),
      // Optional picture for the top of the post and its thumbnail in lists.
      // Without one, lists show the project's cover instead.
      cover: image().optional(),
      coverAlt: z.string().default(''),
    }),
});

export const collections = { projects, devlog };
