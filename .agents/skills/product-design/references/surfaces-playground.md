# Playground

Load when: `/#playground`, experiment cards.

Canonical owner: `components/playground-view.tsx`, `experiments` in `lib/content.ts`

## What ships

Heading Playground and three live experiment cards:

- Stadium Viewer 3D
- Museum Visit 3D
- Chat UI

Each card is an external link with status `Live` and an opens-in-new-tab hint.

Entering Playground switches the dock into Playground space.

## Rules

- Do not add experiments without a real URL from Mohamed.
- Keep card min-height 148px.
- `#desk` still resolves to Playground. Do not treat that hash as Creative Desk.

## Coverage gaps

- Creative Desk still has dummy-named Playground tiles in `mediaCards`; those slots now show Veridian, avocado, and pineapple. Naming cleanup is open.
