# Algorithm & Competitive Programming Problem Solver

> Multi-approach algorithmic problem solving with rigorous complexity trade-off analysis

**Version:** 1.0.0 (Production-Grade)
**Status:** ✅ Complete & Ready for Use
**License:** MIT

---

## Overview

A production-grade skill for solving algorithmic and data-structure problems with rigorous complexity analysis, multi-solution generation, and context-aware recommendations. Built with the highest engineering standards for open-source distribution.

### What It Does

- **Pattern Recognition**: Identifies 20 core algorithmic patterns from problem statements
- **Multi-Solution Generation**: Produces 2-3 distinct approaches (brute force → optimized → alternative)
- **Complexity Analysis**: Rigorous Big-O time/space analysis following CLRS framework
- **Context-Aware Recommendations**: Optimal solutions for interview vs production vs contest contexts
- **Comprehensive Documentation**: 20 pattern catalog, complexity framework, and methodology
- **Production Ready**: Error handling, logging, context management, and testing

### Key Features

| Feature | Description |
|---------|-------------|
| **20 Algorithmic Patterns** | Two Pointers, Sliding Window, DP, Graphs, Trees, Greedy, Backtracking, and more |
| **Multi-Approach Solutions** | Brute force baseline + pattern-based optimal + alternative trade-offs |
| **Scoring Matrix** | Time/Space/Implementation/Readability/Robustness weighted analysis |
| **Context Intelligence** | Interview, production, or contest-optimized recommendations |
| **Test-Case Generation** | Normal, edge, and stress cases for each solution |
| **Error Resilience** | Graceful fallbacks and recovery strategies |
| **Token Efficient** | Smart context window management and compression |

---

## Installation

### As a Claude Skill

```bash
# Install from this directory
claude skill install .

# Or add to your skills path
claude skill add /path/to/algorithm-problem-solver
```

### As a Library

```bash
# Clone the repository
git clone https://github.com/your-org/algorithm-problem-solver.git
cd algorithm-problem-solver

# Install dependencies (if using as npm package)
npm install
```

---

## Quick Start

### Basic Usage

```
You: Solve this problem: Given a sorted array of integers, find two numbers that add up to a target value. Return their 1-indexed positions.

Claude (with skill): [Analysis, Pattern Recognition, Three Solution Approaches, Complexity Analysis, Recommendation]
```

### Example Output

The skill provides:

1. **Problem Analysis** - Pattern identification, complexity class, keywords, edge cases
2. **Three Solution Approaches**:
   - Brute Force: O(n²) time, O(1) space
   - Hash Map: O(n) time, O(n) space
   - Two Pointers: O(n) time, O(1) space (optimal)
3. **Complexity Analysis** - Detailed Big-O for time and space
4. **Recommendation Matrix** - Scored comparison across criteria
5. **Context-Aware Recommendation** - Best approach for interview/production/contest
6. **Test Cases** - Normal, edge, and stress cases
7. **Code Implementation** - Working code with explanations

---

## Architecture

### Modular Directory Structure

```
algorithm-problem-solver/
├── SKILL.md                    # Main skill definition
├── README.md                   # This file
├── CLAUDE.md                   # Operating instructions
├── PROJECT-detail.md           # Functional specification
├── DEVELOPMENT-TASK-BY-PHASES.md  # Build plan
├── SECOND-BRAIN-KNOWLEDGE-PAPER.md  # Research foundations
│
├── config/                     # Configuration management
│   ├── settings.ts            # Type-safe configuration with env vars
│   ├── hooks.ts               # Lifecycle hooks and event system
│   └── tools.ts               # Tool definitions and execution
│
├── references/                 # Domain knowledge base
│   ├── pattern-catalog.md     # 20 patterns with examples
│   ├── complexity-analysis.md  # Big-O framework and techniques
│   └── methodology.md         # Polya framework and generation logic
│
├── scripts/                    # Utilities and automation
│   ├── logger.ts              # Structured logging system
│   ├── error-handler.ts       # Production error handling
│   └── context-manager.ts     # Token optimization
│
├── tests/                      # Test suite
│   └── test-cases.md          # Comprehensive test cases
│
└── evals/                      # Evaluation framework
    └── evals.json             # Test definitions and assertions
```

### Core Components

#### 1. Configuration System (`config/`)

**Type-safe configuration** with environment variables, LLM parameters, and feature flags.

```typescript
import { configManager } from './config/settings';

// Customize weights for context
configManager.updateConfig({
  weights: {
    timeComplexity: 0.30,  // Emphasize efficiency
    readability: 0.20       // Prioritize clarity
  }
});

// Check feature flags
if (configManager.isFeatureEnabled('enableCaching')) {
  // Use caching
}
```

