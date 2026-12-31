# Product judgment

Load when a change affects what a visitor can do, which work is shown, or how a surface is framed.

## Site job

Bakuly2027 is Mohamed Bakuly's 2027 portfolio. The live site is https://bakuly2027.vercel.app.

Primary visitors:

- A recruiter or collaborator scanning identity, current work, and case studies.
- A visitor opening a study, the CV, or the visitor wall.

Primary jobs:

- Understand who Mohamed is: Brand & Product Designer, Lead Designer @ Builderspace, Nairobi.
- Open Flagship Work, Built & Interactive, Case Studies & Research, and Creative Desk.
- Read `/cv` or email `mohamed.bakuly@gmail.com`.
- Browse Posters from the Playground space.
- Leave a mark on `/visitors`.

## Decision record

Use this shape for a material decision. Status stays `proposed` until Mohamed accepts it.

```
# Decision: {name}

Status: proposed | accepted | rejected
Scope:
Decision:
Rationale:
Evidence:
Exceptions:
Bad example:
Good example:
Assumptions:
Open decisions:
```

## Standing product rules

- Do not design or build new portfolio pages until Mohamed gives direction on concept, visual style, stack, and content.
- Open design questions go to Mohamed before implementation.
- Figma is the source of truth for UI when a file is supplied.
- Do not invent case-study or CV metrics. Use numbers already in `lib/case-studies.ts`, `lib/research-studies.ts`, `lib/content.ts`, or copy Mohamed confirmed.
- Kitabu and Space Ya Tech must never appear on `/cv`.
- Dummy placeholders that still ship (`Product UI 01 (dummy)`, hatch tiles named `(dummy)`) stay until Mohamed replaces them. Do not invent stories for those slots.
- Client logos without supplied brand names keep descriptive labels. Do not guess the brand. See `lib/content.ts`.

## What is material

Material: changing dock destinations, adding a new view, putting a project on `/cv`, replacing a Creative Desk tile, changing case-study claims, changing contact destinations.

Usually not material: matching an existing lightbox, adding `width`/`height`, converting a supplied asset to WebP, tightening copy Mohamed already confirmed.

## Evidence sources

- Shipped UI in `components/` and `app/`.
- Merged PRs on https://github.com/MOHAMEDBAKULY/bakuly2027. Exemplars cover #16, #19, #21, and #22.
- PR bodies are evidence of intent. Current `main` is evidence of what ships now. Where they differ, follow current `main` and record the change. Example: #16 put prev/next on the Kitabu caption row; #22 moved Creative Desk controls into the overlay.
