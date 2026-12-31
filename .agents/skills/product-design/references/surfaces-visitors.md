# Visitors

Load when: `/visitors`, visitor pill, Leave your mark.

Canonical owner: `components/visitors-view.tsx`, `components/leave-mark-modal.tsx`, `lib/visitor-validate.ts`, `components/visitor-pill.tsx`, `app/api/visit/route.ts`

## What ships

Dashboard pill shows `You're the {n}{suffix} visitor` and links to `/visitors` (PR #32, #38). The number is the visitor's own kept number, not a page-load total.

The page has Leave your mark, a short canvas line, and a grid of saved sketches from Vercel Blob. The modal collects a drawing, name (5 words), and message (20 words).

`/visitors` is force-dynamic. List failure becomes an empty mark array.

## Counting rule

- Count one unique browser. The first numbered visit assigns the next integer and a signed httpOnly `bk_v` cookie for 400 days. Refresh, later pages, and return visits keep that number and do not increment.
- The pill POSTs `/api/visit` once per browser session and shows the number returned by the server.
- Known bots, crawlers, link-preview fetchers, empty user agents, and prefetch requests get the current total and no personal number.
- `/not-me` sets a long-lived owner cookie. That browser is never counted. The pill shows `Welcome back`.
- No fingerprinting and no IP storage. The cookie holds a random id and the assigned number.

## Privacy

The counter stores sequence files under `visitors/v2/` and a best-effort head total. It does not store IP addresses, user agents, or fingerprints. The old `visitors/count.json` page-load file is unused.

## Rules

- Keep the pill inside the intro card at 1440, 390, and 320, including large counts.
- Keep the reserved pill width at 183px, `text-3xs`, and the −5° tilt from PR #38. Loading, error, owner, and no-number states stay inside that width.
- Preserve name and message through validation errors.
- Sketch images are 512×512 with width and height.
- Do not add a visitor wall to `/cv`.

## Coverage gaps

- Empty mark list has no StatusCard.
- Helper line copy is shipped and unreviewed by this skill.
