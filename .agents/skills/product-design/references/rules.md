# Rules

Stable IDs for accepted Bakuly2027 rules. Lint-backed rules are marked.

## rule/responsive-3g

Source: `AGENTS.md`, aiforui Polish pass

Rule: Verify user-facing changes at 1440, 1024, 768, 390, and 320 px, with touch emulation and throttled 3G.

## rule/zero-cls

Source: `AGENTS.md`, aiforui Fix layout shift

Rule: Reserve space. Set dimensions. Use tabular numbers. Keep skeletons the same size as the loaded UI. Creative Desk tile swaps keep a 0px size change.

## rule/real-skeletons

Source: `AGENTS.md`, aiforui Size skeletons to the real UI

Rule: Loading skeletons match the real UI. Route skeletons already exist for `/`, `/cv`, `/work/[slug]`, and `/visitors`.

## rule/keyboard

Source: `AGENTS.md`, aiforui Keyboard only

Rule: Full keyboard navigation with real buttons, labels, and visible focus rings. Lightboxes trap Tab and return focus.

## rule/no-slop

Source: `AGENTS.md`, aiforui Cut the extra words / Avoid AI slop

Rule: No unnecessary taglines, helper text, or unsolicited components. Lint: `lint:design` filler phrases.

## rule/tokens

Source: `AGENTS.md`, `app/globals.css`

Rule: One spacing scale, one type scale, restrained color tokens.

## rule/state-machines

Source: `AGENTS.md`, aiforui Implicit state machines

Rule: Use explicit state machines instead of conflicting booleans. Shipped examples: pager reducer, stopwatch reducer, `ShimmerImage` phase, visitor pill `loading | error | numbered | total | owner`, site view `dashboard | work | playground | posters`.

## rule/learn-from-bugs

Source: aiforui Learn from last week's bugs

Rule: Before repeating a pattern, check recent fixes. Examples: Work view first paint waited on `next/dynamic` (fixed in `site-views.tsx`); case study blast waited on route fetch (PR #12); dock sat off-center when an invisible slot still sized the left pill (PR #30).

## rule/performance

Source: `AGENTS.md`, aiforui A smaller first load

Rule: Minimal initial gzipped JS, fast LCP, lazy-load non-critical code. Code-split Work, Playground, and Posters. Prefetch studies on idle.

## rule/fonts

Source: `AGENTS.md`, aiforui Faster web fonts

Rule: Keep Inter and JetBrains Mono latin subsets. Do not change `font-display` or fallbacks.

## rule/verifiable

Source: `AGENTS.md`, aiforui Make it verifiable

Rule: Browser check, production build, typecheck, and `npm run lint:design`.

## rule/simplify

Source: aiforui Could this be simpler?

Rule: After a change, remove unused code and extra UI.

## rule/states-pages

Source: Mohamed standing rule

Rule: Keep loading skeletons that match content, plus error, coming-soon, and offline pages/states already shipped.

## rule/no-invented-metrics

Source: Mohamed standing rule

Rule: No made-up metrics in case studies or the CV.

## rule/cv-forbidden-names

Source: Mohamed standing rule. Lint: `lint:design`

Rule: Kitabu and Space Ya Tech must never appear on `/cv`.

## rule/figma-source

Source: Mohamed standing rule

Rule: Figma is the source of truth for UI when a file is supplied.

## rule/conventional-commits

Source: Mohamed standing rule

Rule: Conventional Commits with one idea per commit.

## rule/ask-mohamed

Source: Mohamed standing rule, repository `AGENTS.md`

Rule: Open design questions go to Mohamed before they are implemented. Do not design new portfolio pages without his direction.

## rule/image-dimensions

Source: shipped media components. Lint: `lint:design`

Rule: Every `<img>`, `ShimmerImage`, and `<video>` in `app/` and `components/` has `width` and `height`. Fix: add the asset's intrinsic pixel size.

## rule/webp-assets

Source: Creative Desk and poster PRs

Rule: New portfolio artwork ships as WebP under `public/`, with explicit width and height in the component or content module.

## rule/bento-fixed-size

Source: PRs #16, #19, #20, #21, #22

Rule: Replacing Creative Desk media keeps the tile's outer size. Measure before and after.

## rule/guidance-approval

Source: Vercel product-design loop, adapted

Rule: Changes to this skill need Mohamed's approval and a `decision-log.md` entry.
