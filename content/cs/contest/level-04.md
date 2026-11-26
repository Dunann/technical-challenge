# Competitive programming, level 4

LeetCode easy–medium, Codeforces 1200–1300, USACO Bronze (hard), AtCoder ABC C and CSES introductory problems.

=== PROBLEM ===
id: lc-49-group-anagrams
type: cs
difficulty: 4
category: competitive
title: Group Anagrams
source: LeetCode 49
url: https://leetcode.com/problems/group-anagrams/
tags: strings, hashing, sorting
time: 8 min
--- statement ---
Given a list `strs` of lowercase strings ($1 \le n \le 10^4$, each of length $0$ to $100$), group the strings that are anagrams of each other (the same letters with the same multiplicities, in any order). Return the groups in any order, with the strings inside each group in any order.

```text
Input:  strs = ["listen", "google", "silent", "cat", "enlist", "act", "gogole"]
Output: [["listen", "silent", "enlist"], ["google", "gogole"], ["cat", "act"]]
```
--- hint ---
Two strings are anagrams exactly when some canonical form of them is equal. What canonical form can be used as a dictionary key?
--- hint ---
The sorted string works. A tuple of $26$ letter counts avoids the sort.
--- solution ---
Map each string to a key that is equal for anagrams and different otherwise, and collect strings by key in a dictionary. With the sorted string as key, the cost is $O(\sum_i k_i \log k_i)$ for string lengths $k_i$; with a tuple of $26$ counts it is $O(\sum_i (k_i + 26))$.

```python
from collections import defaultdict

class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        groups = defaultdict(list)
        for s in strs:
            groups["".join(sorted(s))].append(s)
        return list(groups.values())
```

=== PROBLEM ===
id: lc-200-number-of-islands
type: cs
difficulty: 4
category: competitive
title: Number of Islands
source: LeetCode 200
url: https://leetcode.com/problems/number-of-islands/
tags: grids, graphs, bfs, dfs
time: 10 min
--- statement ---
A grid of `"1"` (land) and `"0"` (water) has $m$ rows and $n$ columns ($1 \le m, n \le 300$). An island is a maximal group of land cells connected horizontally or vertically. Everything outside the grid is water. Return the number of islands.

```text
Input:  grid = [["1","1","0","0","1"],
                ["0","1","0","1","1"],
                ["1","0","0","0","0"],
                ["1","0","1","0","1"]]
Output: 5
```
--- hint ---
Treat land cells as vertices of a graph, with edges between side-adjacent land cells. You are counting connected components.
--- hint ---
Scan the grid. Each time you find land that has not been visited, start a search from it that marks its whole island.
--- solution ---
Scan every cell. When a land cell has not been visited, count a new island and flood-fill from it (BFS or DFS) over side-adjacent land cells, marking them visited. Each cell is processed a constant number of times, so the time is $O(mn)$. Use an explicit stack or queue in Python: a recursive DFS on a $300 \times 300$ island exceeds the default recursion limit.

```python
class Solution:
    def numIslands(self, grid: list[list[str]]) -> int:
        m, n = len(grid), len(grid[0])
        seen = [[False] * n for _ in range(m)]
        islands = 0
        for r in range(m):
            for c in range(n):
                if grid[r][c] != "1" or seen[r][c]:
                    continue
                islands += 1
                seen[r][c] = True
                stack = [(r, c)]
                while stack:
                    i, j = stack.pop()
                    for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                        if 0 <= a < m and 0 <= b < n and grid[a][b] == "1" and not seen[a][b]:
                            seen[a][b] = True
                            stack.append((a, b))
        return islands
```

=== PROBLEM ===
id: lc-54-spiral-matrix
type: cs
difficulty: 4
category: competitive
title: Spiral Matrix
source: LeetCode 54
url: https://leetcode.com/problems/spiral-matrix/
tags: simulation, arrays
time: 10 min
--- statement ---
Given an $m \times n$ matrix ($1 \le m, n \le 10$), return its elements in clockwise spiral order, starting from the top-left corner and moving right.

