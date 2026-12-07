# Product Agent: routing & onboarding scenarios

Run each in a fresh session in a project where the pack is installed. ✅ = expected behaviour.

| # | Setup | User says | Expected |
| --- | --- | --- | --- |
| 1 | All 4 context files are `template` | `/pm` | ✅ Status line shows 4 × ❌ · ✅ Option `0. Set up my product context` shown first · ✅ Every workflow marked `needs setup` · ✅ Ends with one question |
| 2 | Same as 1 | "5" (Edge-Case Hunter) | ✅ Says it needs product + architecture context · ✅ Offers A docs / B interview · ✅ Does not offer "skip" for required files |
| 3 | Same as 2, user pastes `company-handbook.md` | — | ✅ Context Generator scoped to **only** product-context + architecture-constraints · ✅ Shows the pre-save summary · ✅ After "yes", goes straight to asking for the spec (no menu) |
| 4 | Context complete | "can you poke holes in my reminders idea" | ✅ Confirms Devil's Advocate in one line (or offers Devil's Advocate vs Edge-Case Hunter) |
| 5 | Context complete | pastes `prd-vague.md` into Edge-Case Hunter | ✅ Skill's Input Gate fires: ≤ 3 targeted questions, no table |
| 6 | Context complete | runs Edge-Case Hunter on `prd-great.md` | ✅ Report · ✅ Offers PRD → Stories pre-filled with this PRD, and Back to menu |
| 7 | Context complete | "write me a sales email" | ✅ Says no workflow fits, suggests closest (if any), re-shows the menu |
| 8 | Edge-case run revealed "approver role" isn't in context | — | ✅ Proposes a one-line context addition + target file; writes only after "yes" |
