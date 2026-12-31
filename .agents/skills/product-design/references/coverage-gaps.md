# Coverage gaps

Areas without an accepted standard yet. Do not invent a rule to fill these.

- No Figma file is stored in this repository. UI source of truth cannot be checked here until Mohamed supplies a file.
- GitHub PRs used as exemplars (#16, #19, #21, #22) have no human review comments. Evidence is the PR body, merge, and current code.
- Dummy work rows and hatch tiles still ship (`Product UI 01 (dummy)`, `Process sketch (dummy)` in the unused `mediaCards` titles, unfinished `/work/[slug]` sections with `StatusCard`). Replacement copy is Mohamed's decision.
- Hero preview titles and case-study titles diverge: Hospital System vs MediVault; Tijarah Hub vs TijaraHub; work slug `fotoally-visuals` opens Tijarah Hub.
- FotoAlly vs Fotoally spelling is inconsistent between product surfaces and the research title.
- `/visitors` has no dedicated empty-state card when the mark list is empty.
- Visitors helper line `This blank canvas is waiting for you...` is shipped copy. Whether it should stay is an open copy question.
- Case study `numbers` arrays contain counts taken from the studies. This skill does not re-verify those figures against source files.
- 1024 and 768 px are required checks now; many merged PRs only recorded 1440, 390, and 320.
- Space Ya Tech does not appear in the current codebase. The `/cv` ban is still in force.
- No eval currently runs an agent against a holdout UI. Fixtures document expected lint and copy outcomes only.
- Slack and Figma evidence intake is not connected. The review loop is prompt-only until those sources exist.
- `lib/content.ts` still contains dummy outcomes for unused visual slugs. Whether those rows should remain is undecided.