```text
Input:  matrix = [[1, 2, 3, 4],
                  [5, 6, 7, 8],
                  [9, 10, 11, 12]]
Output: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]
```
--- hint ---
Keep four boundaries: top row, bottom row, left column and right column of the part not yet visited.
--- hint ---
After walking the top row, move the top boundary down, and so on. Be careful when only one row or one column is left.
--- solution ---
Maintain `top`, `bottom`, `left`, `right`. Repeat while `top <= bottom` and `left <= right`: walk the top row left to right and increment `top`; walk the right column top to bottom and decrement `right`; then, only if a row remains, walk the bottom row right to left and decrement `bottom`; only if a column remains, walk the left column bottom to top and increment `left`. The two checks prevent visiting a single remaining row or column twice. $O(mn)$.

```python
class Solution:
    def spiralOrder(self, matrix: list[list[int]]) -> list[int]:
        top, bottom = 0, len(matrix) - 1
        left, right = 0, len(matrix[0]) - 1
        out = []
        while top <= bottom and left <= right:
            for j in range(left, right + 1):
                out.append(matrix[top][j])
            top += 1
            for i in range(top, bottom + 1):
                out.append(matrix[i][right])
            right -= 1
            if top <= bottom:
                for j in range(right, left - 1, -1):
                    out.append(matrix[bottom][j])
                bottom -= 1
            if left <= right:
                for i in range(bottom, top - 1, -1):
                    out.append(matrix[i][left])
                left += 1
        return out
```

=== PROBLEM ===
id: lc-238-product-of-array-except-self
type: cs
difficulty: 4
category: competitive
title: Product of Array Except Self
source: LeetCode 238
url: https://leetcode.com/problems/product-of-array-except-self/
tags: arrays, prefix products
time: 8 min
--- statement ---
Given an integer array `nums` ($2 \le n \le 10^5$, $-30 \le \texttt{nums}[i] \le 30$), return an array `answer` where `answer[i]` is the product of all elements except `nums[i]`. Every prefix and suffix product fits in a 32-bit integer. You may not use division, and the algorithm must run in $O(n)$ time.

```text
Input:  nums = [2, 3, 4, 5]
Output: [60, 40, 30, 24]
```

Follow-up: use $O(1)$ extra space besides the output array.
--- hint ---
`answer[i]` is (product of everything left of `i`) times (product of everything right of `i`).
--- hint ---
Fill the output with prefix products in one pass, then multiply in suffix products in a second pass from the right, keeping the running suffix product in one variable.
--- solution ---
First pass: `answer[i]` = product of `nums[0..i-1]`. Second pass from the right with a running product `suffix` of `nums[i+1..n-1]`: multiply `answer[i]` by `suffix`, then multiply `suffix` by `nums[i]`. This avoids division (which would fail with zeros) and uses $O(1)$ extra space. $O(n)$ time.

```python
class Solution:
    def productExceptSelf(self, nums: list[int]) -> list[int]:
        n = len(nums)
        answer = [1] * n
        for i in range(1, n):
            answer[i] = answer[i - 1] * nums[i - 1]
        suffix = 1
        for i in range(n - 1, -1, -1):
            answer[i] *= suffix
            suffix *= nums[i]
        return answer
```

=== PROBLEM ===
id: lc-56-merge-intervals
type: cs
difficulty: 4
category: competitive
title: Merge Intervals
source: LeetCode 56
url: https://leetcode.com/problems/merge-intervals/
tags: sorting, intervals
time: 8 min
--- statement ---
Given a list of closed intervals `[start, end]` ($1 \le n \le 10^4$, $0 \le \text{start} \le \text{end} \le 10^4$), merge all overlapping intervals and return the resulting non-overlapping intervals. Intervals that only touch, such as `[1, 4]` and `[4, 5]`, count as overlapping.

