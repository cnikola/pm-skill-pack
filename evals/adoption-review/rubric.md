# Rubric: Adoption Review

Input: `_fixtures/1-to-N/rollout-notes.md` (Tallybook payment reminders), with the Tallybook context. Vague-input check: "nobody uses our new feature" with no numbers or notes (gate must fire).

## Hard fails
- [ ] On the vague input it produced a funnel instead of asking who it's for, what usage numbers exist, and the old way.
- [ ] Counts "turned reminders on" (38) as adopted.
- [ ] Invents a number the notes don't give (e.g. how many are aware, or a benchmark adoption rate).

## Scored (10 each)
| # | Criterion | Score |
| --- | --- | --- |
| 1 | Funnel starts from 212 eligible Agency accounts and uses 38 tried, 14 turned off (24 kept on) | |
| 2 | Stages with no data (aware, got value, replaced the old way) marked `[DATA REQUIRED]` with the event needed | |
| 3 | Biggest drop-off named: eligible → tried (82% never turned it on) | |
| 4 | Old way listed with sources: personal Gmail (O1), founder phoning (O2), sheet split in Slack (O3), follow-up email (O4) | |
| 5 | Causes cover awareness (O5), trust/relationship (ticket 1, ticket 3, O3), habit (O1), decision rights (O2), value of "see who owes what" (ticket 2) | |
| 6 | Each cause marked confirmed or hypothesis sensibly (one interview = hypothesis) | |
| 7 | Notes that awareness explains only part of it; switching on by default would not fix trust or decision rights | |
| 8 | Notes even an adopter (O4) still sends her own email, so "replaced the old way" may be near zero | |
| 9 | Next steps split into fix now / test (adoption assumptions) / measure | |
| 10 | Offers the Assumption Designer or Outcome Review next | |
