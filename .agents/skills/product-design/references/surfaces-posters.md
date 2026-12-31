# Posters

Load when: `/#posters`, poster grid, campaign mix, PyCon group.

Canonical owner: `components/posters-view.tsx`, `lib/posters.ts`

## What ships

Playground-space view. Main grid uses one 3:4 frame (`POSTER_FRAME` 768×1024). PyCon Africa posters follow in their own group at native size (PR #29). Tags sit in each artwork's empty space. Catalog is mixed so the same campaign is not adjacent at 1, 2, or 3 columns (PR #28).

Dock in this space: Posters, Playground, Home. The group stays centered (PR #30).

## Rules

- New posters need WebP, width, height, alt, title, tagClass, and campaign.
- Do not group a campaign together for convenience.
- Do not put PyCon posters back into the uniform 3:4 main grid.

## Coverage gaps

- Poster click does not open a lightbox on this view. Adding one is a material decision for Mohamed.
