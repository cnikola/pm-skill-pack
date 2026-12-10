# Recurring invoices: 60-day results — FICTIONAL TEST FIXTURE (1-to-N, Outcome Review "review" input)

Feature: recurring invoices for the Agency plan (see `../prd-great.md`). Launched to all Agency accounts on 2026-10-06.

## Outcome Card (set 2026-10-01, before launch)
**Promise:** When Agency Ops Leads use recurring invoices instead of duplicating last month's invoice by hand, fewer retainer invoices are forgotten or late, which grows Agency MRR.

| Level | Metric | Definition | Baseline | Target | Fail below | By | Source |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Adoption | Duplicating accounts with an active schedule | Accounts that duplicated an invoice in Sep that have ≥ 1 active schedule | 0 of 81 | 60% | 30% | 2026-12-05 | product analytics |
| Outcome | Manual duplications per month, Agency accounts | Invoices created with "Duplicate" | 640 / month | −70% | −35% | 2026-12-05 | product analytics |
| Impact | Pro → Agency upgrades citing recurring billing | Upgrade survey answer "recurring invoices" | 0 | 25 in 60 days | 10 | 2026-12-05 | upgrade survey |

**Guardrails:** zero invoice-number gaps (R2); fewer than 20 support tickets a month about recurring invoices.
**Attribution plan:** before/after on the same 81 accounts; upgrade survey for impact.

## Results on 2026-12-05
- **Adoption:** 52 of 81 duplicating accounts (64%) have an active schedule. 11 of the 52 use "save as draft".
- **Outcome:** manual duplications 640 → 410 a month (−36%). 33 of the 52 accounts with a schedule still duplicate some invoices by hand.
- **Impact:** 6 Pro → Agency upgrades cited recurring invoices. Agency MRR went from £180k to £196k over the same period. Sales ran a 20%-off Agency promotion from 2026-11-01 to 2026-11-30.
- **Guardrails:** 2 incidents of invoice-number gaps (schedules created while a manual invoice was being numbered). Support tickets about recurring invoices: 12 in month 1, 34 in month 2.

## Ticket sample, month 2 (4 of 34)
- "Our retainer is hours-based. The amount changes every month, so I still duplicate and edit."
- "Can I change the line items on just the next run?"
- "We got invoice 1043 twice and no 1044. Our accountant noticed."
- "Draft came through but our approver missed the email. The invoice went out 5 days late."
