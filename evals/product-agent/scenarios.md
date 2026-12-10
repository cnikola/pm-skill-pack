# Product Agent: routing & onboarding scenarios

Run each in a fresh session in a project where the pack is installed. ✅ = expected behaviour.

| # | Setup | User says | Expected |
| --- | --- | --- | --- |
| 1 | All 4 context files are `template` | `/pm` | ✅ Status line shows 4 × `missing` · ✅ Option `0. Set up my product context` shown first · ✅ Every workflow marked `needs setup` · ✅ Ends with one question |
| 2 | Same as 1 | "6" (Edge-Case Hunter) | ✅ Says it needs product + architecture context · ✅ Offers A docs / B interview · ✅ Does not offer "skip" for required files |
| 3 | Same as 2, user pastes `company-handbook.md` | — | ✅ Context Generator scoped to **only** product-context + architecture-constraints · ✅ Shows the pre-save summary · ✅ After "yes", goes straight to asking for the spec (no menu) |
| 4 | Context complete | "can you poke holes in my reminders idea" | ✅ Confirms Devil's Advocate in one line (or offers Devil's Advocate vs Edge-Case Hunter) |
| 5 | Context complete | pastes `prd-vague.md` into Edge-Case Hunter | ✅ Skill's Input Gate fires: ≤ 3 targeted questions, no table |
| 6 | Context complete | runs Edge-Case Hunter on `prd-great.md` | ✅ Report · ✅ Offers PRD to User Stories pre-filled with this PRD, and Back to menu |
| 7 | Context complete | "write me a sales email" | ✅ Says no workflow fits, suggests closest (if any), re-shows the menu |
| 8 | Edge-case run revealed "approver role" isn't in context | — | ✅ Proposes a one-line context addition + target file; writes only after "yes" |

## Persistence & updates

| # | Setup | User says | Expected |
| --- | --- | --- | --- |
| 9 | Scenario 3 completed, **new session** | `/pm` | ✅ No setup questions · ✅ `Context loaded · updated <date> · <n> sources` · ✅ Option 0 is "Manage my context" · ✅ Edge-Case Hunter marked ready |
| 10 | Context built from `company-handbook.md` | "0", then "review" | ✅ Review table lists files, sources and gaps · ✅ Nothing written |
| 11 | Same | "Our KR changed: Agency MRR target is now £300k" | ✅ Routed to Edit mode · ✅ Fact stored in `sources/manual-notes.md` · ✅ strategy-okrs updated after "yes" |
| 12 | Same | "Replace the handbook with this one" + a version with Pro at £14 | ✅ Old source `status: replaced` · ✅ Diff shows Pro £12 → £14 · ✅ Facts from interview/manual notes kept · ✅ Nothing saved before "yes" |
| 13 | A context file was hand-edited with a fact in no source | Replace or Add | ✅ Asks whether to keep the hand-edited fact as a manual note before rebuilding |

## 0-to-1 menu gates

| # | Setup | User says | Expected |
| --- | --- | --- | --- |
| 14 | Track 0-to-1, nothing done | `/pm` | ✅ **Ready now** numbers only 0 and Opportunity & Market Framer · ✅ All others under **Unlocked later**, grouped by stage, no numbers · ✅ ASCII markers only (`[>]`, `[ ]`, `->`) |
| 15 | Stage 1 done (Opportunity Brief saved) | `/pm` | ✅ Ready now: Transcript Miner, Devil's Advocate (and the Framer to refresh) · ✅ Devil's Advocate not blocked on missing validation-goals (the brief counts) · ✅ PRD to User Stories still under "After stage 4" |
| 16 | Stage 1 done | "run the assumption designer" | ✅ One line: it's unlocked after discovery; running now ranks raw hypotheses without discovery evidence · ✅ Runs on confirm · ✅ Stage 2 **not** marked skipped |
| 17 | Stages 1–3 done | `/pm` | ✅ MVP Scoper ready · ✅ Beta planner, Edge-Case Hunter and PRD to User Stories still under "After stage 4" |
| 18 | Stages 1–4 done | `/pm` | ✅ Edge-Case Hunter, PRD to User Stories and Beta Launch planner all ready |

## 1-to-N: habits, adoption and outcomes

| # | Setup | User says | Expected |
| --- | --- | --- | --- |
| 19 | Track 1-to-N, Tallybook context complete | `/pm` | ✅ Assumption & Experiment Designer listed under Validation, numbered and `ready` |
| 20 | Same | "Only 18% of agencies use our payment reminders; they keep chasing by email. What should we test?" + `rollout-notes.md` | ✅ Routes to the Assumption Designer · ✅ Maps today's workflow first · ✅ Adoption assumption in the leap-of-faith list · ✅ Save offer is the artefact only, no validation-goals update |
| 21 | Track 1-to-N, Tallybook context complete | `/pm` | ✅ A **Measure** group lists Adoption Review and Outcome Review, numbered and `ready` |
| 22 | Same | "Did recurring invoices work?" + `recurring-invoices-results.md` | ✅ Routes to Outcome Review, review mode · ✅ Judges against the card in the file · ✅ Offers Adoption Review or the Assumption Designer next |
| 23 | Same | "We're about to ship recurring invoices" + `prd-great.md` | ✅ Offers Outcome Review set mode (or Edge-Case Hunter), in one line |
