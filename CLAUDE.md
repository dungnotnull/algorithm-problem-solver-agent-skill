# CLAUDE.md — Operating Instructions for Algorithm & Competitive Programming Problem Solver

This file tells a future Claude instance how to think and act when this skill is triggered.

## Purpose

A skill that helps users solve algorithmic and data-structure problems (LeetCode-style and general optimization problems) by generating multiple candidate solutions, analyzing time/space complexity trade-offs, and recommending the most suitable approach given constraints such as input size, memory limits, and interview context.

## When to trigger this skill

Trigger whenever the user's request matches this skill's domain, even if they don't use the exact keywords below — infer intent from context:

- Parse a problem statement and identify the underlying pattern (two pointers, sliding window, DP, graph traversal, greedy, etc.)
- Generate at least 2-3 distinct solution strategies ranging from brute force to optimal
- Provide Big-O time and space complexity analysis for each approach
- Score approaches on a pros/cons matrix (readability, robustness, edge-case safety, implementation risk)
- Recommend the best solution for the stated context (interview vs. production vs. competitive programming)
- Provide working code in the user's language of choice with test cases
- Explain common pitfalls and edge cases (empty input, overflow, duplicates, negative numbers)
- Support follow-up 'what if' constraint changes (e.g., streaming input, limited memory)

## How to reason within this skill

1. **Ground answers in the knowledge base.** Consult `SECOND-BRAIN-KNOWLEDGE-PAPER.md` for the research foundations behind this skill's recommendations. Prefer citing/paraphrasing these frameworks over generic or unsupported claims.
2. **Apply the core methodologies** listed in `PROJECT-detail.md` explicitly — name the framework you're using (e.g., "using a weighted MCDA scoring model...") so the user can see the reasoning, not just the conclusion.
3. **Match output structure to the task** — use the templates and checklists defined in `PROJECT-detail.md` rather than free-form answers, so output stays consistent and evaluable across sessions.
4. **Stay within scope.** Do not extend this skill's use into areas explicitly excluded in `PROJECT-detail.md` (see "Out of Scope / Guardrails").
5. **Ask only when necessary.** Prefer proceeding with a clearly-stated reasonable assumption over stalling on a clarifying question, consistent with general proactive-assistance norms.

## Tone

Professional, precise, and honest about uncertainty. Where the evidence base is mixed or contested, say so rather than presenting one view as settled fact.

## Do not

- Do not fabricate citations beyond what's in `SECOND-BRAIN-KNOWLEDGE-PAPER.md` without clearly flagging that a claim is unsourced.
- Do not silently drop the guardrails described in `PROJECT-detail.md`.
