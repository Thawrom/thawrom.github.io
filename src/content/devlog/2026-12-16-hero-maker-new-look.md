---
title: "Hero Maker: less web app, more fantasy"
date: 2026-12-16
summary: Every screen got a pixel-art makeover, and a few small effects for the moments that matter.
project: hero-maker
cover: ../../assets/devlog/hero-maker-new-look.webp
coverAlt: The Hero Maker planner in its new look, with wooden frames, slate cards and ribbon tabs.
---

There was something about Hero Maker that I had been meaning to change for a while. The game itself
was fine, but whenever I looked at a screenshot, it looked like a website.
Rounded buttons, flat color panels, thin borders, pill-shaped tabs. Nothing
was wrong with any of it, and with my many hours of constantly testing I was often blind to it. But it was undeniable that at first glance it still had web app vibes.

So today I went through every screen and took out as much of that as I could.

<figure>
<video src="../../media/devlog/hero-maker-new-look/title.mp4" aria-label="The title screen, before and after" muted loop playsinline preload="metadata"></video>
<figcaption>The title screen, before and after</figcaption>
</figure>

## Wood, stone and brass

Instead of flat panels, the screens are now built from a small pixel-art
tileset: dark wood for the background, slate for the cards, carved frames
around the portraits and brass plates for the important buttons. The tabs at
the top of the planner are cloth ribbons now, and the one you're on hangs a
little lower than the others, in gold. Corners are square, and the edges come
from the art instead of from a border radius.

<figure>
<video src="../../media/devlog/hero-maker-new-look/schedule.mp4" aria-label="The planner, before and after" muted loop playsinline preload="metadata"></video>
<figcaption>The planner, before and after</figcaption>
</figure>

I kept the layout of each screen as it was, so if you played the demo,
everything is still where you left it. It just looks like it belongs in the
same game as the art now (hopefully).

<figure>
<video src="../../media/devlog/hero-maker-new-look/select.mp4" aria-label="Choosing a student" muted loop playsinline preload="metadata"></video>
<figcaption>Choosing a student</figcaption>
</figure>

The mouse cursor is a little gauntlet too, everywhere in the game.

## Story screens

Quests and quiet moments used to show the text in a box floating over the
picture, with a lot of empty space around it. The text now sits on a
parchment page next to the picture and starts at the top, like a book.

<figure>
<video src="../../media/devlog/hero-maker-new-look/quiet.mp4" aria-label="A quiet moment" muted loop playsinline preload="metadata"></video>
<figcaption>A quiet moment</figcaption>
</figure>

<figure>
<video src="../../media/devlog/hero-maker-new-look/quest.mp4" aria-label="A quest" muted loop playsinline preload="metadata"></video>
<figcaption>A quest</figcaption>
</figure>

Weekends, the mid-month events, the month report, graduation day and the
letters all got the same treatment.

<figure>
<video src="../../media/devlog/hero-maker-new-look/weekend_event.mp4" aria-label="A weekend visit" muted loop playsinline preload="metadata"></video>
<figcaption>A weekend visit</figcaption>
</figure>

<figure>
<video src="../../media/devlog/hero-maker-new-look/summary_report.mp4" aria-label="The month report" muted loop playsinline preload="metadata"></video>
<figcaption>The month report</figcaption>
</figure>

<figure>
<video src="../../media/devlog/hero-maker-new-look/outcome.mp4" aria-label="Graduation day" muted loop playsinline preload="metadata"></video>
<figcaption>Graduation day</figcaption>
</figure>

## Little effects

The other half of the problem was that the screens were very still. Things
changed, a stat went up or a student liked you a bit more, and the screen
just swapped one number for another.

I added a few small pixel effects for the moments that matter:

- a spark when a lesson goes especially well
- a burst over the new ranks on the month report
- coins when you earn gold
- hearts when a student trusts you more, and a cracked one when you fall out
- a flash when you claim a perk
- on graduation day, something that suits the ending: confetti for the heroes,
  something darker for the others
- the wax seal breaking when you open a letter

<figure>
<video src="../../media/devlog/hero-maker-new-look/effects.mp4" aria-label="The effects, in the game" muted loop playsinline preload="metadata"></video>
<figcaption>The effects, in the game</figcaption>
</figure>

They're short and they stay out of the way, and there's a setting to turn them
off. If your system asks for reduced motion, they start off.

The effects are built on [pixelfx](https://github.com/patch-gg/pixelfx), an open-source
(MIT) library of pixel-art effects, and it's in the credits.

## Also today

- The locked prestige endings in the Compendium now show a lock until you have
  the perk they need.
- Lyra's quest shows every choice now, including the ones you
  can't take yet, so you can tell there were other ways through.
- Magister Orr's quest was rewritten to make the necromancy much clearer.
- New pictures for several quests, Ser Adric's examination and the Last
  Adventure among them.
- The Last Adventure no longer comes out of nowhere. The letter arrives first
  and waits on the mantelpiece, and you open it when you're ready.
- Lady Veyran's ball now has the same music as Wren's.
- A handful of fixes, and the game is on version 0.9 now.

None of this is in the public demo yet. It'll be in the full game, and I'd
love to hear what you think of the new look in the meantime.
