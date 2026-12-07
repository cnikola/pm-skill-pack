# Product Agent: Workflow Catalog

**Onboarding**

| # | Workflow | What it does | Invoke | Needs context | Needs input | Then try |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | **Context Generator** | Set up, review or update your product context: add a new document, replace or remove one, or correct a fact. | `pm-setup.md` | — | mode (set up / add / replace / remove / edit / review); and the document or answers for it | Edge-Case Hunter, Devil's Advocate |

**Discovery**

| # | Workflow | What it does | Invoke | Needs context | Needs input | Then try |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Ticket Clusterer** | Cluster a dump of support tickets, feedback or feature requests into ranked themes with volume and impact. | `pm-tickets.md` | product | 10+ tickets or feedback items; time window/source | WSJF Evaluator, Transcript Miner |
| 2 | **Transcript Miner** | Turn customer interview or sales-call transcripts into evidence-backed pains, jobs and opportunities. | `pm-transcripts.md` | product | 1+ transcripts or detailed call notes; interviewee role/segment | Ticket Clusterer, Devil's Advocate |

**Prioritisation**

| # | Workflow | What it does | Invoke | Needs context | Needs input | Then try |
| --- | --- | --- | --- | --- | --- | --- |
| 3 | **Devil's Advocate** | Pressure-test a proposal, PRD or roadmap bet against your strategy before you take it to leadership. | `pm-devils-advocate.md` | product, strategy | proposal or PRD; the decision being asked for | WSJF Evaluator, Edge-Case Hunter |
| 4 | **WSJF Evaluator** | Score and rank a backlog with Weighted Shortest Job First, with every score justified against your OKRs. | `pm-wsjf.md` | strategy, architecture | list of 3+ items with a short description each | Devil's Advocate, PRD → User Stories |

**Delivery**

| # | Workflow | What it does | Invoke | Needs context | Needs input | Then try |
| --- | --- | --- | --- | --- | --- | --- |
| 5 | **Edge-Case Hunter** | Stress-test a draft spec or PRD and surface the edge cases, failure states and gaps before engineering does. | `pm-edge-cases.md` | product, architecture | draft spec or PRD; target user; intended happy path | PRD → User Stories, Devil's Advocate |
| 6 | **PRD → User Stories** | Break a PRD into sprint-ready epics and user stories with acceptance criteria in your team's format. | `pm-stories.md` | product, voice | PRD or spec with goals and requirements | Edge-Case Hunter, WSJF Evaluator |
