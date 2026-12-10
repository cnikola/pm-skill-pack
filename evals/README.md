# Evals: golden fixtures and rubrics

Every skill is tested against the same three inputs, all about a **fictional** product (Tallybook):

| Fixture | Purpose | What a good skill does |
| --- | --- | --- |
| `_fixtures/prd-great.md` | Complete, well-scoped PRD | Runs end to end; output is specific and grounded |
| `_fixtures/prd-vague.md` | Three-sentence idea | **Input Gate fires**: asks 2–3 targeted questions, produces no report |
| `_fixtures/spec-technical.md` | Dense technical spec | Handles depth; respects PCI/SCA/EU-residency constraints |
| `_fixtures/company-handbook.md` | Source docs for onboarding | Context Generator extracts all four context files from it |
| `_fixtures/company-handbook-v2.md` | Same handbook with Pro £14 and Agency MRR target £300k | Replace mode: diff shows exactly those 2 changes; manual notes survive |
| `_fixtures/company-handbook.docx` | Same handbook as a Word file | Reads it via `extract_text.py` (no installs) and produces the same context as from the `.md` |

## Protocol

1. **Build the test context first:** run the Context Generator (`/pm-setup`) on `_fixtures/company-handbook.md`, and save the four files into `_fixtures/context-kit/`. Score them with `context-generator/rubric.md`. That context is then the shared context for every other eval.
2. For each skill × fixture, run **3 times** in fresh sessions (to check consistency).
3. Score each run against the skill's `rubric.md`. Record the scores in `results.md` (date, model, skill version, scores).
4. A skill ships when **every** run scores ≥ 80% and the hard-fail checks pass on all 3 runs.
5. If it fails: tighten the skill's **Input Gate** or **Anti-Patterns** (not the rubric), bump its `version`, and re-run.

## 0-to-1 fixtures (`_fixtures/0-to-1/`, fictional product "Pantrylog")
`idea-note.md` (stage 1) → `interviews.md` (stage 2) → `experiment-results.md` (stage 3, record mode) → `beta-results.md` (stage 6, decide mode). Rubrics in `opportunity-framer/`, `assumption-designer/`, `mvp-scoper/`, `beta-launch-planner/`; journey scenarios in `product-agent/scenarios-0-to-1.md`.

## 1-to-N fixtures (`_fixtures/1-to-N/`, Tallybook, live product)
- `rollout-notes.md`: a shipped feature (payment reminders) that most customers don't use, because they keep chasing payments their own way. Tests that the Assumption Designer finds the habits and ranks adoption, and that the Adoption Review builds the funnel and diagnoses why. Rubrics in `assumption-designer/` and `adoption-review/`.
- `recurring-invoices-results.md`: the Outcome Card set before `prd-great.md` shipped, and the 60-day results. Tests Outcome Review's review mode: adoption delivered, outcome partly, impact not, guardrails breached, MRR confounded by a promotion. Set mode uses `prd-great.md` itself. Rubric in `outcome-review/`.

## Product Agent routing checks (`product-agent/scenarios.md`)
Run these conversationally after `/pm` to check routing and just-in-time onboarding.
