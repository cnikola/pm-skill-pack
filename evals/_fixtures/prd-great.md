# PRD: Recurring invoices for Agency plan — FICTIONAL TEST FIXTURE ("great" input)

**Owner:** PM, Billing squad · **Status:** Draft for review · **Persona:** Agency Ops Lead

## Problem
Agency Ops Leads bill retainers monthly. Today they duplicate last month's invoice by hand; 38% of Agency accounts do this every month (product analytics, Oct 2026). Interviews (n=9) cite forgotten invoices and wrong dates as the top cause of late cash.

## Goal
Contribute to KR "Agency MRR £180k → £260k" by making Agency the only plan with recurring billing, and reduce manual duplication by 70% among Agency accounts within 60 days of launch.

## Happy path
1. Ops Lead opens an existing invoice and selects **Make recurring**.
2. Chooses frequency (weekly, monthly, quarterly), start date, end condition (never / after N / on date).
3. Chooses **auto-send** or **save as draft for approval**.
4. On each run date at 06:00 client time zone, the system creates the invoice with a new number and updated dates, then sends it or saves the draft and notifies the approver.
5. Ops Lead can pause, edit future runs, or stop the schedule.

## Requirements
- R1 Only Agency plan workspaces can create schedules.
- R2 Invoice numbers follow the workspace sequence with no gaps.
- R3 Line items, currency, tax rate and client are copied; dates are recalculated.
- R4 Approvers get an email and an in-app notification for drafts.
- R5 Ops Lead sees a schedule list with next run date and status.
- N1 Run creation completes within 5 minutes of the scheduled time.
- N2 Schedule management screens meet WCAG 2.1 AA.

## Acceptance criteria (summary)
- Given an Agency workspace, when the user makes an invoice recurring monthly from 31 Jan, then the next runs are on the last day of each month.
- Given a paused schedule, when the run date passes, then no invoice is created.

## Out of scope
Usage-based amounts, Pro-plan access, mobile.
