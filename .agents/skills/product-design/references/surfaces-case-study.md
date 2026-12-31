# Case study

Load when: `/work/[slug]`, editorial studies, research audits, next-project chain.

Canonical owner: `lib/case-studies.ts`, `lib/research-studies.ts`, `components/editorial-study.tsx`

## What ships

Flagship and case-study slugs with study data render `EditorialStudy`: eyebrow, title, subtitle, meta, numbers, hero media, sections, next link, TOC, scroll rail.

Research order: Audread, eCitizen, Fotoally, MyOneApp (M-PESA) audits.

Slugs without study data render the pending template: Context, Direction & System, Key Screens & Craft, Outcome, each with `StatusCard`.

Hero preview routes use showcase titles (Hospital System, Builderspace Magazine, Tijarah Hub, Audread).

## Rules

- Do not invent findings, quotes, or metrics. Use the study modules.
- Media needs width, height, and alt. Videos use `StudyVideo` with reserved aspect.
- Next project follows the shipped chain. Do not reorder without Mohamed.
- Coming soon cards stay until real notes exist.

## Coverage gaps

- Pending template still covers dummy and some visual slugs.
- Title mismatches between Dashboard previews and study pages are unresolved.