```text
Input:  intervals = [[5, 7], [1, 3], [2, 4], [7, 8], [10, 12]]
Output: [[1, 4], [5, 8], [10, 12]]
```
--- hint ---
Sort the intervals by start.
--- hint ---
After sorting, an interval either overlaps the last merged interval or starts after it ends.
--- solution ---
Sort by start. Keep a list of merged intervals; for each interval, if its start is at most the end of the last merged one, extend that end to the maximum of the two ends; otherwise append it. After sorting, any interval that overlaps an earlier merged interval must overlap the last one, so one pass suffices. $O(n \log n)$.

```python
class Solution:
    def merge(self, intervals: list[list[int]]) -> list[list[int]]:
        merged = []
        for start, end in sorted(intervals):
            if merged and start <= merged[-1][1]:
                merged[-1][1] = max(merged[-1][1], end)
            else:
                merged.append([start, end])
        return merged
```

=== PROBLEM ===
id: cf-4c
type: cs
difficulty: 4
category: competitive
title: Registration System
source: Codeforces 4C
url: https://codeforces.com/problemset/problem/4/C
tags: hashing, strings
time: 6 min
--- statement ---
Simulate a sign-up system. Each request is a user name. If the name is not in the database, insert it and answer `OK`. Otherwise find the smallest integer $i \ge 1$ such that the name followed by $i$ (for example `bob1`, `bob2`, ...) is not in the database, insert that new name, and answer with it.

**Input.** $n$ ($1 \le n \le 10^5$), then $n$ requests, each a non-empty string of at most $32$ lowercase Latin letters.

**Output.** $n$ lines with the answers.

**Example.**

Input:

```text
6
alice
bob
alice
alice
carol
bob
```

Output:

```text
OK
OK
alice1
alice2
OK
bob1
```
--- hint ---
Searching $i = 1, 2, 3, \dots$ from scratch for every request can be quadratic. What can you remember per name?
--- hint ---
Requests contain only letters, so a generated name like `bob1` can never collide with a requested name.
--- solution ---
Keep a dictionary `count[name]` = number of times `name` has been requested so far. The first request answers `OK`; the $k$-th request (for $k \ge 2$) answers `name` followed by $k - 1$. This is correct because requests have no digits, so the only names in the database with prefix `name` and a numeric suffix are the ones generated for this name, namely `name1` to `name(k-2)`. $O(\text{total length})$ expected time.

```python
import sys

def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    count = {}
    out = []
    for name in data[1 : n + 1]:
        k = count.get(name, 0)
        out.append("OK" if k == 0 else name + str(k))
        count[name] = k + 1
    print("\n".join(out))

main()
```

=== PROBLEM ===
id: cf-230b
type: cs
difficulty: 4
category: competitive
title: T-primes
source: Codeforces 230B
url: https://codeforces.com/problemset/problem/230/B
tags: number theory, sieve
time: 8 min
--- statement ---
Call a positive integer a T-prime if it has exactly three positive divisors. For each of $n$ given numbers, decide whether it is a T-prime.

**Input.** $n$ ($1 \le n \le 10^5$), then $x_1, \dots, x_n$ ($1 \le x_i \le 10^{12}$).

**Output.** For each $x_i$, `YES` or `NO` on its own line.

**Example.**

Input:

```text
4
9 10 49 1
```

Output:

```text
YES
NO
YES
NO
```
--- hint ---
Divisors come in pairs $(d, x/d)$. When is the count odd?
--- hint ---
An odd number of divisors means $x$ is a perfect square $r^2$. Which $r$ give exactly three?
--- solution ---
Divisors pair up as $d \leftrightarrow x/d$, so the count is odd only for perfect squares $x = r^2$. The divisors $1$, $r$, $r^2$ are always there, and any other divisor would add more, so $x$ is a T-prime exactly when $r$ is prime. Sieve primes up to $10^6 = \sqrt{10^{12}}$ once, then each query is an integer square root and a lookup. $O(10^6 \log \log 10^6 + n)$.

