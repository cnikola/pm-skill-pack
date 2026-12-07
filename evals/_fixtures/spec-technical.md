# Tech spec: Automatic card-payment retries (dunning v2) — FICTIONAL TEST FIXTURE ("complex technical" input)

**Persona:** Solo Freelancer and Agency Ops Lead (as payees) · **Linked KR:** failed-payment churn 2.1% → 1.2%

## Context
When a client pays an invoice by saved card (Stripe Connect, destination charges) and the charge fails, we currently mark the invoice "Payment failed" and stop. 61% of failed card payments are soft declines (insufficient funds, issuer unavailable).

## Proposed flow
1. On `charge.failed` webhook with a soft-decline code, create a `retry_plan` (attempts at +1d, +3d, +7d, 09:00 payer local time).
2. Before each attempt, check the invoice is still unpaid and not voided, and the payment method is still attached.
3. Attempt `PaymentIntent.confirm` with an idempotency key `inv_{id}_attempt_{n}`.
4. On success: mark paid, send receipt (Postmark), emit `invoice.paid`.
5. On hard decline or final failure: email the payer a pay-by-link and notify the payee.
6. Payees can turn retries off per client.

## Data model
`retry_plans(id, invoice_id, attempt_no, scheduled_at, status, last_error_code)`, with Postgres and a worker polling every minute.

## Non-functional
- Must stay within PCI SAQ-A.
- Must respect SCA: if a retry requires authentication, do not retry; send the pay-by-link.
- Data stays in eu-west-1.
- Payer emails must have an unsubscribe-from-reminders link (not from receipts).
