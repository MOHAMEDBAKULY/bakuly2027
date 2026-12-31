# Surfaces

Load the matching surface file after resolving mode.

| Surface | Route / hash | File | Canonical owner |
| ---- | ---- | ---- | ---- |
| Dashboard | `/` | `references/surfaces-dashboard.md` | `components/intro.tsx`, `lib/content.ts` |
| Work | `/#work` | `references/surfaces-work.md` | `components/work-view.tsx` |
| Creative Desk | `/#work` band `03` | `references/surfaces-creative-desk.md` | `components/bento.tsx` |
| Posters | `/#posters` | `references/surfaces-posters.md` | `components/posters-view.tsx`, `lib/posters.ts` |
| Playground | `/#playground` | `references/surfaces-playground.md` | `components/playground-view.tsx` |
| Case study | `/work/[slug]` | `references/surfaces-case-study.md` | `lib/case-studies.ts`, `lib/research-studies.ts` |
| CV | `/cv` | `references/surfaces-cv.md` | `app/cv/page.tsx` |
| Visitors | `/visitors` | `references/surfaces-visitors.md` | `components/visitors-view.tsx` |

Shared chrome, not a separate product surface: `Dock`, `SiteFooter`, skip link, `OfflineBanner`, error, not-found, loading.

## Dock

Main space: Dashboard, Work, Playground, Home.

Playground space (`playground` or `posters`): Posters replaces Dashboard + Work. Home returns to Dashboard. Visible pills stay centered as a group (PR #30).

Hashes: `/`, `/#work`, `/#playground`, `/#posters`. `#desk` still maps to Playground in `viewFromHash`.

View changes use Energy Halo Blast. Dashboard bottom-scroll or swipe-up past the end opens Work.