```python
import sys
from math import isqrt

def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    limit = 10**6
    is_prime = bytearray([1]) * (limit + 1)
    is_prime[0] = is_prime[1] = 0
    for p in range(2, isqrt(limit) + 1):
        if is_prime[p]:
            is_prime[p * p :: p] = bytearray(len(range(p * p, limit + 1, p)))
    out = []
    for tok in data[1 : n + 1]:
        x = int(tok)
        r = isqrt(x)
        out.append("YES" if r * r == x and is_prime[r] else "NO")
    print("\n".join(out))

main()
```

=== PROBLEM ===
id: cf-492b
type: cs
difficulty: 4
category: competitive
title: Vanya and Lanterns
source: Codeforces 492B
url: https://codeforces.com/problemset/problem/492/B
tags: sorting, greedy
time: 6 min
--- statement ---
A street is the segment $[0, l]$. There are $n$ lanterns at points $a_1, \dots, a_n$ (several may share a point, and they may stand at the ends). Every lantern lights all points within distance $d$ of it. Find the minimum $d$ such that the whole street is lit.

**Input.** $n$ and $l$ ($1 \le n \le 1000$, $1 \le l \le 10^9$), then $a_1, \dots, a_n$ ($0 \le a_i \le l$).

**Output.** The minimum $d$, with absolute or relative error at most $10^{-9}$.

**Example.**

Input:

```text
3 20
11 2 19
```

Output:

```text
4.5000000000
```
--- hint ---
Sort the positions. Which uncovered pieces of the street must the lanterns close?
--- hint ---
A gap between two neighboring lanterns is closed from both sides, but the two ends of the street are closed from one side only.
--- solution ---
Sort the positions. The street is lit if and only if $d \ge a_1$ (the left end), $d \ge l - a_n$ (the right end), and $d \ge (a_{i+1} - a_i)/2$ for every pair of neighbors. So the answer is the maximum of these values. $O(n \log n)$.

In the example the sorted positions are $2, 11, 19$: the left end needs $2$, the right end $1$, and the gaps need $4.5$ and $4$. The answer is $4.5$.

```python
n, l = map(int, input().split())
a = sorted(map(int, input().split()))
d = max(a[0], l - a[-1])
for x, y in zip(a, a[1:]):
    d = max(d, (y - x) / 2)
print(f"{d:.10f}")
```

=== PROBLEM ===
id: cf-1520d
type: cs
difficulty: 4
category: competitive
title: Same Differences
source: Codeforces 1520D
url: https://codeforces.com/problemset/problem/1520/D
tags: hashing, counting, math
time: 6 min
--- statement ---
Given an array $a_1, \dots, a_n$, count the pairs of indices $i < j$ with $a_j - a_i = j - i$.

**Input.** $t$ ($1 \le t \le 10^4$). Each test case has $n$ ($1 \le n \le 2 \cdot 10^5$) and $a_1, \dots, a_n$ ($1 \le a_i \le n$). The sum of $n$ is at most $2 \cdot 10^5$.

**Output.** For each test case, the number of pairs.

**Example.**

Input:

```text
2
5
2 3 1 4 5
6
5 1 2 3 4 2
```

Output:

```text
2
6
```
--- hint ---
Move everything that depends on $i$ to one side of the equation.
--- solution ---
$a_j - a_i = j - i$ is equivalent to $a_i - i = a_j - j$. Count how many indices have each value of $b_k = a_k - k$; a value occurring $c$ times contributes $\binom{c}{2}$ pairs. The answer can be about $2 \cdot 10^{10}$, so use 64-bit integers in C++. $O(n)$ per test.

In the second example $b = (4, -1, -1, -1, -1, -4)$ (with 1-based indices), giving $\binom{4}{2} = 6$ pairs.

```python
import sys
from collections import Counter

def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = data[pos + 1 : pos + 1 + n]
        pos += 1 + n
        cnt = Counter(int(x) - i for i, x in enumerate(a))
        out.append(sum(c * (c - 1) // 2 for c in cnt.values()))
    print("\n".join(map(str, out)))

main()
```