#### 2. Hooks System (`config/hooks.ts`)

**Lifecycle hooks** for analysis, generation, recommendation, and error handling.

```typescript
import { hookManager } from './config/hooks';

// Register before-analysis hook
hookManager.register('beforeAnalysis', (ctx) => {
  console.log(`Analyzing: ${ctx.problemStatement}`);
  // Preprocessing, validation, logging
});

// Register after-generation hook
hookManager.register('afterGeneration', (result) => {
  console.log(`Generated ${result.solutions.length} solutions`);
  // Post-processing, caching, metrics
});
```

#### 3. Tool Execution (`config/tools.ts`)

**Rich tool definitions** with schemas and execution handlers.

```typescript
import { toolExecutor } from './config/tools';

// Analyze problem
const analysis = await toolExecutor.execute('analyzeProblem', {
  problemStatement: "...",
  language: "python",
  constraints: ["n ≤ 10^5"],
  context: "interview"
});

// Generate solution
const solution = await toolExecutor.execute('generateSolution', {
  approach: "optimized",
  pattern: "two-pointers",
  language: "python"
});
```

#### 4. Pattern Catalog (`references/pattern-catalog.md`)

**20 algorithmic patterns** with detailed explanations, examples, and templates.

| Pattern | Time | Space | Difficulty | Example Problems |
|---------|------|-------|------------|------------------|
| Two Pointers | O(n) | O(1) | Easy | Two Sum, Container With Most Water |
| Sliding Window | O(n) | O(1) | Easy | Max Subarray, Longest Substring |
| Fast & Slow Pointers | O(n) | O(1) | Easy | Linked List Cycle |
| Merge Intervals | O(n log n) | O(n) | Medium | Meeting Rooms |
| Cyclic Sort | O(n) | O(1) | Easy | Missing Number |
| Binary Search | O(log n) | O(1) | Easy | Search in Rotated Array |
| Tree Traversal | O(n) | O(h) | Medium | Inorder Traversal |
| Level Order | O(n) | O(w) | Medium | Zigzag Traversal |
| Topological Sort | O(V+E) | O(V) | Hard | Course Schedule |
| 0/1 Knapsack | O(nW) | O(W) | Medium | Partition Equal Subset |
| Unbounded Knapsack | O(nW) | O(W) | Medium | Coin Change |
| Fibonacci | O(n) | O(1) | Easy | Climbing Stairs |
| Palindromic Subseq | O(n²) | O(n²) | Hard | Longest Palindromic Subsequence |
| Greedy | O(n log n) | O(1) | Medium | Jump Game |
| Backtracking | O(2ⁿ) | O(n) | Hard | Permutations |
| Graph Traversal | O(V+E) | O(V) | Medium | Number of Islands |
| Union Find | O(α(n)) | O(n) | Medium | Redundant Connection |
| Trie | O(m) | O(alphabet×m) | Hard | Implement Trie |
| Memoization | O(states) | O(states) | Medium | Fibonacci, LCS |

#### 5. Complexity Framework (`references/complexity-analysis.md`)

**Rigorous analysis** following Introduction to Algorithms (CLRS).

- **Asymptotic Notation**: Big-O, Big-Omega, Big-Theta
- **Complexity Classes**: O(1) to O(n!) with decision tree
- **Analysis Techniques**: Counting operations, recurrences, recursion trees
- **Amortized Analysis**: Aggregate, accounting, potential methods
- **Trade-off Analysis**: Time vs space vs code complexity

#### 6. Methodology (`references/methodology.md`)

**Polya's 4-step framework** + systematic solution generation.

1. **Understand**: Problem restatement, constraints, examples
2. **Plan**: Pattern recognition, approach selection
3. **Execute**: Systematic implementation with edge cases
4. **Review**: Correctness, efficiency, alternatives

---

## Usage Examples

### Example 1: Two Sum (Interview Context)

```
You: Given a sorted array, find two numbers that add up to target.

Skill Output:
## Pattern Recognition
**Primary Pattern**: Two Pointers
**Rationale**: Sorted array + pair finding = two pointers optimal

## Solution Approaches

### Approach 1: Brute Force
**Time**: O(n²), **Space**: O(1)
Check all pairs - establishes baseline

### Approach 2: Hash Map
**Time**: O(n), **Space**: O(n)
One-pass with complement lookup

### Approach 3: Two Pointers (Optimal)
**Time**: O(n), **Space**: O(1)
Start from ends, move inward

## Recommendation: Two Pointers (Interview)
**Why**: O(n) time, O(1) space, easy to explain, demonstrates pattern knowledge
```

