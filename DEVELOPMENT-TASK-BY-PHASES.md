# DEVELOPMENT-TASK-BY-PHASES.md — Algorithm & Competitive Programming Problem Solver

This is the phased build plan for turning this scaffold into a working Claude Skill, following the skill-creator methodology (draft → test → evaluate → iterate → package).

## Phase 1 - Foundation
**Goal:** Establish the skill's core reasoning workflow

**Tasks:**
- [ ] Draft SKILL.md with problem-intake and pattern-recognition instructions
- [ ] Define the pros/cons scoring rubric
- [ ] Create a taxonomy of 15-20 common algorithmic patterns as a reference file

## Phase 2 - Multi-Solution Generation
**Goal:** Implement the multi-approach generation logic

**Tasks:**
- [ ] Write prompting templates that force brute-force + optimized + alternative solutions
- [ ] Add complexity-analysis checklist
- [ ] Add language-specific code style guidance (Python, Java, C++, JS)

## Phase 3 - Evaluation & Recommendation
**Goal:** Build the recommendation engine logic

**Tasks:**
- [ ] Define context-aware recommendation rules (interview vs production vs contest)
- [ ] Add edge-case and stress-test generation guidance

## Phase 4 - Testing
**Goal:** Validate against real problem sets

**Tasks:**
- [ ] Create 15-20 test prompts spanning arrays, graphs, DP, greedy, strings
- [ ] Run and review outputs for correctness and clarity

## Phase 5 - Polish & Documentation
**Goal:** Finalize for distribution

**Tasks:**
- [ ] Write user-facing README with examples
- [ ] Optimize SKILL.md description for triggering
- [ ] Package the skill

## Final Step — Packaging

- [ ] Write the actual `SKILL.md` (name + description + body) based on the specification in `PROJECT-detail.md`
- [ ] Build any `references/`, `scripts/`, or `assets/` the skill needs
- [ ] Run the skill-creator evaluation loop (test prompts, review, iterate)
- [ ] Package the finished skill for distribution
