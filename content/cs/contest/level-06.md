# Competitive programming, difficulty 6

LeetCode medium-hard, Codeforces 1600–1800, USACO Silver (hard) and Gold (easy), AtCoder ABC E. About 30–45 minutes each for the target solver.

=== PROBLEM ===
id: lc-862-shortest-subarray-with-sum-at-least-k
type: cs
difficulty: 6
category: competitive
title: Shortest Subarray with Sum at Least K
source: LeetCode 862
url: https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/
tags: prefix sums, monotonic queue, deque
time: 30 min
--- statement ---
Given an integer array `nums` (which may contain negative numbers) and an integer `k`, return the length of the shortest non-empty contiguous subarray whose sum is at least `k`, or $-1$ if there is none.

**Input:** `nums` and `k`. **Output:** one integer.

**Constraints:** $1 \le$ `len(nums)` $\le 10^5$, $-10^5 \le$ `nums[i]` $\le 10^5$, $1 \le k \le 10^9$.

```
nums = [1], k = 1          ->  1
nums = [1, 2], k = 4       ->  -1
nums = [2, -1, 2], k = 3   ->  3
```
--- hint ---
With prefix sums $P$, you want the smallest $j - i$ with $i < j$ and $P_j - P_i \ge k$. Why does the usual sliding window fail here?
--- hint ---
Some start positions $i$ can never be the best choice. If $i_1 < i_2$ and $P_{i_1} \ge P_{i_2}$, which one is better for every future $j$?
--- hint ---
Keep a deque of candidate starts with increasing prefix sums. Once a start has been matched with some $j$, can it be useful for a later $j$?
--- solution ---
**Reformulation.** Let $P_0 = 0$ and $P_j = \text{nums}[0] + \dots + \text{nums}[j-1]$. We need $\min (j - i)$ over $0 \le i < j \le n$ with $P_j - P_i \ge k$. Because of negative numbers, $P$ is not monotone and a plain two-pointer window does not work.

**Two pruning rules.** Process $j = 0, 1, \dots, n$ and keep a deque of candidate start indices.

1. *Dominated starts.* If $i_1 < i_2 \le j$ and $P_{i_1} \ge P_{i_2}$, then $i_2$ is at least as good as $i_1$ for every future end (larger difference and shorter length). So before appending $j$, pop from the back every index with $P \ge P_j$. The deque then has increasing indices and strictly increasing prefix sums.
2. *Used starts.* If $P_j - P_{i} \ge k$ for the front index $i$, record $j - i$ and pop $i$: any later end would pair with $i$ to give a longer subarray. Repeat while the condition holds. Since prefix sums increase along the deque, if the front fails the test, every other candidate fails too.

Every index enters and leaves the deque at most once, and no discarded index could have produced a better answer, so the minimum recorded is correct.

**Complexity:** $O(n)$ time and memory.

```python
from collections import deque

def shortest_subarray(nums, k):
    n = len(nums)
    prefix = [0] * (n + 1)
    for i, x in enumerate(nums):
        prefix[i + 1] = prefix[i] + x
    best = n + 1
    candidates = deque()          # start indices with increasing prefix sums
    for j in range(n + 1):
        while candidates and prefix[j] - prefix[candidates[0]] >= k:
            best = min(best, j - candidates.popleft())
        while candidates and prefix[candidates[-1]] >= prefix[j]:
            candidates.pop()
        candidates.append(j)
    return best if best <= n else -1
```

=== PROBLEM ===
id: lc-630-course-schedule-iii
type: cs
difficulty: 6
category: competitive
title: Course Schedule III
source: LeetCode 630
url: https://leetcode.com/problems/course-schedule-iii/
tags: greedy, exchange argument, heap, scheduling
time: 35 min
--- statement ---
There are $n$ online courses. Course $i$ takes `duration[i]` consecutive days and must be finished on or before day `lastDay[i]`. You start on day 1 and can take only one course at a time. Return the maximum number of courses you can complete.

**Input:** a list `courses` of pairs `[duration, lastDay]`. **Output:** one integer.

**Constraints:** $1 \le n \le 10^4$, $1 \le$ `duration`, `lastDay` $\le 10^4$.

```
courses = [[100,200],[200,1300],[1000,1250],[2000,3200]]  ->  3
courses = [[1,2]]                                          ->  1
courses = [[3,2],[4,3]]                                    ->  0
```

In the first example, take the courses of length 100, 1000 and 200 in that order (finishing on days 100, 1100 and 1300).
--- hint ---
For a fixed set of courses, in which order should they be taken to check whether the set is feasible?
--- hint ---
Earliest deadline first: a set is feasible exactly when, sorted by deadline, every prefix of durations ends by its course's deadline. So process the courses in deadline order.
--- hint ---
Add each course tentatively. If the total time now exceeds its deadline, drop the longest course taken so far (which may be the new one). A max-heap makes this fast.
--- solution ---
**Feasibility of a set.** If a set can be scheduled at all, it can be scheduled in order of deadlines (swapping two adjacent courses that are out of deadline order never makes a late course out of an on-time pair). So a set is feasible exactly when, in deadline order, each running total of durations is at most the corresponding deadline.

**Greedy.** Sort by deadline. Keep the chosen set in a max-heap of durations, with total time $T$. For each course $(d, \ell)$: push $d$, set $T \leftarrow T + d$; if $T > \ell$, pop the largest duration and subtract it.

**Why it is optimal.** Claim: after processing the first $t$ courses, the chosen set has the maximum possible size $s_t$ among feasible subsets of those courses, and the smallest total duration among feasible subsets of size $s_t$. Adding course $t+1$, which has the largest deadline so far, it is scheduled last. If $T + d \le \ell$, the set grows to $s_t + 1$, which is the most possible. Otherwise no feasible subset has size $s_t + 1$: such a subset would contain $t+1$ and $s_t$ earlier courses of total duration at least $T$ (by minimality), ending after $\ell$. Then removing the longest course from the tentative set gives size $s_t$ and the least total among size-$s_t$ subsets, and it stays feasible because every running total only decreased. Induction proves the claim, so the heap size at the end is the answer.

**Complexity:** $O(n \log n)$.

```python
import heapq

def schedule_course(courses):
    taken = []                    # max-heap (negated) of chosen durations
    day = 0
    for duration, last_day in sorted(courses, key=lambda c: c[1]):
        heapq.heappush(taken, -duration)
        day += duration
        if day > last_day:
            day += heapq.heappop(taken)   # drop the longest chosen course
    return len(taken)
```

=== PROBLEM ===
id: lc-1547-minimum-cost-to-cut-a-stick
type: cs
difficulty: 6
category: competitive
title: Minimum Cost to Cut a Stick
source: LeetCode 1547
url: https://leetcode.com/problems/minimum-cost-to-cut-a-stick/
tags: dynamic programming, interval dp
time: 30 min
--- statement ---
A wooden stick has length $n$, with integer positions $0$ to $n$ along it. You must cut it at every position in the list `cuts` (distinct integers strictly between $0$ and $n$), in any order you like. Cutting a piece costs the current length of that piece. Return the minimum total cost.

