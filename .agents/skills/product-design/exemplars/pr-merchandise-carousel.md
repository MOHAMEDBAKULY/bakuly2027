# Exemplar: Merchandise carousel

PR: https://github.com/MOHAMEDBAKULY/bakuly2027/pull/21
Merged: 2026-12-21
Title: Add 11 merchandise mockups to Creative Desk Merchandise tile

## What shipped then

Eleven mockups: Loose Cut, PyCon Africa 26, Flare, Veridian Axis. Carousel with prev/next, `1 / 11`, click-to-expand lightbox, arrows, Escape, focus trap and return, scroll lock. Each mockup `object-contain` on a backdrop matched to its own background. Only slide 1 loaded initially. PR body recorded 0px size deltas: card 292×156 at 1440, 173×124 at 390, 138×124 at 320. WebP ~614 KB from ~92 MB of PNG.

## What ships now

`components/merchandise-shot.tsx` still lists the 11 pieces and per-piece `bg`. Tile uses `object-cover object-center` after PR #22. Count sits on the tile. Overlay keeps contain, prev/next, `1 / 11`, swipe, and keyboard.

## Repeat

- Keep the square Merchandise tile size.
- Match each mockup backdrop.
- Load the first slide first; load neighbours as the visitor moves.
- Convert heavy PNG mockups to WebP.
- Measure 0px tile change at 1440, 390, and 320, and now also 1024 and 768.

## Avoid

- One shared backdrop that fights a mockup's own background.
- Loading all 11 full images on first Work paint.
- Putting merchandise controls back on the tile caption row without Mohamed asking.

## Evidence limits

No human review comments on the PR. Current fit is #22, not the original `object-contain` tile.