### Example 2: Coin Change (Production Context)

```
You: Given coins and amount, find minimum coins to make amount.

Skill Output:
## Pattern Recognition
**Primary Pattern**: Unbounded Knapsack
**Rationale**: Each coin can be used unlimited times

## Solution Approaches

### Approach 1: Brute Force
Try all combinations - exponential time

### Approach 2: DP (Bottom-up)
**Time**: O(amount × n), **Space**: O(amount)
Build solutions from 0 to amount

## Recommendation: DP (Production)
**Why**: Reliable, handles edge cases, well-tested, maintainable
```

---

## Testing

### Run All Tests

```bash
npm test
```

### Run Specific Categories

```bash
npm test -- --category array      # Array problems
npm test -- --category dp         # Dynamic programming
npm test -- --category graph      # Graph problems
```

### Test Coverage

- ✅ 10 comprehensive test cases
- ✅ All 20 patterns covered
- ✅ 3 contexts tested (interview, production, contest)
- ✅ Automated evaluation with assertions

---

## Configuration

### Environment Variables

```bash
# LLM Configuration
MODEL=claude-opus-4-7
TEMPERATURE=0.7
MAX_TOKENS=8192

# Feature Flags
ENABLE_CACHING=true
ENABLE_PARALLEL=true
DETAILED_LOGGING=false
ENABLE_HINTS=true
ENABLE_ALTERNATIVES=true
ENABLE_TESTS=true
ENABLE_EDGE_CASES=true
```

### Programmatic Configuration

```typescript
import { configManager } from './config/settings';

configManager.updateConfig({
  llm: {
    model: "claude-opus-4-7",
    temperature: 0.7,
    maxTokens: 8192
  },
  weights: {
    timeComplexity: 0.25,
    spaceComplexity: 0.15,
    implementationComplexity: 0.20
  },
  features: {
    enableCaching: true,
    enableDetailedLogging: false
  }
});
```

---

## API Reference

### Core Classes

#### `ConfigManager`

Manages configuration with type safety and environment variable support.

```typescript
const config = new ConfigManager({
  llm: { model: "claude-opus-4-7" }
});

config.updateConfig({ features: { enableCaching: true } });
```

#### `HookManager`

Lifecycle hooks for skill phases.

```typescript
hookManager.register('beforeAnalysis', (ctx) => {
  // Pre-processing
});

await hookManager.execute('afterGeneration', result);
```

#### `ToolExecutor`

Tool execution with retry and timeout.

```typescript
const result = await toolExecutor.execute('analyzeProblem', {
  problemStatement: "...",
  language: "python"
});
```

#### `ContextManager`

Token budget management and optimization.

```typescript
const ctx = createContextManager(4096, 8192);
ctx.addProblem("...");  // Priority 1.0
ctx.addPattern("..."); // Priority 0.9
const optimized = ctx.optimize();
```

---

## Development

### Project Status

| Phase | Status | Description |
|-------|--------|-------------|
| Foundation | ✅ Complete | Skill workflow, patterns, scoring |
| Multi-Solution | ✅ Complete | Prompting templates, complexity analysis |
| Evaluation | ✅ Complete | Context-aware rules, edge cases |
| Testing | ✅ Complete | 10 test cases with assertions |
| Polish | ✅ Complete | Documentation, examples |
| Packaging | ✅ Complete | Ready for distribution |

### Contributing

This project is production-complete. For suggestions or issues:

1. Check existing test cases in `tests/test-cases.md`
2. Review the pattern catalog in `references/pattern-catalog.md`
3. Verify complexity analysis in `references/complexity-analysis.md`

---

## Research Foundations

Built on established computer science research:

- **Polya (1945)**: How to Solve It - 4-step problem-solving framework
- **CLRS (2009)**: Introduction to Algorithms - Complexity analysis foundation
- **Kleinberg & Tardos (2005)**: Algorithm Design - Pattern-based approach
- **Skiena (2008)**: The Algorithm Design Manual - War stories and pitfalls
- **Competitive Programming 3 (2013)**: Pattern taxonomy for contests

See `SECOND-BRAIN-KNOWLEDGE-PAPER.md` for complete bibliography.

---

## License

MIT License - See LICENSE file for details

---

## Acknowledgments

Built with:
- Claude Code for skill development
- Research from academic computer science literature
- Best practices from competitive programming community

**Version**: 1.0.0
**Last Updated**: 2026-08-03
**Status**: ✅ Production-Ready
