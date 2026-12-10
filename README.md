# PM Skill Pack

> Built in the open while launching [Kepela](https://kepela.ai). I use this framework to take Kepela from idea to beta, and I share it so other PMs can use it, fork it and improve it.

A single-source set of product-management skills, fronted by a **Product Agent** that:

1. **Shows you what you can do.** Type `/pm` to see a numbered menu of workflows, each marked `ready` or `needs setup`.
2. **Sets up only the context it needs.** If the workflow you pick needs context you haven't provided yet, it onboards just those files, either from docs you paste or from a short interview.
3. **Guides you through the workflow.** It asks for the input, applies the skill's quality gate, runs it, then suggests the logical next workflow.

```
You:   /pm
Agent: Context: product: missing · strategy: missing · architecture: missing · voice: missing
       0. Set up my product context (≈5 min, recommended first)
       Discovery: 1. Ticket Clusterer · 2. Transcript Miner
       Prioritisation: 3. Devil's Advocate · 4. WSJF Evaluator
       Delivery: 5. Edge-Case Hunter · 6. PRD to User Stories
You:   5
Agent: Edge-Case Hunter needs your product and architecture context.
       A) paste existing docs  B) quick interview
You:   <pastes handbook>
Agent: <fills product-context.md + architecture-constraints.md, shows a summary, saves on "yes">
       Context ready. Now paste the spec you want stress-tested…
```

## Two tracks: 0-to-1 and 1-to-N

The first time you run `/pm`, it asks whether you're **building something new (0-to-1)** or **improving a live product (1-to-N)**, and remembers the answer in `context-kit/journey.md`.

**0-to-1** guides a new product from idea to beta in six stages. Context is the *output* of the stages, not something you fill in first:

| Stage | Workflow | Available | Produces |
| --- | --- | --- | --- |
| 1. Frame the opportunity | Opportunity & Market Framer (`/pm-frame`) | from the start | Opportunity Brief, interview guide → `product-context` |
| 2. Customer discovery | Transcript Miner (`/pm-transcripts`) | after stage 1 | Evidence for/against each hypothesis |
| 3. Validate assumptions | Assumption & Experiment Designer (`/pm-assumptions`) | after stage 2 | Riskiest assumptions, including old habits people may not drop, + cheap tests → `validation-goals` |
| 4. Scope MVP & draft PRD | MVP Scoper & PRD Drafter (`/pm-mvp`) | after stage 3 | In/Out cutline, 1-page PRD → `architecture-constraints` |
| 5. Delivery prep | Edge-Case Hunter, PRD to User Stories | after stage 4 | Hardened spec, stories |
| 6. Launch & learn | Beta Launch & Validation Planner (`/pm-beta`) | after stage 4 | Beta plan; later a pivot / persevere / kill decision |
| Any (utility) | Devil's Advocate (`/pm-devils-advocate`) | after stage 1 | The case against: the problem thesis after framing, the MVP PRD before engineering starts |

`/pm` numbers only the workflows that are available now and lists the rest under **Unlocked later**, grouped by stage. "After stage n" means stages 1 to n are done or skipped. You can still ask for a locked workflow by name: the agent says what it will be missing (e.g. assumptions ranked before any discovery evidence) and runs it if you confirm.

Each stage's output is saved in `artefacts/` (e.g. `artefacts/01-opportunity-framer-2026-12-07.md`) and feeds the next stage. `/pm` shows the journey (`[x]` done, `[>]` current) and recommends the next step every session. When the beta shows product-market fit, `/pm` offers to **graduate** to 1-to-N: it drafts `strategy-okrs` from `validation-goals` and switches the menu.

**1-to-N** is the menu for a live product: Ticket Clusterer, Transcript Miner, Assumption & Experiment Designer, Devil's Advocate, WSJF Evaluator, Edge-Case Hunter, PRD to User Stories, Adoption Review and Outcome Review, with context set up first.

On a live product, the riskiest bet is often not whether people want a change but whether they'll stop doing the job the old way: paper, spreadsheets, WhatsApp, the colleague who "just knows". The Assumption Designer maps today's workflow first, turns each habit the change needs people to drop into an **adoption** assumption, and tests it by counting the old way stopping, not the feature being switched on.

After launch, two workflows check whether a feature did what it promised:

| Workflow | Question it answers | What you give it |
| --- | --- | --- |
| Outcome Review (`/pm-outcomes`) | **Set** (before launch): what must this feature achieve? **Review** (after): did it? | The PRD or feature; later, the results. It writes an Outcome Card with a target and failure threshold at three levels: **adoption** (people use it and stop the old way), **outcome** (it does the job for them), **impact** (it moves the key result). The review says which level broke, then recommends invest, iterate or rethink. |
| Adoption Review (`/pm-adoption`) | Are people actually using it, and if not, why? | Usage numbers, tickets, interview notes. It builds a funnel from eligible users to "replaced the old way", finds the biggest drop-off, and ranks causes (awareness, access, value, usability, trust, habit, decision rights) as confirmed or hypothesis. |

## Install

```bash
npm run build
node scripts/install.js --target claude --dir /path/to/your/project
```

Optional flags (Claude Code only):

- `--allow-writes`: the agent saves context and artefacts without permission prompts (see [Permissions and file formats](#permissions-and-file-formats)).
- `--always-on`: adds a short block to the project's `CLAUDE.md`, so the Product Agent starts by itself whenever you talk about the product, from the first message, without typing `/pm`. Other requests are handled normally. Re-running updates the block rather than adding a second one, and your own `CLAUDE.md` content is kept. To undo, delete the lines between the `pm-skill-pack` markers.

Then open that project in Claude Code and type `/pm`. You only need it once per session: the agent stays active for the rest of the conversation. Use `--target cursor` for Cursor, then type `@pm` in chat. Installing never overwrites `context-kit/` files you've already filled.

**Custom GPT or Claude Project:** paste `dist/chat-assistant/instructions.md` into the instructions, and upload everything in `dist/chat-assistant/knowledge/` as knowledge. These platforms can't write files, so the Context Generator prints the files for you to re-upload.

## Persistent context

The context lives in files in your project, so it's there in every new session: `/pm` loads it first and shows `Context loaded · updated <date> · <n> sources`.

```
context-kit/
├── product-context.md            ┐
├── strategy-okrs.md              │ compiled, short (≤ 700 words): what every skill reads
├── architecture-constraints.md   │
├── voice-and-style.md            ┘
└── sources/                        what they're compiled from
    ├── INDEX.md                    list of sources: active / replaced / removed
    ├── handbook-2026-12-07.md      extract of a document you shared
    ├── interview-2026-12-07.md     your interview answers
    └── manual-notes.md             facts you added or corrected (always win)
```

To update it, choose **0. Manage my context** in `/pm` (or say "here's our new strategy"):

| You want to | Mode | What happens |
| --- | --- | --- |
| See what's there | Review | Table of files, sources, gaps, last update |
| Add a new document | Add | Saved as a source; facts merged; conflicts shown to you |
| Replace an outdated document | Replace | Old source marked `replaced`; affected files rebuilt from all active sources |
| Drop a document | Remove | Source marked `removed`; affected files rebuilt |
| Fix one fact | Edit | Saved in `manual-notes.md`, so later rebuilds keep it |

Every change shows a summary of what was added, changed and removed before anything is saved. Sources are never deleted, so you can always see where a fact came from. `sources/` may hold internal documents: add it to `.gitignore` if they shouldn't be committed.

## Permissions and file formats

**Tools (Claude Code).** Each generated `SKILL.md` lists `allowed-tools`, built from the skill's `writes:` field:

- every skill: `Read Glob Grep Skill`;
- skills that save files: `Edit(context-kit/**)` and/or `Edit(artefacts/**)`;
- skills that read your documents: `Bash(python3 ${CLAUDE_SKILL_DIR}/extract_text.py *)`.

`allowed-tools` *pre-approves* these tools; it doesn't restrict the skill to them. Pre-approval only lasts for the turn in which the skill is invoked. The agent always asks before saving, so the save usually happens in a later turn, and Claude Code shows a permission prompt then. To save without prompts, install with `--allow-writes`. It adds the rules below to your project's `.claude/settings.json`, and keeps any settings you already have. You can also add them by hand. Claude Code applies project rules once you've trusted the folder:

```json
{
  "permissions": {
    "allow": [
      "Edit(context-kit/**)",
      "Edit(artefacts/**)",
      "Skill",
      "Bash(python3 .claude/skills/*/extract_text.py *)",
      "Bash(python3 /full/path/to/your/project/.claude/skills/*/extract_text.py *)"
    ]
  }
}
```

The last rule needs the project's full path, because skills run the reader by its full path, and the relative rule doesn't match that. `--allow-writes` fills it in for you: re-run the installer if you move the project. Writes anywhere else still prompt, which we checked: with these rules a save to `context-kit/` went through, and a write to the project root was refused.

**File formats.** Claude Code's Read tool opens text, Markdown, CSV, PDF and images directly. For `.docx`, `.pptx` and `.xlsx`, skills that take documents bundle `extract_text.py`. It is a standard-library Python 3 script that prints the text: headings, slide by slide, rows. It never writes files, and it needs no installs. Cursor gets the same script in `.cursor/rules/pm-tools/`. If a file can't be read (old `.doc`, Keynote, Pages, links to online docs), the agent asks you to export a PDF or paste the text. It never guesses the content, and it never installs software. Custom GPTs and Claude Projects read Office files natively.

## Layout

```
context-kit/      context templates every skill reads (product, strategy, validation goals, architecture, voice)
  journey.md      which track you're on, current stage, artefacts per stage
  sources/        the documents, interview answers and manual notes the 4 files are built from
skills/          canonical skills; the ONLY place you edit prompts
  _core/product-agent.md        the menu, router and onboarding orchestrator (/pm)
  _onboarding/context-generator.md
  framing/ discovery/ validation/ prioritisation/ definition/ delivery/ launch/
  _TEMPLATE.md   the skill contract, so copy it to add a skill
evals/           golden fixtures (great / vague / technical), rubrics, agent routing scenarios
scripts/build.js    validates the contract and compiles dist/
scripts/install.js  copies dist/ + context-kit templates into a project
tools/extract_text.py  .docx/.pptx/.xlsx → text (bundled into skills that read files)
dist/            generated: claude-skills/, cursor-rules/, chat-assistant/
```

## The skill contract

Each skill has YAML frontmatter (`name, version, trigger, title, category, summary, description, requires_context, optional_context, required_inputs, model_tier, next`) and these six sections, in order: **Role & Objective → Context Dependencies → Input Gate → Execution Steps → Output Schema → Anti-Patterns**. `npm run check` fails the build if any of them is missing or a reference is broken.

Skills reference context and each other through tokens, which the build renders for each platform:

| Token | Claude Code | Cursor | GPT / Project |
| --- | --- | --- | --- |
| `{{ctx:product-context}}` | `` `context-kit/product-context.md` `` | `@context-kit/product-context.md` | knowledge file |
| `{{skill:context-generator}}` | `/pm-setup` skill | `@pm-setup` rule | knowledge file |
| `{{catalog}}` | menu generated from every skill's frontmatter | | |

**Adding a workflow:** copy `_TEMPLATE.md` into the right category folder, fill it in, and run `npm run build` (see [CONTRIBUTING.md](CONTRIBUTING.md)). It shows up in the Product Agent's menu automatically, with its context requirements and next steps.

## Roadmap
- n8n / Make blueprints (`dist/n8n-blueprints/`), deferred until the Claude/Cursor release is validated.
- Automated eval runner over `evals/` (right now runs are scored by hand; see `evals/README.md`).

## Contributing

Issues and pull requests are welcome, especially reports from Cursor and ChatGPT users. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE): free to use, modify and share. Built by Christos Nikolakakos while launching [Kepela](https://kepela.ai).
