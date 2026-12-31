# Human review

Choose: rule, reference, exemplar, lint rule, eval, coverage gap, or no change.

Require stable evidence, explicit scope and exceptions, and an approver.

## Approver

Mohamed Bakuly. Guidance does not change without his approval.

## Packet

The review packet lists:

- candidates, each still pending
- rejected topics and why
- follow-up requests
- coverage gaps

## After acceptance

1. Write the change into the narrowest file.
2. Add a `decision-log.md` entry with date, change, why, source, and approver.
3. Run `npm run lint:design`, `npx tsc --noEmit`, and `npm run build` when checks or shipped copy change.
4. Remove rules that stop helping.

Automation ends when the packet is ready. A human decides.
