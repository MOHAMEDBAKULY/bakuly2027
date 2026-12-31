---
name: product-design
description: >-
  Single entry point for product design and user-facing implementation on
  Bakuly2027. Use whenever work changes what a visitor sees, understands,
  chooses, or does: shaping Dashboard, Work, Creative Desk, Posters,
  Playground, case studies, CV, or Visitors; building or reviewing those
  surfaces; improving copy, hierarchy, layout, interaction, accessibility,
  responsive behavior, and loading, empty, error, coming-soon, or offline
  states. Trigger on design, UX, UI, usability, flow, portfolio, dashboard,
  work, posters, playground, CV, build, improve, fix, audit, review, polish,
  simplify, or production-ready requests. Also use when backend behavior
  changes a user-visible outcome. Not for backend-only work with no
  user-visible effect, tests with no shipped UI impact, telemetry-only work,
  documentation-only work, or generated files.
---

# Bakuly2027 Product Design

Make the interface correct for the visitor, the portfolio, and Mohamed's accepted decisions. Working code is not enough: choose the right interaction, keep shipped patterns, cover reachable states, and verify the rendered result.

Live site: https://bakuly2027.vercel.app

## Operating Contract

- **Start with the job, not the pixels.** Identify who is acting (recruiter, collaborator, visitor), what they are trying to do, and which surface they are on.
- **Define the outcome before the output.** Establish the current problem, desired behavior, success signal, and non-goals before choosing a component.
- **Use evidence, not taste.** Trace decisions to shipped code, `AGENTS.md`, a Figma file Mohamed supplied, an accepted exemplar, or a verified adjacent pattern.
- **Separate facts from decisions.** Mark assumptions and unresolved product choices. Open design questions go to Mohamed before implementation.
- **Treat shipped code as evidence, not automatic precedent.** It proves what exists. Check it against current components, copy, and explicit guidance.
- **Choose the smallest coherent intervention.** Prefer reuse of `Bento`, `ShimmerImage`, `TileCount`, `Pager`, dock, and editorial study chrome before adding UI.
- **Decide before decorating.** Resolve information architecture, component semantics, interaction, and state behavior before styling or rewriting copy.
- **Design every reachable state.** Include only states the product can enter. Do not stop at the populated success case.
- **Verify the real surface.** Never claim visual verification from code alone.
- **Keep one user-facing entry point.** Invoke `product-design`; route internally to the references below.
- **Do not invent product facts or metrics.** Case studies and `/cv` use only confirmed copy and measured or sourced numbers already in the repo or supplied by Mohamed.
- **Figma is the source of truth for UI** when a file is supplied.

## Request Modes

Resolve the mode from the user's verb and artifact before acting.

| Mode | Typical request | Required behavior |
| ---- | ---- | ---- |
| Shape | "Design this flow", "How should this work?", feature brief without settled UI | Frame the problem and evidence, compare material alternatives, then define the flow, states, acceptance criteria, risks, and open decisions. Do not edit unless asked. |
| Implement | "Build", "fix", "improve", "make compliant" | Resolve material product decisions, then implement the smallest coherent end-to-end change within scope. Do not absorb unrelated review findings. |
| Review | "Audit", "critique", "what's wrong?", code review | Inspect source and rendered evidence, then report prioritized findings. Do not edit unless asked. |
| Copy | "Fix the copy", "rewrite these errors" | Edit user-facing language, accessible names, and directly required JSX only. Report structural blockers without silently broadening scope. |
| Harden | "Polish", "production-ready", "handle edge cases" | Preserve the settled product direction while fixing state, resilience, responsive, accessibility, and finish defects. |

When intent is ambiguous, use the narrowest mode supported by the verb. A URL, screenshot, route, or component identifies scope; it does not by itself authorize edits.

A material decision changes the visitor's task, default, scope, consequence, navigation, interaction surface, or reachable states. Copy mechanics, token replacement, and established component substitutions usually are not material.

Skip this skill for backend-only work with no user-visible effect, generated files, telemetry-only work, documentation-only work, and tests with no shipped UI impact.

## Decision Authority

Resolve conflicts in this order:

1. The user's explicit goal and constraints.
2. Verified product evidence and system truth in this repo.
3. Repository-canonical guidance: `AGENTS.md`, this skill, and routed references.
4. Figma files Mohamed supplied for the change.
5. Accepted product/design decisions and exemplars with stable evidence.
6. Verified adjacent shipped patterns on the same surface.
7. General interface heuristics.