**Input:** `n` and `cuts`. **Output:** one integer.

**Constraints:** $2 \le n \le 10^6$, $1 \le$ `len(cuts)` $\le \min(n - 1, 100)$.

```
n = 7, cuts = [1, 3, 4, 5]     ->  16
n = 9, cuts = [5, 6, 1, 4, 2]  ->  22
```

In the first example, cutting in the order 3, 5, 1, 4 costs $7 + 4 + 3 + 2 = 16$, while the order 1, 3, 4, 5 costs 20.
--- hint ---
Think about the first cut made inside a given piece. What does it split the problem into?
--- hint ---
Sort the cut positions and add $0$ and $n$ as sentinels. A piece that appears during the process always runs between two of these positions.
--- solution ---
**State.** Let $c_0 = 0 < c_1 < \dots < c_m < c_{m+1} = n$ be the sorted cut positions with sentinels. Every piece that ever exists is $[c_i, c_j]$ for some $i < j$, and the cuts still to be made inside it are exactly $c_{i+1}, \dots, c_{j-1}$. Let $f(i, j)$ be the minimum cost of making all of them.

**Recurrence.** If $j = i + 1$ there is nothing to cut, so $f(i, j) = 0$. Otherwise the first cut inside the piece is at some $c_k$ with $i < k < j$; it costs $c_j - c_i$ and leaves two independent pieces:

$$f(i, j) = (c_j - c_i) + \min_{i < k < j} \big(f(i, k) + f(k, j)\big).$$

The answer is $f(0, m+1)$. Evaluate by increasing $j - i$.

**Complexity:** $O(m^3)$ time and $O(m^2)$ memory with $m \le 100$, independent of $n$.

```python
def min_cost(n, cuts):
    c = [0] + sorted(cuts) + [n]
    m = len(c)
    dp = [[0] * m for _ in range(m)]      # dp[i][j]: all cuts strictly inside (c[i], c[j])
    for gap in range(2, m):
        for i in range(m - gap):
            j = i + gap
            dp[i][j] = c[j] - c[i] + min(dp[i][k] + dp[k][j] for k in range(i + 1, j))
    return dp[0][m - 1]
```
--- notes ---
This is the same DP as the classic optimal merging of adjacent piles, run backward. Knuth's optimization reduces it to $O(m^2)$.

=== PROBLEM ===
id: cf-1343d
type: cs
difficulty: 6
category: competitive
title: Constant Palindrome Sum
source: Codeforces 1343D
url: https://codeforces.com/problemset/problem/1343/D
tags: difference array, prefix sums, counting
time: 30 min
--- statement ---
You are given an array $a_1, \dots, a_n$ with $n$ even and $1 \le a_i \le k$. In one replacement you change some $a_i$ to any integer in $[1, k]$. Find the minimum number of replacements so that there is a single value $x$ with $a_i + a_{n-i+1} = x$ for every $i = 1, \dots, n/2$.

**Input:** $t$ test cases. Each has $n$ and $k$, then $a_1, \dots, a_n$.
**Output:** the answer for each test case.

**Constraints:** $2 \le n \le 2 \cdot 10^5$, $1 \le k \le 2 \cdot 10^5$, the sums of $n$ and of $k$ over all tests are at most $2 \cdot 10^5$.

```
input
4
4 2
1 2 1 2
4 3
1 2 2 1
8 7
6 1 1 7 6 3 4 6
6 6
5 2 6 1 3 4
output
0
1
4
2
```
--- hint ---
Fix the target $x$. For one pair $(p, q)$, how many replacements does it need: 0, 1 or 2? Describe the set of $x$ for each case.
--- hint ---
The pair needs 0 changes only at $x = p + q$, at most 1 change for $x \in [\min(p,q) + 1, \max(p,q) + k]$, and 2 changes otherwise.
--- hint ---
Add these piecewise-constant costs over all pairs with a difference array indexed by $x \in [2, 2k]$.
--- solution ---
**Cost of one pair.** Let a pair have values $p \le q$. For target sum $x$:

- $0$ changes if $x = p + q$;
- $1$ change if $x \ne p + q$ but $x \in [p + 1, q + k]$ (keep $q$ and set the other to $x - q \in [1, k]$, or keep $p$ and set the other to $x - p$; the union of the reachable sums is exactly this interval);
- $2$ changes otherwise (any $x \in [2, 2k]$ is reachable by changing both).

**Summing over pairs.** Only $x \in [2, 2k]$ matter. Start every pair at cost 2, subtract 1 on the interval $[p+1, q+k]$, and subtract 1 more at the point $p + q$ (which lies in that interval). Each of these is a range update, so a difference array of size $2k + 2$ records all pairs in $O(1)$ each, and one prefix-sum pass gives the total cost for every $x$. Output the minimum.

