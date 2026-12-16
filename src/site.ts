// Site-wide text. Edit freely.
export const SITE = {
  name: 'Thawrom',
  description: 'Games by Thawrom: raising sims, visual novels and quiet, strange stories.',
  intro:
    'I make story-driven games: raising sims, visual novels and small, quiet, strange things. This is where they all live, finished or not.',
  // The "Now" line on the home page. Change it whenever what you're working on changes.
  now: 'Getting Hero Maker ready for its Steam release in February 2027.',
  // Visitor stats (https://thawrom.goatcounter.com). Set to '' to turn them off.
  goatcounter: 'https://thawrom.goatcounter.com/count',
  // Steam links get ?utm_source=<this>, so Steamworks' UTM report shows visits and wishlists from the site.
  steamUtmSource: 'thawrom-site',
  // Shown on the press kit page and in the footer.
  email: 'thawromdev@gmail.com',
  links: [
    { label: 'itch.io', url: 'https://thawrom.itch.io' },
    { label: 'Steam', url: 'https://store.steampowered.com/app/5536770/Hero_Maker/' },
  ],
};

export const STATUS_LABEL: Record<string, string> = {
  released: 'Released',
  'coming-soon': 'Coming soon',
  demo: 'Demo out',
  'in-development': 'In development',
  prototype: 'Prototype',
  paused: 'Paused',
};

/** Project kinds that go in the home page's Tools section, and are "used" rather than "played". */
export const TOOL_KINDS = ['tool', 'rpg'];
export const isTool = (kind: string) => TOOL_KINDS.includes(kind);

/** Prefix a site path with the base path, so links work under /repo-name/ too. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
