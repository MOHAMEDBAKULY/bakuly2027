# Resilience

Load for overflow, missing media, network failure, empty collections, print, and constrained width.

## Reachable states on this site

| State | Where it ships |
| ---- | ---- |
| Loading | Route `loading.tsx` files; `ShimmerImage` bone; visitor pill bone |
| Image failed | `Image unavailable` from `ShimmerImage` |
| Coming soon | `StatusCard` on unfinished `/work/[slug]` sections |
| Empty filter | `Nothing in this group yet` |
| Empty visitors | `/visitors` still shows Leave your mark and the canvas line; the mark grid renders only when marks exist |
| Error | `app/error.tsx` |
| Not found | `app/not-found.tsx` |
| Offline | `OfflineBanner` |
| Weather fallback | Work stopwatch/weather widgets use `WEATHER_FALLBACK` |
| Print | `/cv` print styles; dock, footer, and Print button are `no-print` |

Do not invent permission, billing, or destructive-account states. This portfolio does not have those flows.

## Network

- Visitor count fetch failure shows `Visitors` on the pill.
- `/visitors` treats a Blob list failure as an empty mark list (`app/visitors/page.tsx`).
- Offline banner is fixed, with Retry reloading the page.

## Media

- Prefer `ShimmerImage` for in-page media.
- Overlay `<img>` tags still need `width` and `height`.
- Visitor sketches use 512×512 `img` dimensions.
- Failed decorative logos may use `fallback="silent"`.

## Overflow and long content

- Names, emails, and CV lines use `break-anywhere` or truncate with a reserved row height.
- Visitor pill must fit counts such as 80,000 without overflowing the intro card (PR #32). At 320 the pill may sit on the next line inside the card.
- Creative Desk wish lines use `whitespace-nowrap`. Do not add longer lines without checking 320 px.
- Poster tags truncate inside the artwork.

## Print

`/cv` is the print surface. Keep print spacing tight (PR #13). Do not add Kitabu or Space Ya Tech to that page.

## What to test

Long study titles, 320 px width, missing image, offline, empty research filter, visitors with zero marks, and `/cv` print preview.