## Workflow

### 1. Set scope and mode

Name the target surface and request mode. Surfaces: Dashboard, Work, Creative Desk, Posters, Playground, case study (`/work/[slug]`), CV (`/cv`), Visitors (`/visitors`). Shared chrome: dock, footer, skip link, offline banner, error, not-found, loading.

### 2. Load product context

Read `AGENTS.md`, this skill, the surface file, and the product logic that determines copy, media, validation, errors, and side effects. Canonical content lives in `lib/content.ts`, `lib/case-studies.ts`, `lib/research-studies.ts`, and `lib/posters.ts`.

### 3. Model the product decision

For Shape, Implement, Harden, full Review, or any material product/flow change, read `references/product-judgment.md` and write a compact internal brief covering visitor, job, current behavior, desired outcome, success signal, non-goals, object, scope, action, consequence, reversibility, and open decisions.

### 4. Map the surface and states

Inventory entry points, visible regions, overlays, transitions, exits, and return paths. Map only reachable states, including loading, empty, sparse, populated, validation, error, disabled, and responsive variants that this site actually uses.

### 5. Load the routed references

| Need | Load |
| ---- | ---- |
| Product/flow/component decision | `references/product-judgment.md` |
| Implementation, material visual change, or full review | `references/interface-quality.md` + `references/rules.md` |
| Copy or accessible names | `references/copy.md` + `references/glossary.md` |
| Surface-specific decisions | `references/surfaces.md` and the matching `surfaces-{surface}.md` |
| Interaction patterns | `references/patterns.md` |
| Overflow, missing media, network/error, print | `references/resilience.md` |
| Missing standard | `references/coverage-gaps.md` |
| Shipped Creative Desk decisions | matching file in `exemplars/` |

### 6. Decide, then implement

For each non-mechanical change, answer: what visitor problem this solves, why this component is appropriate, what consequence the interface must communicate, which evidence supports the decision, and what the smallest coherent change is. If the answer is an open design question, stop and ask Mohamed.

### 7. Verify

1. Confirm the primary job and acceptance criteria.
2. Run `npm run lint:design`, `npx tsc --noEmit`, and `npm run build`.
3. Inspect 1440, 1024, 768, 390, and 320 px. Use touch emulation and throttled 3G for visual or interactive changes.
4. Exercise every materially changed reachable state.
5. Verify keyboard order, focus movement, loading behavior, and pointer/touch targets.
6. Test long content, large visitor counts, constrained width, and print on `/cv`.

## Product Design Standards

- Make the visitor's primary task unmistakable: see the work, open a study, read the CV, or leave a mark.
- Preserve the current mental model: Dashboard, Work, Playground, Posters, Home in the dock; Energy Halo Blast for view changes.
- Name the exact object: Kitabu Project, Merchandise, Loose Cut stage visual, FotoAlly, Creative Desk.
- Use navigation for navigation (`Dock`, study TOC, Next project) and buttons for actions (Print, Try again, Leave your mark, lightbox close).
- Prefer the existing overlay lightbox before adding a new modal pattern. Leave your mark is the visitors modal.
- Keep Creative Desk image tiles edge to edge. Do not restore category pills, caption-row arrows, or expand buttons on those tiles unless Mohamed asks.
- Keep fixed bento tile sizes. A media swap must measure 0px size change.
- Use WebP with explicit `width` and `height`.
- Keep loading labels stable. Skeletons match the real UI.
- Do not add decorative novelty, motion, or copy unless it clarifies structure, state, or brand intent already present.
- Conventional Commits, one idea per commit.

## Review Output

Lead with findings, ordered by visitor impact:

- **P0:** blocks the primary task, creates severe accessibility failure, or can cause unrecoverable harm (lost CV facts, broken keyboard trap, `/cv` listing Kitabu or Space Ya Tech).
- **P1:** likely task failure, misleading consequence, missing critical state, or major responsive/accessibility defect.
- **P2:** meaningful friction, inconsistency, weak hierarchy, or recoverability issue.
- **P3:** minor craft or consistency improvement.

For each finding include: file/line or rendered location, verification status, canonical source, visitor consequence, and smallest concrete fix.

## Skill Integrity

Follow `AGENTS.md` in this folder. Do not edit guidance without Mohamed's approval. Record accepted changes in `decision-log.md`.
