# CS exercises and competitive programming, level 2

Easy judge problems (LeetCode easy, Codeforces 800, AtCoder ABC A/B, USACO Bronze, CSES) and code-reading drills.

=== PROBLEM ===
id: cl-trace-divisor-loop
type: cs
difficulty: 2
category: exercise
title: Trace a Nested Loop With a Variable Step
source: Original
tags: tracing, loops, number theory
time: 4 min
answer: $482$
accept: 482
--- statement ---
What does this program print? Find the answer without running it, and say what `count` counts.

```python
count = 0
for i in range(1, 101):
    for j in range(i, 101, i):
        count += 1
print(count)
```
--- hint ---
For a fixed `i`, the inner loop visits $i, 2i, 3i, \dots$ up to $100$. How many values is that?
--- hint ---
Summing over `i` counts pairs $(i, j)$ with $i \mid j$ and $j \le 100$. Group the same pairs by $j$ instead.
--- solution ---
For fixed $i$ the inner loop runs $\floor{100/i}$ times, so

$$\texttt{count} = \sum_{i=1}^{100} \floor{\frac{100}{i}} = \sum_{j=1}^{100} d(j),$$

where $d(j)$ is the number of divisors of $j$: both sides count the pairs $(i, j)$ with $i \mid j \le 100$. The first sum is $100 + 50 + 33 + 25 + 20 + 16 + 14 + 12 + 11 + 10 + \dots = 482$. The program prints `482`.

The same double loop is the standard $O(n \log n)$ sieve for computing $d(j)$ for all $j \le n$ at once.

=== PROBLEM ===
id: cl-binary-search-off-by-one
type: cs
difficulty: 2
category: exercise
title: Find the Off-by-One in a Binary Search
source: Original
tags: binary search, debugging
time: 4 min
answer: $x = 8$ (it returns $3$ instead of $4$)
accept: 8
--- statement ---
The function below is meant to return the smallest index `i` with `a[i] >= x` in a sorted list `a`, or `len(a)` if there is no such index (the same as `bisect.bisect_left(a, x)`).

```python
def first_at_least(a, x):
    lo, hi = 0, len(a) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] >= x:
            hi = mid
        else:
            lo = mid + 1
    return lo
```

Take `a = [1, 3, 5, 7]`. What is the smallest integer `x` for which `first_at_least(a, x)` returns a wrong result? Then fix the function.
--- hint ---
The loop keeps the answer inside the range `[lo, hi]`. Which possible answers does the initial range leave out?
--- hint ---
The function can never return `len(a)` for a non-empty list.
--- solution ---
The correct answer lies in $\{0, 1, \dots, \texttt{len(a)}\}$, but the search range starts as `[0, len(a) - 1]`, so the answer `len(a)` is impossible. For `a = [1, 3, 5, 7]`, every `x <= 7` has an answer in `0..3` and is handled correctly, while every `x >= 8` should give `4` but gets `3`. The smallest failing value is $x = 8$.

Fix: start with `hi = len(a)`. Then `mid < hi <= len(a)` inside the loop, so `a[mid]` is always valid, and the loop ends with `lo == hi` equal to the answer.

```python
def first_at_least(a, x):
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] >= x:
            hi = mid
        else:
            lo = mid + 1
    return lo
```

=== PROBLEM ===
id: cl-mystery-two-variable-loop
type: cs
difficulty: 2
category: exercise
title: What Does This Two-Variable Loop Compute
source: Original
tags: tracing, dynamic programming
time: 5 min
answer: $14$
accept: 14
--- statement ---
```python
def mystery(nums):
    a = b = 0
    for x in nums:
        a, b = max(a, b + x), a
    return a
```