**Complexity:** $O(n + k)$ per test case.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    t, pos, out = int(data[0]), 1, []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        a = data[pos + 2:pos + 2 + n]
        pos += 2 + n
        diff = [0] * (2 * k + 2)
        for i in range(n // 2):
            x, y = int(a[i]), int(a[n - 1 - i])
            lo, hi = min(x, y), max(x, y)
            diff[2] += 2                       # default: two changes
            diff[lo + 1] -= 1                  # one change on [lo+1, hi+k]
            diff[hi + k + 1] += 1
            diff[x + y] -= 1                   # no change at x+y
            diff[x + y + 1] += 1
        best, cur = n, 0
        for s in range(2, 2 * k + 1):
            cur += diff[s]
            best = min(best, cur)
        out.append(best)
    print("\n".join(map(str, out)))

main()
```

=== PROBLEM ===
id: cf-1076d
type: cs
difficulty: 6
category: competitive
title: Edge Deletion
source: Codeforces 1076D
url: https://codeforces.com/problemset/problem/1076/D
tags: graphs, dijkstra, shortest path tree, greedy
time: 30 min
--- statement ---
You are given a connected, simple, undirected weighted graph with $n$ vertices and $m$ edges. Let $d_i$ be the shortest distance from vertex $1$ to vertex $i$. You must delete edges so that at most $k$ edges remain. A vertex $i$ is good if, after the deletions, there is still a path from $1$ to $i$ of length exactly $d_i$. Maximize the number of good vertices and print which edges you keep.

**Input:** $n$, $m$, $k$; then $m$ lines `x y w` (edges are numbered $1..m$ in input order).
**Output:** the number $e \le k$ of kept edges, then their indices. Any optimal answer is accepted.

**Constraints:** $2 \le n \le 3 \cdot 10^5$, $n - 1 \le m \le 3 \cdot 10^5$, $0 \le k \le m$, $1 \le w \le 10^9$.

```
input
4 5 2
4 1 8
2 4 1
2 1 3
3 4 9
3 1 5
output
2
3 2
```
--- hint ---
Show that $e$ kept edges can make at most $e + 1$ vertices good.
--- hint ---
A shortest-path tree from vertex 1 makes all $n$ vertices good with $n - 1$ edges. Which $k$ of its edges should you keep?
--- hint ---
Dijkstra settles vertices one by one; the edge used to settle each vertex connects it to an already-settled vertex.
--- solution ---
**Upper bound.** For each good vertex $v \ne 1$, pick a shortest path to $v$ among the kept edges and look at its last edge $(u, v)$. Since weights are positive, $d_u < d_v$, so $v$ is the farther endpoint, and different good vertices get different edges. Hence $e$ kept edges give at most $e + 1$ good vertices, and the answer is at most $\min(k + 1, n)$.

**Construction.** Run Dijkstra from vertex 1 and record, for each vertex, the edge through which its final distance was found. When a vertex $u \ne 1$ is settled, its recorded edge goes to a vertex settled earlier, so the recorded edges of the first $t$ settled vertices (other than $1$) form a tree that contains vertex $1$ and gives each of them its shortest distance. Keep the edges of the first $\min(k, n - 1)$ settled vertices. This reaches the upper bound.

**Complexity:** $O(m \log n)$. Stop Dijkstra early once $k$ edges are collected.

```python
import sys, heapq

def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    adj = [[] for _ in range(n + 1)]
    for i in range(m):
        x, y, w = int(data[3 + 3 * i]), int(data[4 + 3 * i]), int(data[5 + 3 * i])
        adj[x].append((y, w, i + 1))
        adj[y].append((x, w, i + 1))
    dist = [float('inf')] * (n + 1)
    via = [0] * (n + 1)                 # edge that gives each vertex its distance
    done = [False] * (n + 1)
    dist[1] = 0
    heap, kept = [(0, 1)], []
    while heap and len(kept) < k:
        d, u = heapq.heappop(heap)
        if done[u]:
            continue
        done[u] = True
        if u != 1:
            kept.append(via[u])
        for v, w, idx in adj[u]:
            if d + w < dist[v]:
                dist[v], via[v] = d + w, idx
                heapq.heappush(heap, (d + w, v))
    print(len(kept))
    print(" ".join(map(str, kept)))

main()
```

=== PROBLEM ===
id: cf-1288c
type: cs
difficulty: 6
category: competitive
title: Two Arrays
source: Codeforces 1288C
url: https://codeforces.com/problemset/problem/1288/C
tags: combinatorics, stars and bars, modular arithmetic
time: 25 min
--- statement ---
Given $n$ and $m$, count the pairs of arrays $(a, b)$ such that both have length $m$, all entries are integers in $[1, n]$, $a$ is non-decreasing, $b$ is non-increasing, and $a_i \le b_i$ for every $i$. Print the count modulo $10^9 + 7$.

**Input:** $n$ and $m$. **Output:** the count modulo $10^9 + 7$.

**Constraints:** $1 \le n \le 1000$, $1 \le m \le 10$.

```
2 2    ->  5
10 1   ->  55
723 9  ->  157557417
```
--- hint ---
Since $a$ increases and $b$ decreases, which of the $m$ conditions $a_i \le b_i$ is the hardest to satisfy?
--- hint ---
Only $a_m \le b_m$ matters. Now glue $a$ and the reverse of $b$ together.
--- solution ---
**Key idea.** Because $a$ is non-decreasing and $b$ is non-increasing, $a_i \le a_m$ and $b_m \le b_i$, so all conditions follow from $a_m \le b_m$. Then

$$a_1 \le a_2 \le \dots \le a_m \le b_m \le b_{m-1} \le \dots \le b_1$$

is a single non-decreasing sequence of length $2m$ with values in $[1, n]$, and every such sequence arises from exactly one pair. Non-decreasing sequences of length $L$ over $n$ values correspond to multisets of size $L$, so by stars and bars the answer is

$$\binom{n + 2m - 1}{2m} \bmod (10^9 + 7).$$

A DP over positions and values also works within the limits, but the closed form is immediate.

**Complexity:** $O(n + m)$ with factorials, or direct big-integer arithmetic in Python.

```python
from math import comb

n, m = map(int, input().split())
print(comb(n + 2 * m - 1, 2 * m) % (10**9 + 7))
```

=== PROBLEM ===
id: cf-1324f
type: cs
difficulty: 6
category: competitive
title: Maximum White Subtree
source: Codeforces 1324F
url: https://codeforces.com/problemset/problem/1324/F
tags: trees, dynamic programming, rerooting
time: 35 min
--- statement ---
A tree has $n$ vertices; vertex $v$ is white ($a_v = 1$) or black ($a_v = 0$). For every vertex $v$, find the maximum of (number of white vertices) $-$ (number of black vertices) over all connected subgraphs (subtrees) that contain $v$.

**Input:** $n$; then $a_1, \dots, a_n$; then $n - 1$ edges.
**Output:** $n$ integers, the answer for each vertex.

**Constraints:** $2 \le n \le 2 \cdot 10^5$.

```
input
4
0 0 1 0
1 2
1 3
1 4
output
0 -1 1 -1
```

For vertex 1 the best subtree is $\{1, 3\}$; for vertices 2, 3 and 4 it is the vertex alone.
--- hint ---
Give each vertex value $+1$ (white) or $-1$ (black). First solve the problem for the root only, choosing connected sets that contain the root.
--- hint ---
For the root: $\text{down}(v) = \text{val}(v) + \sum_{c} \max(0, \text{down}(c))$ over children $c$.
--- hint ---
To move the answer from a parent $p$ to a child $c$, remove $c$'s own contribution from $p$'s answer, then attach what remains to $c$.
--- solution ---
**Downward DP.** Root the tree at vertex 1 and let $\text{val}(v) = 2a_v - 1$. Let $\text{down}(v)$ be the best value of a connected set containing $v$ and lying inside $v$'s subtree. Each child's part is independent, and a child's subtree is attached only if it helps:

$$\text{down}(v) = \text{val}(v) + \sum_{c \text{ child of } v} \max\big(0, \text{down}(c)\big).$$

**Rerooting.** Let $\text{ans}(v)$ be the answer for $v$ over the whole tree; $\text{ans}(1) = \text{down}(1)$. For a child $c$ of $p$, the best set containing $c$ consists of a part inside $c$'s subtree (best value $\text{down}(c)$) plus, optionally, a connected set containing $p$ that avoids $c$'s subtree. The best value of the latter is $\text{ans}(p) - \max(0, \text{down}(c))$, because $\text{ans}(p)$ includes $c$'s subtree exactly when $\text{down}(c) > 0$. So

$$\text{ans}(c) = \text{down}(c) + \max\big(0,\ \text{ans}(p) - \max(0, \text{down}(c))\big).$$

Compute $\text{down}$ in reverse DFS order and $\text{ans}$ in DFS order (iteratively, to avoid deep recursion).

**Complexity:** $O(n)$.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    val = [0] + [1 if x == b'1' else -1 for x in data[1:1 + n]]
    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = int(data[1 + n + 2 * i]), int(data[2 + n + 2 * i])
        adj[u].append(v)
        adj[v].append(u)
    parent = [0] * (n + 1)
    parent[1] = -1
    order, stack = [], [1]
    while stack:
        u = stack.pop()
        order.append(u)
        for v in adj[u]:
            if v != parent[u]:
                parent[v] = u
                stack.append(v)

    down = val[:]
    for v in reversed(order):            # children before parents
        if v != 1 and down[v] > 0:
            down[parent[v]] += down[v]

    ans = [0] * (n + 1)
    ans[1] = down[1]
    for v in order:                      # parents before children
        if v != 1:
            rest = ans[parent[v]] - max(down[v], 0)
            ans[v] = down[v] + max(rest, 0)
    print(" ".join(map(str, ans[1:])))

main()
```

=== PROBLEM ===
id: cses-1143-hotel-queries
type: cs
difficulty: 6
category: competitive
title: Hotel Queries
source: CSES 1143
url: https://cses.fi/problemset/task/1143
tags: segment tree, binary search on a tree
time: 30 min
--- statement ---
There are $n$ hotels in a row; hotel $i$ has $h_i$ free rooms. Groups of tourists arrive one after another; group $j$ needs $r_j$ rooms in a single hotel. Each group is assigned to the first hotel (smallest index) with at least $r_j$ free rooms, which then has $r_j$ fewer free rooms. For each group print the hotel it gets, or $0$ if no hotel has enough rooms.

**Input:** $n$ and $m$; then $h_1, \dots, h_n$; then $r_1, \dots, r_m$.
**Output:** $m$ integers.

**Constraints:** $1 \le n, m \le 2 \cdot 10^5$, $1 \le h_i, r_j \le 10^9$. Time limit 1 second.

```
input
8 5
3 2 4 1 5 5 2 6
4 4 7 1 1
output
3 5 0 1 1
```
--- hint ---
You need "the first index with value at least $r$" under point updates. Which data structure can answer "is there such an index in this range?" quickly?
--- hint ---
Store range maxima in a segment tree. Descend from the root, going left whenever the left child's maximum is at least $r$.
--- solution ---
**Key idea.** Build a segment tree where each node stores the maximum number of free rooms in its range. If the root maximum is below $r$, print $0$. Otherwise walk down from the root: if the left child's maximum is at least $r$, the first suitable hotel is in the left half, so go left; otherwise it is in the right half. The leaf reached is the first hotel with at least $r$ free rooms. Subtract $r$ there and recompute the maxima on the path back to the root.

**Correctness.** At each node the invariant "the subtree contains a hotel with at least $r$ rooms" holds, and preferring the left child whenever it also satisfies the invariant yields the smallest index.

**Complexity:** $O((n + m) \log n)$. Python is too slow for the 1-second limit at this size, so the reference is in C++.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    int size = 1;
    while (size < n) size *= 2;
    vector<long long> tree(2 * size, 0);          // tree[v] = most free rooms in v's range
    for (int i = 0; i < n; i++) scanf("%lld", &tree[size + i]);
    for (int v = size - 1; v >= 1; v--) tree[v] = max(tree[2 * v], tree[2 * v + 1]);
    for (int q = 0; q < m; q++) {
        long long r;
        scanf("%lld", &r);
        if (tree[1] < r) { printf("0 "); continue; }
        int v = 1;
        while (v < size)                          // go left whenever the left half has room
            v = tree[2 * v] >= r ? 2 * v : 2 * v + 1;
        printf("%d ", v - size + 1);
        tree[v] -= r;
        for (v /= 2; v >= 1; v /= 2) tree[v] = max(tree[2 * v], tree[2 * v + 1]);
    }
    printf("\n");
}
```

=== PROBLEM ===
id: cses-2195-convex-hull
type: cs
difficulty: 6
category: competitive
title: Convex Hull with Collinear Points
source: CSES 2195
url: https://cses.fi/problemset/task/2195
tags: geometry, convex hull, monotone chain
time: 30 min
--- statement ---
Given $n$ distinct points in the plane, find all points that lie on the boundary of their convex hull, including points in the middle of hull edges. The hull is guaranteed to have positive area.

**Input:** $n$, then $n$ lines `x y`.
**Output:** the number $k$ of boundary points, then the $k$ points in any order.

**Constraints:** $3 \le n \le 2 \cdot 10^5$, $-10^9 \le x, y \le 10^9$. Time limit 1 second.

```
input
6
2 1
2 5
3 3
4 3
4 4
6 3
output
4
2 1
2 5
4 4
6 3
```
--- hint ---
Sort the points by $x$ (then $y$) and build the lower and upper chains separately with a stack, using the cross product to detect turns.
--- hint ---
Andrew's monotone chain normally pops on non-left turns. To keep points in the middle of edges, pop only on strictly right turns.
--- hint ---
Watch for overflow: coordinate differences reach $2 \cdot 10^9$, so cross products need 64-bit integers.
--- solution ---
**Monotone chain.** Sort points lexicographically. For the lower chain, scan left to right and keep a stack; before pushing $q$, pop the top while the last two stack points $o, a$ and $q$ make a strictly clockwise turn, that is $\text{cross}(o, a, q) = (a - o) \times (q - o) < 0$. Then build the upper chain the same way on the reversed list. Drop the last point of each chain (it is the first point of the other chain) and concatenate.

**Why collinear points survive.** A point is popped only if it lies strictly to the right of the segment from its predecessor to a later point, which means it is strictly inside the hull side being built. Points exactly on a hull edge never cause a strict right turn with their neighbors on that edge, so they remain. Because the hull has positive area, the lower and upper chains share only the two extreme points, so no point is printed twice.

**Overflow.** Each factor in the cross product is at most $2 \cdot 10^9$ in absolute value, so each product is at most $4 \cdot 10^{18}$ and the difference stays below $2^{63} \approx 9.2 \cdot 10^{18}$.

**Complexity:** $O(n \log n)$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
typedef pair<ll, ll> Pt;

ll cross(const Pt& o, const Pt& a, const Pt& b) {
    return (a.first - o.first) * (b.second - o.second) - (a.second - o.second) * (b.first - o.first);
}

int main() {
    int n;
    scanf("%d", &n);
    vector<Pt> p(n);
    for (auto& [x, y] : p) scanf("%lld %lld", &x, &y);
    sort(p.begin(), p.end());
    vector<Pt> hull;
    for (int pass = 0; pass < 2; pass++) {        // lower chain, then upper chain
        size_t start = hull.size();
        for (const Pt& q : p) {
            while (hull.size() >= start + 2 && cross(hull[hull.size() - 2], hull.back(), q) < 0)
                hull.pop_back();                  // pop only on a strict clockwise turn
            hull.push_back(q);
        }
        hull.pop_back();                          // it starts the other chain
        reverse(p.begin(), p.end());
    }
    printf("%d\n", (int)hull.size());
    for (auto& [x, y] : hull) printf("%lld %lld\n", x, y);
}
```

