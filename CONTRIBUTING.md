# Contributing

Thanks for helping improve the PM Skill Pack. Skills are plain Markdown, so you don't need to code to contribute: most changes are to how a workflow thinks, asks or writes.

## Ways to help

- **Report how it went.** Ran a workflow and got a weak or wrong result? Tried it in Cursor or ChatGPT? [Open an issue](../../issues/new/choose). Reports from Cursor and ChatGPT are especially useful, because only Claude Code is regularly tested.
- **Improve a skill.** Sharpen its Input Gate questions, tighten its Anti-Patterns, or fix its output format.
- **Add a skill.** A new workflow, for either track.

## Setup

You need Node 18+ and Python 3. There are no packages to install.

```bash
git clone https://github.com/<you>/pm-skill-pack.git
cd pm-skill-pack
npm run build
node scripts/install.js --target claude --dir /path/to/a/test/project
```

Use a separate test project. Don't install into this repo, because it would overwrite the `context-kit/` templates.

## Rules of the road

1. **Edit `skills/`, never `dist/`.** `dist/` is generated. Change the source file, then run `npm run build` and commit both.
2. **Keep the contract.** Every skill has the frontmatter and six sections described in `skills/_TEMPLATE.md`: Role & Objective, Context Dependencies, Input Gate, Execution Steps, Output Schema, Anti-Patterns. `npm run check` tells you if something is missing.
3. **Use tokens, not paths.** Write `{{ctx:product-context}}`, `{{skill:context-generator}}`, `{{artefacts}}` and `{{fileformats}}`, so the build can render them for each platform.
4. **Never let a skill invent facts.** Missing data is `[DATA REQUIRED]`. Skills ask before saving anything.
5. **Bump the skill's `version`** when you change its behaviour.
6. **Mind the ChatGPT limits.** The Product Agent's instructions must stay under 8,000 characters, and the knowledge folder at 20 files or fewer. `npm run build:strict` checks both. If a new skill would go over 20 files, give it a `chat_bundle` to share one ChatGPT knowledge file with related skills (as Adoption Review and Outcome Review do).

## Adding a skill

1. Copy `skills/_TEMPLATE.md` into the right category folder (`framing/`, `discovery/`, `validation/`, `prioritisation/`, `definition/`, `delivery/`, `launch/`, `measure/`).
2. Fill in the frontmatter:
   - `tracks`: `0-to-1`, `1-to-N` or both.
   - For 0-to-1: `stage` (1–6, or `any` for a utility) and `available_after` (the stage that unlocks it; 0 = from the start).
   - `requires_context` and `produces_context`: which context files it reads and feeds.
   - `writes`: `context-kit` and/or `artefacts`, only if the skill saves files itself.
3. Write the six sections. Make the Input Gate specific: at most 3 questions, each with an example of a good answer.
4. Add a rubric in `evals/<skill-name>/rubric.md`, and a fixture in `evals/_fixtures/` if none fits. Use fictional companies only.
5. Run `npm run build:strict`. The skill appears in the Product Agent's menu automatically.
6. Try it in a test project: type `/pm` and run it end to end.

## Pull requests

- Keep one change per pull request, and say which skill(s) it touches and why.
- For behaviour changes, paste a short before/after excerpt from a real run, with fictional data.
- An automated check runs on every pull request. It checks the skill contract and the ChatGPT limits, that `dist/` was rebuilt, and that the file reader and the installer work. If it fails, the log says what to fix.

## Licence

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
