# Complexity Analysis Framework

Comprehensive guide for analyzing time and space complexity of algorithms, following the framework from Introduction to Algorithms (CLRS) and Algorithm Design (Kleinberg & Tardos).

## Table of Contents

1. [Foundations](#foundations)
2. [Asymptotic Notation](#asymptotic-notation)
3. [Complexity Classes](#complexity-classes)
4. [Analysis Techniques](#analysis-techniques)
5. [Common Patterns Analysis](#common-patterns-analysis)
6. [Amortized Analysis](#amortized-analysis)
7. [Trade-off Analysis](#trade-off-analysis)

---

## Foundations

### Why Complexity Analysis Matters

Complexity analysis answers three fundamental questions:

1. **Scalability**: How does the algorithm behave as input size grows?
2. **Feasibility**: Will this complete within time/memory constraints?
3. **Comparison**: Which approach is better for this specific problem?

### Analysis Dimensions

| Dimension | Questions | Units |
|-----------|-----------|-------|
| Time | How many operations? | Comparisons, assignments, basic ops |
| Space | How much memory? | Bytes, objects, stack frames |
| I/O | How many disk/network accesses? | Reads, writes, messages |

---

## Asymptotic Notation

### Big-O (Upper Bound)

**Definition**: f(n) = O(g(n)) if ∃ c > 0, n₀ such that f(n) ≤ c·g(n) for all n ≥ n₀

**Meaning**: f grows no faster than g (worst case)

```python
# Example: Linear search is O(n)
def linear_search(arr, target):
    for element in arr:  # At most n iterations
        if element == target:
            return True
    return False
```

### Big-Omega (Lower Bound)

**Definition**: f(n) = Ω(g(n)) if ∃ c > 0, n₀ such that f(n) ≥ c·g(n) for all n ≥ n₀

**Meaning**: f grows at least as fast as g (best case)

### Big-Theta (Tight Bound)

**Definition**: f(n) = Θ(g(n)) if f(n) = O(g(n)) AND f(n) = Ω(g(n))

**Meaning**: f grows at the same rate as g (exact bound)

```python
# Example: Accessing array element is Θ(1)
def access(arr, index):
    return arr[index]  # Exactly one operation
```

### Little-o and Little-omega

- **f(n) = o(g(n))**: f is dominated by g (strictly smaller)
- **f(n) = ω(g(n))**: f dominates g (strictly larger)

---

## Complexity Classes

### Common Time Complexities (Ordered)

| Notation | Name | Example | n=10⁶ operations |
|----------|------|---------|------------------|
| O(1) | Constant | Array access | Instant |
| O(log n) | Logarithmic | Binary search | ~20 operations |
| O(n) | Linear | Single pass | 1 second |
| O(n log n) | Linearithmic | Merge sort | ~20 seconds |
| O(n²) | Quadratic | Nested loops | ~11 days |
| O(n³) | Cubic | Triple nested loops | ~31,000 years |
| O(2ⁿ) | Exponential | Brute force subsets | Universe heat death |
| O(n!) | Factorial | Permutations | Beyond comprehension |

### Complexity Class Decision Tree

```
Is the problem about search in sorted data?
├─ Yes → O(log n) via binary search
└─ No → Can we process each element once?
    ├─ Yes → O(n) or O(n log n)
    │   └─ Need ordering? → O(n log n) for sorting
    │   └─ Single pass sufficient → O(n)
    └─ No → Must we compare all pairs?
        ├─ Yes → O(n²) or O(n³)
        └─ No → Exponential or factorial (likely NP-hard)
```

---

## Analysis Techniques

### Counting Primitive Operations

**Step 1**: Identify basic operations (comparisons, assignments, arithmetic)

**Step 2**: Count operations in terms of n

**Step 3**: Express in asymptotic notation

```python
# Analysis example
def bubble_sort(arr):
    n = len(arr)                      # O(1)
    for i in range(n):                # n iterations
        for j in range(0, n-i-1):     # n-i-1 iterations
            if arr[j] > arr[j+1]:     # O(1) comparison
                arr[j], arr[j+1] = arr[j+1], arr[j]  # O(1) swap

# Total operations:
# Inner loop: Σ(i=0 to n-1) (n-i-1) = n(n-1)/2 = O(n²)
```

### Recurrence Relations

For recursive algorithms, express running time as recurrence:

**Linear Search**: T(n) = T(n-1) + O(1) → T(n) = O(n)

**Binary Search**: T(n) = T(n/2) + O(1) → T(n) = O(log n)

**Merge Sort**: T(n) = 2T(n/2) + O(n) → T(n) = O(n log n)

**Master Theorem**: For T(n) = aT(n/b) + f(n):

```
If f(n) = n^(log_b(a) ± ε):
├─ f(n) < n^(log_b(a)): T(n) = Θ(n^(log_b(a)))
├─ f(n) = n^(log_b(a)): T(n) = Θ(n^(log_b(a)) × log n)
└─ f(n) > n^(log_b(a)): T(n) = Θ(f(n))
```

### Recursion Tree Method

Draw tree representing recursive calls, sum work at each level.

**Example**: T(n) = 2T(n/2) + O(n)

```
Level 0: O(n)           ──┐
Level 1: O(n/2) + O(n/2) │ Total per level: O(n)
Level 2: O(n/4) × 4      │ Number of levels: log n
...                      │ Total: O(n log n)
Level log n: O(1) × n   ──┘
```

---

## Common Patterns Analysis

### Loops

**Single Loop**: O(n)
```python
for i in range(n):
    O(1) operation
```

**Nested Loops**: O(n²)
```python
for i in range(n):
    for j in range(n):
        O(1) operation
```

**Two Pointers**: O(n)
```python
left, right = 0, n-1
while left < right:
    O(1) operation
    left += 1 or right -= 1  # Only one moves each iteration
```

**Sliding Window**: O(n)
```python
for right in range(n):
    add_to_window(arr[right])
    while condition:
        remove_from_window(arr[left])
        left += 1
# Each element added once, removed once → O(2n) = O(n)
```

### Recursion

**Tail Recursion**: O(n) time, O(n) space (stack)
```python
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
```

**Binary Recursion**: Often O(2ⁿ) without memoization
```python
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)  # O(2ⁿ) without memo
```

**Divide and Conquer**: Varies by splitting
```python
def binary_search(arr, target, left, right):
    if left > right:
        return -1
    mid = (left + right) // 2
    if arr[mid] == target:
        return mid
    elif arr[mid] < target:
        return binary_search(arr, target, mid+1, right)  # Half size
    else:
        return binary_search(arr, target, left, mid-1)   # Half size
# T(n) = T(n/2) + O(1) = O(log n)
```

### Data Structures

**Array Operations**:
- Access: O(1)
- Search (unsorted): O(n)
- Search (sorted): O(log n)
- Insert at end: O(1) amortized
- Insert at beginning: O(n)
- Delete: O(n)

**Hash Table Operations** (average case):
- Insert, delete, search: O(1)
- Worst case (all collisions): O(n)

**Binary Search Tree Operations** (average case):
- Insert, delete, search: O(log n)
- Worst case (skewed): O(n)

**Heap Operations**:
- Insert: O(log n)
- Extract-min/max: O(log n)
- Peek: O(1)
- Build heap: O(n)

---

## Amortized Analysis

### Definition

Amortized analysis spreads cost of expensive operations over sequence of operations. Useful when operations vary in cost.

### Techniques

**Aggregate Method**: Total cost for n operations / n

```python
# Dynamic array insertion
# Most insertions: O(1)
# Occasional resize: O(n)
# Amortized: O(1)

def insert(arr, element):
    if arr.is_full():
        arr.resize(2 * capacity)  # O(n) copy
    arr.add(element)  # O(1)

# Analysis:
# n insertions → at most log n resizes
# Total work: n + n/2 + n/4 + ... = 2n = O(n)
# Amortized per insertion: O(2n)/n = O(1)
```

**Accounting Method**: Assign cost to operations, some "save" for expensive ops

```python
# Stack with multipop
push(x):  cost = 2 (charge 2, use 1, save 1)
pop():    cost = 0 (use saved credit)
multipop(k): cost = 0 (use saved credits)

# Each element saves credit when pushed
# When popped (even by multipop), uses saved credit
# Amortized: O(1) per operation
```

**Potential Method**: Define potential function Φ measuring prework done

```
amortized_cost = actual_cost + Φ(D_i) - Φ(D_{i-1})

# Dynamic array example:
# Φ(array) = 2×(size - capacity/2)
# When inserting into full array: Φ decreases → pays for resize
```

---

## Trade-off Analysis

### Time vs Space

**More time, less space**:
```python
# Generate Fibonacci numbers on demand
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)  # O(2ⁿ) time, O(n) space (stack)
```

**Less time, more space**:
```python
# Memoized Fibonacci
def fibonacci_memo(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
    memo[n] = fibonacci_memo(n-1, memo) + fibonacci_memo(n-2, memo)
    return memo[n]  # O(n) time, O(n) space
```

**Optimal balance**:
```python
# Iterative Fibonacci - O(n) time, O(1) space
def fibonacci_iter(n):
    if n <= 1:
        return n
    prev, curr = 0, 1
    for _ in range(2, n+1):
        prev, curr = curr, prev + curr
    return curr
```

### Time vs Code Complexity

```python
# Simple but slow: O(n²) bubble sort
def bubble_sort(arr):
    n = len(arr)
    for i in range(n):
        for j in range(0, n-i-1):
            if arr[j] > arr[j+1]:
                arr[j], arr[j+1] = arr[j+1], arr[j]

# Complex but fast: O(n log n) merge sort
def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)
```

### Accuracy vs Efficiency

```python
# Exact: O(n) linear search
def linear_search(arr, target):
    for i, element in enumerate(arr):
        if element == target:
            return i
    return -1

# Approximate: O(log n) binary search (requires sorted)
def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1
```

---

## Complexity by Algorithm Category

### Sorting Algorithms

| Algorithm | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Counting Sort | O(n+k) | O(n+k) | O(n+k) | O(k) | Yes |
| Radix Sort | O(nk) | O(nk) | O(nk) | O(n+k) | Yes |

### Search Algorithms

| Algorithm | Data Structure | Average | Worst | Space |
|------------|---------------|---------|-------|--------|
| Linear Search | Array | O(n) | O(n) | O(1) |
| Binary Search | Sorted Array | O(log n) | O(log n) | O(1) |
| BST Search | BST | O(log n) | O(n) | O(1) |
| Hash Lookup | Hash Table | O(1) | O(n) | O(n) |

### Graph Algorithms

| Algorithm | Time | Space | Use Case |
|-----------|------|-------|----------|
| BFS | O(V + E) | O(V) | Shortest path (unweighted) |
| DFS | O(V + E) | O(V) | Path existence, topology |
| Dijkstra | O((V + E) log V) | O(V) | Shortest path (weighted) |
| Bellman-Ford | O(VE) | O(V) | Negative edges |
| Floyd-Warshall | O(V³) | O(V²) | All-pairs shortest |
| Prim's MST | O(E log V) | O(V) | Minimum spanning tree |
| Kruskal's MST | O(E log E) | O(V) | Minimum spanning tree |
| Topological Sort | O(V + E) | O(V) | Dependency ordering |

### Dynamic Programming Patterns

| Pattern | Time | Space | Example |
|---------|------|-------|---------|
| 0/1 Knapsack | O(nW) | O(nW) → O(W) | Subset selection |
| Unbounded Knapsack | O(nW) | O(W) | Coin change |
| Longest Common Subseq | O(mn) | O(mn) → O(n) | LCS |
| Edit Distance | O(mn) | O(mn) → O(n) | String matching |
| Palindrome Subseq | O(n²) | O(n²) | LPS |

---

## Practical Guidelines

### When to Optimize

**Don't optimize if**:
- Input size is small (n < 100)
- Code runs infrequently
- Optimization adds significant complexity
- Premature optimization

**Optimize if**:
- Input size is large (n > 10⁴)
- Code is in hot path (called frequently)
- Memory or time constraints are tight
- Measured performance is unacceptable

### Optimization Strategy

1. **Measure first**: Profile to find actual bottlenecks
2. **Choose right algorithm**: Better asymptotic complexity
3. **Tune constants**: Reduce constant factors
4. **Cache results**: Avoid redundant computation
5. **Parallelize**: Use multiple cores/threads (when possible)

### Complexity Estimation Rules

```
Loops: O(n) per level
Nested loops: Multiply complexities
Consecutive loops: Add complexities
Logarithmic: Halving/doubling each step
Recursion: Solve recurrence or use recursion tree
Data structure ops: Look up standard complexities
```

---

## Cheat Sheet

### Quick Complexity Lookup

```python
# Common operations and their complexities
operation_complexity = {
    # Arrays
    'array_access': (1, 1),           # (time, space)
    'array_search_linear': ('n', 1),
    'array_search_binary': ('log n', 1),
    'array_insert_end': (1, 1),
    'array_insert_begin': ('n', 1),

    # Linked Lists
    'll_access': ('n', 1),
    'll_insert': (1, 1),
    'll_delete': ('n', 1),

    # Hash Tables
    'hash_insert': (1, 'n'),
    'hash_search': (1, 'n'),
    'hash_delete': (1, 'n'),

    # Trees
    'bst_search': ('log n', 1),
    'bst_insert': ('log n', 1),
    'bst_delete': ('log n', 1),

    # Heaps
    'heap_insert': ('log n', 1),
    'heap_extract': ('log n', 1),
    'heap_peek': (1, 1),

    # Sorting
    'sort_merge': ('n log n', 'n'),
    'sort_quick': ('n log n', 'log n'),
    'sort_heap': ('n log n', 1),
}
```

### Common Mistakes

1. **Assuming average case**: Always consider worst case
2. **Ignoring space complexity**: Time isn't everything
3. **Counting lines of code**: Complexity ≠ code length
4. **Forgetting constants**: O(n) can be 1000n or n
5. **Premature optimization**: Measure first, then optimize

---

This framework provides the complete foundation for rigorous complexity analysis. Use these techniques when analyzing algorithms for the algorithm problem solver skill.
