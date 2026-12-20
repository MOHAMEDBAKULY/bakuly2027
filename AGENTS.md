# AGENTS.md

Standing rules for all work on Bakuly2027 (source: https://aiforui.dev/prompts).

- **Responsive and 3G polish:** verify at desktop 1440px and mobile 390px, with touch emulation and throttled 3G.
- **Zero layout shift** on load and interaction: explicit dimensions, reserved space, tabular numbers.
- **Real-sized loading skeletons**, measured against the real UI.
- **Keyboard-only navigation:** real buttons, labels, and visible focus rings.
- **No agent slop:** no unnecessary taglines or redundant helper text.
- **Consistent tokens:** one spacing scale, one type scale, restrained color tokens.
- **Explicit state machines** instead of conflicting booleans.
- **Performance:** minimal initial gzipped JS, fast LCP, lazy-load non-critical code.
- **Fonts:** fast, subsetted web fonts without altering font-display or fallbacks.
- **Verification:** check every change in a real browser plus a production build and typecheck; run regular simplification and dead-code audits.

Do not design or build portfolio pages until Mohamed gives direction on concept, visual style, stack, and content.
