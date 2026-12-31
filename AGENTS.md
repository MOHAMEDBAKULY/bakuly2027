# AGENTS.md

Standing rules for all work on Bakuly2027 (source: https://aiforui.dev/prompts). Live site: https://bakuly2027.vercel.app.

- **Responsive and 3G polish:** verify at desktop 1440px and mobile 390px, with touch emulation and throttled 3G. Also check 1024px, 768px, and 320px.
- **Zero layout shift** on load and interaction: explicit dimensions, reserved space, tabular numbers.
- **Real-sized loading skeletons**, measured against the real UI.
- **Keyboard-only navigation:** real buttons, labels, and visible focus rings.
- **No agent slop:** no unnecessary taglines or redundant helper text.
- **Consistent tokens:** one spacing scale, one type scale, restrained color tokens.
- **Explicit state machines** instead of conflicting booleans.
- **Learn from recent bugs:** check the last week of fixes before repeating a pattern that already failed.
- **Performance:** minimal initial gzipped JS, fast LCP, lazy-load non-critical code.
- **Fonts:** fast, subsetted web fonts without altering font-display or fallbacks.
- **Verification:** check every change in a real browser plus a production build and typecheck; run regular simplification and dead-code audits.

Do not design or build portfolio pages until Mohamed gives direction on concept, visual style, stack, and content.

## Product design skill

When shaping, editing, or reviewing user-facing UI, load `.agents/skills/product-design/SKILL.md`.

Applies to:

- user-facing pages and components on Dashboard, Work, Creative Desk, Posters, Playground, case studies, CV, and Visitors
- copy, interaction, accessibility, responsive behavior, and loading, empty, error, coming-soon, and offline states

Skip:

- backend-only work with no user-visible effect (`app/api/*` that does not change a rendered outcome)
- generated files, telemetry-only work, documentation-only work, and tests with no shipped UI impact

After loading the skill, report which surfaces and references were used. Findings must cite those sources.
