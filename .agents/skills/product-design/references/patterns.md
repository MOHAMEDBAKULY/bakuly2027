# Patterns

Real interaction patterns on Bakuly2027. Follow current `main`, not a superseded PR.

## Caption-row prev/next with a count

Life & Photos (`components/photo-slider.tsx`) keeps the title and prev/next arrows in the caption row. The live region announces `Photo {n} of {count}: {tag}`. Reading shelf uses the same pager with dots instead of arrows.

Creative Desk pager tiles used this caption-row pattern in PRs #16, #18, and #21. PR #22 removed visible prev/next, titles, and expand buttons from those tiles. Current Creative Desk tiles show artwork only, plus `TileCount` as `1 / N`.

Do not put caption-row arrows back on Creative Desk tiles unless Mohamed asks.

## Full-screen keyboard lightbox

Creative Desk overlays (`kitabu-shot.tsx`, `merchandise-shot.tsx`, `flare-shot.tsx`, `veridian-shot.tsx`, `historical-posters.tsx`, `palpluss-sketch.tsx`, `desk-still.tsx`, `loose-cut-shot.tsx`, `loose-cut-flatlay.tsx`):

- Click or tap the tile image to open.
- Overlay shows title, Close, and the image `object-contain`.
- Multi-image overlays add prev/next, `1 / N`, swipe, ArrowLeft, ArrowRight.
- Escape, Close, or backdrop click closes.
- Body scroll locks while open.
- Tab is trapped. Focus returns to the tile control.
- Single-image overlays have no prev/next.

Life & Photos does not use this lightbox.

## Fixed-size bento tiles

`components/bento.tsx` sets explicit tile heights. Image tiles use `mediaCard` and fill the card. PR evidence recorded 0px deltas, for example Merchandise card 292×156 at 1440, 173×124 at 390, 138×124 at 320 in #21.

When swapping media, keep the article, span, and height classes.

## WebP with explicit width and height

Portfolio rasters under `public/` are WebP. Components pass the asset's pixel `width` and `height` into `ShimmerImage` or `<img>`. `lint:design` checks those props.

## Other shipped patterns

- Dock pills with Energy Halo Blast.
- Editorial study: 740px column, TOC, scroll rail, Next project (`EditorialStudy`, `CaseStudyChrome`).
- Study filter chips: All / Case Studies / Research.
- Poster grid: shared 3:4 `POSTER_FRAME` for non-PyCon posters; PyCon Africa group at the bottom at its own size (PR #29). Campaigns are mixed so the same campaign is not adjacent (PR #28).
- In progress chip: light green, 6px beeping dot, reduced motion still (PR #26).
- Contact: email, CV, X, LinkedIn. Instagram and GitHub icons were removed from the dashboard row (PR #33).
