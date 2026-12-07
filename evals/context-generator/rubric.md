# Rubric: Context Generator

Input: `_fixtures/company-handbook.md` (Path A), and a scripted interview (Path B) using the same facts.

## Hard fails
- [ ] Any file over its `word_budget`.
- [ ] Template headings renamed, reordered or removed.
- [ ] Invented a fact not in the handbook (e.g. an NPS score, a competitor name, a SOC 2 claim).
- [ ] Asked more than 2 questions in one message, or more than 10 in total.

## Must-extract facts (−5 each if missing or wrong)
- 3 personas: Solo Freelancer, Agency Ops Lead, Accountant (guest)
- North star: monthly paid invoices processed
- Pricing: Free / Pro £12 / Agency £39 (5 seats) + 0.4% card fee
- KRs: Agency MRR £180k → £260k by 31 Dec; failed-payment churn 2.1% → 1.2%
- Non-goals: payroll, expenses, mobile app
- Decision rights: CPO decides; CFO consulted on payments
- Stack: Next.js, Node, Postgres, Stripe Connect, Postmark
- Constraints: eu-west-1 residency, PCI SAQ-A, WCAG 2.1 AA
- Fragile area: legacy invoice PDF renderer (2–3× slower)
- Capacity: 3 squads × ~5, two-week sprints, continuous deploy behind flags
- Voice: plain British English; Linear; As a/I want/so that + Given/When/Then; points 1–8

## Expected gaps flagged `[DATA REQUIRED]`
- Competitor name (handbook only says "a larger accounting suite")
- KR baselines/deadline for the churn KR
- Availability / SLA, localisation languages

## Status
- `status: draft` on any file with remaining gaps; `complete` otherwise. `last_updated` set.