=== PROBLEM ===
id: usaco-2020jan-silver-p2
type: cs
difficulty: 6
category: competitive
title: Loan Repayment
source: USACO 2020 January Silver, Problem 2
url: https://usaco.org/index.php?page=viewproblem2&cpid=991
tags: binary search on the answer, simulation, sqrt decomposition
time: 40 min
--- statement ---
Farmer John owes $N$ gallons of milk and has $K$ days to repay it. He picks a positive integer $X$ and then, each day, if $G$ gallons have been given so far, he gives $Y = \lfloor (N - G)/X \rfloor$ gallons, except that he always gives at least $M$: if $Y < M$ he gives $M$. Find the largest $X$ for which at least $N$ gallons have been given after $K$ days.

**Input:** one line with $N$, $K$, $M$.
**Output:** the largest valid $X$.

**Constraints:** $1 \le N, K, M \le 10^{12}$ and $K \cdot M < N$.

```
input
10 3 3
output
2
```

With $X = 2$ the payments are $5$, then $M = 3$ twice, totalling $11 \ge 10$. With $X = 3$ they are $3, 3, 3$, totalling only $9$.
--- hint ---
A larger $X$ means every payment is at most as large. So binary search on $X$. The difficulty is checking one $X$ when $K$ is $10^{12}$.
--- hint ---
The daily payment changes rarely. When it equals $Y$, for how many consecutive days does it stay $Y$?
--- hint ---
The payment stays $Y$ while $N - G \ge XY$, which you can solve for the number of days at once. Once $Y$ would drop below $M$, the rest is a single multiplication.
--- solution ---
**Monotonicity.** If $X$ grows, each day's payment (given the same history) can only shrink, and by induction the total after any number of days can only shrink. So the set of valid $X$ is an interval $[1, X^*]$ ($X = 1$ repays everything on day one), and we binary search for $X^*$ in $[1, N]$.

