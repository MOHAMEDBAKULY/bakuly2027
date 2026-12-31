# Exemplar: Kitabu carousel in Creative Desk

PR: https://github.com/MOHAMEDBAKULY/bakuly2027/pull/16
Merged: 2026-12-21
Title: Add Kitabu Project screens to Creative Desk featured UI shot

## What shipped then

Replaced the Featured UI Shot 1 placeholder with 13 Kitabu Project screens. Duplicate Quiz Results upload used once. Screens used `object-contain` on `#101010`. Caption row held prev/next, `1 / 13`, and expand. Lightbox: ArrowLeft, ArrowRight, Escape, focus trap, focus return. No auto-play. Card kept its outer size. Images 1600px WebP.

## What ships now

`components/kitabu-shot.tsx` still has 13 screens, wrap-around index, lazy first slide, overlay lightbox, and `1 / 13` via `TileCount`. After PR #22 the tile fills edge to edge with `object-cover object-top`. Caption-row arrows are gone. Overlay still has prev/next, counter, Escape, and focus return.

## Repeat

- Replace a dummy Creative Desk tile with real WebP screens in product-flow order.
- Keep the feature tile size.
- Give every image width and height.
- Lightbox keyboard, focus trap, and focus return.
- Do not auto-play the Kitabu set.
- Keep Kitabu off `/cv`.

## Avoid

- Cropping product UI so labels disappear, unless a later accepted PR changes the fit. #22 later chose `object-cover object-top` for the tile; the overlay still uses `object-contain`.
- Adding Kitabu to the CV because it appears on Creative Desk.
- Treating the #16 caption row as the current tile chrome.

## Evidence limits

The PR has no human review comments. The only issue comment is the Vercel deployment bot.