What is `mystery([4, 1, 2, 7, 5, 3, 1])`? In one sentence, what does `mystery` return for a list of non-negative integers?
--- hint ---
Trace the pair `(a, b)` after each element. After processing a prefix, how is `b` related to `a`?
--- hint ---
`b + x` means "take `x`", and `b` is the value from one step earlier. What must you not have taken if you take `x`?
--- solution ---
After each step, `a` is the best result for the prefix processed so far and `b` is the best result for the prefix one element shorter. The update `a = max(a, b + x)` says: either skip `x`, or take `x` together with the best answer that ends before the previous element. So `mystery` returns the **maximum sum of a subset of elements with no two adjacent** (the "house robber" recurrence), in $O(n)$ time and $O(1)$ space.

Trace of `(a, b)`: start `(0, 0)`, then `(4, 0)`, `(4, 4)`, `(6, 4)`, `(11, 6)`, `(11, 11)`, `(14, 11)`, `(14, 14)`. The result is $14 = 4 + 7 + 3$.

=== PROBLEM ===
id: cl-predict-mutable-default
type: cs
difficulty: 2
category: exercise
title: Predict the Output: A Mutable Default Argument
source: Original
tags: python, functions, references
time: 3 min
answer: `[1, 2] [1, 2] [3] True`
accept: [1, 2] [1, 2] [3] True
--- statement ---
What does this Python program print?

```python
def add_item(item, bucket=[]):
    bucket.append(item)
    return bucket

x = add_item(1)
y = add_item(2)
z = add_item(3, [])
print(x, y, z, x is y)
```
--- hint ---
When is the expression `[]` in the function header evaluated: at each call, or once?
--- solution ---
Default values are evaluated once, when the `def` statement runs. Every call that omits `bucket` shares that single list. So `add_item(1)` and `add_item(2)` both append to and return the same list, which ends as `[1, 2]`; `x` and `y` are the same object. The third call passes its own new list. The output is

```text
[1, 2] [1, 2] [3] True
```

The usual fix is `def add_item(item, bucket=None):` followed by `if bucket is None: bucket = []`.

=== PROBLEM ===
id: lc-1-two-sum
type: cs
difficulty: 2
category: competitive
title: Two Sum
source: LeetCode 1
url: https://leetcode.com/problems/two-sum/
tags: arrays, hashing
time: 4 min
--- statement ---
Given an integer array `nums` and an integer `target`, return the indices of the two different positions whose values add up to `target`. Exactly one such pair exists; the indices may be returned in any order.

Constraints: $2 \le n \le 10^4$, and $|\texttt{nums}[i]|, |\texttt{target}| \le 10^9$.

```text
Input:  nums = [3, 8, 11, 5], target = 13
Output: [1, 3]
```

Aim for better than $O(n^2)$.
--- hint ---
For each element `x`, the partner you need is `target - x`. How can you check in $O(1)$ whether you have already seen it?
--- hint ---
Store each value's index in a dictionary as you scan. Check for the partner before inserting the current element, so an element is never paired with itself.
--- solution ---
Scan left to right with a dictionary from value to index. At index `i`, if `target - nums[i]` is already in the dictionary, return that index and `i`; otherwise record `nums[i]`. Looking up before inserting handles duplicates such as `nums = [3, 3], target = 6`. $O(n)$ expected time, $O(n)$ space.

```python
class Solution:
    def twoSum(self, nums: list[int], target: int) -> list[int]:
        seen = {}
        for i, x in enumerate(nums):
            if target - x in seen:
                return [seen[target - x], i]
            seen[x] = i
        return []
```

=== PROBLEM ===
id: lc-20-valid-parentheses
type: cs
difficulty: 2
category: competitive
title: Valid Parentheses
source: LeetCode 20
url: https://leetcode.com/problems/valid-parentheses/
tags: strings, stack
time: 4 min
--- statement ---
A string `s` of length $1$ to $10^4$ contains only the characters `()[]{}`. Return `true` if every bracket is closed by a bracket of the same type, in the correct order, and every closing bracket has a matching opening bracket. Otherwise return `false`.

