# Creative Desk

Load when: Work band 03, bento tiles, Kitabu, Merchandise, Loose Cut, Palpluss, FLARE, Veridian, posters slot, Goals, wish card, Currently building.

Canonical owner: `components/bento.tsx`

## What ships

Fixed-height dense grid. Image tiles show artwork edge to edge (PR #22). Pager tiles show `TileCount`. Click opens the lightbox.

Current media tiles include Kitabu Project, Kabaka / Menelik posters, Palpluss sketch, Merchandise, Loose Cut stage, FLARE, Palpluss campaign poster, Loose Cut · Shufa Aliku, Veridian Axis, Loose Cut outdoor posters, Avocado, Pineapple.

Widgets: Goals, What excites me / Wish I'd designed, Currently building Audread with In progress.

## Rules

- Keep tile size. 0px delta.
- Do not restore tile captions, category pills, or caption-row arrows unless Mohamed asks.
- Overlay keeps prev/next, swipe, arrows, Escape, focus return.
- Kitabu stays on Creative Desk and off `/cv`.
- Wish card copy is the three confirmed lines from PR #24.
- Goals are the six shipped lines. Do not invent new goals.
- FLARE tile is 16:9 so slides stay uncropped (PR #23).

## Coverage gaps

- `mediaCards` still lists dummy titles that the render path no longer uses for filled tiles. Cleaning that list is a code question, not a visual change, and still needs care.
