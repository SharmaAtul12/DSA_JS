<div align="center">

# 🔁 DSA Revision Log

**A daily record of the problems I re-solve to keep them sharp — organized by topic, just like the main repo.**

![Revision Tracker](https://img.shields.io/badge/Revision-Tracker-9cf)
![Platform](https://img.shields.io/badge/Platform-LeetCode-FFA116?logo=leetcode&logoColor=white)

_Solving once teaches it. Revising keeps it._

</div>

---

## 📖 How This Log Works

Each day I revise a few previously-solved problems. Every revision gets logged in the table for its **topic** (same chapters as the [`README.md`](README.md)).

A revision means I **re-took the question** — read it fresh and solved it again. Each pass is recorded with its date:

| Column | Meaning |
| --- | --- |
| **Question** | Problem name (+ LeetCode ID) |
| **Description** | One-line reminder of the core idea / pattern |
| **1st Revision** | Date of the first re-take |
| **2nd Revision** | Date of the second re-take |
| **3rd Revision** | Date of the third re-take |

> `—` means that revision pass hasn't happened yet. Add new date columns (4th, 5th …) as the passes grow.

---

## 📊 Revision Snapshot

| Date | Topic | Questions Revised |
| --- | --- | :---: |
| 12 Oct 2026 | Two Pointers & Sliding Window | 2 |
| 14 Oct 2026 | Linked List | 1 |
| 14 Oct 2026 | Two Pointers & Sliding Window | 1 |
| 14 Oct 2026 | Arrays | 5 |
| 14 Oct 2026 | Arrays — Extra Questions | 2 |
| 14 Oct 2026 | Searching and Sorting | 1 |
| 14 Oct 2026 | Strings | 2 |
| 14 Oct 2026 | Stack and Queue | 1 |
| 16 Oct 2026 | Linked List | 1 |
| 16 Oct 2026 | Strings | 1 |
| 16 Oct 2026 | Binary Search Algorithm | 1 |
| 28 Oct 2026 | Arrays | 1 |
| 31 Oct 2026 | Arrays | 1 |
| 18 Nov 2026 | Arrays | 1 |
| 19 Nov 2026 | Arrays | 1 |
| 20 Nov 2026 | Recursion | 8 |
| 22 Nov 2026 | Searching and Sorting | 3 |
| 02 Dec 2026 | Binary Tree | 1 |
| 06 Dec 2026 | Two Pointers & Sliding Window | 2 |
| 07 Dec 2026 | Two Pointers & Sliding Window | 2 |
| 09 Dec 2026 | Two Pointers & Sliding Window | 1 |
| 10 Dec 2026 | Two Pointers & Sliding Window | 1 |
| 13 Dec 2026 | Two Pointers & Sliding Window | 1 |
| 14 Dec 2026 | Two Pointers & Sliding Window | 1 |
| 15 Dec 2026 | Two Pointers & Sliding Window | 1 |
| 16 Dec 2026 | Two Pointers & Sliding Window | 1 |
| 17 Dec 2026 | Two Pointers & Sliding Window | 1 |
| 18 Dec 2026 | Two Pointers & Sliding Window | 1 |

---

## 📚 Revision Tables by Topic

### 🧩 00 · Interview Questions

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| _No revisions logged yet_ | — | — | — | — |

---

### 📊 01 · Arrays

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| Reverse String (LeetCode 344) | Two-pointer in-place swap; swap first↔last moving inward until the middle | ✅ 14 Oct 2026 | — | — |
| Remove Duplicates from Sorted Array (LeetCode 26) | Slow pointer marks last unique; place each larger value right after it, return count | ✅ 14 Oct 2026 | ✅ 31 Oct 2026 | — |
| Missing Number (LeetCode 268) | Expected sum `n(n+1)/2` minus actual sum gives the missing number | ✅ 14 Oct 2026 | — | — |
| Move Zeroes (LeetCode 283) | Two pointers; swap each non-zero into the next slot, zeroes bubble to the end keeping order | ✅ 14 Oct 2026 | ✅ 28 Oct 2026 | — |
| Best Time to Buy and Sell Stock (LeetCode 121) | Track the lowest price so far; max profit is best `price - min` seen in one pass | ✅ 14 Oct 2026 | ✅ 18 Nov 2026 | — |
| Merge Sorted Array (LeetCode 88) | Merge from the end with two pointers to modify `nums1` in-place using O(1) extra space | ✅ 19 Nov 2026 | — | — |

---

### 🔁 02 · Recursion

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| Basic Recursion: Print `n` to `1` | Base case when `num < 1`; print the current number, decrement it, and recurse until the stopping condition | ✅ 20 Nov 2026 | — | — |
| Print `1` to `n` Using Recursion | Stop when the counter exceeds `n`; print the counter and recurse with the next value, using either explicit or outer-scope state | ✅ 20 Nov 2026 | — | — |
| Sum of `n` Numbers | Base case `sum(0) = 0`; return `n + sum(n - 1)` to accumulate all values from `n` down to `1` | ✅ 20 Nov 2026 | — | — |
| Sum of Array Elements | Use the index as the recursive state; base case at index `0`, then add `arr[index]` to the sum of the preceding elements | ✅ 20 Nov 2026 | — | — |
| Sum of Odd Array Elements | Check each element for oddness; add it when odd and recurse through the remaining elements, otherwise contribute `0` | ✅ 20 Nov 2026 | — | — |
| Factorial of `n` | Base case `1! = 1`; return `n * factorial(n - 1)` to multiply all positive integers down to `1` | ✅ 20 Nov 2026 | — | — |
| Power of Two (LeetCode 231) | Base case `n === 1`; reject values below `1` or odd values, then recursively divide even values by `2` | ✅ 20 Nov 2026 | — | — |
| Fibonacci Number (LeetCode 509) | Base case `fib(0) = 0` and `fib(1) = 1`; return `fib(n - 1) + fib(n - 2)` for larger values | ✅ 20 Nov 2026 | — | — |

---

### 🔎 03 · Searching and Sorting

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| Linear Search | Scan each element from left to right; return the matching index immediately or `-1` after checking every element | ✅ 22 Nov 2026 | — | — |
| Binary Search (LeetCode 704) | Sorted array; check the middle, discard the half that cannot contain the target, and halve the search range each step | ✅ 14 Oct 2026 | ✅ 22 Nov 2026 | — |
| Merge Sort (LeetCode 912) | Recursively split the array at the middle, then merge the sorted halves with two pointers in ascending order | ✅ 22 Nov 2026 | — | — |

---

### 🔗 04 · Linked List

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| Reverse a Linked List (LeetCode 206) | Iterative 3-pointer reversal; flip each `next` pointer, return `prev` as new head | ✅ 14 Oct 2026 | — | — |
| Palindrome Linked List (LeetCode 234) | Find the middle with slow/fast pointers, reverse the second half, compare both halves node by node | ✅ 16 Oct 2026 | — | — |

---

### 🔤 05 · Strings

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| Valid Palindrome (LeetCode 125) | Lowercase, then two pointers inward skipping non-alphanumerics; compare chars | ✅ 14 Oct 2026 | — | — |
| Valid Anagram (LeetCode 242) | Count chars of `s` in a map, then decrement with `t`; mismatch or leftover means not an anagram | ✅ 14 Oct 2026 | — | — |
| Isomorphic Strings (LeetCode 205) | Map each char of `s`→`t` and `t`→`s`; a consistent one-to-one mapping both ways means isomorphic | ✅ 16 Oct 2026 | — | — |

---

### 📚 06 · Stack and Queue

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| Valid Parentheses (LeetCode 20) | Push opening brackets to a stack; on a closing bracket pop and check it matches, stack must end empty | ✅ 14 Oct 2026 | — | — |

---

### 🎯 07 · Binary Search Algorithm

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| First Bad Version (LeetCode 278) | Binary search on versions; move left/right based on the API, converge on the first bad one | ✅ 16 Oct 2026 | — | — |

---

### ↔️ 08 · Two Pointers and Sliding Window

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| Is Subsequence (LeetCode 392) | Two-pointer scan of `t`; advance `s` on match, check all of `s` consumed | ✅ 12 Oct 2026 | ✅ 07 Dec 2026 | — |
| Find the Index of the First Occurrence in a String (LeetCode 28) | Slide a window over the haystack; compare each candidate substring against the needle | ✅ 12 Oct 2026 | ✅ 07 Dec 2026 | — |
| Two Sum (LeetCode 1) | HashMap of `value -> index`; for each number check if its complement was already seen | ✅ 14 Oct 2026 | ✅ 06 Dec 2026 | — |
| Two Sum II - Input Array Is Sorted (LeetCode 167) | On the sorted array, move two pointers inward based on whether their sum is below or above the target; return 1-based indices | ✅ 06 Dec 2026 | — | — |
| Intersection of Two Linked Lists (LeetCode 160) | Revisited with a Set, multi-loop pointers, and a one-loop pointer reset to align the lists and find the intersection | ✅ 09 Dec 2026 | — | — |
| Container With Most Water (LeetCode 11) | Two pointers at both ends; calculate area using the shorter height, then move that pointer inward to seek a larger area | ✅ 10 Dec 2026 | — | — |
| 3Sum (LeetCode 15) | Sort the array, fix each first value, then use two pointers to find pairs summing to its negation while skipping duplicates | ✅ 13 Dec 2026 | — | — |
| Trapping Rain Water (LeetCode 42) | Build left/right maximum boundaries in separate passes, or compute both in one pass; sum `min(leftMax, rightMax) - height` at each index | ✅ 14 Dec 2026 | — | — |
| Longest Substring Without Repeating Characters (LeetCode 3) | Sliding window with a character-to-last-index map; move the left boundary past a repeated character still inside the window | ✅ 15 Dec 2026 | — | — |
| Longest Repeating Character Replacement (LeetCode 424) | Sliding window; track the most frequent character and shrink the window when replacements needed exceed `k` | ✅ 16 Dec 2026 | — | — |
| Permutation in String (LeetCode 567) | Sliding window with character-frequency counts; compare each window of `s2` against the frequency of `s1` | ✅ 17 Dec 2026 | — | — |
| Sliding Window Maximum (LeetCode 239) | Maintain a decreasing deque of indices; remove expired indices and smaller values to read each window maximum from the front | ✅ 18 Dec 2026 | — | — |

---

### 🧵 09 · Strings Advanced

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| _No revisions logged yet_ | — | — | — | — |

---

### ➕ 10 · Arrays — Extra Questions

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| Contains Duplicate (LeetCode 217) | Store each number in a hash map; if one is already present, a duplicate exists | ✅ 14 Oct 2026 | — | — |
| Maximum Subarray (LeetCode 53) | Kadane's: keep a running sum, reset to 0 when negative, track the max seen | ✅ 14 Oct 2026 | — | — |

---

### ➕ 11 · Strings — Extra Questions

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| _No revisions logged yet_ | — | — | — | — |

---

### 🌳 12 · Binary Tree

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| Binary Tree Pruning (LeetCode 814) | Postorder DFS: prune both subtrees first, then remove a node if it is a zero-valued leaf | ✅ 02 Dec 2026 | — | — |

---

### 🌲 13 · Binary Search Tree (BST)

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| _No revisions logged yet_ | — | — | — | — |

---

### 🔢 14 · Numbers

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| _No revisions logged yet_ | — | — | — | — |

---

### 🧪 Extras

| Question | Description | 1st Revision | 2nd Revision | 3rd Revision |
| --- | --- | :---: | :---: | :---: |
| _No revisions logged yet_ | — | — | — | — |

---

<div align="center">

_Revisit. Reinforce. Retain._ 💪

</div>
