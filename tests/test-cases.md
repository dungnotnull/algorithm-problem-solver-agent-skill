# Algorithm Problem Solver - Test Cases & Evaluation Framework

Comprehensive test suite spanning arrays, graphs, DP, greedy, strings, and other algorithmic domains.

## Test Case Structure

Each test case includes:
- **ID**: Unique identifier
- **Problem**: Full problem statement
- **Category**: Algorithmic domain
- **Pattern**: Expected pattern to recognize
- **Constraints**: Input constraints
- **Context**: Interview/Production/Contest
- **Expected Patterns**: List of approaches expected
- **Validation Criteria**: What makes a solution complete

---

## Array Problems

### Test Case 1: Two Sum (Sorted)

**ID**: array_two_sum_sorted

**Problem**:
```
Given a 1-indexed array of integers that is already sorted in non-decreasing order,
find two numbers such that they add up to a specific target number.

Return the indices of the two numbers (1-indexed). You may assume that each input
would have exactly one solution, and you may not use the same element twice.

Example:
Input: numbers = [2,7,11,15], target = 9
Output: [1,2]
Explanation: The sum of 2 and 7 is 9. Therefore index1 = 1, index2 = 2.
```

**Category**: Arrays

**Expected Pattern**: Two Pointers

**Constraints**:
- 2 ≤ numbers.length ≤ 3 × 10⁴
- -1000 ≤ numbers[i] ≤ 1000
- -1000 ≤ target ≤ 1000
- Only one valid answer exists

**Context**: Interview

**Expected Approaches**:
1. Brute Force: O(n²) - Check all pairs
2. Hash Map: O(n) time, O(n) space
3. Two Pointers: O(n) time, O(1) space (optimal)

**Validation Criteria**:
- Identifies sorted array characteristic
- Recognizes two-pointer pattern
- Handles no-solution case (even though guaranteed)
- Explains why two pointers work

---

### Test Case 2: Maximum Subarray

**ID**: array_max_subarray

**Problem**:
```
Given an integer array nums, find the contiguous subarray (containing at least one
number) which has the largest sum and return its sum.

Example:
Input: nums = [-2,1,-3,4,-1,2,1,-5,4]
Output: 6
Explanation: [4,-1,2,1] has the largest sum = 6.
```

**Category**: Arrays, Dynamic Programming

**Expected Pattern**: Kadane's Algorithm (modified sliding window)

**Constraints**:
- 1 ≤ nums.length ≤ 10⁵
- -10⁴ ≤ nums[i] ≤ 10⁴

**Context**: Interview

**Expected Approaches**:
1. Brute Force: O(n²) - Check all subarrays
2. Divide & Conquer: O(n log n)
3. Kadane's Algorithm: O(n) time, O(1) space

**Validation Criteria**:
- Recognizes maximum subarray pattern
- Handles all negative numbers
- Returns sum, not indices
- Explains Kadane's algorithm

---

### Test Case 3: Merge Intervals

**ID**: array_merge_intervals

**Problem**:
```
Given an array of intervals where intervals[i] = [start_i, end_i], merge all
overlapping intervals, and return an array of the non-overlapping intervals that
cover all intervals in the input.

Example:
Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]
Explanation: Since intervals [1,3] and [2,6] overlap, merge them into [1,6].
```

**Category**: Arrays, Sorting

**Expected Pattern**: Merge Intervals

**Constraints**:
- 1 ≤ intervals.length ≤ 10⁴
- intervals[i].length == 2
- 0 ≤ start_i ≤ end_i ≤ 10⁴

**Context**: Production

**Expected Approaches**:
1. Brute Force: O(n²) - Compare all pairs
2. Sort + Merge: O(n log n) - Sort then single pass
3. Sweep Line: O(n log n) - Alternative approach

**Validation Criteria**:
- Sorts intervals by start time
- Iterates once through sorted intervals
- Handles non-overlapping intervals
- Returns merged intervals

---

### Test Case 4: Find Minimum in Rotated Sorted Array

**ID**: array_find_min_rotated