```text
Input:  s = "{[]()}"    Output: true
Input:  s = "([)]"      Output: false
Input:  s = "(()"       Output: false
```
--- hint ---
When you read a closing bracket, which opening bracket must it match?
--- hint ---
Keep the unmatched opening brackets on a stack. At the end the stack must be empty.
--- solution ---
Push opening brackets. On a closing bracket, the stack must be non-empty and its top must be the matching opening bracket; pop it. The string is valid if the stack is empty at the end. $O(n)$ time and space.

```python
class Solution:
    def isValid(self, s: str) -> bool:
        match = {")": "(", "]": "[", "}": "{"}
        stack = []
        for c in s:
            if c in match:
                if not stack or stack.pop() != match[c]:
                    return False
            else:
                stack.append(c)
        return not stack
```

=== PROBLEM ===
id: lc-121-best-time-to-buy-and-sell-stock
type: cs
difficulty: 2
category: competitive
title: Best Time to Buy and Sell Stock
source: LeetCode 121
url: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
tags: arrays, greedy
time: 4 min
--- statement ---
`prices[i]` is the price of a stock on day `i`. Choose one day to buy and a strictly later day to sell, to maximize profit. Return the maximum profit, or `0` if no transaction makes money.

Constraints: $1 \le n \le 10^5$, $0 \le \texttt{prices}[i] \le 10^4$.

```text
Input:  prices = [3, 8, 2, 6, 1, 4]
Output: 5
```

(Buy at $3$, sell at $8$.)
--- hint ---
If you sell on day `j`, which buying day is best?
--- solution ---
Selling on day `j` is best combined with the minimum price on days before `j`. Scan once, keeping the minimum price so far and the best value of `price - min_so_far`. $O(n)$ time, $O(1)$ space.

```python
class Solution:
    def maxProfit(self, prices: list[int]) -> int:
        best, low = 0, prices[0]
        for p in prices:
            low = min(low, p)
            best = max(best, p - low)
        return best
```

=== PROBLEM ===
id: cf-339a
type: cs
difficulty: 2
category: competitive
title: Helpful Maths
source: Codeforces 339A
url: https://codeforces.com/problemset/problem/339/A
tags: strings, sorting
time: 3 min
--- statement ---
A beginner can only add numbers if the summands appear in non-decreasing order. You are given a sum written as a string such as `3+1+2`, where every summand is `1`, `2` or `3`. Rewrite it with the same summands in non-decreasing order.

**Input.** One non-empty string of at most $100$ characters: digits `1`, `2`, `3` separated by `+` signs. It is a valid sum.

**Output.** The rearranged sum, in the same format.

**Example.**

Input:

```text
3+1+2+1
```

Output:

```text
1+1+2+3
```
--- hint ---
Split on `+`.
--- solution ---
Split on `+`, sort the summands, and join them back with `+`. With only three distinct values, counting sort also works. $O(n \log n)$ or $O(n)$.

```python
print("+".join(sorted(input().strip().split("+"))))
```

=== PROBLEM ===
id: cf-1873d
type: cs
difficulty: 2
category: competitive
title: 1D Eraser
source: Codeforces 1873D
url: https://codeforces.com/problemset/problem/1873/D
tags: greedy, strings
time: 5 min
--- statement ---
A strip of $n$ cells is given as a string of `B` (black) and `W` (white). In one operation you choose any $k$ consecutive cells and make them all white. Find the minimum number of operations that makes every cell white.

**Input.** The first line has $t$, the number of test cases. Each test case has a line with $n$ and $k$ ($1 \le k \le n \le 2 \cdot 10^5$) and a line with the string. The sum of $n$ over all test cases is at most $2 \cdot 10^5$.

**Output.** For each test case, the minimum number of operations.

**Example.**

Input:

```text
3
6 3
BWBWWB
7 2
BBWBBWB
5 2
WWWWW
```

Output:

```text
2
3
0
```
--- hint ---
Some operation must cover the leftmost black cell. Where should that operation start?
--- hint ---
Starting it exactly at the leftmost black cell covers as much of the rest as possible.
--- solution ---
Greedy: scan left to right; when you meet a black cell at index $i$, count one operation on $[i, i + k - 1]$ and jump to $i + k$. Exchange argument: some operation covers the leftmost black cell; shifting it to start there never uncovers another black cell, since everything to its left is white. $O(n)$ per test.

