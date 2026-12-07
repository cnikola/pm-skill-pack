# Tallybook: Company Handbook v2 (excerpt) — FICTIONAL TEST FIXTURE

Tallybook is invoicing and payments software for freelancers and small agencies (1–25 people) in the UK and EU. Customers create and send invoices, take card and bank payments, and reconcile payouts. Most customers came from spreadsheets or Word templates; the main paid competitor we lose deals to is a larger accounting suite that is "too much" for agencies.

## Who we serve
- **Solo Freelancer**: designers, developers, consultants. Hates chasing late payments.
- **Agency Ops Lead**: runs billing for a 5–25 person agency. Needs multi-client, multi-currency, approvals.
- **Accountant (guest)**: read-only access at quarter end; exports to their ledger.

## How we make money
Subscription: Free (3 invoices/month), Pro £14/month, Agency £39/month for 5 seats. We also take 0.4% on card payments. Leadership's north star is **monthly paid invoices processed**.

## 2026 H2 focus
1. Grow Agency plan revenue: KR — Agency MRR from £180k to £300k by 31 Dec.
2. Cut involuntary churn: KR — failed-payment churn from 2.1% to 1.2% monthly.
We are **not** building payroll, expenses or a mobile app this half. Roadmap trade-offs are decided by the CPO, with the CFO consulted on anything touching payments.

## Engineering
Web app (Next.js) + REST API (Node, Postgres). Payments via Stripe Connect; email via Postmark. All customer data is hosted in eu-west-1 (GDPR, contractual EU residency for Agency customers). PCI scope is kept at SAQ-A: we never touch raw card data. The invoice PDF renderer is legacy and fragile; changes there take 2–3× longer. Three squads of ~5 engineers, two-week sprints, continuous deploy behind flags. Target WCAG 2.1 AA.

## How we write
PRDs are read by engineers and the CPO. Plain British English, short sentences, no hype. Stories in Linear: "As a <persona>, I want…, so that…" with Given/When/Then AC. We estimate in story points (1, 2, 3, 5, 8).