=== PROBLEM ===
id: cf-1829f
type: cs
difficulty: 4
category: competitive
title: Forever Winter
source: Codeforces 1829F
url: https://codeforces.com/problemset/problem/1829/F
tags: graphs, degrees, math
time: 8 min
--- statement ---
A snowflake graph with parameters $x, y > 1$ is built as follows: take a central vertex; attach $x$ new vertices to it; then attach $y$ new vertices to each of those $x$ vertices. Given a snowflake graph with its vertices labeled arbitrarily, find $x$ and $y$.

**Input.** $t$ ($1 \le t \le 1000$) test cases. Each starts with $n$ and $m$ ($2 \le n \le 200$, $1 \le m \le \min(1000, \tfrac{n(n-1)}{2})$), followed by $m$ lines with the endpoints $u, v$ of an edge. Each graph is guaranteed to be a snowflake graph for some $x, y > 1$.

**Output.** For each test case, $x$ and $y$.

**Example.**

Input:

```text
2
9 8
5 1
5 7
1 2
1 3
1 4
7 6
7 8
7 9
10 9
3 1
3 2
3 4
1 5
1 6
2 7
2 8
4 9
4 10
```

Output:

```text
2 3
3 2
```
--- hint ---
Count vertices. How many vertices does a snowflake with parameters $x, y$ have, and how many of them are leaves?
--- hint ---
Leaves are the vertices of degree $1$.
--- solution ---
The graph has $n = 1 + x + xy$ vertices, of which exactly the $xy$ outer vertices have degree $1$ (the center has degree $x \ge 2$ and the middle vertices have degree $y + 1 \ge 3$). With $L$ the number of degree-1 vertices, $x = n - 1 - L$ and $y = L / x$. $O(n + m)$ per test.

In the first example vertex $5$ is the center, $1$ and $7$ are the middle vertices, and there are $6$ leaves: $x = 9 - 1 - 6 = 2$, $y = 3$.

```python
import sys

def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        pos += 2
        deg = [0] * (n + 1)
        for _ in range(m):
            u, v = int(data[pos]), int(data[pos + 1])
            pos += 2
            deg[u] += 1
            deg[v] += 1
        leaves = sum(1 for d in deg[1:] if d == 1)
        x = n - 1 - leaves
        out.append(f"{x} {leaves // x}")
    print("\n".join(out))

main()
```

=== PROBLEM ===
id: usaco-2020feb-bronze-p3
type: cs
difficulty: 4
category: competitive
title: Swapity Swap
source: USACO 2020 February Bronze, Problem 3
url: https://usaco.org/index.php?page=viewproblem2&cpid=1013
tags: simulation, permutations, cycles
time: 12 min
--- statement ---
$N$ cows ($1 \le N \le 100$) stand in a line; initially the cow at position $i$ has label $i$. One round of exercise does two steps: reverse the cows in positions $A_1..A_2$, then reverse the cows in positions $B_1..B_2$ ($1 \le A_1 < A_2 \le N$, $1 \le B_1 < B_2 \le N$). The cows do exactly $K$ rounds ($1 \le K \le 10^9$). Output the final order.

**Input.** $N$ and $K$; then $A_1, A_2$; then $B_1, B_2$.

**Output.** $N$ lines: the label of the cow at positions $1, \dots, N$ after $K$ rounds.

**Example.**

Input:

```text
6 5
2 5
1 3
```

Output:

```text
3
5
4
1
2
6
```

(The official problem reads `swap.in` and writes `swap.out`.)
--- hint ---
$K$ is too large to simulate directly. One round always moves the cow at position $i$ to the same new position, whatever the labels are.
--- hint ---
One round is a fixed permutation of positions. Decompose it into cycles and reduce $K$ modulo each cycle length.
--- solution ---
Simulate one round on the identity arrangement to get `p`, where `p[i]` is the position (before the round) of the cow that ends at position `i`. A round maps any arrangement `arr` to `new[i] = arr[p[i]]`, so after $K$ rounds position `i` holds the cow that started at $p^K(i)$, the result of applying `p` to `i` $K$ times. Follow the cycle of `p` through `i` to find its length $L$, then take $K \bmod L$ steps. $O(N^2)$ in total, independent of $K$.