```python
import sys

def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, s = int(data[pos]), int(data[pos + 1]), data[pos + 2]
        pos += 3
        i = ops = 0
        while i < n:
            if s[i] == "B":
                ops += 1
                i += k
            else:
                i += 1
        out.append(ops)
    print("\n".join(map(str, out)))

main()
```

=== PROBLEM ===
id: atcoder-abc081-b
type: cs
difficulty: 2
category: competitive
title: Shift Only
source: AtCoder ABC 081 B
url: https://atcoder.jp/contests/abc081/tasks/abc081_b
tags: math, bit manipulation
time: 3 min
--- statement ---
There are $N$ positive integers $A_1, \dots, A_N$ on a board. While every number on the board is even, you may replace each number $X$ by $X / 2$ (all at once). How many times can you do this?

**Input.** $N$ ($1 \le N \le 200$) on the first line, then $A_1, \dots, A_N$ ($1 \le A_i \le 10^9$).

**Output.** The maximum number of operations.

**Example.**

Input:

```text
3
16 24 40
```

Output:

```text
3
```
--- hint ---
How many times can a single number be halved before it becomes odd?
--- solution ---
The answer is the minimum over $i$ of the exponent of $2$ in $A_i$, that is, the number of trailing zero bits. In Python, `(x & -x).bit_length() - 1` gives it directly. $O(N \log \max A)$ by repeated halving, or $O(N)$ with the bit trick.

For the example: $16 = 2^4$, $24 = 2^3 \cdot 3$, $40 = 2^3 \cdot 5$, so the answer is $3$.

```python
n = int(input())
a = list(map(int, input().split()))
print(min((x & -x).bit_length() - 1 for x in a))
```

=== PROBLEM ===
id: atcoder-abc087-b
type: cs
difficulty: 2
category: competitive
title: Counting Coin Combinations
source: AtCoder ABC 087 B
url: https://atcoder.jp/contests/abc087/tasks/abc087_b
tags: brute force, counting
time: 3 min
--- statement ---
You have $A$ coins worth $500$, $B$ coins worth $100$ and $C$ coins worth $50$. Coins of the same value are identical. In how many ways can you pick some of them with total value exactly $X$? Two ways differ if they use a different number of coins of some value.

**Input.** $A$, $B$, $C$, $X$ on four lines, with $0 \le A, B, C \le 50$, $A + B + C \ge 1$, $50 \le X \le 20000$, and $X$ a multiple of $50$.

**Output.** The number of ways.

**Example.**

Input:

```text
1
3
4
300
```

Output:

```text
3
```

(The ways are $3 \times 100$; $2 \times 100 + 2 \times 50$; $1 \times 100 + 4 \times 50$.)
--- hint ---
There are at most $51^3$ combinations to try.
--- solution ---
Loop over the number of $500$ and $100$ coins; the number of $50$ coins is then forced, so check that it is a non-negative integer at most $C$. $O(AB)$, and the full triple loop also passes.

```python
A, B, C, X = (int(input()) for _ in range(4))
ways = 0
for a in range(A + 1):
    for b in range(B + 1):
        rest = X - 500 * a - 100 * b
        if rest >= 0 and rest % 50 == 0 and rest // 50 <= C:
            ways += 1
print(ways)
```

=== PROBLEM ===
id: usaco-2016dec-bronze-p1
type: cs
difficulty: 2
category: competitive
title: Square Pasture
source: USACO 2016 December Bronze, Problem 1
url: https://usaco.org/index.php?page=viewproblem2&cpid=663
tags: geometry, math
time: 3 min
--- statement ---
Two non-overlapping axis-parallel rectangles are given. Find the smallest area of an axis-parallel square that covers both rectangles.

**Input.** Two lines, each with four integers $x_1\ y_1\ x_2\ y_2$ in the range $0..10$: the lower-left corner $(x_1, y_1)$ and the upper-right corner $(x_2, y_2)$ of one rectangle.