**Problem**:
```
Suppose an array sorted in ascending order is rotated at some pivot unknown to you.
Find the minimum element. You may assume no duplicate exists in the array.

Example:
Input: nums = [3,4,5,1,2]
Output: 1
```

**Category**: Arrays, Binary Search

**Expected Pattern**: Binary Search

**Constraints**:
- n == nums.length
- 1 ≤ n ≤ 5000
- -5000 ≤ nums[i] ≤ 5000
- All integers are unique
- nums is sorted and rotated

**Context**: Interview

**Expected Approaches**:
1. Linear Scan: O(n) - Find minimum directly
2. Binary Search: O(log n) - Use rotated property

**Validation Criteria**:
- Recognizes binary search applicability
- Compares with rightmost element
- Handles single element
- Handles no rotation case

---

## Graph Problems

### Test Case 5: Number of Islands

**ID**: graph_num_islands

**Problem**:
```
Given an m x n 2D binary grid which represents a map of '1's (land) and '0's (water),
return the number of islands.

An island is surrounded by water and is formed by connecting adjacent lands
horizontally or vertically.

Example:
Input: grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
Output: 3
```

**Category**: Graphs, DFS/BFS

**Expected Pattern**: Graph Traversal (DFS or BFS)

**Constraints**:
- m == grid.length
- n == grid[i].length
- 1 ≤ m, n ≤ 300
- grid[i][j] is '0' or '1'

**Context**: Interview

**Expected Approaches**:
1. DFS: O(mn) time, O(mn) space (worst case)
2. BFS: O(mn) time, O(min(m,n)) space
3. Union Find: O(mn α(mn)) - Disjoint set approach

**Validation Criteria**:
- Recognizes grid as graph
- Marks visited cells
- Counts connected components
- Handles empty grid

---

### Test Case 6: Course Schedule

**ID**: graph_course_schedule

**Problem**:
```
There are a total of numCourses courses you have to take, labeled from 0 to
numCourses - 1. You are given an array prerequisites where
prerequisites[i] = [ai, bi] indicates that you must take course bi before ai.

Return true if you can finish all courses. Otherwise, return false.

Example:
Input: numCourses = 2, prerequisites = [[1,0]]
Output: true
```

**Category**: Graphs, Topological Sort

**Expected Pattern**: Topological Sort / Cycle Detection

**Constraints**:
- 1 ≤ numCourses ≤ 2000
- 0 ≤ prerequisites.length ≤ 5000
- prerequisites[i].length == 2
- 0 ≤ ai, bi < numCourses
- All prerequisite pairs are unique

**Context**: Interview

