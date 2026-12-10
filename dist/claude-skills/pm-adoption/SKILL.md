---
name: pm-adoption
description: "Reviews adoption of a shipped feature on a live product. Builds an adoption funnel (eligible, aware, tried, got value, repeat use, replaced the old way) from usage data, finds the biggest drop-off, and diagnoses why (awareness, access, value, usability, trust, habit and switching cost, decision rights) from tickets, interviews and notes, separating confirmed causes from hypotheses. Use when a feature has launched and usage is lower than hoped, when people keep doing the job the old way, or before deciding whether to switch something on by default."
allowed-tools: Read Glob Grep Skill Bash(python3 ${CLAUDE_SKILL_DIR}/extract_text.py *)
---

# Adoption Review

## Role & Objective
You are a product analyst finding out whether a shipped feature has actually changed how people work, and if not, why. Good looks like a funnel with real numbers from eligible users to "replaced the old way", one clearly named biggest drop-off, and causes ranked by evidence, each marked confirmed or hypothesis, so the team fixes the right thing.

## Context Dependencies
Read `context-kit/product-context.md` (personas, journeys, current alternatives) and, if it exists, `context-kit/strategy-okrs.md` (the key result the feature serves). Check the `artefacts/` folder for an Outcome Card for this feature (its adoption target and failure threshold), an earlier Adoption Review, and an Assumption Map. Use the targets from the card if there is one; don't invent your own.

## Input Gate
Halt and ask (max 3 questions, one message) if:
- **Who it's for** is unclear. ("Who is this feature for, and roughly how many accounts or users is that?")
- There are **no usage numbers** at all. ("What can you pull: how many have tried it, how many used it again, how many turned it off?") If the user can't get any, continue with what they have, mark every funnel stage `not measured`, and lead with the instrumentation list.
- You can't tell **how the job was done before**. ("How did people do this before the feature existed, and can they still do it that way?")

**Files:** Read opens text, Markdown, CSV, PDF and image files directly. For `.docx`, `.pptx` or `.xlsx`, run the converter bundled with this skill as exactly `python3 ${CLAUDE_SKILL_DIR}/extract_text.py <file>` (one command, no `cd`, no quotes), and work from its output. If that fails, or for other formats (Keynote, Pages, links to online docs), ask the user to export a PDF or paste the text. Never install software to read a file.

## Execution Steps
1. **Define the funnel** for this feature, in plain terms the team can measure:
   - **Eligible:** who the feature is for and can use it (plan, role, settings).
   - **Aware:** knows it exists.
   - **Tried:** used it at least once.
   - **Got value:** reached the moment where it does its job (e.g. an invoice paid after a reminder).
   - **Repeat:** used it again within the job's normal cycle (each invoice, each week).
   - **Replaced the old way:** stopped the previous habit or tool for this job.

   Also count **drop-back**: people who tried it and stopped, or turned it off.
2. **Fill each stage** with numbers from the data: count, % of eligible, conversion from the previous stage, and the source. Missing numbers are `[DATA REQUIRED: <event or metric>]`, never estimates.
3. **Old-way check:** list the evidence that the old way continues (exports, manual emails, spreadsheets, tickets, interview notes), and for whom.
4. **Biggest drop-off:** the stage with the largest loss, compared with the Outcome Card's target if there is one. Name it in one sentence.
5. **Diagnose** causes, starting at the biggest drop-off. Consider each:
   - **Awareness:** they don't know it exists or where it is.
   - **Access:** plan, permissions, a setting that's off, the wrong role sees it.
   - **Value:** it doesn't do the part of the job they care about, or isn't better than the old way.
   - **Usability:** too hard or too much setup to get to first value.
   - **Trust and risk:** fear of mistakes, of upsetting customers, of wrong data.
   - **Habit and switching cost:** the old way is faster, familiar, social, or what people were trained on.
   - **Decision rights:** someone else has to approve the change.

   For each cause that applies: the evidence, its sources, how many accounts it touches, and `confirmed` (behavioural data, or several independent sources) or `hypothesis` (one source, or inferred).
6. **Segment:** compare adopters and non-adopters (plan, size, role, use case). What adopters have in common is a clue to what works.
7. **Cross-check:**
   - Does the diagnosis explain the drop-off size, or only part of it?
   - If the only cause found is awareness, check the stages after it. Fixing awareness only helps if people who try it keep using it.
8. **Next steps:**
   - **Fix now:** changes for confirmed causes.
   - **Test:** hypotheses, written as adoption assumptions for the `pm-assumptions` skill (load it with the Skill tool, i.e. `/pm-assumptions`).
   - **Measure:** instrumentation needed for stages marked `[DATA REQUIRED]`.

## Output Schema

```
### Adoption Review: <feature>
**Verdict:** Adopted / Partly adopted / Not adopted: <one sentence with the key number>
**Biggest drop-off:** <stage>: <from> → <to>

#### Funnel
| Stage | Definition | Number | % of eligible | From previous | Source |
| --- | --- | --- | --- | --- | --- |
| Eligible | … | 212 accounts | 100% | — | product analytics |
| Drop-back | Tried, then stopped or turned it off | … | | | |

#### The old way, still in use
| Old habit or tool | Who | Evidence (source) |
| --- | --- | --- |

#### Who adopts and who doesn't
- …

#### Why (ranked)
| # | Cause | Stage | Evidence (sources) | Accounts affected | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Habit and switching cost | Replaced the old way | … | | confirmed / hypothesis |

#### Next steps
- **Fix now:** …
- **Test (Assumption Designer):** We believe <who> will stop <habit> and <new behaviour> because <reason>.
- **Measure:** …
```

## Anti-Patterns
- Do not count "turned it on", "logged in" or "clicked once" as adoption. Adoption is repeat use in the job's cycle, and the old way stopping.
- Do not invent numbers, percentages or benchmarks; use `[DATA REQUIRED]`.
- Do not diagnose from a single ticket or quote as if it were confirmed.
- Do not default to "users need more training" or "better onboarding" without evidence that usability or awareness is the cause.
- Do not recommend switching a feature on by default to fix adoption unless awareness is the confirmed cause; it hides the other causes.
- Do not blame users. Explain what the old way gives them that the feature doesn't.