**Output.** The minimum area of the square.

**Example.**

Input:

```text
1 1 3 4
5 2 6 3
```

Output:

```text
25
```

(USACO problems from before December 2020 read from and write to files; the file names are on the problem page.)
--- hint ---
First find the smallest axis-parallel rectangle that covers both.
--- solution ---
The bounding box of both rectangles runs from $\min x_1$ to $\max x_2$ and from $\min y_1$ to $\max y_2$. A covering square needs side at least the longer side of this box, and a square of exactly that side placed over the box works. Output the side squared. $O(1)$.

In the example the box is $[1, 6] \times [1, 4]$, so the side is $\max(5, 3) = 5$ and the area is $25$.

```python
x1, y1, x2, y2 = map(int, input().split())
x3, y3, x4, y4 = map(int, input().split())
side = max(max(x2, x4) - min(x1, x3), max(y2, y4) - min(y1, y3))
print(side * side)
```

=== PROBLEM ===
id: usaco-2018dec-bronze-p1
type: cs
difficulty: 2
category: competitive
title: Mixing Milk
source: USACO 2018 December Bronze, Problem 1
url: https://usaco.org/index.php?page=viewproblem2&cpid=855
tags: simulation
time: 4 min
--- statement ---
Three buckets have capacities $c_1, c_2, c_3$ and currently hold $m_1, m_2, m_3$ units of milk ($1 \le m_i \le c_i \le 10^9$). Pour bucket 1 into bucket 2, then 2 into 3, then 3 into 1, then 1 into 2 again, and so on cyclically, for exactly $100$ pours. Each pour moves as much milk as possible: it stops when the source is empty or the target is full. Report the final amounts.

**Input.** Three lines; line $i$ has $c_i$ and $m_i$.

**Output.** Three lines with the final amounts in buckets $1$, $2$, $3$.

**Example.**

Input:

```text
5 2
6 3
7 1
```

Output:

```text
0
5
1
```

(The official problem reads `mixmilk.in` and writes `mixmilk.out`.)
--- hint ---
$100$ steps is tiny. How much milk moves in one pour from $a$ to $b$?
--- solution ---
Simulate. Pour number $k$ (from $0$) goes from bucket $k \bmod 3$ to bucket $(k + 1) \bmod 3$ and moves $\min(m_a, c_b - m_b)$. $O(100)$.

```python
c, m = [], []
for _ in range(3):
    ci, mi = map(int, input().split())
    c.append(ci)
    m.append(mi)
for k in range(100):
    a, b = k % 3, (k + 1) % 3
    amount = min(m[a], c[b] - m[b])
    m[a] -= amount
    m[b] += amount
print("\n".join(map(str, m)))
```

=== PROBLEM ===
id: cses-1094-increasing-array
type: cs
difficulty: 2
category: competitive
title: Increasing Array
source: CSES 1094
url: https://cses.fi/problemset/task/1094
tags: greedy, arrays
time: 3 min
--- statement ---
You may increase any element of an array by $1$ in one move. Find the minimum number of moves that makes the array non-decreasing (each element at least the previous one).

**Input.** $n$ ($1 \le n \le 2 \cdot 10^5$), then $x_1, \dots, x_n$ ($1 \le x_i \le 10^9$).

**Output.** The minimum number of moves.

**Example.**

Input:

```text
6
4 1 3 5 2 6
```

Output:

```text
7
```
--- hint ---
Going left to right, how small can each element be allowed to stay?
--- solution ---
Scan left to right keeping the current maximum. Each element below it must be raised to exactly the maximum (raising it more only makes later elements more expensive), so add `max - x` to the answer. The total can exceed $2^{31}$ (up to about $2 \cdot 10^{14}$), so use 64-bit integers in C++ or Java. $O(n)$.

```python
n = int(input())
x = list(map(int, input().split()))
moves, cur = 0, 0
for v in x:
    if v < cur:
        moves += cur - v
    else:
        cur = v
print(moves)
```
