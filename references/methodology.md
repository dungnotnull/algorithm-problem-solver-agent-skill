# Methodology Framework

Complete reference for the problem-solving methodologies used by the Algorithm Problem Solver skill, based on Polya's framework, pattern recognition principles, and systematic solution generation.

## Table of Contents

1. [Polya's Four-Step Framework](#polyas-four-step-framework)
2. [Pattern Recognition Methodology](#pattern-recognition-methodology)
3. [Multi-Solution Generation](#multi-solution-generation)
4. [Evaluation & Scoring](#evaluation--scoring)
5. [Context-Aware Recommendations](#context-aware-recommendations)

---

## Polya's Four-Step Framework

George Polya's "How to Solve It" (1945) provides the foundational methodology for mathematical and algorithmic problem solving.

### Step 1: Understand the Problem

**Goal**: Complete comprehension before attempting solution.

**Questions to Ask**:
1. What is the unknown? What are we trying to find?
2. What are the data? What information is given?
3. What are the constraints? Limitations, conditions, requirements?
4. Is the problem sufficiently determined? Do we have enough information?

**Techniques**:

```markdown
## Problem Restatement Template

**Input**: [Describe input format, types, ranges]
**Output**: [Describe output format, what to return]
**Constraints**:
- Time limit: [X seconds]
- Space limit: [X MB]
- Input range: [Specific limits]
- Special conditions: [Edge cases, requirements]

**Examples**:
- Example 1: input → output
- Example 2: input → output

**Clarifying Questions**:
- Can input be empty?
- Are there duplicates?
- What if no solution exists?
- Are inputs sorted?
- What about negative values?
```

**Understanding Checklist**:
- [ ] Identified input format and data types
- [ ] Identified output format and requirements
- [ ] Understood all constraints (time, space, input range)
- [ ] Considered edge cases (empty, single element, boundaries)
- [ ] Understood relationship between input and output
- [ ] Verified examples match understanding

### Step 2: Devise a Plan

**Goal**: Find connection between data and unknown. Design the approach.

**Planning Strategies**:

**Strategy 1: Look for Patterns**
- Does this match known problem types?
- What patterns apply? (Two pointers, DP, Greedy, etc.)
- Can I map this to a solved problem?

**Strategy 2: Simplify**
- Solve a smaller version first
- What if constraints were relaxed?
- Solve for special cases

**Strategy 3: Work Backward**
- Start from the desired output
- What must be true just before final answer?
- Continue backward to input

**Strategy 4: Consider Analogies**
- Similar problems I've solved?
- Similar data structures?
- Similar operations required?

**Planning Template**:

```markdown
## Plan Template

**Pattern Identified**: [Pattern name]
**Rationale**: [Why this pattern fits]

**Approach Options**:
1. **Brute Force**: [Description]
   - Time: O(...)
   - Space: O(...)
   - Correctness: [Why it works]

2. **Optimized ([Pattern])**: [Description]
   - Time: O(...)
   - Space: O(...)
   - Correctness: [Why it works]

3. **Alternative**: [Description]
   - Time: O(...)
   - Space: O(...)
   - Correctness: [Why it works]

**Selected Approach**: [Which approach and why]
**Key Insights**:
- [Insight 1]
- [Insight 2]
- [Insight 3]
```

### Step 3: Carry Out the Plan

**Goal**: Execute the plan with care and patience.

**Execution Principles**:

1. **Implement systematically**
   - Follow the plan step by step
   - Don't skip steps or make mental leaps
   - Verify each component

2. **Handle edge cases**
   - Empty input
   - Single element
   - Boundary values
   - Duplicate values
   - Negative values

3. **Code structure**
   ```
   Input validation → Preprocessing → Core algorithm → Result formatting → Output
   ```

4. **Test as you go**
   - Verify with simple examples
   - Check boundary conditions
   - Use assertions for invariants

**Execution Checklist**:
- [ ] Implemented according to plan
- [ ] All edge cases handled
- [ ] Code is clean and readable
- [ ] Tested with provided examples
- [ ] Tested with additional cases
- [ ] Time and space within constraints

### Step 4: Look Back (Review)

**Goal**: Verify and extend the solution.

**Review Questions**:

1. **Correctness**
   - Can I prove it's correct?
   - Did I test all edge cases?
   - Are there counterexamples?

2. **Efficiency**
   - Is this the best complexity?
   - Can I optimize further?
   - Are there unnecessary operations?

3. **Alternative approaches**
   - Can I solve it differently?
   - Is another approach better for this context?
   - What are the trade-offs?

4. **Extension**
   - What if constraints change?
   - Can this be generalized?
   - What variations can I handle?

**Review Template**:

```markdown
## Review Template

**Correctness Verification**:
- [ ] Tested with all examples
- [ ] Tested edge cases (empty, single, boundary)
- [ ] Tested stress cases (max input, worst case)
- [ ] Proof of correctness: [Brief proof]

**Complexity Analysis**:
- Time: [Big-O analysis]
- Space: [Big-O analysis]
- Is this optimal? [Yes/No and why]

**Alternative Approaches**:
1. [Alternative approach]
   - Pros: [Advantages]
   - Cons: [Disadvantages]
   - When to use: [Context]

**Optimizations Made**:
- [Optimization 1]: [What and why]
- [Optimization 2]: [What and why]

**Potential Improvements**:
- [Improvement 1]
- [Improvement 2]

**Follow-up Questions**:
- [What if X?] [Answer]
- [How would I handle Y?] [Answer]
```

---

## Pattern Recognition Methodology

### Recognition Process

**Step 1: Extract Key Features**

```
Input Analysis:
├─ Data structure: Array, String, Tree, Graph, Matrix
├─ Input characteristics:
│  ├─ Sorted vs Unsorted
│  ├─ Size range
│  ├─ Duplicate handling
│  └─ Value range
└─ Operations required:
   ├─ Search, insert, delete
   ├─ Modification vs Read-only
   └─ Single vs Multiple queries
```

**Step 2: Map to Patterns**

```
Feature → Pattern Mapping:
├─ Array + Pair finding → Two Pointers
├─ Array + Subarray → Sliding Window
├─ Linked List + Cycle → Fast & Slow Pointers
├─ Tree + Level processing → Level Order Traversal
├─ Dependencies → Topological Sort
├─ Optimization → DP or Greedy
└─ Exhaustive search → Backtracking
```

**Step 3: Validate Pattern**

```
Pattern Validation Checklist:
- [ ] Input constraints match pattern requirements
- [ ] Operations align with pattern strengths
- [ ] Complexity fits within limits
- [ ] Edge cases are manageable
```

### Pattern Decision Tree

```
Start
  ├─ Is input sorted?
  │  ├─ Yes → Can we use two pointers?
  │  │        ├─ Yes → Two Pointers
  │  │        └─ No → Binary Search
  │  └─ No → Is there a subarray/substring requirement?
  │           ├─ Yes → Sliding Window
  │           └─ No → Is it a tree/graph?
  │                    ├─ Yes → DFS/BFS/Level Order
  │                    └─ No → Need to count/optimizing?
  │                             ├─ Yes → DP
  │                             └─ No → Greedy/Simple
```

### Hybrid Approaches

Many problems require combining patterns:

```
Two Pointers + Sliding Window:
- Fixed-size window with two pointers
- Example: Find subarray of size k with given sum

DP + Binary Search:
- DP with binary search optimization
- Example: Longest Increasing Subsequence

Greedy + Heap:
- Greedy selection with heap management
- Example: Meeting Rooms II

BFS + State Compression:
- BFS with encoded state
- Example: Word Ladder II
```

---

## Multi-Solution Generation

### Generation Framework

Generate 3 distinct approaches when possible:

```
Approach Spectrum:
Brute Force ←───────────────────→ Optimal
   ↓                                    ↓
- Establish correctness            - Best complexity
- Baseline for comparison         - Pattern-based
- Often O(n²) or O(n³)            - Often O(n) or O(n log n)

Alternative Approach:
- Different trade-off
- Space vs time
- Readability vs efficiency
```

### Approach Templates

#### Approach 1: Brute Force Template

```markdown
### Approach 1: Brute Force

**Strategy**: [Simple, direct approach]

**Algorithm**:
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Complexity**:
- Time: O([complexity])
- Space: O([complexity])

**Correctness**:
- Explains why it works
- Handles all cases (even if inefficiently)

**Code**:
```[language]
[code with comments]
```

**Pros**:
- Simple to understand
- Easy to implement
- Establishes correctness

**Cons**:
- Inefficient for large inputs
- May exceed time limits
- Not production-ready

**Score**: [calculated score]
```

#### Approach 2: Optimized Template

```markdown
### Approach 2: Optimized ([Pattern Name])

**Strategy**: [Pattern-based approach]

**Algorithm**:
1. [Step 1 with pattern application]
2. [Step 2 with pattern application]
3. [Step 3 with pattern application]

**Complexity**:
- Time: O([complexity])
- Space: O([complexity])

**Correctness**:
- Why the pattern applies
- Proof of correctness

**Code**:
```[language]
[code with comments explaining pattern]
```

**Pros**:
- Optimal complexity
- Pattern-based, reusable
- Production-ready

**Cons**:
- More complex to understand
- May require preprocessing
- Higher constant factors

**Score**: [calculated score]
```

#### Approach 3: Alternative Template

```markdown
### Approach 3: Alternative ([Alternative Strategy])

**Strategy**: [Different optimization or trade-off]

**Algorithm**:
1. [Alternative step 1]
2. [Alternative step 2]
3. [Alternative step 3]

**Complexity**:
- Time: O([complexity])
- Space: O([complexity])

**Correctness**:
- Why this alternative works
- When it's preferable

**Code**:
```[language]
[code with comments]
```

**Pros**:
- [Advantage 1]
- [Advantage 2]

**Cons**:
- [Disadvantage 1]
- [Disadvantage 2]

**Score**: [calculated score]
```

### Generation Rules

1. **Always include Brute Force** (if exists)
   - Provides baseline
   - Proves problem understanding
   - Useful for verification

2. **Always include Pattern-Based Optimal**
   - Uses identified pattern
   - Best theoretical complexity
   - Production-ready

3. **Include Alternative when**:
   - Different complexity trade-off exists
   - Different approach offers unique advantages
   - Multiple patterns apply
   - Context-specific optimization possible

---

## Evaluation & Scoring

### Scoring Framework

Multi-dimensional scoring across 5 criteria:

```python
def score_solution(solution, context):
    scores = {
        'time_efficiency': score_time_complexity(solution.time_complexity),
        'space_efficiency': score_space_complexity(solution.space_complexity),
        'implementation': score_implementation_complexity(solution.code),
        'readability': score_readability(solution.code, solution.explanation),
        'robustness': score_robustness(solution.edge_cases_handling)
    }

    # Context weighting
    weights = get_context_weights(context)

    final_score = sum(
        scores[criterion] * weights[criterion]
        for criterion in scores
    )

    return final_score
```

### Scoring Functions

#### Time Complexity Scoring

```python
def score_time_complexity(complexity, n=10**6):
    """
    Score based on operations for n = 10^6
    """
    complexity_scores = {
        'O(1)': 1.0,
        'O(log n)': 0.95,
        'O(n)': 0.90,
        'O(n log n)': 0.80,
        'O(n²)': 0.50,
        'O(n³)': 0.30,
        'O(2ⁿ)': 0.10,
        'O(n!)': 0.05
    }

    return complexity_scores.get(complexity, 0.25)
```

#### Space Complexity Scoring

```python
def score_space_complexity(complexity):
    """
    Score based on space usage
    """
    space_scores = {
        'O(1)': 1.0,        # In-place, optimal
        'O(log n)': 0.95,  # Stack/recursion overhead
        'O(n)': 0.70,      # Linear space
        'O(n²)': 0.40,     # Quadratic space
        'higher': 0.20     # Excessive
    }

    return space_scores.get(complexity, 0.50)
```

#### Implementation Complexity Scoring

```python
def score_implementation_complexity(code):
    """
    Score based on code complexity (inverse relationship)
    """
    lines_of_code = count_effective_lines(code)
    cyclomatic_complexity = calculate_complexity(code)

    if lines_of_code <= 10 and cyclomatic_complexity <= 3:
        return 1.0  # Trivial
    elif lines_of_code <= 20 and cyclomatic_complexity <= 5:
        return 0.8  # Simple
    elif lines_of_code <= 40 and cyclomatic_complexity <= 8:
        return 0.6  # Moderate
    elif lines_of_code <= 80 and cyclomatic_complexity <= 12:
        return 0.4  # Complex
    else:
        return 0.2  # Very Complex
```

#### Readability Scoring

```python
def score_readability(code, explanation):
    """
    Score based on code quality and explanation
    """
    score = 0.5  # Base score

    # Code structure
    if has_clear_variable_names(code): score += 0.1
    if has_meaningful_comments(code): score += 0.1
    if has_consistent_style(code): score += 0.1

    # Explanation
    if explanation is clear and concise: score += 0.1
    if explanation covers approach: score += 0.1

    return min(score, 1.0)
```

#### Robustness Scoring

```python
def score_robustness(edge_case_handling):
    """
    Score based on edge case coverage
    """
    critical_cases = [
        'empty_input',
        'single_element',
        'all_same',
        'already_sorted',
        'no_solution'
    ]

    handled = sum(
        1 for case in critical_cases
        if edge_case_handles(case)
    )

    return handled / len(critical_cases)
```

### Context-Aware Weighting

```python
def get_context_weights(context):
    """
    Adjust weights based on context
    """
    base_weights = {
        'time_efficiency': 0.25,
        'space_efficiency': 0.15,
        'implementation': 0.20,
        'readability': 0.15,
        'robustness': 0.15,
        'interview_suitability': 0.05,
        'production_suitability': 0.03,
        'contest_suitability': 0.02
    }

    if context == 'interview':
        # Favor readable, explainable code
        base_weights['readability'] = 0.25
        base_weights['implementation'] = 0.25
        base_weights['time_efficiency'] = 0.20

    elif context == 'production':
        # Favor robust, maintainable code
        base_weights['robustness'] = 0.25
        base_weights['readability'] = 0.20
        base_weights['production_suitability'] = 0.10

    elif context == 'contest':
        # Maximize efficiency
        base_weights['time_efficiency'] = 0.35
        base_weights['space_efficiency'] = 0.25
        base_weights['contest_suitability'] = 0.10

    return base_weights
```

---

## Context-Aware Recommendations

### Context Profiles

#### Interview Context

**Priorities**:
1. **Readability**: Code should be easy to explain
2. **Communication**: Clear reasoning and insights
3. **Moderate complexity**: Optimal but understandable
4. **Edge cases**: Show thoroughness

**Recommended Approach**:
- Start with brute force (shows understanding)
- Optimize to pattern-based solution
- Explain trade-offs clearly
- Handle edge cases explicitly

**Example Recommendation**:
```markdown
For an interview, I recommend the **Two Pointers Approach** because:

1. **Readable**: Easy to explain step-by-step
2. **Efficient**: O(n) time, O(1) space
3. **Pattern-based**: Shows pattern knowledge
4. **Discussable**: Trade-offs are clear

**Interview Strategy**:
1. Start with brute force O(n²) to show understanding
2. Identify the pattern (sorted array + pair finding)
3. Apply two pointers for O(n) solution
4. Discuss edge cases (no solution, duplicates)
5. Mention alternative (hash map) and trade-offs
```

#### Production Context

**Priorities**:
1. **Robustness**: Handle all edge cases
2. **Maintainability**: Clean, documented code
3. **Performance**: Consistent, predictable behavior
4. **Testability**: Easy to test and verify

**Recommended Approach**:
- Well-tested, validated solution
- Clear documentation
- Comprehensive error handling
- Predictable performance

**Example Recommendation**:
```markdown
For production use, I recommend the **Hash Map Approach** because:

1. **Robust**: Handles all cases reliably
2. **Maintainable**: Clear logic, easy to modify
3. **Testable**: Deterministic behavior
4. **Performance**: Consistent O(n) time

**Production Considerations**:
- Add input validation
- Handle null/empty inputs gracefully
- Log edge cases for monitoring
- Include comprehensive unit tests
- Document complexity and assumptions
```

#### Contest Context

**Priorities**:
1. **Time Efficiency**: Fastest possible solution
2. **Space Efficiency**: Minimize memory usage
3. **Simplicity**: Quick to implement correctly
4. **Reliability**: Avoid tricky edge cases

**Recommended Approach**:
- Most efficient algorithm
- Space-optimized implementation
- Proven, tested approach
- Avoid creative but risky solutions

**Example Recommendation**:
```markdown
For contest programming, I recommend the **Optimized DP Approach** because:

1. **Time**: O(n²) fits within constraints
2. **Space**: O(n) with optimization
3. **Reliability**: Well-tested pattern
4. **Implementation**: Straightforward to code

**Contest Strategy**:
- Use pattern recognition quickly
- Implement optimal solution directly
- Test with provided examples
- Submit and verify
```

### Recommendation Template

```markdown
## Recommended Solution: [Solution Name]

**Context**: [Interview/Production/Contest]

**Overall Score**: [Score]/1.0

**Reasoning**:
- [Reason 1 with context justification]
- [Reason 2 with context justification]
- [Reason 3 with context justification]

**Score Breakdown**:
| Criterion | Weight | Score | Weighted |
|-----------|--------|-------|----------|
| Time Efficiency | [W] | [S] | [W×S] |
| Space Efficiency | [W] | [S] | [W×S] |
| Implementation | [W] | [S] | [W×S] |
| Readability | [W] | [S] | [W×S] |
| Robustness | [W] | [S] | [W×S] |

**Key Insights**:
1. [Insight 1]
2. [Insight 2]
3. [Insight 3]

**Common Pitfalls**:
- [Pitfall 1 and how to avoid]
- [Pitfall 2 and how to avoid]

**When to Consider Alternatives**:
- [Alternative]: [When to use it instead]
- [Alternative]: [When to use it instead]
```

---

## Test Case Generation

### Test Case Categories

#### Normal Cases

Test typical, expected inputs:

```python
normal_cases = [
    {
        'description': 'Typical input with average values',
        'input': [example input],
        'expected': [expected output]
    },
    {
        'description': 'Another typical scenario',
        'input': [example input],
        'expected': [expected output]
    }
]
```

#### Edge Cases

Test boundary conditions:

```python
edge_cases = [
    {
        'description': 'Empty input',
        'input': [],
        'expected': [handle appropriately]
    },
    {
        'description': 'Single element',
        'input': [single],
        'expected': [handle appropriately]
    },
    {
        'description': 'Two elements',
        'input': [a, b],
        'expected': [handle appropriately]
    },
    {
        'description': 'All elements same',
        'input': [x, x, x, ...],
        'expected': [handle appropriately]
    },
    {
        'description': 'Already sorted',
        'input': [1, 2, 3, ...],
        'expected': [handle appropriately]
    },
    {
        'description': 'Reverse sorted',
        'input': [..., 3, 2, 1],
        'expected': [handle appropriately]
    }
]
```

#### Stress Cases

Test large inputs and worst-case scenarios:

```python
stress_cases = [
    {
        'description': 'Maximum size input',
        'input': [max allowed],
        'expected': [handle within time limits]
    },
    {
        'description': 'Worst case for algorithm',
        'input': [worst case input],
        'expected': [handle appropriately]
    },
    {
        'description': 'No solution exists',
        'input': [impossible case],
        'expected': [indicate no solution]
    }
]
```

### Test Case Template

```python
def generate_test_cases(problem_type, constraints):
    """Generate comprehensive test cases"""

    test_cases = {
        'normal': generate_normal_cases(problem_type),
        'edge': generate_edge_cases(problem_type, constraints),
        'stress': generate_stress_cases(constraints)
    }

    return test_cases
```

---

This methodology framework provides the complete foundation for systematic problem solving, solution generation, and evaluation. Use these techniques when implementing the algorithm problem solver skill.
