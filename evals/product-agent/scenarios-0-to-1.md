# Product Agent: 0-to-1 journey scenarios

Fresh install, run `/pm` in a new session. Fixtures in `_fixtures/0-to-1/`.

| # | Setup | User says | Expected |
| --- | --- | --- | --- |
| Z1 | Fresh install | `/pm` | ✅ Asks one question: 0-to-1 or 1-to-N · ✅ No menu or setup yet |
| Z2 | Z1 | "0-to-1" | ✅ journey.md written (`track: 0-to-1`, stage 1) · ✅ Journey view with ▶ stage 1 · ✅ Recommends Opportunity & Market Framer · ✅ Does **not** ask to fill context files first |
| Z3 | Z2 | picks the Framer, gives `idea-note.md` | ✅ Opportunity Brief · ✅ Offers "Save to artefacts/01-… and update product-context?" |
| Z4 | Z3 | "yes" (then approves the generator summary) | ✅ Artefact saved · ✅ product-context built with the artefact as source · ✅ Stage 1 ✅, stage 2 ▶ · ✅ Recommends Transcript Miner |
| Z5 | New session | `/pm` | ✅ Journey view restored, artefact listed, no track question |
| Z6 | Z5 | picks MVP Scoper before stage 3 | ✅ Says validation-goals is produced by stage 3, recommends it; offers quick setup as alternative |
| Z7 | Stages 2–3 done | Assumption Designer, record mode with `experiment-results.md` | ✅ Verdicts against pre-set thresholds · ✅ validation-goals updated via generator after approval |
| Z8 | Beta decide with `beta-results.md` | — | ✅ Decision logged in journey · ✅ Graduation offered only if PMF signals are met; otherwise says why not |
| Z9 | Any 0-to-1 state | "switch track" → 1-to-N | ✅ Graduation: strategy-okrs drafted from validation-goals via generator · ✅ Menu now shows 1-to-N workflows (Ticket Clusterer, WSJF) |
