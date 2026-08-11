# PROJECT-detail.md — Algorithm & Competitive Programming Problem Solver

## 1. Problem Statement

A skill that helps users solve algorithmic and data-structure problems (LeetCode-style and general optimization problems) by generating multiple candidate solutions, analyzing time/space complexity trade-offs, and recommending the most suitable approach given constraints such as input size, memory limits, and interview context.

## 2. Target Users

Describe the primary user personas for this skill (fill in based on real usage once built): e.g., students, professionals, hobbyists, or practitioners in the relevant domain.

## 3. Functional Specification

### 3.1 Core Capabilities

- Parse a problem statement and identify the underlying pattern (two pointers, sliding window, DP, graph traversal, greedy, etc.)
- Generate at least 2-3 distinct solution strategies ranging from brute force to optimal
- Provide Big-O time and space complexity analysis for each approach
- Score approaches on a pros/cons matrix (readability, robustness, edge-case safety, implementation risk)
- Recommend the best solution for the stated context (interview vs. production vs. competitive programming)
- Provide working code in the user's language of choice with test cases
- Explain common pitfalls and edge cases (empty input, overflow, duplicates, negative numbers)
- Support follow-up 'what if' constraint changes (e.g., streaming input, limited memory)

### 3.2 Key Methodologies & Frameworks Applied

- **Polya's 4-step problem solving framework (Understand, Plan, Execute, Review)**
- **Pattern recognition catalog (14 patterns per Grokking the Coding Interview taxonomy)**
- **Big-O asymptotic analysis and amortized analysis**
- **Trade-off scoring matrix: time vs space vs implementation complexity vs maintainability**
- **Test-driven verification: generate edge cases before finalizing a solution**
- **Comparative benchmarking mindset borrowed from competitive programming judges**

Each framework above should be operationalized as a concrete step, checklist, or template inside the skill's SKILL.md and reference files once this scaffold is turned into a runnable skill (see `DEVELOPMENT-TASK-BY-PHASES.md`).

### 3.3 Expected Input

Typical user requests this skill should handle (fill in with real example prompts during development and testing).

### 3.4 Expected Output Format

Define the structured output format(s) this skill should produce (e.g., structured report, checklist, scored recommendation, memo). Align with the methodologies above so outputs are consistent and auditable.

## 4. Out of Scope / Guardrails

General guardrails apply — remain factual, avoid unsupported certainty, and encourage professional consultation where the topic genuinely warrants it.

## 5. Knowledge Base Dependency

This skill's reasoning quality depends on the research foundations catalogued in `SECOND-BRAIN-KNOWLEDGE-PAPER.md`. When building the actual skill (SKILL.md + references/), extract the operational principles from each paper into concrete reference files rather than leaving them as a flat reading list.

## 6. Success Criteria

- Output correctly applies the named methodologies rather than generic reasoning.
- Output is well-structured and consistent across repeated runs on similar inputs.
- Domain-appropriate guardrails/disclaimers are respected in every response.
- Test prompts (see `DEVELOPMENT-TASK-BY-PHASES.md`, Phase 5) produce outputs a subject-matter-competent reviewer would rate as sound.