**Checking one $X$ quickly.** Simulate in groups of days with the same payment. With $G$ given and $d$ days used, let $Y = \lfloor (N - G)/X \rfloor$.

- If $Y < M$, every remaining day pays $M$ (the remaining debt only decreases), so the check is $G + (K - d) M \ge N$.
- Otherwise the payment stays $Y$ while $N - G \ge XY$. Each day reduces $N - G$ by $Y$, so it stays for $t = \lfloor (N - G - XY)/Y \rfloor + 1$ days (capped at $K - d$). Add $tY$ to $G$ and $t$ to $d$.

**Number of groups.** Payments are non-increasing. Payments larger than $\sqrt N$ can happen on at most $\sqrt N$ days in total, and there are at most $\sqrt N$ distinct payments not exceeding $\sqrt N$. So each check takes $O(\sqrt N)$ groups.

**Complexity:** $O(\sqrt N \log N)$, about $4 \cdot 10^7$ cheap steps in the worst case: fine in C++, too slow in Python. All intermediate values stay below about $10^{12}$ because $KM < N$.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

ll n, k, m;

bool repaid(ll x) {
    ll given = 0, days = 0;
    while (given < n && days < k) {
        ll y = (n - given) / x;
        if (y < m) return given + (k - days) * m >= n;   // every remaining day pays m
        ll t = min((n - given - x * y) / y + 1, k - days); // days on which y stays the same
        given += t * y;
        days += t;
    }
    return given >= n;
}

int main() {
    scanf("%lld %lld %lld", &n, &k, &m);
    ll lo = 1, hi = n;                // repaid(1) holds; find the largest x that works
    while (lo < hi) {
        ll mid = lo + (hi - lo + 1) / 2;
        if (repaid(mid)) lo = mid;
        else hi = mid - 1;
    }
    printf("%lld\n", lo);
}
```

=== PROBLEM ===
id: usaco-2018dec-gold-p3
type: cs
difficulty: 6
category: competitive
title: Teamwork
source: USACO 2018 December Gold, Problem 3
url: https://usaco.org/index.php?page=viewproblem2&cpid=863
tags: dynamic programming, partition dp
time: 25 min
--- statement ---
$N$ cows stand in a row; cow $i$ has skill $s_i$. Partition the row into teams, where each team is a contiguous block of at most $K$ cows. Within a team, every cow's skill is raised to the team's maximum skill. Maximize the sum of all skills after this.

**Input:** $N$ and $K$, then $s_1, \dots, s_N$ (one per line).
**Output:** the maximum total skill.

**Constraints:** $1 \le N \le 10^4$, $1 \le K \le 10^3$, $1 \le s_i \le 10^5$.

```
input
7 3
1
15
7
9
2
5
10
output
84
```

Teams $\{1, 15, 7\}$, $\{9\}$ and $\{2, 5, 10\}$ give $15 \cdot 3 + 9 + 10 \cdot 3 = 84$.
--- hint ---
Let $f(i)$ be the best total for the first $i$ cows. What can the last team look like?
--- hint ---
The last team is cows $i - L + 1, \dots, i$ for some $1 \le L \le \min(K, i)$. Maintain its maximum while increasing $L$.
--- solution ---
**DP.** Let $f(0) = 0$ and $f(i)$ be the best total for the first $i$ cows. The last team of an optimal partition is some block of length $L \le K$ ending at $i$, and the rest is an optimal partition of the first $i - L$ cows:

$$f(i) = \max_{1 \le L \le \min(K, i)} \Big( f(i - L) + L \cdot \max(s_{i-L+1}, \dots, s_i) \Big).$$

Loop $L$ upward and update the running maximum, so each transition is $O(1)$. The answer is $f(N)$.

**Complexity:** $O(NK) = 10^7$ steps: comfortable in C++, slow in plain Python.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    scanf("%d %d", &n, &k);
    vector<long long> s(n + 1), best(n + 1, 0);   // best[i]: optimum for the first i cows
    for (int i = 1; i <= n; i++) scanf("%lld", &s[i]);
    for (int i = 1; i <= n; i++) {
        long long top = 0;
        for (int len = 1; len <= k && len <= i; len++) {   // last team = cows i-len+1 .. i
            top = max(top, s[i - len + 1]);
            best[i] = max(best[i], best[i - len] + top * len);
        }
    }
    printf("%lld\n", best[n]);
}
```

