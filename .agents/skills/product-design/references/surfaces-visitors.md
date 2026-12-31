# Visitors

Load when: `/visitors`, visitor pill, Leave your mark.

Canonical owner: `components/visitors-view.tsx`, `components/leave-mark-modal.tsx`, `lib/visitor-validate.ts`

## What ships

Dashboard pill shows `You're the {n}{suffix} visitor` and links to `/visitors` (PR #32).

The page has Leave your mark, a short canvas line, and a grid of saved sketches from Vercel Blob. The modal collects a drawing, name (5 words), and message (20 words).

`/visitors` is force-dynamic. List failure becomes an empty mark array.

## Rules

- Keep the pill inside the intro card at 1440, 390, and 320, including large counts.
- Preserve name and message through validation errors.
- Sketch images are 512×512 with width and height.
- Do not add a visitor wall to `/cv`.

## Coverage gaps

- Empty mark list has no StatusCard.
- Helper line copy is shipped and unreviewed by this skill.
