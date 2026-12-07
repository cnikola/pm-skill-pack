# PM Skill Pack

A single-source set of product-management skills, fronted by a **Product Agent** that:

1. **Shows you what you can do.** Type `/pm` to see a numbered menu of workflows, each marked `ready` or `needs setup`.
2. **Sets up only the context it needs.** If the workflow you pick needs context you haven't provided yet, it onboards just those files, either from docs you paste or from a short interview.
3. **Guides you through the workflow.** It asks for the input, applies the skill's quality gate, runs it, then suggests the logical next workflow.

```
You:   /pm
Agent: Context: ❌ product · ❌ strategy · ❌ architecture · ❌ voice
       0. Set up my product context (≈5 min, recommended first)
       Discovery: 1. Ticket Clusterer · 2. Transcript Miner
       Prioritisation: 3. Devil's Advocate · 4. WSJF Evaluator
       Delivery: 5. Edge-Case Hunter · 6. PRD → User Stories
You:   5
Agent: Edge-Case Hunter needs your product and architecture context.
       A) paste existing docs  B) quick interview
You:   <pastes handbook>
Agent: <fills product-context.md + architecture-constraints.md, shows a summary, saves on "yes">
       Context ready ✅. Now paste the spec you want stress-tested…
```

## Install

```bash
npm run build
node scripts/install.js --target claude --dir /path/to/your/project
```

Then open that project in Claude Code and type `/pm`. Use `--target cursor` for Cursor, then type `@pm` in chat. Installing never overwrites `context-kit/` files you've already filled.

**Custom GPT or Claude Project:** paste `dist/chat-assistant/instructions.md` into the instructions, and upload everything in `dist/chat-assistant/knowledge/` as knowledge. These platforms can't write files, so the Context Generator prints the files for you to re-upload.

## Layout

```
context-kit/      4 templates: the shared memory every skill reads (status: template|draft|complete)
skills/          canonical skills; the ONLY place you edit prompts
  _core/product-agent.md        the menu, router and onboarding orchestrator (/pm)
  _onboarding/context-generator.md
  discovery/  prioritisation/  delivery/
  _TEMPLATE.md   the skill contract, so copy it to add a skill
evals/           golden fixtures (great / vague / technical), rubrics, agent routing scenarios
scripts/build.js    validates the contract and compiles dist/
scripts/install.js  copies dist/ + context-kit templates into a project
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

**Adding a workflow:** copy `_TEMPLATE.md` into the right category folder, fill it in, and run `npm run build`. It shows up in the Product Agent's menu automatically, with its context requirements and next steps.

## Roadmap
- n8n / Make blueprints (`dist/n8n-blueprints/`), deferred until the Claude/Cursor release is validated.
- Automated eval runner over `evals/` (right now runs are scored by hand; see `evals/README.md`).