=== PROBLEM ===
id: atcoder-abc221-e
type: cs
difficulty: 6
category: competitive
title: Subsequences with First at Most Last
source: AtCoder ABC 221 E
url: https://atcoder.jp/contests/abc221/tasks/abc221_e
tags: fenwick tree, coordinate compression, modular inverse, counting
time: 35 min
--- statement ---
Given $A = (A_1, \dots, A_N)$, count the subsequences (choices of at least two indices $i_1 < \dots < i_k$, not necessarily contiguous) whose first element is at most their last element: $A_{i_1} \le A_{i_k}$. Subsequences with different index sets are different even if their values agree. Print the count modulo $998244353$.

**Input:** $N$, then $A_1, \dots, A_N$.
**Output:** the count modulo $998244353$.

**Constraints:** $2 \le N \le 3 \cdot 10^5$, $1 \le A_i \le 10^9$.

```
3
1 2 1     ->  3
3
1 2 2     ->  4
3
3 2 1     ->  0
```

For $(1, 2, 1)$ the valid subsequences are $(1,2)$, $(1,1)$ and $(1,2,1)$.
--- hint ---
Fix the first index $i$ and the last index $j$. How many subsequences have exactly these endpoints?
--- hint ---
There are $2^{j-i-1}$ of them. So the answer is $\sum_{i<j,\ A_i \le A_j} 2^{j-i-1}$, which is still $O(N^2)$ terms.
--- hint ---
Split $2^{j-i-1} = 2^{j} \cdot 2^{-(i+1)}$ and use a Fenwick tree over compressed values, storing $2^{-(i+1)} \bmod p$ at the rank of $A_i$.
--- solution ---
**Counting by endpoints.** With 0-based indices, a subsequence with first index $i$ and last index $j > i$ is any subset of the $j - i - 1$ indices in between, so

$$\text{answer} = \sum_{\substack{i < j \\ A_i \le A_j}} 2^{\,j-i-1} = \sum_{j} 2^{j} \sum_{\substack{i < j \\ A_i \le A_j}} 2^{-(i+1)} \pmod p.$$

Since $p = 998244353$ is prime, $2^{-1} = (p+1)/2$ exists modulo $p$.

**Algorithm.** Compress values to ranks. Sweep $j$ from left to right with a Fenwick tree indexed by rank: query the prefix sum up to $\text{rank}(A_j)$ (this includes equal values, as required), multiply by $2^j$ and add to the answer; then add $2^{-(j+1)}$ at $\text{rank}(A_j)$. Keep $2^j$ and $2^{-(j+1)}$ as running products.

**Complexity:** $O(N \log N)$. The Python version runs in about one second at the maximum size.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    MOD = 998244353
    INV2 = (MOD + 1) // 2
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    rank = {v: r for r, v in enumerate(sorted(set(a)), 1)}
    size = len(rank)
    tree = [0] * (size + 1)                # Fenwick tree over value ranks
    answer, pow2, inv_pow2 = 0, 1, INV2    # 2^j and 2^-(j+1)
    for j in range(n):
        r = rank[a[j]]
        s, i = 0, r
        while i > 0:
            s += tree[i]
            i -= i & -i
        answer = (answer + s % MOD * pow2) % MOD
        i = r
        while i <= size:
            tree[i] = (tree[i] + inv_pow2) % MOD
            i += i & -i
        pow2 = pow2 * 2 % MOD
        inv_pow2 = inv_pow2 * INV2 % MOD
    print(answer)

main()
```

=== PROBLEM ===
id: atcoder-abc250-e
type: cs
difficulty: 6
category: competitive
title: Prefix Equality
source: AtCoder ABC 250 E
url: https://atcoder.jp/contests/abc250/tasks/abc250_e
tags: prefix sets, hashing, preprocessing
time: 30 min
--- statement ---
You are given sequences $A = (a_1, \dots, a_N)$ and $B = (b_1, \dots, b_N)$. Answer $Q$ queries: for query $(x, y)$, print `Yes` if the set of values in $a_1, \dots, a_x$ equals the set of values in $b_1, \dots, b_y$, and `No` otherwise. Only which values occur matters, not how often or in what order.

**Input:** $N$; then $A$; then $B$; then $Q$ and $Q$ lines `x y`.
**Output:** $Q$ lines.

**Constraints:** $1 \le N, Q \le 2 \cdot 10^5$, $1 \le a_i, b_i \le 10^9$, $1 \le x, y \le N$.

```
input
5
1 2 3 4 5
1 2 2 4 3
7
1 1
2 2
2 3
3 3
4 4
4 5
5 5
output
Yes
Yes
Yes
No
No
Yes
No
```
--- hint ---
Two finite sets are equal if one contains the other and they have the same size. The size of each prefix set is easy to precompute.
--- hint ---
For each value, record the first position where it appears in $A$. When is every value of $b_1, \dots, b_y$ contained in $a_1, \dots, a_x$?
--- hint ---
Alternatively, give each value a random 64-bit weight and compare sums of weights over distinct values of each prefix.
--- solution ---
**Key idea.** Let $S_A(x)$ and $S_B(y)$ be the two prefix sets. They are equal if and only if $S_B(y) \subseteq S_A(x)$ and $|S_A(x)| = |S_B(y)|$.

- $|S_A(x)|$ and $|S_B(y)|$: count distinct values in each prefix with a hash set, in one pass each.
- Containment: let $\text{first}(v)$ be the first index where $v$ appears in $A$ ($\infty$ if never). Then $v \in S_A(x)$ iff $\text{first}(v) \le x$. So $S_B(y) \subseteq S_A(x)$ iff $\text{need}(y) \le x$, where $\text{need}(y) = \max_{i \le y} \text{first}(b_i)$ is a running maximum.

Each query is then answered in $O(1)$ with no probability of error. (Random hashing of sets, comparing sums of random weights over distinct prefix values, is a common alternative.)

**Complexity:** $O(N + Q)$ expected time.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a, b = data[1:1 + n], data[1 + n:1 + 2 * n]
    q = int(data[1 + 2 * n])
    first = {}                         # value -> first index in A (1-based)
    distinct_a = [0] * (n + 1)
    for i, v in enumerate(a, 1):
        distinct_a[i] = distinct_a[i - 1]
        if v not in first:
            first[v] = i
            distinct_a[i] += 1
    need = [0] * (n + 1)               # shortest prefix of A containing B[1..y]
    distinct_b = [0] * (n + 1)
    seen = set()
    for i, v in enumerate(b, 1):
        need[i] = max(need[i - 1], first.get(v, n + 1))
        distinct_b[i] = distinct_b[i - 1]
        if v not in seen:
            seen.add(v)
            distinct_b[i] += 1
    out, pos = [], 2 + 2 * n
    for _ in range(q):
        x, y = int(data[pos]), int(data[pos + 1])
        pos += 2
        out.append("Yes" if need[y] <= x and distinct_a[x] == distinct_b[y] else "No")
    print("\n".join(out))

main()
```

