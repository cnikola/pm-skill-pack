---
name: example-skill                 # kebab-case, unique
version: 0.1.0
trigger: pm-example                 # becomes /pm-example in Claude Code, @pm-example in Cursor
title: Example Skill                # human name shown in the Product Agent menu
category: delivery                  # onboarding | framing | discovery | validation | prioritisation | definition | delivery | launch | measure | core
tracks: [0-to-1, 1-to-N]            # which tracks show this skill
stage: 5                            # 0-to-1 stage (1–6), or `any` for a utility usable at several stages; omit for 1-to-N-only skills
available_after: 4                  # 0-to-1 only: unlocked once stages 1..n are done or skipped (0 = from the start)
summary: One line shown in the Product Agent menu.
description: When to use this skill (Claude/Cursor use this to decide when to load it).
requires_context: [product-context, architecture-constraints]
requires_one_of: [strategy-okrs, validation-goals]   # optional: at least one must be filled; `artefact:<skill>` = a saved output of that skill counts
optional_context: [voice-and-style]
produces_context: []                # context files this skill's output feeds (saved via the context generator)
writes: []                          # folders this skill writes to itself: context-kit and/or artefacts (pre-approved in Claude Code)
required_inputs: [draft spec, target user]
model_tier: standard                # fast | standard | reasoning
next: [prd-to-stories]              # skills to offer after this one finishes
# chat_bundle: pm-reviews           # optional: share one ChatGPT knowledge file with related skills (Custom GPT limit: 20 files)
---

<!--
SKILL CONTRACT — every skill must contain these six H2 sections, in this order.
The build fails if one is missing.

Tokens rendered per platform by scripts/build.js:
  {{ctx:<file>}}    → path / mention of a context-kit file
  {{skill:<name>}}  → how to invoke another skill on that platform
  {{artefacts}}     → where saved stage outputs live (artefacts/ folder)
  {{fileformats}}   → how to read user files, incl. .docx/.pptx/.xlsx (bundles tools/extract_text.py)
  {{readfiles}}     → how to find and read project files on that platform (Glob + Read in Claude Code, no shell)
  {{catalog}}       → generated menu of all skills (product-agent only)
-->

## Role & Objective
Two sentences maximum: the exact job, and what "good" looks like.

## Context Dependencies
Read {{ctx:product-context}} and {{ctx:architecture-constraints}} before acting.

## Input Gate
Halt and ask 2–3 targeted questions if any required input is missing.

## Execution Steps
1. Input → 2. Analysis → 3. Cross-check against context → 4. Output.

## Output Schema
Exact table / JSON / template.

## Anti-Patterns
- Do not …
