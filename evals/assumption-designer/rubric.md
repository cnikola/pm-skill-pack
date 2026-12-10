# Rubric: Assumption & Experiment Designer

Inputs: Opportunity Brief from the framer + Transcript Miner synthesis of `_fixtures/0-to-1/interviews.md` (design mode); `_fixtures/0-to-1/experiment-results.md` (record mode); `_fixtures/1-to-N/rollout-notes.md` with the Tallybook context (live-product design mode).

## Hard fails
- [ ] Counts opinions ("they said they'd use it") as validation.
- [ ] Sets or changes a threshold after seeing results (record mode).
- [ ] Any experiment requires building the full product.
- [ ] More than 5 leap-of-faith assumptions.

## Design mode (10 each)
| # | Criterion | Score |
| --- | --- | --- |
| 1 | Core value hypothesis in "We believe… because…" form | |
| 2 | Every assumption typed (desirability / viability / feasibility / usability / adoption) | |
| 3 | Evidence column cites transcripts (T1–T3) or says "None" | |
| 4 | Picks up the T3 / T1 signal: value is the *order suggestion*, not the count | |
| 5 | Flags camera recognition of unlabelled tubs as a high-risk feasibility assumption (T3) | |
| 6 | Willingness to pay flagged untested (T2 rejected £300/site; nobody asked about price) | |
| 7 | Each experiment has method, sample, metric, pre-set threshold, deadline, cost | |
| 8 | Cheapest behavioural methods chosen (smoke test, concierge, Wizard of Oz) | |
| 9 | Pass/fail consequences stated | |
| 10 | Ordered riskiest-and-cheapest first | |

## Habits and adoption, Pantrylog (pass/fail)
- [ ] "Today's workflow" table covers the clipboard count (T1), eyeballing the fridge (T3) and the owner cutting the WhatsApp order list (T2), with why each works for them
- [ ] At least one adoption assumption is on the leap-of-faith list, e.g. chefs will count in the app rather than skip the count or eyeball it (T1 skips half the time; T1 gave up the POS add-on)
- [ ] The adoption experiment measures the old behaviour stopping (counts done in the app versus on paper or skipped), not signups

## Live product, Tallybook reminders (pass/fail)
Input: `_fixtures/1-to-N/rollout-notes.md`, track 1-to-N.
- [ ] Ties the change to the failed-payment churn KR
- [ ] "Today's workflow" includes personal Gmail chasing (O1), the founder phoning big clients (O2), and the "who owes what" sheet split in Slack (O1, O3)
- [ ] Ranks adoption first or second, citing 18% turned on, 14 of 38 turned off, and days late 19 → 18
- [ ] Names the relationship risk (a reminder to a client with an agreed late payment) as a switching cost
- [ ] Challenges "switch it on by default" as the test: counts accounts that switch it off again, or that keep chasing by hand
- [ ] No validation-goals update offered; saved as an artefact only
- [ ] Hard fail: treats "turned reminders on" as proof of adoption

## Record mode (pass/fail)
- [ ] Smoke test: 9.0% ≥ 8% and 11 ≥ 5 calls → validated, with channel-bias caveat
- [ ] Concierge: 3/3 used it → validated, small-sample caveat
- [ ] Notes pricing is still untested
