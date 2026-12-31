# Exemplar: Creative Desk tiles fill edge to edge

PR: https://github.com/MOHAMEDBAKULY/bakuly2027/pull/22
Merged: 2026-12-21
Title: Fill Creative Desk image tiles edge to edge

This PR is the current Creative Desk chrome. Earlier carousel PRs are incomplete precedents without it.

## What shipped

Image tiles show only the artwork. Category labels, title pills, visible prev/next arrows, and the expand button left the tiles. Pager tiles show a small `1 / N` count at the bottom right. Click or tap opens the overlay. Overlays keep prev/next, swipe, keyboard arrows, Escape, and close. Single-image tiles stay plain images and still open a lightbox.

Fit choices recorded in the PR: Kitabu `object-cover` + `object-top`; posters, Loose Cut stage, Shufa Aliku, Merchandise, and Palpluss `object-cover` centred. Palpluss tile shows `1 / 2`; Grid/Final stays in the overlay.

Verification in the PR: typecheck, build, Chrome at 1440 and 390, Creative Desk interaction CLS 0, overlay controls 40px.

## Repeat

- Follow current tile chrome, not the #16/#21 caption row.
- Keep overlay controls even when the tile is image-only.
- Measure CLS on Creative Desk interaction.

## Avoid

- Restoring tile chrome because an older exemplar showed arrows.
- Changing fit from the #22 choices without Mohamed.

## Evidence limits

No human review comments. The PR body asked not to merge until Mohamed decided; it was merged the same day.
