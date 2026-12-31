# Dashboard

Load when: `/`, identity, hero previews, Life & Photos, Reading shelf, Talks, clients, contact, visitor pill.

Canonical owner: `components/intro.tsx`, `lib/content.ts`

## What ships

Left column: name, particle positioning line, role, bio, Current work, Experiments, contact, visitor pill, Clients marquee.

Right bento: Hospital System, Builders Space Year One magazine, Tijarah Hub, Audread icons, Nairobi time, Life & Photos, Reading shelf, Talks.

Hero previews use `showcases` titles, which can differ from `works` titles. Do not "fix" that without Mohamed.

## Rules

- Keep the 4/12 + 8/12 split from `lg`.
- Contact row: email, CV, X, LinkedIn, visitor pill. Do not restore Instagram or GitHub icons (PR #33).
- Email uses `mailto:mohamed.bakuly@gmail.com`.
- Life & Photos: one photo, caption-row prev/next, autoslide with pause rules.
- Visitor pill links to `/visitors`. Loading reserves the 183px pill width. Error label is `Visitors`. A numbered browser sees its kept number. Owner browsers see `Welcome back`.
- Bottom overscroll opens Work with Energy Halo Blast from the bottom center.

## Coverage gaps

- Dummy experiment and current-work notes are confirmed enough to ship; do not rewrite them unasked.
