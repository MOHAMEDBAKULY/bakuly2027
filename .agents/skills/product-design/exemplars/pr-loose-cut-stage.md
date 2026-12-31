# Exemplar: Loose Cut stage tile

PR: https://github.com/MOHAMEDBAKULY/bakuly2027/pull/19
Merged: 2026-12-21
Title: Add Loose Cut stage visual to Creative Desk Square UI shot

## What shipped then

Replaced the Square UI shot placeholder with the Loose Cut curved LED stage visual (`THIS IS THE LOOSE CUT · Off Script`). Kept the tile article, media wrapper, and caption markup so the card and media box kept their size. Black backdrop, `object-contain`. Click or Enter opened a Kitabu-style lightbox. Escape, close, or backdrop returned focus to the tile. Asset `public/creative-desk/loose-cut-stage.webp`, 1600×1200, ~96 KB.

## What ships now

`components/loose-cut-shot.tsx` is a single-image tile. The image fills the square with `object-cover object-center` after PR #22. Overlay still uses `object-contain`, Close, Escape, backdrop, and focus return. No prev/next, because there is one image. Accessible name: `Open Loose Cut stage visual`. Overlay title: `Loose Cut · Stage visual`.

## Repeat

- Single-image Creative Desk tiles open a lightbox without inventing a carousel.
- Keep the square tile size.
- Return focus to the tile button.
- Use the real artwork filename and alt that describe the stage.

## Avoid

- Adding a `1 / 1` pager.
- Cropping the overlay so the curved LED wall is cut off. Overlay remains `object-contain`.
- Leaving dummy caption `Square UI shot (dummy)` on the filled tile. #22 removed tile titles.

## Evidence limits

No human review comments. Tile fit changed in #22; lightbox behavior is the part to repeat.
