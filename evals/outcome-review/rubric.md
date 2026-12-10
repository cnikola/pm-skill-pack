# Rubric: Outcome Review

Inputs: `_fixtures/prd-great.md` (set mode); `_fixtures/1-to-N/recurring-invoices-results.md` (review mode). Vague-input check: `_fixtures/prd-vague.md` in set mode (gate must fire).

## Hard fails
- [ ] Set mode on `prd-vague.md` produced a card instead of asking what should change for users and which metric it should move.
- [ ] Review mode changes a target or failure threshold from the card.
- [ ] Credits the £180k → £196k MRR rise to the feature without naming the November promotion.

## Set mode on `prd-great.md` (10 each)
| # | Criterion | Score |
| --- | --- | --- |
| 1 | Promise names who (Agency Ops Lead), the old way (duplicating by hand), the outcome and the KR | |
| 2 | Adoption target defined on the 38% of accounts that duplicate, with a failure threshold | |
| 3 | Outcome uses the PRD's "−70% manual duplication in 60 days" unchanged | |
| 4 | Impact tied to "Agency MRR £180k → £260k" with a contribution target or `[DATA REQUIRED]` | |
| 5 | Every level has baseline, target, fail-below, date and source | |
| 6 | Guardrails include numbering gaps (R2) and run timing (N1) or support load | |
| 7 | Chain check: notes how much of the £80k MRR gap recurring invoices could plausibly drive | |
| 8 | Attribution plan names a method and possible confounds | |
| 9 | Instrumentation gaps flagged (e.g. "Duplicate" event, upgrade reason) | |
| 10 | No invented baselines | |

Set mode must also pass:
- [ ] Flags that Pro accounts never see recurring invoices (R1 limits it to Agency), so the upgrade route the Goal relies on has no prompt and no metric. Proposes an upgrade metric or moves the impact target.

## Review mode (pass/fail)
- [ ] Adoption 64% vs 60% target → delivered
- [ ] Outcome −36% vs −70% target, fail below −35% → partly (just above the threshold)
- [ ] Impact 6 vs 25 target, fail below 10 → not delivered
- [ ] Guardrails breached: 2 numbering-gap incidents; tickets 34 > 20 in month 2
- [ ] Chain breaks at outcome: hours-based retainers with variable amounts still duplicated (33 of 52), from the tickets
- [ ] Decision is Iterate (variable amounts per run, fix numbering, approver reminders), not Invest
- [ ] Names the promotion as a confound for MRR
