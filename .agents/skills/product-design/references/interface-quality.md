# Interface quality

Load for implementation, material visual change, harden, or full review.

## Tokens

From `app/globals.css`:

- Spacing uses Tailwind's 4px scale. Bento gaps are 12px, 16px from `lg`.
- Type is limited to the theme sizes: 2xs 10, xs 11, sm 13, base 14, lg 16, xl 18, 3xl 24, 4xl 26.
- Color tokens: `canvas`, `card`, `inner`, `hover`, `hover-2`, `line`, `line-strong`, `fg`, `body`, `label`, `micro`.
- `micro` uses alpha `.47` for AA. Keep micro text off `hover-2`.
- Fonts: Inter and JetBrains Mono, latin subsets, `display: "swap"`. Do not change `font-display` or fallbacks.

Do not add a second spacing, type, or color scale.

## Layout shift

- Images and video carry explicit `width` and `height`.
- Creative Desk tiles use fixed heights: 124 / 140 / 156 px rows; feature and tall tiles 260 / 292 / 328 px. See `components/bento.tsx`.
- Counters and clocks use `tabular-nums`.
- Intro bio and CV summary reserve measured line counts (`.intro-bio`, `.cv-summary`).
- Offline banner is `position: fixed` and never enters document flow.
- In progress beep paints outside a 6px slot so the chip size stays put.

A Creative Desk media swap must keep a 0px size change at the checked widths.

## Skeletons, empty, error, offline

- Route skeletons live in `app/loading.tsx`, `app/cv/loading.tsx`, `app/work/[slug]/loading.tsx`, and `app/visitors/loading.tsx`. Bones match the real layout.
- `ShimmerImage` shows a bone until paint, then `Image unavailable` on failure unless `fallback="silent"`.
- Coming soon: `StatusCard` defaults to eyebrow `Coming soon` and title `Case study notes pending`. Empty study filter uses `Nothing in this group yet`.
- Error: `app/error.tsx` — `This page didn't load`, Try again, Dashboard.
- Not found: `app/not-found.tsx` — `Nothing here yet`.
- Offline: `OfflineBanner` — `You're offline — reconnecting when network returns`, Retry.

Skeletons must match the content they replace. A taller bone than the loaded card is a defect.

## Keyboard and focus

- Skip link: `Skip to content`.
- Real buttons and links. Visible focus rings. No click handlers on unlabeled `div`s.
- Life & Photos and Reading shelf: ArrowLeft / ArrowRight via `usePager`.
- Creative Desk carousels: tile ArrowLeft / ArrowRight; overlay ArrowLeft / ArrowRight, Escape, Tab trap, focus returns to the expand control.
- Single-image lightboxes (Loose Cut stage): Escape, close, backdrop; Tab stays on Close; focus returns to the tile.
- Leave your mark: modal with labeled fields. Preserve input through validation errors.

## Responsive

Check 1440, 1024, 768, 390, and 320 px. Use touch emulation and throttled 3G for visual or interactive work. Dock, visitor pill, CV rows, and poster grids must not overflow. Case Studies & Research discipline chips hide below `sm` (PR #9).

Tap targets: pager arrows are 40px below `lg` and 32px from `lg`. Overlay controls are 40px.

## Motion

- Energy Halo Blast is the view transition. Honor reduced motion.
- Pointer pager motion is animated; keyboard pager motion is instant (`components/pager.tsx`).
- Life & Photos autoslides every 2500ms and pauses on hover, focus, hidden tab, offscreen, or reduced motion.

## Performance

- Work, Playground, and Posters views are code-split and warmed on idle (`components/site-views.tsx`).
- Case study routes prefetch on idle (PR #12).
- Hero Hospital System image is priority. Other media is lazy or deferred.
- Keep initial JS small. Do not pull overlay or visitors modal code into the first Dashboard paint without cause.

## aiforui standing rules

Apply the repository `AGENTS.md` rules on every user-facing change: responsive and 3G polish, zero layout shift, real-sized skeletons, keyboard-only navigation, no agent slop, consistent tokens, explicit state machines, learning from recent bugs, minimal initial JS and LCP, subsetted fonts, verifiable changes, and simplification audits.

## Verification

A change is not done until it has been checked in a browser, `npm run build`, `npx tsc --noEmit`, and `npm run lint:design`. After the change, ask whether the same result could be simpler.