**Expected Approaches**:
1. DFS Cycle Detection: O(V+E)
2. BFS (Kahn's Algorithm): O(V+E)
3. Topological Sort: O(V+E)

**Validation Criteria**:
- Builds adjacency list
- Detects cycles
- Handles disconnected graph
- Returns boolean correctly

---

## Dynamic Programming Problems

### Test Case 7: Climbing Stairs

**ID**: dp_climbing_stairs

**Problem**:
```
You are climbing a staircase. It takes n steps to reach the top.

Each time you can either climb 1 or 2 steps. In how many distinct ways can you
climb to the top?

Example:
Input: n = 3
Output: 3
Explanation: There are 3 ways to climb to the top.
1. 1 step + 1 step + 1 step
2. 1 step + 2 steps
3. 2 steps + 1 step
```

**Category**: Dynamic Programming

**Expected Pattern**: Fibonacci Numbers

**Constraints**:
- 1 ≤ n ≤ 45

**Context**: Learning

**Expected Approaches**:
1. Recursion: O(2ⁿ) - Exponential
2. Memoization: O(n) time, O(n) space
3. Tabulation: O(n) time, O(1) space (optimized)

**Validation Criteria**:
- Recognizes Fibonacci pattern
- Explains recurrence relation
- Handles base cases (n=1, n=2)
- Optimizes space

---

### Test Case 8: Longest Increasing Subsequence

**ID**: dp_longest_increasing_subsequence

**Problem**:
```
Given an integer array nums, return the length of the longest strictly increasing
subsequence.

Example:
Input: nums = [10,9,2,5,3,7,101,18]
Output: 4
Explanation: The longest increasing subsequence is [2,3,7,101], length 4.
```

**Category**: Dynamic Programming, Binary Search

**Expected Pattern**: DP + Binary Search

**Constraints**:
- 1 ≤ nums.length ≤ 2500
- -10⁴ ≤ nums[i] ≤ 10⁴

**Context**: Contest

**Expected Approaches**:
1. Standard DP: O(n²) time, O(n) space
2. Patience Sorting + Binary Search: O(n log n)

**Validation Criteria**:
- Recognizes LIS pattern
- Implements DP or binary search approach
- Handles duplicate values
- Explains subsequence vs subarray

---

### Test Case 9: Coin Change

**ID**: dp_coin_change

**Problem**:
```
You are given an integer array coins representing coins of different denominations
and an integer amount representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that
amount of money cannot be made up by any combination of the coins, return -1.

Example:
Input: coins = [1,2,5], amount = 11
Output: 3
Explanation: 11 = 5 + 5 + 1
```

**Category**: Dynamic Programming, Unbounded Knapsack

**Expected Pattern**: Unbounded Knapsack

**Constraints**:
- 1 ≤ coins.length ≤ 12
- 1 ≤ coins[i] ≤ 2³¹ - 1
- Each coin is unique
- 0 ≤ amount ≤ 10⁴

**Context**: Production

**Expected Approaches**:
1. Recursion: Exponential
2. DP (Top-down): O(amount × n) time, O(amount) space
3. DP (Bottom-up): O(amount × n) time, O(amount) space

**Validation Criteria**:
- Recognizes unbounded knapsack pattern
- Handles impossible case (-1)
- Handles amount = 0
- Returns minimum coins

---

## String Problems

### Test Case 10: Longest Substring Without Repeating Characters

**ID**: string_longest_substring

**Problem**:
```
Given a string s, find the length of the longest substring without repeating characters.

Example:
Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with length 3.
```

**Category**: Strings, Sliding Window

**Expected Pattern**: Sliding Window

**Constraints**:
- 0 ≤ s.length ≤ 5 × 10⁴
- s consists of English letters, digits, symbols, and spaces

**Context**: Interview

**Expected Approaches**:
1. Brute Force: O(n²) - Check all substrings
2. Sliding Window: O(n) time, O(min(n,m)) space

**Validation Criteria**:
- Recognizes sliding window pattern
- Uses hash set/map for tracking
- Expands and shrinks window correctly
- Handles empty string

---

### Test Case 11: Valid Palindrome

**ID**: string_valid_palindrome

**Problem**:
```
A phrase is a palindrome if, after converting all uppercase letters into lowercase
letters and removing all non-alphanumeric characters, it reads the same forward
and backward. Alphanumeric characters include letters and numbers.

Given a string s, return true if it is a palindrome, or false otherwise.

Example:
Input: s = "A man, a plan, a canal: Panama"
Output: true
```

**Category**: Strings, Two Pointers

**Expected Pattern**: Two Pointers

**Constraints**:
- 1 ≤ s.length ≤ 2 × 10⁵
- s consists only of printable ASCII characters

**Context**: Interview

**Expected Approaches**:
1. String Reversal: O(n) time, O(n) space
2. Two Pointers: O(n) time, O(1) space

**Validation Criteria**:
- Handles alphanumeric filtering
- Case-insensitive comparison
- Uses two pointers optimally
- Handles empty string

---

### Test Case 12: Longest Palindromic Substring

**ID**: string_longest_palindrome

**Problem**:
```
Given a string s, return the longest palindromic substring in s.

Example:
Input: s = "babad"
Output: "bab"
Note: "aba" is also a valid answer.
```

**Category**: Strings, Dynamic Programming

**Expected Pattern**: Expand Around Center / DP

**Constraints**:
- 1 ≤ s.length ≤ 1000

**Context**: Interview

**Expected Approaches**:
1. Brute Force: O(n³) - Check all substrings
2. Expand Around Center: O(n²) time, O(1) space
3. DP: O(n²) time, O(n²) space

**Validation Criteria**:
- Handles odd and even length palindromes
- Returns substring, not length
- Handles single character
- Explains center expansion

---

## Tree Problems

### Test Case 13: Maximum Depth of Binary Tree

**ID**: tree_max_depth

**Problem**:
```
Given the root of a binary tree, return its maximum depth.

Maximum depth is the number of nodes along the longest path from the root node down
to the farthest leaf node.

Example:
Input: root = [3,9,20,null,null,15,7]
Output: 3
```

**Category**: Trees, DFS/BFS

**Expected Pattern**: Tree Traversal

**Constraints**:
- Number of nodes in range [0, 10⁴]
- -100 ≤ Node.val ≤ 100

**Context**: Learning

**Expected Approaches**:
1. DFS (Recursive): O(n) time, O(h) space
2. DFS (Iterative): O(n) time, O(h) space
3. BFS: O(n) time, O(w) space

**Validation Criteria**:
- Handles null root
- Counts edges or nodes correctly
- Uses appropriate traversal
- Explains recursion

---

### Test Case 14: Validate Binary Search Tree

**ID**: tree_validate_bst

**Problem**:
```
Given the root of a binary tree, determine if it is a valid binary search tree (BST).

A BST is defined as follows:
- The left subtree of a node contains only nodes with keys less than the node's key
- The right subtree contains only nodes with keys greater than the node's key
- Both subtrees must also be binary search trees

Example:
Input: root = [2,1,3]
Output: true
```

**Category**: Trees, DFS

**Expected Pattern**: Tree Traversal with Range Validation

**Constraints**:
- Number of nodes in range [1, 10⁴]
- -2³¹ ≤ Node.val ≤ 2³¹ - 1

**Context**: Interview

**Expected Approaches**:
1. In-order Traversal: Check if sorted
2. DFS with Min/Max: Validate ranges
3. BFS with Min/Max: Iterative validation

**Validation Criteria**:
- Recognizes BST property
- Handles integer overflow boundaries
- Validates entire tree, not just local
- Uses proper min/max ranges

---

### Test Case 15: Lowest Common Ancestor

**ID**: tree_lca

**Problem**:
```
Given a binary tree, find the lowest common ancestor (LCA) of two given nodes in
the tree.

According to the definition of LCA on Wikipedia: "The lowest common ancestor is
defined between two nodes p and q as the lowest node in T that has both p and q
as descendants (where we allow a node to be a descendant of itself)."

Example:
Input: root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1
Output: 3
```

**Category**: Trees, DFS

**Expected Pattern**: Tree Traversal

**Constraints**:
- Number of nodes in range [2, 10⁵]
- -10⁹ ≤ Node.val ≤ 10⁹
- All Node.val are unique
- p != q
- p and q exist in the tree

**Context**: Interview

**Expected Approaches**:
1. Recursive Search: O(n) time, O(n) space
2. Iterative with Parent Pointers: O(n) time, O(n) space

**Validation Criteria**:
- Handles case where one node is ancestor of other
- Traverses entire tree
- Returns node reference, not value
- Handles node not in tree (gracefully)

---

## Advanced Problems

### Test Case 16: Median of Two Sorted Arrays

**ID**: advanced_median_sorted

**Problem**:
```
Given two sorted arrays nums1 and nums2 of size m and n respectively, return the
median of the two sorted arrays.

The overall run time complexity should be O(log (m+n)).

Example:
Input: nums1 = [1,3], nums2 = [2]
Output: 2.00000
```

**Category**: Arrays, Binary Search, Divide & Conquer

**Expected Pattern**: Binary Search

**Constraints**:
- nums1.length == m
- nums2.length == n
- 0 ≤ m ≤ 1000
- 0 ≤ n ≤ 1000
- 1 ≤ m + n ≤ 2000
- -10⁶ ≤ nums1[i], nums2[i] ≤ 10⁶

**Context**: Hard

**Expected Approaches**:
1. Merge & Find: O(m+n) time, O(m+n) space
2. Binary Search: O(log(min(m,n))) time, O(1) space

**Validation Criteria**:
- Recognizes binary search pattern
- Handles odd/even total length
- Handles empty arrays
- Explains partition logic

---

### Test Case 17: Word Search

**ID**: advanced_word_search

**Problem**:
```
Given an m x n board and a word, find if the word exists in the grid.

The word can be constructed from letters of sequentially adjacent cells, where
adjacent cells are horizontally or vertically neighboring. The same letter cell
may not be used more than once.

Example:
Input: board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"
Output: true
```

**Category**: Arrays, Backtracking, DFS

**Expected Pattern**: Backtracking

**Constraints**:
- m == board.length
- n == board[i].length
- 1 ≤ m, n ≤ 6
- 1 ≤ word.length ≤ 15
- board and word consists only of lowercase and uppercase English letters

**Context**: Interview

**Expected Approaches**:
1. DFS + Backtracking: O(m × n × 4^L) where L is word length

**Validation Criteria**:
- Uses backtracking correctly
- Marks visited cells
- Restores state after backtracking
- Handles pruning early

---

### Test Case 18: Serialize and Deserialize Binary Tree

**ID**: advanced_serialize_tree

**Problem**:
```
Design an algorithm to serialize and deserialize a binary tree.

Serialization is the process of converting a data structure or object into a
sequence of bits so that it can be stored in a file or memory buffer.

Deserialization is the reverse process.

Example:
Input: root = [1,2,3,null,null,4,5]
Output: [1,2,3,null,null,4,5]
```

**Category**: Trees, String Manipulation

**Expected Pattern**: Tree Traversal + Encoding

**Constraints**:
- Number of nodes in range [0, 10⁴]
- -1000 ≤ Node.val ≤ 1000

**Context**: Production

**Expected Approaches**:
1. Pre-order Traversal: O(n) time, O(n) space
2. Level-order Traversal: O(n) time, O(n) space
3. BFS: O(n) time, O(n) space

**Validation Criteria**:
- Handles null nodes correctly
- Serializes and deserializes consistently
- Chooses appropriate delimiter
- Handles edge cases (empty tree)

---

## Evaluation Scoring Rubric

### Pattern Recognition (20 points)

- **5 points**: Correctly identifies primary pattern
- **5 points**: Explains why pattern applies
- **5 points**: Identifies alternative patterns
- **5 points**: Maps problem features to pattern

### Solution Completeness (30 points)

- **10 points**: Brute force solution (if applicable)
- **10 points**: Optimized solution
- **10 points**: Alternative solution with different trade-offs

### Complexity Analysis (15 points)

- **5 points**: Correct time complexity
- **5 points**: Correct space complexity
- **5 points**: Explains why complexity is correct

### Code Quality (15 points)

- **5 points**: Clean, readable code
- **5 points**: Appropriate variable names
- **5 points**: Comments where needed

### Edge Cases (10 points)

- **5 points**: Identifies critical edge cases
- **5 points**: Handles them correctly

### Context Appropriateness (10 points)

- **5 points**: Recommendation fits context
- **5 points**: Explains trade-offs for context

---

## Running the Tests

### Manual Testing

For each test case, verify:

1. **Pattern Recognition**: Does the skill identify the correct pattern?
2. **Solution Generation**: Are multiple approaches provided?
3. **Complexity Analysis**: Is Big-O analysis correct?
4. **Code Quality**: Is code clean and correct?
5. **Edge Cases**: Are edge cases handled?
6. **Recommendation**: Is the recommendation context-aware?

### Automated Testing

```bash
# Run all test cases
npm test

# Run specific category
npm test -- --category array
npm test -- --category dp
npm test -- --category graph

# Run specific test
npm test -- --test-id array_two_sum_sorted
```

---

This test suite provides comprehensive coverage of the algorithmic domains and patterns the skill is designed to handle. Use these tests to validate skill performance and identify areas for improvement.