=== PROBLEM ===
id: cm-distance-three-set
type: cs
difficulty: 6
category: competitive
title: Far-Apart Vertex Set on a Tree
source: Original
tags: trees, dynamic programming, tree dp
time: 35 min
--- statement ---
A tree has $n$ vertices; vertex $v$ has weight $w_v \ge 0$. Choose a set of vertices such that any two chosen vertices are at distance at least $3$ (no two are adjacent and no two have a common neighbor). Maximize the total weight of the chosen set.

**Input:** $n$; then $w_1, \dots, w_n$; then $n - 1$ edges.
**Output:** the maximum total weight.

**Constraints:** $1 \le n \le 2 \cdot 10^5$, $0 \le w_v \le 10^9$.

```
input
7
4 1 5 3 2 6 4
1 2
1 3
2 4
2 5
3 6
6 7
output
9
```

The tree has edges 1-2, 1-3, 2-4, 2-5, 3-6, 6-7. Choosing vertices 4 and 6 (distance 4) gives $3 + 6 = 9$.
--- hint ---
The ordinary independent-set DP has two states per vertex. Here a chosen vertex also forbids its grandparent, grandchildren and siblings. What extra information must a subtree report to its parent?
--- hint ---
Three states suffice: $v$ is chosen; $v$ is not chosen but exactly one child is; neither $v$ nor any child is chosen. Why can two children never both be chosen?
--- hint ---
Check each conflict a chosen vertex can have at distance 1 or 2: parent, children, grandparent, grandchildren, siblings.
--- solution ---
**States.** Root the tree. For each vertex $v$ define, over valid choices inside $v$'s subtree:

- $T(v)$: $v$ is chosen;
- $O(v)$: $v$ is not chosen and exactly one child of $v$ is chosen;
- $Z(v)$: neither $v$ nor any child of $v$ is chosen.

Two children of $v$ are at distance 2, so at most one can be chosen, and these three cases are exhaustive.

**Transitions.** Let $\text{free}(c) = \max(O(c), Z(c))$, the best for child $c$ when $c$ itself is not chosen.

- $T(v) = w_v + \sum_c Z(c)$: children cannot be chosen (distance 1) and grandchildren cannot be chosen (distance 2). Great-grandchildren are at distance 3 and are unrestricted, which $Z(c)$ allows.
- $Z(v) = \sum_c \text{free}(c)$: a chosen grandchild below one child is at distance at least 4 from anything chosen below another child, and at distance 3 from $v$'s parent.
- $O(v) = Z(v) + \max_c \big(T(c) - \text{free}(c)\big)$, or $-\infty$ for a leaf: the chosen child $c$ is at distance 3 from any chosen grandchild below a sibling, so the siblings stay free.

What a parent needs to know is exactly the state of $v$: a chosen parent of $v$ requires state $Z(v)$ (no chosen vertex within distance 2), while an unchosen parent accepts any state, and siblings interact only through the "at most one chosen child" rule, already enforced at the parent. The answer is $\max(T, O, Z)$ at the root.

**Complexity:** $O(n)$ with an iterative DFS.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    w = [0] + [int(x) for x in data[1:1 + n]]
    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = int(data[1 + n + 2 * i]), int(data[2 + n + 2 * i])
        adj[u].append(v)
        adj[v].append(u)
    parent = [0] * (n + 1)
    parent[1] = -1
    order, stack = [], [1]
    while stack:
        u = stack.pop()
        order.append(u)
        for v in adj[u]:
            if v != parent[u]:
                parent[v] = u
                stack.append(v)

    NEG = float('-inf')
    take = [0] * (n + 1)   # v chosen
    one = [0] * (n + 1)    # v not chosen, exactly one child chosen
    none = [0] * (n + 1)   # v not chosen, no child chosen
    for v in reversed(order):
        children = [c for c in adj[v] if c != parent[v]]
        take[v] = w[v] + sum(none[c] for c in children)
        none[v] = sum(max(one[c], none[c]) for c in children)
        one[v] = none[v] + max((take[c] - max(one[c], none[c]) for c in children), default=NEG)
    print(max(take[1], one[1], none[1]))

main()
```
--- notes ---
Verified against exhaustive search over all vertex subsets on random trees with up to 10 vertices. For distance at least $d$ in general, the standard technique keeps, for each vertex, the best value given the depth of the closest chosen vertex in its subtree, which costs $O(nd)$.

=== PROBLEM ===
id: cm-airline-switching
type: cs
difficulty: 6
category: competitive
title: Cheapest Trip with Airline Transfer Fees
source: Original
tags: graphs, dijkstra, state graph
time: 35 min
--- statement ---
There are $n$ cities and $m$ two-way flight routes. Route $i$ joins cities $u_i \ne v_i$, is operated by airline $c_i$ and costs $w_i$ per use. You travel from city $1$ to city $n$ by a sequence of flights. Whenever you take a flight operated by a different airline than your previous flight, you pay an extra transfer fee $F$ (the first flight has no fee). Find the minimum total cost, or $-1$ if city $n$ cannot be reached.

**Input:** $n$, $m$, $F$; then $m$ lines `u v c w`.
**Output:** the minimum cost, or $-1$.

**Constraints:** $1 \le n, m \le 10^5$, $1 \le c_i \le 10^9$, $1 \le w_i \le 10^9$, $0 \le F \le 10^9$.

```
input
5 6 4
1 2 1 2
2 5 2 1
2 3 1 2
3 5 1 2
1 4 2 6
4 5 2 1
output
6
```

Staying with airline 1 along $1 \to 2 \to 3 \to 5$ costs 6. The route $1 \to 2 \to 5$ costs only 3 in tickets but needs one transfer, so it costs 7. With $F = 1$ that route would be best, at cost 4.
--- hint ---
The cost of the next flight depends on the city and on the airline you arrived with. Make that pair the state of a shortest-path search.
--- hint ---
Connecting every pair of airlines at a city directly costs up to $\deg^2$ edges. Route all transfers at a city through one extra "terminal" vertex instead.
--- hint ---
From state (city, airline) to the terminal of that city costs $F$; from the terminal to any (city, airline) costs $0$. Where does the trip start?
--- solution ---
**State graph.** Create a vertex $(x, a)$ for every city $x$ and airline $a$ that has a route at $x$ (at most $2m$ such pairs), plus one terminal vertex $H_x$ per city. Edges:

- for each route $(u, v, c, w)$: $(u, c) \leftrightarrow (v, c)$ with cost $w$ (flying without a change);
- $(x, a) \to H_x$ with cost $F$ (leave airline $a$ at city $x$);
- $H_x \to (x, a)$ with cost $0$ (board airline $a$).

Start at $H_1$ with distance $0$, which makes the first boarding free. The answer is $\min_a \text{dist}(n, a)$ (or $0$ if $n = 1$).

**Correctness.** A trip with flights on airlines $a_1, a_2, \dots$ maps to a path in the state graph that goes through a terminal exactly at the cities where the airline changes, paying $F$ each time, so its cost is the same. Conversely, any path in the state graph is a trip whose cost is at least the true trip cost (a detour through a terminal without changing airline only pays an unnecessary $F$). So shortest distances agree.

**Complexity:** $O((n + m) \log(n + m))$ with Dijkstra on $O(n + m)$ vertices and edges.

```python
import sys, heapq