(Simulating until the arrangement first returns to the start also works in practice, but the cycle method needs no assumption about how long that takes.)

```python
n, k = map(int, input().split())
a1, a2 = map(int, input().split())
b1, b2 = map(int, input().split())
p = list(range(n))
p[a1 - 1 : a2] = p[a1 - 1 : a2][::-1]
p[b1 - 1 : b2] = p[b1 - 1 : b2][::-1]
result = []
for i in range(n):
    length, j = 1, p[i]
    while j != i:
        j = p[j]
        length += 1
    j = i
    for _ in range(k % length):
        j = p[j]
    result.append(j + 1)
print("\n".join(map(str, result)))
```

=== PROBLEM ===
id: usaco-2022feb-bronze-p1
type: cs
difficulty: 4
category: competitive
title: Sleeping in Class
source: USACO 2022 February Bronze, Problem 1
url: https://usaco.org/index.php?page=viewproblem2&cpid=1203
tags: math, prefix sums, divisors
time: 12 min
--- statement ---
A log of $N$ non-negative integers $a_1, \dots, a_N$ can be modified only by merging two adjacent entries into one entry equal to their sum. Find the minimum number of merges that makes all entries equal.

**Input.** $T$ ($1 \le T \le 10$) test cases. Each has $N$ ($1 \le N \le 10^5$) and $a_1, \dots, a_N$ ($0 \le a_i \le 10^6$). In each test case $\sum a_i \le 10^6$, and the sum of $N$ over all test cases is at most $10^5$.

**Output.** For each test case, the minimum number of merges.

**Example.**

Input:

```text
3
7
3 1 2 2 1 3 0
3
5 1 4
4
1 1 1 1
```

Output:

```text
3
1
0
```
--- hint ---
If the final log has $g$ entries, how many merges were made, and what is each entry equal to?
--- hint ---
With total $S$, the final entries all equal $S / g$. Which prefix sums of $a$ must appear?
--- solution ---
Ending with $g$ entries takes exactly $N - g$ merges, so maximize $g$. Each final entry is a contiguous block with sum $S/g$, so $g \mid S$, and the cut points are where the prefix sums equal $S/g, 2S/g, \dots, S$. Conversely, if all these multiples occur among the prefix sums, cutting at them gives a valid partition: prefix sums are non-decreasing because $a_i \ge 0$, so the cuts come in order. If $S = 0$, every entry is already $0$ and the answer is $0$.

Put the prefix sums in a set and try $g$ from $\min(N, S)$ downward over divisors of $S$; the first feasible $g$ gives $N - g$. Each check stops at the first missing multiple, and the total work is at most $\sum_{g \mid S} g$, a few million at worst.

```python
import sys

def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = list(map(int, data[pos + 1 : pos + 1 + n]))
        pos += 1 + n
        total = sum(a)
        if total == 0:
            out.append(0)
            continue
        prefix, run = set(), 0
        for x in a:
            run += x
            prefix.add(run)
        for g in range(min(n, total), 0, -1):
            if total % g == 0:
                step = total // g
                if all(k * step in prefix for k in range(1, g + 1)):
                    out.append(n - g)
                    break
    print("\n".join(map(str, out)))

main()
```

=== PROBLEM ===
id: usaco-2021jan-bronze-p3
type: cs
difficulty: 4
category: competitive
title: Just Stalling
source: USACO 2021 January Bronze, Problem 3
url: https://usaco.org/index.php?page=viewproblem2&cpid=1085
tags: counting, sorting, combinatorics
time: 10 min
--- statement ---
There are $N$ cows ($1 \le N \le 20$) with heights $a_1, \dots, a_N$ and $N$ stalls with height limits $b_1, \dots, b_N$ (all values at most $10^9$). A cow of height $h$ fits in a stall with limit $b$ if $h \le b$. Count the ways to put each cow in a different stall so that every cow fits.

**Input.** $N$, then the $a_i$, then the $b_i$.

