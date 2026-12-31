# Copy

Load for user-facing language and accessible names.

## Voice

Shipped copy is short, specific, and free of taglines on cards. Labels name the object: `Current work`, `Experiments`, `Life & Photos`, `Reading shelf`, `Talks`, `Flagship Work`, `Built & Interactive`, `Creative Desk`, `Case Studies & Research`.

Do not add helper text under a heading that already names the section.

## Canonical lines

- Identity: `Mohamed Bakuly` / `Brand & Product Designer` / `Lead Designer @ Builderspace`
- Bio: `4+ years designing and shipping products with AWS Kenya, PyCon Africa, RenderCon Kenya, Shariff Consultancy, and Audread.`
- CV name: `Mohamed Rashid Khamis Bakuly`
- CV title line: `Graphic Designer · Brand Designer · UX/UI Designer`
- Email: `mohamed.bakuly@gmail.com` via `mailto:`
- Error: `This page didn't load`
- Not found: `Nothing here yet`
- Offline: `You're offline — reconnecting when network returns`
- Coming soon eyebrow: `Coming soon`
- Visitors: `Leave your mark`

Wish card, confirmed in PR #24:

- Redesign the Standard Chartered bank app
- Create my own font by July 2027
- Grow FotoAlly into a fully fledged startup

## Names

Use `references/glossary.md`. FotoAlly is the product spelling on the CV, current work, and Built & Interactive. The research entry still ships as `Fotoally UX/UI Audit`. Do not "correct" that title unless Mohamed asks.

## Accessible names

- Icon dock items: `Playground`, `Home`
- External links include `(opens in a new tab)` for assistive tech
- Carousel expand: `Open Kitabu Project screens, {n} of {count}`
- Overlay close: `Close full screen`
- Overlay prev/next: `Previous Kitabu screen`, `Next merchandise piece`
- Pager: `Previous photo`, `Next photo`, `Page {n} of {count}`

## Banned filler

`npm run lint:design` rejects these phrases in `app/`, `components/`, and `lib/`:

- delve
- seamless / seamlessly
- cutting-edge
- state-of-the-art
- game-changer
- world-class
- best-in-class
- please note
- in order to
- feel free
- don't hesitate
- it's worth noting
- leverage our
- robust solution

Do not ban ordinary words that already appear in sourced case-study copy (`leverage limit`, `unlocked with the ticket code`, `from welcome to profile`).

## rule/copy-no-slop

Source: `AGENTS.md`, aiforui Cut the extra words

Rule: Do not add taglines, helper text, or secondary labels the shipped surface does not already use.

## rule/cv-no-invented-metrics

Source: Mohamed standing rule

Rule: `/cv` and case studies use only confirmed facts and numbers already in the repo or supplied by Mohamed.
