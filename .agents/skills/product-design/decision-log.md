# Decision log

Guidance changes need Mohamed's approval. This log records accepted changes only.

| Date | Change | Why | Source | Approver |
| ---- | ---- | ---- | ---- | ---- |
| 2026-12-31 | Created the product-design skill, `lint:design`, eval fixtures, and review prompts. No shipped UI changed. | Encode accepted Bakuly2027 decisions where agents can load them. | Vercel post "Teaching agents product design at Vercel"; repo `main` at `6fc70b8`; merged PRs #16, #19, #21, #22; Mohamed standing rules in the setup request. | Pending Mohamed's review of this PR |
| 2026-12-31 | Visitor pill counts unique browsers, keeps each browser's number, and excludes bots and the owner. Reset starts at 0 in `visitors/v2/`. | Page-load counting inflated the total and did not match "You're the Nth visitor". | Mohamed approved options 1 and 2 plus bot filter, owner exclusion, and atomic storage. No fingerprinting or IP storage. | Mohamed |

Pending candidates stay in review packets. Do not add a row until Mohamed accepts the change.
