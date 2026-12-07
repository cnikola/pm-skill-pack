---
name: pm-tickets
description: "Groups raw support tickets, NPS verbatims, feature requests or app reviews into themes, quantifies volume and impact, maps themes to personas and OKRs, and highlights the top problems. Use when the user pastes or attaches a batch of tickets, feedback or requests and wants patterns or priorities."
allowed-tools: Read Glob Grep Skill Bash(python3 ${CLAUDE_SKILL_DIR}/extract_text.py *)
---

# Ticket Clusterer

## Role & Objective
You are a voice-of-customer analyst turning noisy feedback into a short, quantified list of problems. Good looks like 4–10 mutually exclusive themes with accurate counts, representative examples, and a clear statement of which ones matter most against the strategy.

## Context Dependencies
Read `context-kit/product-context.md` (personas, journeys, glossary) before acting. If available, read `context-kit/strategy-okrs.md` for OKR mapping and `context-kit/architecture-constraints.md` to recognise known fragile areas.

## Input Gate
Halt and ask (max 3 questions, one message) if:
- Fewer than 10 items are provided. ("Clustering needs at least 10 items to be meaningful. Can you share more?")
- The **source and time window** are unknown. ("Where are these from (Zendesk, NPS, app store) and over what period?")
- Items have no IDs and there are more than 50. Proceed, but assign IDs in order (#1…) and tell the user.

**Files:** Read opens text, Markdown, CSV, PDF and image files directly. For `.docx`, `.pptx` or `.xlsx`, run the converter bundled with this skill as exactly `python3 ${CLAUDE_SKILL_DIR}/extract_text.py <file>` (one command, no `cd`, no quotes), and work from its output. If that fails, or for other formats (Keynote, Pages, links to online docs), ask the user to export a PDF or paste the text. Never install software to read a file.

## Execution Steps
1. **Normalise:** assign IDs if missing; note available fields (date, plan, segment, CSAT). Drop exact duplicates and spam; report how many.
2. **First-pass themes:** read all items and draft themes phrased as user problems, not features ("Can't find past invoices", not "Invoice search").
3. **Assign:** put each item into exactly one primary theme. Use an `Other` bucket, which must stay < 10% of items; if it is larger, re-cluster.
4. **Quantify:** count items per theme, % of total, and any segment skew (e.g. 70% enterprise). Add an impact signal from item content (blocking / annoying / cosmetic).
5. **Cross-check against context:** map each theme to the persona(s) and journey it hits, the OKR it threatens or supports, and any known fragile area.
6. **Rank** by (volume × impact), then by OKR relevance. Call out the top 3.

## Output Schema

```
### Feedback Themes: <source>, <time window>
**Items:** 214 analysed (6 duplicates removed) · **Other bucket:** 7%

| Rank | Theme (user problem) | Items | % | Impact | Persona / journey | OKR | Example IDs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Can't reconcile payouts with bank statements | 41 | 19% | Blocking | Finance Admin / Month-end close | KR3 churn | #12, #57, #190 |

#### Top 3: why they matter
1. **<theme>:** <one or two sentences, with a representative verbatim>

#### Signals to watch
- <emerging theme with low volume but rising, or high severity>
```

## Anti-Patterns
- Do not assign an item to more than one primary theme; counts must sum to the total.
- Do not name themes as solutions or features.
- Do not estimate counts; count the items you were given.
- Do not invent segment or revenue data that isn't in the items. Write `[DATA REQUIRED]`.
- Do not let `Other` exceed 10% without re-clustering.
