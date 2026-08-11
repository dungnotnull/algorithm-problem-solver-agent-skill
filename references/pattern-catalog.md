# Algorithmic Pattern Catalog

Complete reference for the 20 core algorithmic patterns used by the Algorithm Problem Solver skill. Each pattern includes description, complexity analysis, key indicators, example problems, code templates, and common pitfalls.

## Table of Contents

1. [Two Pointers](#1-two-pointers)
2. [Sliding Window](#2-sliding-window)
3. [Fast & Slow Pointers](#3-fast--slow-pointers)
4. [Merge Intervals](#4-merge-intervals)
5. [Cyclic Sort](#5-cyclic-sort)
6. [In-place Reversal](#6-in-place-reversal)
7. [Tree Traversal](#7-tree-traversal)
8. [Level Order Traversal](#8-level-order-traversal)
9. [Topological Sort](#9-topological-sort)
10. [Binary Search](#10-binary-search)
11. [0/1 Knapsack](#11-01-knapsack)
12. [Unbounded Knapsack](#12-unbounded-knapsack)
13. [Fibonacci Numbers](#13-fibonacci-numbers)
14. [Palindromic Subsequence](#14-palindromic-subsequence)
15. [Greedy](#15-greedy)
16. [Backtracking](#16-backtracking)
17. [Graph Traversal](#17-graph-traversal)
18. [Union Find](#18-union-find)
19. [Trie](#19-trie)
20. [Memoization](#20-memoization)

---

## 1. Two Pointers

### Description
Use two pointers moving through the array simultaneously to find pairs, triplets, or subarrays meeting criteria. One pointer typically starts at the beginning, the other at the end (or both start at beginning with different speeds).

### Complexity
- **Time**: O(n) - single pass through array
- **Space**: O(1) - only pointers stored

### Key Indicators
- Sorted array
- Find pair/triplet with target sum
- Remove duplicates from sorted array
- Palindrome checking
- "Pair", "two elements", "sum", "difference"

### When to Use
- Array is sorted (or can be sorted)
- Need to find pairs/triplets
- Need to compare elements from different positions
- Removing in-place duplicates

### Template Code

```python
def two_pointers_pattern(arr, target):
    left, right = 0, len(arr) - 1

    while left < right:
        current_sum = arr[left] + arr[right]

        if current_sum == target:
            return [left, right]  # Found pair
        elif current_sum < target:
            left += 1  # Need larger sum
        else:
            right -= 1  # Need smaller sum

    return []  # No pair found
```

### Example Problems
1. **Two Sum II - Input Array Is Sorted**: Find two numbers that add up to target
2. **3Sum**: Find all triplets summing to zero
3. **Container With Most Water**: Maximize area between two lines
4. **Valid Palindrome**: Check if string is palindrome
5. **Remove Duplicates from Sorted Array**: Remove duplicates in-place

### Common Pitfalls
- **Skipping duplicates**: In problems like 3Sum, must skip duplicate elements
- **Pointer direction**: Know when to increment which pointer
- **Overflow**: Sum of two numbers might overflow in some languages
- **Index handling**: Return values vs indices

### Variations
- **Opposite pointers**: Start at both ends (most common)
- **Same direction**: Both move forward at different speeds
- **Three pointers**: For problems like 4Sum

---

## 2. Sliding Window

### Description
Maintain a window [left, right] that expands/shrinks to find subarrays meeting criteria. Window size can be fixed or variable.

### Complexity
- **Time**: O(n) - each element added/removed at most once
- **Space**: O(k) - where k is window size (often O(1))

### Key Indicators
- Find subarray with property (sum, max, min)
- "Consecutive", "continuous", "subarray", "substring"
- Fixed size window (k) or variable size window
- Maximum/minimum subarray

### When to Use
- Finding subarrays with specific sum
- Finding longest/shortest substring with criteria
- Calculating moving averages
- Anagrams in strings

### Template Code

**Fixed Window:**
```python
def fixed_window_k(arr, k):
    window_sum = sum(arr[:k])
    max_sum = window_sum

    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]
        max_sum = max(max_sum, window_sum)

    return max_sum
```

**Variable Window:**
```python
def variable_window(arr, target):
    left = 0
    current_sum = 0

    for right in range(len(arr)):
        current_sum += arr[right]

        while current_sum >= target:
            if current_sum == target:
                return [left, right]
            current_sum -= arr[left]
            left += 1

    return []
```

### Example Problems
1. **Maximum Average Subarray I**: Find subarray of size k with maximum average
2. **Longest Substring Without Repeating Characters**: Variable window
3. **Minimum Window Substring**: Find minimum window containing all characters
4. **Permutation in String**: Check if s2 contains permutation of s1
5. **Subarray Product Less Than K**: Count subarrays with product < k

### Common Pitfalls
- **Window shrinking**: Don't forget to shrink window when condition violated
- **Edge cases**: Empty array, k > array length
- **Integer overflow**: Product of many numbers might overflow
- **Hash map management**: For variable windows with character counts

### Variations
- **Fixed size**: Window size is constant
- **Variable size**: Window expands/shrinks based on condition
- **At most/At least**: "At most K distinct" vs "Exactly K distinct"

---

## 3. Fast & Slow Pointers

### Description
Two pointers moving at different speeds (usually 2:1) to detect cycles or find middle elements. Slow pointer moves one step, fast pointer moves two steps.

### Complexity
- **Time**: O(n) - fast pointer traverses list
- **Space**: O(1) - only two pointers

### Key Indicators
- Cycle detection
- Find middle of linked list
- "Circular", "loop", "cycle", "middle"
- Linked list problems

### When to Use
- Detecting cycles in linked lists or arrays
- Finding middle element without extra pass
- Finding start of cycle
- Detecting palindrome in linked list

### Template Code

```python
def fast_slow_pointer(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    return slow  # Middle element
```

### Example Problems
1. **Linked List Cycle**: Detect if cycle exists
2. **Linked List Cycle II**: Find the start of cycle
3. **Middle of the Linked List**: Find middle node
4. **Palindrome Linked List**: Check if palindrome
5. **Happy Number**: Detect cycle in number transformation

### Common Pitfalls
- **Null checks**: Always check fast and fast.next before moving
- **Infinite loops**: Incorrect fast pointer movement
- **Finding cycle start**: Use the distance formula

### Mathematical Insight
When fast and slow meet inside cycle:
- Distance from head to cycle start: a
- Distance from cycle start to meeting point: b
- Cycle length: c
- Meeting condition: a + b = nc (fast completes n cycles)
- Therefore: a = c - b (start of cycle is c-b steps ahead)

---

## 4. Merge Intervals

### Description
Process overlapping intervals by sorting and merging. Used for scheduling, range problems, and overlap detection.

### Complexity
- **Time**: O(n log n) for sorting
- **Space**: O(n) for output (or O(1) if done in-place)

### Key Indicators
- Overlapping ranges
- Schedule meetings
- Merge overlapping intervals
- "Interval", "range", "overlap", "schedule"

### When to Use
- Merging overlapping intervals
- Finding meeting rooms needed
- Finding free time slots
- Inserting intervals into existing set

### Template Code

```python
def merge_intervals(intervals):
    if not intervals:
        return []

    # Sort by start time
    intervals.sort(key=lambda x: x[0])

    merged = [intervals[0]]

    for current in intervals[1:]:
        last = merged[-1]

        if current[0] <= last[1]:  # Overlapping
            last[1] = max(last[1], current[1])  # Merge
        else:
            merged.append(current)  # No overlap

    return merged
```

### Example Problems
1. **Merge Intervals**: Merge all overlapping intervals
2. **Insert Interval**: Insert interval into merged list
3. **Non-overlapping Intervals**: Find minimum intervals to remove
4. **Meeting Rooms I**: Check if all meetings can be attended
5. **Meeting Rooms II**: Find minimum meeting rooms required

### Common Pitfalls
- **Sorting**: Must sort by start time first
- **Edge cases**: Empty input, single interval
- **Inclusive vs exclusive**: Whether end point is included in overlap
- **Modifying during iteration**: Be careful with list modification

### Variations
- **Merge**: Combine overlapping intervals
- **Insert**: Add interval to existing merged set
- **Remove**: Minimum removals to make non-overlapping

---

## 5. Cyclic Sort

### Description
Sort numbers in range [1, n] by placing each number at its correct index. Time O(n) because we know exactly where each number belongs.

### Complexity
- **Time**: O(n) - each number placed at most once
- **Space**: O(1) - in-place sorting

### Key Indicators
- Numbers in range [1, n] or [0, n]
- Find missing/duplicate numbers
- "Missing", "duplicate", "cycle", "in-place"

### When to Use
- Finding missing numbers
- Finding duplicates
- Sorting when range is known
- Permutation problems

### Template Code

```python
def cyclic_sort(nums):
    i = 0

    while i < len(nums):
        correct = nums[i] - 1  # Correct index for this number

        if nums[i] != nums[correct]:
            nums[i], nums[correct] = nums[correct], nums[i]  # Swap
        else:
            i += 1

    return nums
```

### Example Problems
1. **Cyclic Sort**: Sort array of [1, n]
2. **Find the Missing Number**: Find missing number in [1, n]
3. **Find the Duplicate Number**: Find duplicate in [1, n]
4. **Find All Missing Numbers**: Find all missing numbers
5. **Find the Corrupt Pair**: Find duplicate and missing

### Common Pitfalls
- **Infinite loops**: Only increment i when number is in correct place
- **Index out of bounds**: Number might be outside [1, n] range
- **Duplicates**: Handle duplicate numbers correctly

### Why It Works
Since we know numbers are in range [1, n], number x belongs at index x-1. By swapping until each number is at its correct position, we achieve O(n) sorting without extra space.

---

## 6. In-place Reversal

### Description
Reverse linked lists or arrays in-place using pointer manipulation. Common technique for many linked list problems.

### Complexity
- **Time**: O(n) - single pass through elements
- **Space**: O(1) - only pointers stored

### Key Indicators
- Reverse list/array
- "Reverse", "swap", "rotate"
- In-place modification
- Linked list manipulation

### When to Use
- Reversing linked lists or arrays
- Rotating arrays
- Palindrome checking
- Reordering linked lists

### Template Code

**Linked List Reversal:**
```python
def reverse_linked_list(head):
    prev = None
    current = head

    while current:
        next_node = current.next  # Save next
        current.next = prev       # Reverse link
        prev = current            # Move prev
        current = next_node       # Move current

    return prev  # New head
```

**Array Reversal:**
```python
def reverse_in_place(arr):
    left, right = 0, len(arr) - 1

    while left < right:
        arr[left], arr[right] = arr[right], arr[left]
        left += 1
        right -= 1
```

### Example Problems
1. **Reverse Linked List**: Reverse entire list
2. **Reverse Linked List II**: Reverse portion of list
3. **Reverse Nodes in k-Group**: Reverse in groups of k
4. **Rotate Array**: Rotate array by k positions
5. **Palindrome Linked List**: Check if palindrome

### Common Pitfalls
- **Breaking links**: Always save next pointer before changing
- **Edge cases**: Empty list, single node
- **Return value**: Return new head (or old tail) correctly
- **k > length**: Handle case when k is larger than list length

---

## 7. Tree Traversal

### Description
Systematic visitation of tree nodes using DFS (in-order, pre-order, post-order) or BFS (level-order). Foundation for all tree problems.

### Complexity
- **Time**: O(n) - visit each node once
- **Space**: O(h) for recursion stack (or O(n) for iterative)

### Key Indicators
- Binary tree operations
- "In-order", "pre-order", "post-order"
- Path sum problems
- Tree modification

### When to Use
- Visiting all tree nodes
- Finding paths in trees
- Validating BST properties
- Converting between tree representations

### Template Code

**Recursive In-order:**
```python
def inorder_traversal(root):
    if not root:
        return []

    return inorder_traversal(root.left) + [root.val] + inorder_traversal(root.right)
```

**Iterative In-order:**
```python
def inorder_iterative(root):
    result = []
    stack = []
    current = root

    while current or stack:
        while current:
            stack.append(current)
            current = current.left

        current = stack.pop()
        result.append(current.val)
        current = current.right

    return result
```

**Morris Traversal (O(1) space):**
```python
def morris_inorder(root):
    result = []
    current = root

    while current:
        if not current.left:
            result.append(current.val)
            current = current.right
        else:
            # Find inorder predecessor
            predecessor = current.left
            while predecessor.right and predecessor.right != current:
                predecessor = predecessor.right

            if not predecessor.right:
                predecessor.right = current
                current = current.left
            else:
                predecessor.right = None
                result.append(current.val)
                current = current.right

    return result
```

### Example Problems
1. **Binary Tree Inorder Traversal**: Return in-order traversal
2. **Binary Tree Paths**: Find all root-to-leaf paths
3. **Path Sum**: Check if path with target sum exists
4. **Sum Root to Leaf Numbers**: Sum all root-to-leaf numbers
5. **Validate Binary Search Tree**: Check if BST is valid

### Common Pitfalls
- **Null checks**: Always check for None
- **Recursion depth**: Might exceed limit for very deep trees
- **Global variables**: Be careful with global state in recursive solutions

### Traversal Order Summary
| Order | Visit Order | Use Case |
|-------|-------------|----------|
| Pre-order | Root → Left → Right | Copy tree, prefix expression |
| In-order | Left → Root → Right | BST (sorted), infix expression |
| Post-order | Left → Right → Root | Delete tree, postfix expression |
| Level-order | Level by level | BFS, tree width |

---

## 8. Level Order Traversal

### Description
Breadth-first traversal of trees, processing nodes level by level. Uses queue for implementation.

### Complexity
- **Time**: O(n) - visit each node once
- **Space**: O(w) - where w is maximum tree width

### Key Indicators
- "Level order", "BFS", "level by level"
- Tree width, height calculation
- Level-specific processing
- Zigzag traversal

### When to Use
- Process nodes by level
- Find tree height or width
- Level-specific operations
- Zigzag or spiral traversals

### Template Code

**Standard Level Order:**
```python
from collections import deque

def level_order(root):
    if not root:
        return []

    result = []
    queue = deque([root])

    while queue:
        level = []
        level_size = len(queue)

        for _ in range(level_size):
            node = queue.popleft()
            level.append(node.val)

            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

        result.append(level)

    return result
```

**Zigzag Level Order:**
```python
def zigzag_level_order(root):
    if not root:
        return []

    result = []
    queue = deque([root])
    left_to_right = True

    while queue:
        level_size = len(queue)
        level = []

        for _ in range(level_size):
            node = queue.popleft()

            if left_to_right:
                level.append(node.val)
            else:
                level.insert(0, node.val)

            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

        result.append(level)
        left_to_right = not left_to_right

    return result
```

### Example Problems
1. **Binary Tree Level Order Traversal**: Standard BFS
2. **Zigzag Level Order Traversal**: Alternate direction each level
3. **Average of Levels in Binary Tree**: Calculate level averages
4. **Minimum Depth of Binary Tree**: Find shortest path to leaf
5. **Binary Tree Right Side View**: Rightmost nodes at each level

### Common Pitfalls
- **Queue management**: Process level_size elements at a time
- **Direction changes**: Reset direction correctly in zigzag
- **Null nodes**: Don't add None children to queue

---

## 9. Topological Sort

### Description
Linear ordering of vertices in DAG where for every directed edge (u, v), u comes before v. Uses DFS or Kahn's algorithm (BFS).

### Complexity
- **Time**: O(V + E) - process all vertices and edges
- **Space**: O(V) - for visited, stack, or queue

### Key Indicators
- Course scheduling / prerequisites
- Build dependencies
- Task ordering
- "Topological sort", "order", "prerequisite"

### When to Use
- Task scheduling with dependencies
- Course prerequisite ordering
- Build system dependency resolution
- Finding order in directed acyclic graph

### Template Code

**DFS Approach:**
```python
def topological_sort_dfs(num_courses, prerequisites):
    graph = {i: [] for i in range(num_courses)}
    for course, prereq in prerequisites:
        graph[prereq].append(course)

    visited = set()
    temp = set()
    order = []

    def dfs(node):
        if node in temp:
            return False  # Cycle detected
        if node in visited:
            return True  # Already processed

        temp.add(node)
        for neighbor in graph[node]:
            if not dfs(neighbor):
                return False

        temp.remove(node)
        visited.add(node)
        order.append(node)
        return True

    for node in range(num_courses):
        if node not in visited:
            if not dfs(node):
                return []  # Cycle exists

    return order[::-1]
```

**Kahn's Algorithm (BFS):**
```python
from collections import deque

def topological_sort_kahn(num_courses, prerequisites):
    graph = {i: [] for i in range(num_courses)}
    in_degree = {i: 0 for i in range(num_courses)}

    for course, prereq in prerequisites:
        graph[prereq].append(course)
        in_degree[course] += 1

    queue = deque([node for node in in_degree if in_degree[node] == 0])
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)

        for neighbor in graph[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)

    return order if len(order) == num_courses else []
```

### Example Problems
1. **Course Schedule**: Determine if can finish all courses
2. **Course Schedule II**: Return ordering of courses
3. **Alien Dictionary**: Determine order of alien language
4. **Sequence Reconstruction**: Verify unique topological order
5. **Minimum Height Trees**: Find minimum height trees (uses topological property)

### Common Pitfalls
- **Cycle detection**: DAG required; cycles mean no valid order
- **Multiple valid orders**: There can be multiple valid topological sorts
- **Empty graph**: Handle case with no edges

### Applications
- **Build systems**: Compile order
- **Task scheduling**: Dependency resolution
- **Package managers**: Installation order
- **Course planning**: Prerequisite satisfaction

---

## 10. Binary Search

### Description
Efficiently find element or condition in sorted array using divide and conquer. Reduces search space by half each iteration.

### Complexity
- **Time**: O(log n) - halves search space each step
- **Space**: O(1) - only pointers stored

### Key Indicators
- Sorted array
- "Find", "search", "minimum", "maximum"
- Monotonic predicate function
- "First", "last", "leftmost", "rightmost"

### When to Use
- Searching in sorted array
- Finding minimum/maximum in rotated sorted array
- Finding first/last occurrence
- Monotonic predicate evaluation

### Template Code

**Standard Binary Search:**
```python
def binary_search(nums, target):
    left, right = 0, len(nums) - 1

    while left <= right:
        mid = left + (right - left) // 2

        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1
```

**Leftmost (First) Occurrence:**
```python
def find_leftmost(nums, target):
    left, right = 0, len(nums) - 1
    result = -1

    while left <= right:
        mid = left + (right - left) // 2

        if nums[mid] == target:
            result = mid
            right = mid - 1  # Continue searching left
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return result
```

**Monotonic Predicate (First True):**
```python
def find_first_true(arr):
    left, right = 0, len(arr) - 1

    while left < right:
        mid = left + (right - left) // 2

        if predicate(mid):
            right = mid
        else:
            left = mid + 1

    return left if predicate(left) else -1
```

### Example Problems
1. **Binary Search**: Standard search in sorted array
2. **Search in Rotated Sorted Array**: Search in rotated array
3. **Find Minimum in Rotated Sorted Array**: Find pivot point
4. **Search Insert Position**: Find insertion point
5. **First Bad Version**: Find first bad version

### Common Pitfalls
- **Infinite loops**: Use correct loop condition and pointer updates
- **Integer overflow**: Use `mid = left + (right - left) // 2`
- **Off-by-one**: Careful with left and right bounds
- **Duplicate handling**: Use specific logic for first/last occurrence

### Variations
- **Standard**: Find exact match
- **Lower bound**: First element ≥ target
- **Upper bound**: First element > target
- **Rotated**: Search in rotated sorted array
- **Generic**: Any monotonic predicate

---

## 11. 0/1 Knapsack

### Description
DP pattern for selecting items with weights and values, where each item can be used at most once. Fundamental pattern for subset selection problems.

### Complexity
- **Time**: O(n × W) - n items, capacity W
- **Space**: O(n × W) for 2D, O(W) for optimized 1D

### Key Indicators
- Subset selection
- Maximum value with constraint
- "Each item can be used once"
- "Subset", "select", "pick"

### When to Use
- Subset sum problems
- Partition problems
- Target sum combinations
- Resource allocation

### Template Code

**2D DP:**
```python
def knapsack_01(weights, values, capacity):
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]

    for i in range(1, n + 1):
        for w in range(capacity + 1):
            if weights[i - 1] <= w:
                dp[i][w] = max(
                    dp[i - 1][w],  # Don't pick
                    dp[i - 1][w - weights[i - 1]] + values[i - 1]  # Pick
                )
            else:
                dp[i][w] = dp[i - 1][w]

    return dp[n][capacity]
```

**1D Optimized:**
```python
def knapsack_01_optimized(weights, values, capacity):
    dp = [0] * (capacity + 1)

    for weight, value in zip(weights, values):
        for w in range(capacity, weight - 1, -1):  # Reverse order
            dp[w] = max(dp[w], dp[w - weight] + value)

    return dp[capacity]
```

### Example Problems
1. **0/1 Knapsack**: Classic knapsack problem
2. **Partition Equal Subset Sum**: Can array be partitioned equally?
3. **Target Sum**: Add +/- to get target
4. **Subset Sum**: Is there subset with given sum?
5. **Last Stone Weight II**: Minimum possible weight

### Common Pitfalls
- **Array direction**: Must iterate backwards in 1D optimization
- **Index handling**: dp[i] represents first i items
- **Capacity bounds**: Check weight <= capacity

---

## 12. Unbounded Knapsack

### Description
DP pattern where items can be selected unlimited times. Similar to 0/1 knapsack but allows reuse.

### Complexity
- **Time**: O(n × W) - n items, capacity W
- **Space**: O(W) - 1D array sufficient

### Key Indicators
- Unlimited item usage
- "Unlimited", "infinite", "can reuse"
- Coin change problems
- Combination sum

### When to Use
- Coin change problems
- Unlimited combinations
- Word breaking
- Climbing stairs

### Template Code

```python
def unbounded_knapsack(weights, values, capacity):
    dp = [0] * (capacity + 1)

    for w in range(capacity + 1):
        for weight, value in zip(weights, values):
            if weight <= w:
                dp[w] = max(dp[w], dp[w - weight] + value)

    return dp[capacity]
```

### Example Problems
1. **Coin Change**: Minimum coins to make amount
2. **Coin Change 2**: Number of ways to make amount
3. **Combination Sum**: Find all combinations
4. **Word Break**: Can string be segmented?
5. **Integer Break**: Maximize product

### Common Pitfalls
- **Order matters**: Forward iteration (vs reverse for 0/1)
- **Combination vs permutation**: Different loop orders
- **Infinite solutions**: Need proper base case

---

## 13. Fibonacci Numbers

### Description
Classic DP pattern for problems where current state depends on previous states. Can be solved with recursion + memoization, tabulation, or space optimization.

### Complexity
- **Time**: O(n) - linear scan
- **Space**: O(n) for 2D, O(1) for optimized

### Key Indicators
- n-th term depends on previous terms
- "Ways to reach", "number of ways"
- Step climbing problems
- Staircase problems

### When to Use
- Counting ways to reach target
- Fibonacci-like sequences
- Climbing stairs
- Min/max cost paths

### Template Code

**Memoization (Top-Down):**
```python
def fibonacci_memo(n, memo={}):
    if n in memo:
        return memo[n]
    if n <= 1:
        return n

    memo[n] = fibonacci_memo(n - 1, memo) + fibonacci_memo(n - 2, memo)
    return memo[n]
```

**Tabulation (Bottom-Up):**
```python
def fibonacci_tab(n):
    if n <= 1:
        return n

    dp = [0] * (n + 1)
    dp[1] = 1

    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]

    return dp[n]
```

**Space Optimized:**
```python
def fibonacci_optimized(n):
    if n <= 1:
        return n

    prev2, prev1 = 0, 1

    for _ in range(2, n + 1):
        current = prev1 + prev2
        prev2, prev1 = prev1, current

    return prev1
```

### Example Problems
1. **Climbing Stairs**: Ways to climb n stairs
2. **Min Cost Climbing Stairs**: Minimum cost to reach top
3. **House Robber**: Max money without robbing adjacent
4. **Decode Ways**: Number of ways to decode message
5. **Paint House**: Minimum cost to paint houses

### Common Pitfalls
- **Base cases**: Correct initialization
- **Index handling**: Off-by-one errors
- **Integer overflow**: For large n

---

## 14. Palindromic Subsequence

### Description
DP pattern for finding palindromic subsequences, substrings, or partitions. Typically uses 2D DP with start and end indices.

### Complexity
- **Time**: O(n²) for most problems
- **Space**: O(n²) for 2D DP

### Key Indicators
- "Palindrome", "subsequence", "substring"
- Longest palindromic
- Palindrome partitioning
- String palindrome problems

### When to Use
- Finding palindromic substrings
- Minimum cuts for palindromic partitioning
- Longest palindromic subsequence
- Counting palindromic substrings

### Template Code

**Longest Palindromic Subsequence:**
```python
def longest_palindromic_subsequence(s):
    n = len(s)
    dp = [[0] * n for _ in range(n)]

    # Base case: single characters
    for i in range(n):
        dp[i][i] = 1

    # Fill from end to start
    for start in range(n - 1, -1, -1):
        for end in range(start + 1, n):
            if s[start] == s[end]:
                dp[start][end] = 2 + dp[start + 1][end - 1]
            else:
                dp[start][end] = max(dp[start + 1][end], dp[start][end - 1])

    return dp[0][n - 1]
```

**Palindromic Substrings:**
```python
def count_palindromic_substrings(s):
    n = len(s)
    count = 0

    for center in range(n):
        # Odd length palindromes
        left = right = center
        while left >= 0 and right < n and s[left] == s[right]:
            count += 1
            left -= 1
            right += 1

        # Even length palindromes
        left, right = center, center + 1
        while left >= 0 and right < n and s[left] == s[right]:
            count += 1
            left -= 1
            right += 1

    return count
```

### Example Problems
1. **Longest Palindromic Substring**: Find longest palindrome
2. **Longest Palindromic Subsequence**: Find LPS length
3. **Palindrome Partitioning**: Partition into palindromes
4. **Palindrome Partitioning II**: Minimum cuts needed
5. **Count Palindromic Substrings**: Count all palindromes

### Common Pitfalls
- **Substring vs subsequence**: Different approaches
- **DP order**: Fill diagonal, then process correctly
- **Center expansion**: Handle both odd and even lengths

---

## 15. Greedy

### Description
Make locally optimal choices at each step to achieve global optimum. Requires proof that greedy choice is safe.

### Complexity
- **Time**: O(n log n) typically (for sorting)
- **Space**: O(1) or O(n) depending on problem

### Key Indicators
- Local optimality → global optimality
- "Maximum", "minimum", "optimal"
- Interval scheduling
- Resource allocation

### When to Use
- Interval scheduling
- Minimum spanning tree
- Huffman coding
- Activity selection
- Fractional knapsack

### Template Code

**Activity Selection:**
```python
def activity_selection(activities):
    # Sort by end time
    activities.sort(key=lambda x: x[1])

    selected = [activities[0]]
    last_end = activities[0][1]

    for start, end in activities[1:]:
        if start >= last_end:
            selected.append((start, end))
            last_end = end

    return selected
```

### Example Problems
1. **Maximum Subarray**: Kadane's algorithm
2. **Jump Game**: Can you reach the end?
3. **Gas Station**: Find starting station
4. **Candy**: Distribute candies
5. **Partition Labels**: Partition string

### Common Pitfalls
- **Greedy doesn't always work**: Must prove correctness
- **Sorting criteria**: Choose correct key to sort by
- **Edge cases**: Empty input, single element

### When Greedy Fails
- Problems requiring global optimization
- Backtracking needed (greedy gets stuck)
- DP problems where order matters

---

## 16. Backtracking

### Description
Systematically explore solution space by building candidates incrementally and abandoning candidates that cannot lead to valid solution.

### Complexity
- **Time**: Exponential in worst case
- **Space**: O(n) for recursion stack

### Key Indicators
- "All possible", "combinations", "permutations"
- Constraint satisfaction
- Exhaustive search with pruning
- "Find all"

### When to Use
- Generate all permutations/combinations
- Constraint satisfaction problems
- N-Queens, Sudoku
- Word search, crossword

### Template Code

```python
def backtrack(path, options):
    if is_complete(path):
        add_to_results(path)
        return

    for option in options:
        if is_valid(option, path):
            path.add(option)
            backtrack(path, updated_options)
            path.remove(option)  # Backtrack
```

### Example Problems
1. **Subsets**: Generate all subsets
2. **Subsets II**: Generate subsets with duplicates
3. **Permutations**: Generate all permutations
4. **Permutations II**: Generate permutations with duplicates
5. **N-Queens**: Place N queens on N×N board

### Common Pitfalls
- **Missing pruning**: Need to avoid invalid branches
- **Duplicate handling**: Skip duplicates when needed
- **Base case**: Know when to stop recursion

---

## 17. Graph Traversal

### Description
Systematic exploration of graph vertices using DFS (depth-first) or BFS (breadth-first). Foundation for all graph problems.

### Complexity
- **Time**: O(V + E) - visit all vertices and edges
- **Space**: O(V) for visited set, stack, or queue

### Key Indicators
- Graph, tree problems
- "Connected", "path", "shortest"
- Network traversal
- Relationship mapping

### When to Use
- Find connected components
- Shortest path (unweighted)
- Cycle detection
- Path finding
- Graph coloring

### Template Code

**DFS (Recursive):**
```python
def dfs(graph, start, visited=None):
    if visited is None:
        visited = set()

    visited.add(start)
    process(start)  # Process current node

    for neighbor in graph[start]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)

    return visited
```

**BFS:**
```python
from collections import deque

def bfs(graph, start):
    visited = {start}
    queue = deque([start])

    while queue:
        node = queue.popleft()
        process(node)

        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return visited
```

### Example Problems
1. **Number of Islands**: Count connected components
2. **Clone Graph**: Deep copy graph
3. **Course Schedule**: Detect cycle in DAG
4. **Rotting Oranges**: BFS for infection spread
5. **Surrounded Regions**: Capture surrounded regions

### Common Pitfalls
- **Cycle detection**: Need visited set to avoid infinite loops
- **Graph representation**: Adjacency list vs matrix
- **Directed vs undirected**: Handle edges correctly

---

## 18. Union Find

### Description
Efficient data structure for managing disjoint sets with union and find operations. Almost constant time with path compression and union by rank.

### Complexity
- **Time**: O(α(n)) - inverse Ackermann function (nearly constant)
- **Space**: O(n) - for parent and rank arrays

### Key Indicators
- Dynamic connectivity
- "Connected component", "group", "merge"
- Partition problems
- Equivalence relations

### When to Use
- Dynamic connected components
- Kruskal's algorithm for MST
- Account merging
- Perimeter/area calculation

### Template Code

```python
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n

    def find(self, x):
        if self.parent[x] != x:
            self.parent[x] = self.find(self.parent[x])  # Path compression
        return self.parent[x]

    def union(self, x, y):
        root_x, root_y = self.find(x), self.find(y)

        if root_x == root_y:
            return False  # Already connected

        # Union by rank
        if self.rank[root_x] < self.rank[root_y]:
            self.parent[root_x] = root_y
        elif self.rank[root_x] > self.rank[root_y]:
            self.parent[root_y] = root_x
        else:
            self.parent[root_y] = root_x
            self.rank[root_x] += 1

        return True
```

### Example Problems
1. **Number of Provinces**: Find connected components
2. **Graph Valid Tree**: Check if graph is valid tree
3. **Redundant Connection**: Find redundant edge
4. **Accounts Merge**: Merge duplicate accounts
5. **Max Area of Island**: Find largest component

### Common Pitfalls
- **Path compression**: Must implement for efficiency
- **Union by rank**: Important for balanced trees
- **Return values**: Check if union was successful

---

## 19. Trie

### Description
Tree-like data structure for storing strings with common prefixes. Each node represents a character, paths represent words.

### Complexity
- **Time**: O(m) where m is word length
- **Space**: O(alphabet_size × word_length) for storage

### Key Indicators
- Prefix problems
- Dictionary / word validation
- "Auto-complete", "prefix"
- String search with common prefixes

### When to Use
- Prefix-based operations
- Dictionary implementation
- Word search optimization
- IP routing (longest prefix matching)

### Template Code

```python
class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]
        node.is_end = True

    def search(self, word):
        node = self.root
        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]
        return node.is_end

    def starts_with(self, prefix):
        node = self.root
        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]
        return True
```

### Example Problems
1. **Implement Trie (Prefix Tree)**: Basic trie operations
2. **Word Search II**: Find words in board
3. **Replace Words**: Replace words with shortest prefix
4. **Design Add and Search Words**: Add/search with wildcard
5. **Longest Word in Dictionary**: Find longest buildable word

### Common Pitfalls
- **Memory usage**: Trie can use significant memory
- **Node structure**: Design efficient node structure
- **Deletion**: Implementing delete is complex

---

## 20. Memoization

### Description
Top-down DP technique that caches results of expensive function calls to avoid redundant computation. Used when problem has overlapping subproblems.

### Complexity
- **Time**: O(n × states) - depends on number of unique states
- **Space**: O(n × states) for memoization table

### Key Indicators
- Overlapping subproblems
- Recursive formulation
- "Same subproblems repeatedly"
- Exponential → polynomial speedup

### When to Use
- Recursive solution has repeated subproblems
- Need top-down approach
- Problem has optimal substructure
- Cache can significantly reduce computation

### Template Code

```python
from functools import lru_cache

def memoized_solution(nums):
    @lru_cache(maxsize=None)
    def dp(index, state):
        # Base case
        if index == len(nums):
            return base_value

        # Recursive case with memoization
        result = compute(dp(index + 1, updated_state))
        return result

    return dp(0, initial_state)
```

### Example Problems
1. **Climbing Stairs**: Memoized Fibonacci
2. **Longest Increasing Subsequence**: Classic DP
3. **Coin Change**: Minimum coins
4. **Word Break**: Can string be segmented
5. **Distinct Subsequences**: Count distinct subsequences

### Common Pitfalls
- **Cache key**: Must include all relevant state
- **Base case**: Correct termination condition
- **Stack overflow**: Deep recursion might cause overflow

### Memoization vs Tabulation
| Aspect | Memoization | Tabulation |
|--------|-------------|------------|
| Direction | Top-down | Bottom-up |
| Easy to implement | Yes | Moderate |
| Stack usage | Yes | No |
| Cache all states | Only needed | All |
| Memory | Less predictable | Controlled |

---

## Pattern Selection Guide

### By Problem Type

| Problem Type | Primary Patterns |
|--------------|-------------------|
| Array pairs | Two Pointers, Sliding Window |
| Subarray problems | Sliding Window, Prefix Sum |
| String manipulation | Two Pointers, Sliding Window |
| Tree problems | DFS, BFS, Recursion |
| Graph problems | DFS, BFS, Union Find |
| Optimization | DP, Greedy, Backtracking |
| Counting problems | DP, Combinatorics |
| Ordering | Topological Sort, Union Find |

### By Complexity Goal

| Goal | Recommended Patterns |
|------|---------------------|
| O(log n) | Binary Search, Divide & Conquer |
| O(n) | Two Pointers, Sliding Window, Greedy |
| O(n log n) | Sorting, Merge Intervals, Some DP |
| O(n²) | Naive DP, Some Graph Algorithms |

### By Data Structure

| Data Structure | Patterns |
|---------------|-----------|
| Array | Two Pointers, Sliding Window, Binary Search |
| Linked List | Fast & Slow Pointers, In-place Reversal |
| Tree | DFS, BFS, Level Order |
| Graph | DFS, BFS, Union Find, Topological Sort |
| String | Two Pointers, Trie, Sliding Window |
| Matrix | DFS, BFS, DP |

---

## Quick Reference

### Pattern Complexity Summary

| Pattern | Time | Space | Difficulty |
|---------|------|-------|------------|
| Two Pointers | O(n) | O(1) | Easy |
| Sliding Window | O(n) | O(1) | Easy |
| Fast & Slow Pointers | O(n) | O(1) | Easy |
| Merge Intervals | O(n log n) | O(n) | Medium |
| Cyclic Sort | O(n) | O(1) | Easy |
| In-place Reversal | O(n) | O(1) | Medium |
| Tree Traversal | O(n) | O(h) | Medium |
| Level Order Traversal | O(n) | O(w) | Medium |
| Topological Sort | O(V + E) | O(V) | Hard |
| Binary Search | O(log n) | O(1) | Easy |
| 0/1 Knapsack | O(n × W) | O(W) | Medium |
| Unbounded Knapsack | O(n × W) | O(W) | Medium |
| Fibonacci | O(n) | O(1) | Easy |
| Palindromic Subsequence | O(n²) | O(n²) | Hard |
| Greedy | O(n log n) | O(1) | Medium |
| Backtracking | O(2ⁿ) | O(n) | Hard |
| Graph Traversal | O(V + E) | O(V) | Medium |
| Union Find | O(α(n)) | O(n) | Medium |
| Trie | O(m) | O(alphabet × m) | Hard |
| Memoization | O(states) | O(states) | Medium |

---

This pattern catalog provides the complete foundation for algorithm problem recognition and solution generation. Use it as a reference when implementing the algorithm problem solver skill or when tackling new algorithmic challenges.