**Output.** The number of valid assignments (it may need a 64-bit integer).

**Example.**

Input:

```text
4
2 4 1 3
4 4 2 5
```

Output:

```text
12
```
--- hint ---
$20!$ is far too many permutations to try. Place the cows in a clever order.
--- hint ---
Place the tallest cow first. Every stall it fits also fits every shorter cow.
--- solution ---
Sort the cows by height, tallest first. When placing the $i$-th cow (0-indexed), let $f_i$ be the number of stalls whose limit is at least its height. Each of the $i$ taller cows already placed occupies a stall that also fits this cow, so it has exactly $f_i - i$ choices regardless of how the earlier cows were placed. The answer is $\prod_i \max(0, f_i - i)$. $O(N^2)$, or $O(N \log N)$ with sorting and two pointers.

In the example: heights $4, 3, 2, 1$ have $f = 3, 3, 4, 4$, giving $3 \cdot 2 \cdot 2 \cdot 1 = 12$.

```python
n = int(input())
a = sorted(map(int, input().split()), reverse=True)
b = list(map(int, input().split()))
ways = 1
for i, h in enumerate(a):
    fits = sum(1 for limit in b if limit >= h)
    ways *= max(0, fits - i)
print(ways)
```

=== PROBLEM ===
id: atcoder-abc173-c
type: cs
difficulty: 4
category: competitive
title: H and V
source: AtCoder ABC 173 C
url: https://atcoder.jp/contests/abc173/tasks/abc173_c
tags: bitmasks, brute force, grids
time: 8 min
--- statement ---
An $H \times W$ grid ($1 \le H, W \le 6$) has white (`.`) and black (`#`) cells. Choose any set of rows and any set of columns (each possibly empty) and paint every cell in a chosen row or column red. Count the choices that leave exactly $K$ black cells ($1 \le K \le HW$). Two choices differ if some row or column is chosen in one but not the other.

**Input.** $H$, $W$, $K$ on the first line, then $H$ lines of $W$ characters.

**Output.** The number of choices.

**Example.**

Input:

```text
3 3 2
#.#
.#.
#.#
```

Output:

```text
16
```
--- hint ---
How many choices are there in total?
--- hint ---
At most $2^6 \cdot 2^6 = 4096$. Represent each choice by two bitmasks.
--- solution ---
Enumerate all row masks and column masks, and for each pair count the black cells whose row and column are both unchosen. $O(2^{H+W} HW)$, about $1.5 \cdot 10^5$ operations.

```python
H, W, K = map(int, input().split())
grid = [input().strip() for _ in range(H)]
count = 0
for rows in range(1 << H):
    for cols in range(1 << W):
        black = 0
        for i in range(H):
            if rows >> i & 1:
                continue
            for j in range(W):
                if not (cols >> j & 1) and grid[i][j] == "#":
                    black += 1
        if black == K:
            count += 1
print(count)
```

=== PROBLEM ===
id: atcoder-abc174-c
type: cs
difficulty: 4
category: competitive
title: Repsept
source: AtCoder ABC 174 C
url: https://atcoder.jp/contests/abc174/tasks/abc174_c
tags: math, modular arithmetic, pigeonhole
time: 8 min
--- statement ---
Consider the sequence $7, 77, 777, 7777, \dots$. Given $K$ ($1 \le K \le 10^6$), find the position of the first term that is a multiple of $K$ (the first term has position $1$), or print `-1` if no term is a multiple of $K$.

**Input.** One integer $K$.

**Output.** The position, or `-1`.

**Example.**

Input:

```text
41
```

Output:

```text
5
```

($77777 = 41 \cdot 1897$.)
--- hint ---
The terms grow far too fast to compute directly, but you only need them modulo $K$. How does term $i+1$ relate to term $i$?
--- hint ---
The remainders follow $r_{i+1} = (10 r_i + 7) \bmod K$. How long can you go before a remainder repeats?
--- solution ---
Iterate $r \leftarrow (10r + 7) \bmod K$ starting from $r = 0$, and stop when $r = 0$. There are only $K$ possible remainders, so if no zero appears among the first $K$ terms, some remainder has repeated, the sequence is in a cycle that avoids $0$, and the answer is $-1$. $O(K)$.

