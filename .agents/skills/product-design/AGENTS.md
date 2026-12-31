# product-design skill

This file defines load order, validation, and governance for the Bakuly2027 product-design skill. Runtime steps live in `SKILL.md`.

## Load order

1. Repository `AGENTS.md` and `CLAUDE.md`.
2. This file.
3. `SKILL.md` to resolve mode, skip conditions, and routing.
4. Routed references under `references/`.
5. Surface files named in `references/surfaces.md`.
6. Exemplars in `exemplars/` when the change matches a shipped Creative Desk, Work, Posters, CV, or Visitors decision.
7. `decision-log.md` when a candidate would change guidance.

Do not load every reference on every task. Load the files the mode and surface require.

## Validation

Before claiming a user-facing change is done:

1. Confirm the request mode and the target surface.
2. Run `npm run lint:design`, `npx tsc --noEmit`, and `npm run build`.
3. Inspect the rendered surface at 1440, 1024, 768, 390, and 320 px, with touch emulation and throttled 3G when the change is visual or interactive.
4. Exercise keyboard order, focus movement, loading, and the reachable states the change touches.
5. Cite the reference or exemplar that supports each non-mechanical decision.

Source inspection establishes behavior. A rendered interface establishes visual and interaction quality. Do not claim visual verification from code alone.

`npm run lint:design` covers only deterministic checks: image `width` and `height`, banned filler phrases in shipped copy, and forbidden names on `/cv`. Judgment stays in the references.

## Governance

- Changes to this skill, its references, exemplars, linters, evals, or `decision-log.md` need Mohamed's approval.
- Add or change a rule only after current-source verification and human acceptance.
- Record scope, rationale, evidence, exceptions, and a bad/good example.
- Prefer the narrowest destination: canonical source, routed reference, exemplar, lint/eval check, or coverage gap.
- Keep deterministic checks mechanical. Keep judgment in prose with its evidence and degree of freedom.
- Never promote one screenshot, one shipped file, or one reviewer comment into a universal rule by itself.
- Open design questions go to Mohamed before they are implemented.
- Figma is the source of truth for UI. If a Figma file is supplied, follow it. If none is supplied, do not invent a visual direction.

The collector, judge, and human-review prompts live in `review/`. Automation stops at a review packet. A human decides whether a candidate becomes a rule, reference, exemplar, lint rule, eval, coverage gap, or no change.