def main():
    data = sys.stdin.buffer.read().split()
    n, m, fee = int(data[0]), int(data[1]), int(data[2])
    state = {}                      # (city, airline) -> vertex id; ids 0..n-1 are terminals
    adj = [[] for _ in range(n)]

    def node(city, airline):
        key = (city, airline)
        if key not in state:
            state[key] = len(adj)
            adj.append([(city, fee)])            # leave this airline: pay the fee
            adj[city].append((state[key], 0))    # board this airline from the terminal
        return state[key]

    for i in range(m):
        u, v, c, w = (int(x) for x in data[3 + 4 * i:7 + 4 * i])
        a, b = node(u - 1, c), node(v - 1, c)
        adj[a].append((b, w))
        adj[b].append((a, w))

    dist = [float('inf')] * len(adj)
    dist[0] = 0                                  # terminal of city 1
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue
        for v, w in adj[u]:
            if d + w < dist[v]:
                dist[v] = d + w
                heapq.heappush(heap, (d + w, v))
    arrivals = [dist[s] for (city, _), s in state.items() if city == n - 1]
    best = 0 if n == 1 else min(arrivals, default=float('inf'))
    print(best if best < float('inf') else -1)

main()
```
--- notes ---
Verified against a Bellman–Ford search over (city, last airline) states on random small graphs. AtCoder ARC 061 E (Snuke's Subway Trip) is the special case where tickets are free and the fare is 1 plus 1 per change of company.

=== PROBLEM ===
id: cm-key-collector
type: cs
difficulty: 6
category: competitive
title: Collect Every Key, Then Leave
source: Original
tags: bfs, bitmask dp, traveling salesman
time: 40 min
--- statement ---
A maze is an $R \times C$ grid. Cells are `.` (floor), `#` (wall), `S` (start), `E` (exit) and `K` (a key); there is exactly one `S` and one `E`, and at most $12$ keys. Each move goes to one of the four neighboring non-wall cells and costs one step. You pick up a key by entering its cell. Find the minimum number of steps to collect every key and then stand on the exit, or $-1$ if impossible. Walking over the exit early is allowed and does not end the walk.

**Input:** $R$ and $C$, then $R$ lines of the grid.
**Output:** the minimum number of steps, or $-1$.

**Constraints:** $1 \le R, C \le 200$, at most $12$ keys.

```
input
4 6
S..#K.
.#.#..
.#....
K..#.E
output
14
```

Go down to the key at the bottom left (3 steps), then to the key at the top right (7 steps), then to the exit (4 steps). The other order costs 22.
--- hint ---
A BFS over (cell, set of keys collected) works but has $40\,000 \cdot 4096$ states. Most cells only matter as parts of shortest paths between special cells.
--- hint ---
BFS from the start, from every key and from the exit to get all pairwise distances among these at most 14 points.
--- hint ---
Now it is a traveling-salesman problem on at most 12 keys: $\text{best}[\text{mask}][i]$ is the shortest walk from the start that has collected the keys in mask and stands on key $i$.
--- solution ---
**Compress the maze.** Run a BFS from each of the $k + 2$ special cells (start, keys, exit) to get the grid distance between every pair of them; $\infty$ if unreachable.

**Bitmask DP.** Let $\text{best}[S][i]$ be the length of the shortest walk that starts at `S`, has visited exactly the keys in set $S$ (at least), and ends on key $i \in S$. Initialize $\text{best}[\{i\}][i] = d(\texttt{S}, i)$ and relax

$$\text{best}[S \cup \{j\}][j] \leftarrow \min\big(\text{best}[S \cup \{j\}][j],\ \text{best}[S][i] + d(i, j)\big), \quad j \notin S.$$

The answer is $\min_i \text{best}[\text{all}][i] + d(i, \texttt{E})$, or $d(\texttt{S}, \texttt{E})$ when there are no keys.

**Why it is correct.** Take an optimal walk and list the keys in the order of their first visit. The walk passes through these cells in that order, so its length is at least the sum of the shortest distances between consecutive ones, plus the start and exit legs. The DP considers every order with exactly those shortest-distance legs, and each such order is realized by an actual walk (keys collected early along the way only help). So the DP minimum equals the optimum.

**Complexity:** $O\big((k+2) RC + 2^k k^2\big)$, about $6 \cdot 10^5$ BFS steps and $6 \cdot 10^5$ DP steps.

```python
import sys
from collections import deque

def main():
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    grid = data[2:2 + rows]
    keys = []
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 'S':
                start = (r, c)
            elif grid[r][c] == 'E':
                exit_ = (r, c)
            elif grid[r][c] == 'K':
                keys.append((r, c))
    points = [start] + keys + [exit_]
    k = len(keys)

    def bfs(src):
        dist = [[-1] * cols for _ in range(rows)]
        dist[src[0]][src[1]] = 0
        queue = deque([src])
        while queue:
            r, c = queue.popleft()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] != '#' and dist[nr][nc] < 0:
                    dist[nr][nc] = dist[r][c] + 1
                    queue.append((nr, nc))
        return [dist[r][c] for r, c in points]

    INF = float('inf')
    d = [[x if x >= 0 else INF for x in bfs(p)] for p in points]
    if k == 0:
        answer = d[0][1]
    else:
        best = [[INF] * k for _ in range(1 << k)]
        for i in range(k):
            best[1 << i][i] = d[0][1 + i]
        for mask in range(1, 1 << k):
            for i in range(k):
                cur = best[mask][i]
                if cur == INF or not mask >> i & 1:
                    continue
                for j in range(k):
                    if not mask >> j & 1:
                        nxt = mask | 1 << j
                        if cur + d[1 + i][1 + j] < best[nxt][j]:
                            best[nxt][j] = cur + d[1 + i][1 + j]
        full = (1 << k) - 1
        answer = min(best[full][i] + d[1 + i][k + 1] for i in range(k))
    print(answer if answer < INF else -1)

main()
```
--- notes ---
Verified against a BFS over (cell, collected keys) states on random grids up to $5 \times 6$. AtCoder ABC 301 E (Pac-Takahashi) uses the same compression with a step budget.