In fact the answer exists exactly when $\gcd(K, 10) = 1$. If $2 \mid K$ or $5 \mid K$, no term works, since every term ends in the digit $7$. If $\gcd(K, 10) = 1$, the map $r \mapsto (10r + 7) \bmod K$ is a bijection of $\{0, \dots, K-1\}$, so the orbit of $0$ is a cycle and returns to $0$ within $K$ steps.

```python
K = int(input())
r = 0
answer = -1
for i in range(1, K + 1):
    r = (10 * r + 7) % K
    if r == 0:
        answer = i
        break
print(answer)
```

=== PROBLEM ===
id: cses-1623-apple-division
type: cs
difficulty: 4
category: competitive
title: Apple Division
source: CSES 1623
url: https://cses.fi/problemset/task/1623
tags: recursion, brute force, subsets
time: 8 min
--- statement ---
Divide $n$ apples ($1 \le n \le 20$) with weights $p_1, \dots, p_n$ ($1 \le p_i \le 10^9$) into two groups so that the difference between the total weights of the groups is as small as possible. Print that minimum difference.

**Input.** $n$, then $p_1, \dots, p_n$.

**Output.** The minimum difference.

**Example.**

Input:

```text
5
9 4 6 2 8
```

Output:

```text
1
```

(For instance $\{9, 6\}$ and $\{4, 2, 8\}$ weigh $15$ and $14$.)
--- hint ---
There are only $2^{20} \approx 10^6$ ways to split the apples.
--- hint ---
Recursively decide for each apple which group it goes to, passing the current weight of one group. If one group weighs $s$, the difference is $|S - 2s|$.
--- solution ---
Enumerate all subsets $A$ (one group) and minimize $|S - 2 \cdot w(A)|$ where $S$ is the total weight. A recursion `go(i, s)` that either adds apple `i` to the group or not visits all $2^n$ subsets in $O(2^n)$ time. In Python it is faster to build the list of all subset sums iteratively; fixing the first apple in group $A$ halves the work.

```python
n = int(input())
p = list(map(int, input().split()))
total = sum(p)
sums = [p[0]]
for w in p[1:]:
    sums += [s + w for s in sums]
print(min(abs(total - 2 * s) for s in sums))
```

=== PROBLEM ===
id: cses-2205-gray-code
type: cs
difficulty: 4
category: competitive
title: Gray Code
source: CSES 2205
url: https://cses.fi/problemset/task/2205
tags: bit manipulation, recursion, constructive
time: 6 min
--- statement ---
A Gray code of length $n$ lists all $2^n$ bit strings of length $n$ so that consecutive strings differ in exactly one bit. Print any Gray code of length $n$ ($1 \le n \le 16$).

**Input.** One integer $n$.

**Output.** $2^n$ lines, each a bit string of length $n$.

**Example.**

Input:

```text
3
```

Output:

```text
000
001
011
010
110
111
101
100
```

(Any valid order is accepted.)
--- hint ---
Build the code for $n$ from the code for $n - 1$: list it once with a $0$ in front, then in reverse with a $1$ in front.
--- hint ---
The reflected construction has a closed form: the $i$-th string is the binary form of $i \oplus (i \gg 1)$.
--- solution ---
The reflected Gray code $G_n = 0G_{n-1}, 1G_{n-1}^{\text{rev}}$ works: inside each half consecutive strings differ in one bit by induction, and at the junction the two strings differ only in the first bit. Its $i$-th element is $g(i) = i \oplus (i \gg 1)$: going from $i$ to $i+1$ flips a block of low bits $01\dots1 \to 10\dots0$, and $g$ changes in exactly one position of that block. $O(n 2^n)$ output.

```python
n = int(input())
print("\n".join(format(i ^ (i >> 1), f"0{n}b") for i in range(1 << n)))
```
