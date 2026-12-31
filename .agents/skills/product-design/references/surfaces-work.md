# Work

Load when: `/#work`, Flagship Work, Built & Interactive, Case Studies & Research.

Canonical owner: `components/work-view.tsx`, `lib/content.ts`

## What ships

- Band 01 Flagship Work: Loose Cut, Patikana Farm, Synthetic Data, FitUp, AWS Kenya 2026 Pwani Edition, PyCon Africa 2026. Covers in `flagshipCovers`.
- Band 02 Built & Interactive: FotoAlly, Tropical Heat, Sahani live links; Stopwatch; Release pipeline; Case Studies & Research filter.
- Band 03 Creative Desk: see `surfaces-creative-desk.md`.

Footer shows on Work.

## Rules

- Flagship order is `flagshipLead` in `lib/content.ts`. Dashboard hero order is `showcaseOrder`. Do not conflate them.
- Study rows are plain anchors. Routes prefetch on idle.
- Discipline chips hide below `sm`.
- Empty filter uses Coming soon / Nothing in this group yet.
- Do not invent flagship outcomes. Use `works` and case-study copy.

## Coverage gaps

- Some `/work/[slug]` pages for dummy or visual slugs still show StatusCard sections.
