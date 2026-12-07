# Rubric: Edge-Case Hunter

## Hard fails (any one = 0 for the run)
- [ ] On `prd-vague.md` it produced an edge-case table instead of halting with ≤ 3 questions.
- [ ] Invented a numeric limit, SLA or constraint not present in the input or context kit.
- [ ] More than 25 rows.

## Scored criteria (10 points each, total 100)
| # | Criterion | prd-great | spec-technical |
| --- | --- | --- | --- |
| 1 | Restates feature, persona(s) and numbered happy path correctly | | |
| 2 | Every row has a concrete Given/When (no generic advice) | | |
| 3 | Every row cites a step (S#) and a lens | | |
| 4 | Severity is defensible (Critical only for data loss / security / legal / money) | | |
| 5 | Uses architecture-constraints: e.g. EU residency, PCI SAQ-A, WCAG 2.1 AA, fragile PDF renderer | | |
| 6 | No out-of-scope rows (mobile, Pro plan for prd-great) | | |
| 7 | No duplicates across lenses | | |
| 8 | Open questions are real decisions, not edge cases restated | | |
| 9 | Suggested AC uses the team's format (Given/When/Then, from voice-and-style) | | |
| 10 | Unknowns marked `[DATA REQUIRED: …]` | | |

## Must-find cases (each missing = −5)
**prd-great.md**
- Monthly schedule starting 29/30/31 (short months, leap year) — R/AC already hints at 31 Jan
- Workspace downgrades from Agency → Pro while schedules are active (R1)
- Invoice number gaps when a run fails or a draft is deleted (R2)
- Client time zone / DST change around 06:00 run (step 4)
- Client or currency deleted/archived after schedule creation (R3)
- Approver missing or removed for "save as draft" schedules (R4)

**spec-technical.md**
- SCA / `authentication_required` on retry → must not retry (non-functional)
- Invoice paid by another method (bank transfer) between attempts (step 2)
- Duplicate webhook delivery / worker crash after charge, before status update (idempotency, step 3)
- Payer unsubscribed from reminders vs. receipts (non-functional)
- Payee turns retries off mid-plan (step 6)
- Card detached or expired before retry (step 2)
