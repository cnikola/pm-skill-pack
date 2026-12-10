# Product Agent: Workflow Catalog

### Track: 0-to-1 (new product)

0 = Manage context (`pm-setup.md`)

| Stage | Available | Workflow | What it does | Invoke | Needs context | Produces context | Needs input | Then try |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1. Frame the opportunity | from the start | **Opportunity & Market Framer** | Turn a rough idea into a sharp problem statement, ICP, market alternatives and a discovery interview guide. | `pm-frame.md` | — | product | rough idea (problem + who has it); any market/competitor notes | Transcript Miner, Assumption & Experiment Designer |
| 2. Customer discovery | after stage 1 | **Transcript Miner** | Turn customer interview or sales-call transcripts into evidence-backed pains, jobs and opportunities. | `pm-transcripts.md` | product | — | 1+ transcripts or detailed call notes; interviewee role/segment | Assumption & Experiment Designer, Devil's Advocate |
| 3. Validate assumptions | after stage 2 | **Assumption & Experiment Designer** | Rank your riskiest assumptions, including whether people will drop their current habits, and design the cheapest tests, or log experiment results. | `pm-assumptions.md` | product | validation | mode (design / record results); the idea or change plus how the job is done today; or experiment results | Devil's Advocate, MVP Scoper & PRD Drafter |
| 4. Scope MVP & draft PRD | after stage 3 | **MVP Scoper & PRD Drafter** | Draw a ruthless In/Out MVP cutline from what you've validated, and draft the 1-page PRD plus technical boundaries. | `pm-mvp.md` | product, validation | architecture | candidate features or ideas; team/time constraints | Edge-Case Hunter, PRD to User Stories |
| 5. Delivery prep | after stage 4 | **Edge-Case Hunter** | Stress-test a draft spec or PRD and surface the edge cases, failure states and gaps before engineering does. | `pm-edge-cases.md` | product, architecture | — | draft spec or PRD; target user; intended happy path | PRD to User Stories, Devil's Advocate |
| 5. Delivery prep | after stage 4 | **PRD to User Stories** | Break a PRD into sprint-ready epics and user stories with acceptance criteria in your team's format. | `pm-stories.md` | product | — | PRD or spec with goals and requirements | Edge-Case Hunter |
| 6. Launch & learn | after stage 4 | **Beta Launch & Validation Planner** | Plan the beta (cohort, onboarding comms, metrics, pivot/persevere/kill criteria), then judge the results when they're in. | `pm-beta.md` | product, validation | validation | mode (plan / decide); MVP PRD or scope; or beta results | Assumption & Experiment Designer, Devil's Advocate |
| Any (utility) | after stage 1 | **Devil's Advocate** | Pressure-test a proposal, PRD or roadmap bet against your strategy before you take it to leadership. | `pm-devils-advocate.md` | product + one of strategy or validation or a saved Opportunity & Market Framer output | — | proposal or PRD; the decision being asked for | MVP Scoper & PRD Drafter, Edge-Case Hunter |

### Track: 1-to-N (live product)

**Onboarding**

| # | Workflow | What it does | Invoke | Needs context | Needs input | Then try |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | **Context Generator** | Set up, review or update your product context: add a new document, replace or remove one, or correct a fact. | `pm-setup.md` | — | mode (set up / add / replace / remove / edit / review); and the document or answers for it | Edge-Case Hunter, Devil's Advocate |

**Discovery**

| # | Workflow | What it does | Invoke | Needs context | Needs input | Then try |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Ticket Clusterer** | Cluster a dump of support tickets, feedback or feature requests into ranked themes with volume and impact. | `pm-tickets.md` | product | 10+ tickets or feedback items; time window/source | WSJF Evaluator, Transcript Miner |
| 2 | **Transcript Miner** | Turn customer interview or sales-call transcripts into evidence-backed pains, jobs and opportunities. | `pm-transcripts.md` | product | 1+ transcripts or detailed call notes; interviewee role/segment | Assumption & Experiment Designer, Ticket Clusterer, Devil's Advocate |

**Validation**

| # | Workflow | What it does | Invoke | Needs context | Needs input | Then try |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | **Assumption & Experiment Designer** | Rank your riskiest assumptions, including whether people will drop their current habits, and design the cheapest tests, or log experiment results. | `pm-assumptions.md` | product | mode (design / record results); the idea or change plus how the job is done today; or experiment results | Devil's Advocate, WSJF Evaluator, Outcome Review |

**Prioritisation**

| # | Workflow | What it does | Invoke | Needs context | Needs input | Then try |
| --- | --- | --- | --- | --- | --- | --- |
| 4 | **Devil's Advocate** | Pressure-test a proposal, PRD or roadmap bet against your strategy before you take it to leadership. | `pm-devils-advocate.md` | product + one of strategy or validation or a saved Opportunity & Market Framer output | proposal or PRD; the decision being asked for | WSJF Evaluator, Edge-Case Hunter, Outcome Review |
| 5 | **WSJF Evaluator** | Score and rank a backlog with Weighted Shortest Job First, with every score justified against your OKRs. | `pm-wsjf.md` | strategy, architecture | list of 3+ items with a short description each | Devil's Advocate, PRD to User Stories |

**Delivery**

| # | Workflow | What it does | Invoke | Needs context | Needs input | Then try |
| --- | --- | --- | --- | --- | --- | --- |
| 6 | **Edge-Case Hunter** | Stress-test a draft spec or PRD and surface the edge cases, failure states and gaps before engineering does. | `pm-edge-cases.md` | product, architecture | draft spec or PRD; target user; intended happy path | PRD to User Stories, Devil's Advocate, Outcome Review |
| 7 | **PRD to User Stories** | Break a PRD into sprint-ready epics and user stories with acceptance criteria in your team's format. | `pm-stories.md` | product | PRD or spec with goals and requirements | Edge-Case Hunter, WSJF Evaluator, Outcome Review |

**Measure**

| # | Workflow | What it does | Invoke | Needs context | Needs input | Then try |
| --- | --- | --- | --- | --- | --- | --- |
| 8 | **Adoption Review** | Find out whether people actually use a shipped feature and have stopped the old way, where they drop off, and why. | `pm-reviews.md` > Adoption Review | product | the feature and who it's for; usage numbers; tickets or interview notes if any | Assumption & Experiment Designer, Outcome Review, Ticket Clusterer |
| 9 | **Outcome Review** | Set what a feature must achieve before it ships, then check what it actually delivered, level by level: adoption, outcome, impact. | `pm-reviews.md` > Outcome Review | product | mode (set / review); the feature and what it's for; in review mode the results for each target | Adoption Review, Assumption & Experiment Designer, WSJF Evaluator |
