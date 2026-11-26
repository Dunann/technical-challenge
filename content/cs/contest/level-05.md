# Competitive programming, difficulty 5

LeetCode medium, Codeforces 1400–1500, USACO Silver, AtCoder ABC D–E. About 15–30 minutes each for the target solver.

=== PROBLEM ===
id: lc-907-sum-of-subarray-minimums
type: cs
difficulty: 5
category: competitive
title: Sum of Subarray Minimums
source: LeetCode 907
url: https://leetcode.com/problems/sum-of-subarray-minimums/
tags: monotonic stack, contribution technique
time: 20 min
--- statement ---
You are given an array `arr` of positive integers. For every contiguous non-empty subarray, take its minimum element. Return the sum of all these minima modulo $10^9 + 7$.

**Input:** the array `arr`. **Output:** one integer.

**Constraints:** $1 \le$ `len(arr)` $\le 3 \cdot 10^4$, $1 \le$ `arr[i]` $\le 3 \cdot 10^4$.

```
arr = [3, 1, 2, 4]   ->  17
arr = [11, 81, 94, 43, 3]   ->  444
```

In the first example the ten subarrays have minima 3, 1, 2, 4, 1, 1, 2, 1, 1, 1.
--- hint ---
Instead of iterating over subarrays, ask for each index $i$: in how many subarrays is `arr[i]` the minimum?
--- hint ---
That count is (number of valid left endpoints) times (number of valid right endpoints). The left endpoints stop at the previous smaller element, the right endpoints at the next smaller element. Both can be found for all $i$ with a stack.
--- hint ---
Equal values need a tie-break, or a subarray with a repeated minimum is counted twice: stop at a strictly smaller element on one side and at a smaller-or-equal element on the other.
--- solution ---
**Key idea (contribution counting).** Let $L_i$ be the distance from $i$ back to the previous index with a value strictly less than `arr[i]` (or to position $-1$), and $R_i$ the distance from $i$ forward to the next index with a value less than or equal to `arr[i]` (or to position $n$). Then `arr[i]` is the minimum of exactly $L_i R_i$ subarrays, and the answer is $\sum_i \text{arr}[i] \cdot L_i \cdot R_i$.

**Why each subarray is counted once.** A subarray whose minimum value $v$ appears several times is attributed only to the rightmost occurrence of $v$: that occurrence is not blocked on the left by the equal values (the left scan stops only at strictly smaller ones), and every other occurrence is blocked on the right by it.

**Computing $L$ and $R$.** Keep a stack of indices with increasing values. Before pushing $i$, pop every index whose value is $\ge$ `arr[i]`; the top of the stack is then the previous strictly smaller element. A right-to-left pass that pops values $>$ `arr[i]` gives the next smaller-or-equal element. Each index is pushed and popped once.

**Complexity:** $O(n)$ time and memory.

```python
def sum_subarray_mins(arr):
    MOD = 10**9 + 7
    n = len(arr)
    left, right = [0] * n, [0] * n
    stack = []
    for i in range(n):
        while stack and arr[stack[-1]] >= arr[i]:
            stack.pop()
        left[i] = i - (stack[-1] if stack else -1)
        stack.append(i)
    stack = []
    for i in range(n - 1, -1, -1):
        while stack and arr[stack[-1]] > arr[i]:
            stack.pop()
        right[i] = (stack[-1] if stack else n) - i
        stack.append(i)
    return sum(a * l * r for a, l, r in zip(arr, left, right)) % MOD
```
--- notes ---
The same contribution argument gives the sum of subarray maxima, and their difference solves LeetCode 2104 (Sum of Subarray Ranges) in linear time.

=== PROBLEM ===
id: lc-1642-furthest-building-you-can-reach
type: cs
difficulty: 5
category: competitive
title: Furthest Building You Can Reach
source: LeetCode 1642
url: https://leetcode.com/problems/furthest-building-you-can-reach/
tags: greedy, heap
time: 20 min
--- statement ---
Buildings stand in a row with heights `heights[0..n-1]`. You start on building $0$ and walk to building $1$, then $2$, and so on. Stepping from building $i$ to building $i+1$ is free if `heights[i+1] <= heights[i]`. Otherwise the climb $d$ = `heights[i+1] - heights[i]` must be paid for with either one ladder or exactly $d$ bricks. You have `bricks` bricks and `ladders` ladders in total. Using them as well as possible, what is the largest index you can reach?

**Input:** `heights`, `bricks`, `ladders`. **Output:** the largest reachable index (0-based).

**Constraints:** $1 \le n \le 10^5$, $1 \le$ `heights[i]` $\le 10^6$, $0 \le$ `bricks` $\le 10^9$, $0 \le$ `ladders` $\le n$.

```
heights = [4, 2, 7, 6, 9, 14, 12], bricks = 5,  ladders = 1  ->  4
heights = [4, 12, 2, 7, 3, 18, 20, 3, 19], bricks = 10, ladders = 2  ->  7
heights = [14, 3, 19, 3], bricks = 17, ladders = 0  ->  3
```
--- hint ---
If you already knew which climbs you had to make, how would you split them between ladders and bricks?
--- hint ---
A ladder is worth the most on the largest climbs. Walk forward and keep the `ladders` largest climbs seen so far assigned to ladders.
--- hint ---
Use a min-heap of the climbs currently assigned to ladders. When it grows larger than `ladders`, the smallest climb in it must be paid with bricks instead.
--- solution ---
**Key idea.** Reaching building $t$ is possible exactly when the climbs before $t$ can be covered, and the best way to cover a fixed set of climbs is to put the ladders on the largest ones and bricks on the rest (swapping a ladder from a smaller climb to a larger bricked climb never increases the bricks used). So building $t$ is reachable if and only if the sum of all climbs before $t$, minus the `ladders` largest of them, is at most `bricks`.

**Algorithm.** Scan left to right. Push each positive climb onto a min-heap. If the heap now holds more than `ladders` climbs, pop the smallest one and pay for it with bricks. The heap always holds the largest climbs so far, so the bricks spent are exactly the minimum needed. The first time the bricks go negative at step $i \to i+1$, the answer is $i$. If that never happens, the answer is $n-1$.

**Complexity:** $O(n \log n)$ time, $O(n)$ memory.

```python
import heapq

def furthest_building(heights, bricks, ladders):
    ladder_climbs = []                      # min-heap of climbs covered by ladders
    for i in range(len(heights) - 1):
        climb = heights[i + 1] - heights[i]
        if climb <= 0:
            continue
        heapq.heappush(ladder_climbs, climb)
        if len(ladder_climbs) > ladders:
            bricks -= heapq.heappop(ladder_climbs)   # smallest climb uses bricks
            if bricks < 0:
                return i
    return len(heights) - 1
```

=== PROBLEM ===
id: lc-1976-number-of-ways-to-arrive-at-destination
type: cs
difficulty: 5
category: competitive
title: Number of Ways to Arrive at Destination
source: LeetCode 1976
url: https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/
tags: graphs, dijkstra, counting
time: 20 min
--- statement ---
A city has $n$ intersections numbered $0$ to $n-1$ and two-way roads; road $[u, v, t]$ joins $u$ and $v$ and takes $t$ minutes. The road network is connected and has at most one road between any two intersections. Count the number of different routes from intersection $0$ to intersection $n-1$ whose total travel time equals the shortest possible travel time. Return the count modulo $10^9 + 7$.

**Input:** `n` and the list `roads`. **Output:** one integer.

**Constraints:** $1 \le n \le 200$, $n - 1 \le$ `len(roads)` $\le n(n-1)/2$, $1 \le t \le 10^9$, $u \ne v$.

```
n = 7, roads = [[0,6,7],[0,1,2],[1,2,3],[1,3,3],[6,3,3],[3,5,1],
                [6,5,1],[2,5,1],[0,4,5],[4,6,2]]   ->  4
n = 2, roads = [[1,0,10]]   ->  1
```

In the first example the shortest time is 7, achieved by 0-6, 0-4-6, 0-1-2-5-6 and 0-1-3-5-6.
--- hint ---
Run Dijkstra from intersection $0$. Which edges can appear on some shortest route?
--- hint ---
An edge $u \to v$ lies on a shortest route exactly when $d(u) + t = d(v)$. These edges form a DAG, and you want the number of paths in it.
--- hint ---
Dijkstra settles vertices in order of distance, which is a topological order of that DAG, so the path counts can be accumulated during the same run.
--- solution ---
**Key idea.** Let $d(v)$ be the shortest distance from $0$. Since all times are positive, the "tight" edges $u \to v$ with $d(u) + t = d(v)$ form a DAG, and shortest routes to $n-1$ are exactly the paths from $0$ to $n-1$ in this DAG. With $\text{ways}(0) = 1$ and $\text{ways}(v) = \sum \text{ways}(u)$ over tight edges $u \to v$, the answer is $\text{ways}(n-1)$.

**Algorithm.** Run Dijkstra. When relaxing $u \to v$ with new distance $d(u) + t$: if it is smaller than $d(v)$, set $d(v)$ and reset $\text{ways}(v) = \text{ways}(u)$; if it is equal, add $\text{ways}(u)$. A vertex $u$ is popped only after all vertices with smaller distance, so $\text{ways}(u)$ is final when $u$ is processed. Stale heap entries must be skipped, or a vertex's ways would be added twice.

**Complexity:** $O(m \log n)$ time.

```python
import heapq

def count_paths(n, roads):
    MOD = 10**9 + 7
    adj = [[] for _ in range(n)]
    for u, v, t in roads:
        adj[u].append((v, t))
        adj[v].append((u, t))
    dist = [float('inf')] * n
    ways = [0] * n
    dist[0], ways[0] = 0, 1
    heap = [(0, 0)]
    while heap:
        d, u = heapq.heappop(heap)
        if d > dist[u]:
            continue                       # stale entry
        for v, t in adj[u]:
            nd = d + t
            if nd < dist[v]:
                dist[v], ways[v] = nd, ways[u]
                heapq.heappush(heap, (nd, v))
            elif nd == dist[v]:
                ways[v] = (ways[v] + ways[u]) % MOD
    return ways[n - 1]
```

=== PROBLEM ===
id: cf-1324d
type: cs
difficulty: 5
category: competitive
title: Pair of Topics
source: Codeforces 1324D
url: https://codeforces.com/problemset/problem/1324/D
tags: sorting, two pointers
time: 15 min
--- statement ---
There are $n$ lecture topics. Topic $i$ has interest $a_i$ for the teacher and $b_i$ for the students. A pair of topics $i < j$ is good if the teacher finds the pair more interesting than the students do, that is $a_i + a_j > b_i + b_j$. Count the good pairs.

**Input:** $n$, then $a_1, \dots, a_n$, then $b_1, \dots, b_n$.
**Output:** the number of good pairs.

**Constraints:** $2 \le n \le 2 \cdot 10^5$, $1 \le a_i, b_i \le 10^9$.

```
input
5
4 8 2 6 2
4 5 4 1 3
output
7
```
--- hint ---
Rewrite the condition so that each side depends on only one index.
--- hint ---
With $c_i = a_i - b_i$ you need the number of unordered pairs with $c_i + c_j > 0$. Does the order of the array still matter?
--- solution ---
**Key idea.** The condition is $c_i + c_j > 0$ with $c_i = a_i - b_i$. It is symmetric in $i$ and $j$, so we count unordered pairs of the multiset $\{c_i\}$ and may sort it.

**Two pointers.** With $c$ sorted, put `lo` at the start and `hi` at the end. If $c_{lo} + c_{hi} > 0$, then $c_{hi}$ forms a good pair with every element in positions $lo, \dots, hi-1$ (they are all at least $c_{lo}$), so add $hi - lo$ and decrease `hi`. Otherwise $c_{lo}$ forms no good pair with any remaining element (they are all at most $c_{hi}$), so increase `lo`. Every pair is decided exactly once. Binary search for each $i$ (first $j > i$ with $c_j > -c_i$) works equally well.

**Complexity:** $O(n \log n)$ for sorting. The answer can reach about $2 \cdot 10^{10}$, so use 64-bit integers in C++.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    c = sorted(int(x) - int(y) for x, y in zip(data[1:1 + n], data[1 + n:1 + 2 * n]))
    lo, hi, pairs = 0, n - 1, 0
    while lo < hi:
        if c[lo] + c[hi] > 0:
            pairs += hi - lo
            hi -= 1
        else:
            lo += 1
    print(pairs)

main()
```

=== PROBLEM ===
id: cf-1426d
type: cs
difficulty: 5
category: competitive
title: Non-Zero Segments
source: Codeforces 1426D
url: https://codeforces.com/problemset/problem/1426/D
tags: prefix sums, greedy, hashing
time: 20 min
--- statement ---
You have an array $a_1, \dots, a_n$ of non-zero integers. You may insert arbitrary integers (of any size, zero included) between adjacent elements. Find the minimum number of insertions after which no contiguous segment of the array has sum $0$.

**Input:** $n$, then $a_1, \dots, a_n$.
**Output:** the minimum number of insertions.

**Constraints:** $2 \le n \le 2 \cdot 10^5$, $-10^9 \le a_i \le 10^9$, $a_i \ne 0$.

```
input
9
-1 1 -1 1 -1 1 1 -1 -1
output
6
```

Other examples: `1 -5 3 2` needs 1 insertion, `4 -2 3 -9 2` needs 0, and `16 -5 -11 -15 10 5 4 -4` needs 3.
--- hint ---
A segment has sum zero exactly when two prefix sums are equal.
--- hint ---
An inserted number can be made so large that no zero-sum segment crosses it. So insertions just cut the array into blocks, and each block must have pairwise distinct prefix sums (counting the prefix sum just before the block).
--- hint ---
Scan left to right and cut as late as possible: cut right before the element that first creates a repeated prefix sum in the current block.
--- solution ---
**Reduction.** Inserting a huge number (say $10^{18}$ times a suitable sign) means no segment containing it can have sum zero, so the insertions split the array into blocks that are independent. A block $a_l, \dots, a_r$ has no zero-sum segment if and only if the prefix sums $P_{l-1}, P_l, \dots, P_r$ are pairwise distinct. We need the fewest cuts.

**Greedy.** Keep a hash set of the prefix sums of the current block, starting with the prefix sum just before the block. When adding $a_i$ would create a prefix sum already in the set, there is a zero-sum segment ending at $i$ inside the block, so a cut is needed somewhere in it; cut immediately before $a_i$, start a new block whose set is $\{P_{i-1}\}$, and continue.

**Why cutting as late as possible is optimal.** Let $r$ be the position of the first forced cut. Any valid solution must cut somewhere in the zero-sum segment that ends at $r$. Its first cut is then at or before position $r$, so the remaining array it must fix contains our remaining array as a suffix. Fixing a suffix never needs more cuts than fixing a longer array, so by induction the greedy count is minimal.

**Complexity:** $O(n)$ expected time with a hash set.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    inserts, prefix = 0, 0
    seen = {0}                       # prefix sums in the current block
    for x in map(int, data[1:1 + n]):
        if prefix + x in seen:
            inserts += 1             # cut just before x
            seen = {prefix}
        prefix += x
        seen.add(prefix)
    print(inserts)

main()
```

=== PROBLEM ===
id: cf-1139c
type: cs
difficulty: 5
category: competitive
title: Edgy Trees
source: Codeforces 1139C
url: https://codeforces.com/problemset/problem/1139/C
tags: trees, dsu, counting, modular arithmetic
time: 20 min
--- statement ---
A tree has $n$ vertices and each of its $n-1$ edges is black or red. A sequence of $k$ vertices $[a_1, \dots, a_k]$ (repetitions allowed) describes a walk: go from $a_1$ to $a_2$ along the unique tree path, then from $a_2$ to $a_3$, and so on up to $a_k$. The sequence is good if this walk uses at least one black edge. Out of all $n^k$ sequences, count the good ones modulo $10^9 + 7$.

**Input:** $n$ and $k$; then $n-1$ lines $u_i\ v_i\ x_i$ giving an edge and its color ($x_i = 1$ black, $x_i = 0$ red).
**Output:** the number of good sequences modulo $10^9 + 7$.

**Constraints:** $2 \le n \le 10^5$, $2 \le k \le 100$.

```
input
3 5
1 2 1
2 3 0
output
210
```

With all edges black on a path of 4 vertices and $k = 4$, the answer is $4^4 - 4 = 252$. With all edges red, it is $0$.
--- hint ---
Count the bad sequences instead: walks that use only red edges.
--- hint ---
A walk uses only red edges exactly when all of $a_1, \dots, a_k$ lie in the same component of the forest formed by the red edges.
--- solution ---
**Key idea.** Remove the black edges. The tree path between two vertices avoids black edges exactly when both vertices lie in the same component of the red forest. A sequence is bad when every consecutive pair is in the same red component, which means all $k$ vertices are in one component. A component with $s$ vertices contributes $s^k$ bad sequences, so

$$\text{answer} = n^k - \sum_{\text{red components } C} |C|^k \pmod{10^9+7}.$$

**Algorithm.** Union the endpoints of every red edge with a disjoint-set union (or run BFS over red edges), collect component sizes and use fast modular exponentiation.

**Complexity:** $O(n \, \alpha(n) + c \log k)$ where $c$ is the number of components.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    MOD = 10**9 + 7
    n, k = int(data[0]), int(data[1])
    parent = list(range(n + 1))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for i in range(n - 1):
        u, v, x = map(int, data[2 + 3 * i:5 + 3 * i])
        if x == 0:
            parent[find(u)] = find(v)
    size = {}
    for v in range(1, n + 1):
        r = find(v)
        size[r] = size.get(r, 0) + 1
    bad = sum(pow(s, k, MOD) for s in size.values())
    print((pow(n, k, MOD) - bad) % MOD)

main()
```

=== PROBLEM ===
id: cses-1636-coin-combinations-ii
type: cs
difficulty: 5
category: competitive
title: Coin Combinations II
source: CSES 1636
url: https://cses.fi/problemset/task/1636
tags: dynamic programming, knapsack, counting
time: 15 min
--- statement ---
You have $n$ coin types with distinct positive values $c_1, \dots, c_n$ and an unlimited supply of each. Count the number of ways to form the sum $x$, where two ways are the same if they use the same number of coins of each type (the order of the coins does not matter). Print the count modulo $10^9 + 7$.

**Input:** $n$ and $x$, then $c_1, \dots, c_n$.
**Output:** the number of ways modulo $10^9 + 7$.

**Constraints:** $1 \le n \le 100$, $1 \le x \le 10^6$, $1 \le c_i \le 10^6$. Time limit 1 second.

```
input
3 9
2 3 5
output
3
```

The three ways are $2+2+5$, $3+3+3$ and $2+2+2+3$.
--- hint ---
Counting ordered sequences of coins is the easy version. To count multisets, fix the order in which coin types are used.
--- hint ---
Let $f_j(s)$ be the number of ways to make $s$ using only the first $j$ coin types. Write a recurrence on whether coin $j$ is used at least once.
--- hint ---
The recurrence $f_j(s) = f_{j-1}(s) + f_j(s - c_j)$ can be computed in a single array if the loop over coins is the outer loop.
--- solution ---
**Key idea.** Let $f_j(s)$ be the number of multisets of coins from types $1..j$ summing to $s$. Either type $j$ is not used, giving $f_{j-1}(s)$ ways, or it is used at least once; removing one coin of type $j$ leaves a multiset counted by $f_j(s - c_j)$. So $f_j(s) = f_{j-1}(s) + f_j(s - c_j)$ with $f_j(0) = 1$.

**Implementation.** Keep a single array `ways`. For each coin (outer loop), sweep $s$ upward from $c_j$ to $x$ and add `ways[s - c]` to `ways[s]`. Because $s$ increases, `ways[s - c]` already includes coin $j$, which allows using it many times. Swapping the two loops would count ordered sequences instead (that is CSES 1635).

**Complexity:** $O(nx) = 10^8$ simple additions, which is fine in C++ but too slow in plain Python.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    const int MOD = 1'000'000'007;
    int n, x;
    scanf("%d %d", &n, &x);
    vector<int> c(n);
    for (int& v : c) scanf("%d", &v);
    vector<int> ways(x + 1, 0);
    ways[0] = 1;
    for (int coin : c)
        for (int s = coin; s <= x; s++) {
            ways[s] += ways[s - coin];
            if (ways[s] >= MOD) ways[s] -= MOD;
        }
    printf("%d\n", ways[x]);
}
```

=== PROBLEM ===
id: cses-1679-course-schedule
type: cs
difficulty: 5
category: competitive
title: Course Schedule
source: CSES 1679
url: https://cses.fi/problemset/task/1679
tags: graphs, topological sort
time: 15 min
--- statement ---
There are $n$ courses numbered $1..n$ and $m$ requirements, each saying that course $a$ must be completed before course $b$. Print an order in which all courses can be completed, or `IMPOSSIBLE` if no such order exists. Any valid order is accepted.

**Input:** $n$ and $m$, then $m$ lines `a b`.
**Output:** $n$ course numbers in a valid order, or `IMPOSSIBLE`.

**Constraints:** $1 \le n \le 10^5$, $1 \le m \le 2 \cdot 10^5$, $1 \le a, b \le n$.

```
input
5 3
1 2
3 1
4 5
output
3 4 1 5 2
```
--- hint ---
Which courses can be taken first?
--- hint ---
Repeatedly take a course with no unfinished prerequisites and remove its outgoing requirements. When does this process get stuck?
--- solution ---
**Key idea.** A valid order is a topological order of the directed graph with edges $a \to b$. One exists exactly when the graph has no directed cycle.

**Kahn's algorithm.** Compute the in-degree of every course and put all courses with in-degree $0$ in a queue. Pop a course, append it to the order, and decrease the in-degree of each of its successors, pushing any that drop to $0$. Every course is output only after all its prerequisites, so the order is valid. If fewer than $n$ courses are output, the remaining ones all have positive in-degree inside the remaining graph; following incoming edges backward among them must eventually repeat a vertex, which is a cycle, so no order exists. (A requirement with $a = b$ is a cycle of length one and is handled the same way.)

**Complexity:** $O(n + m)$.

```python
import sys
from collections import deque

def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    adj = [[] for _ in range(n + 1)]
    indeg = [0] * (n + 1)
    for i in range(m):
        a, b = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        adj[a].append(b)
        indeg[b] += 1
    queue = deque(v for v in range(1, n + 1) if indeg[v] == 0)
    order = []
    while queue:
        u = queue.popleft()
        order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                queue.append(v)
    print(" ".join(map(str, order)) if len(order) == n else "IMPOSSIBLE")

main()
```

=== PROBLEM ===
id: cses-1753-string-matching
type: cs
difficulty: 5
category: competitive
title: String Matching
source: CSES 1753
url: https://cses.fi/problemset/task/1753
tags: strings, kmp, prefix function
time: 15 min
--- statement ---
Given a text of length $n$ and a pattern of length $m$, both made of lowercase letters, count the positions at which the pattern occurs in the text. Occurrences may overlap.

**Input:** the text on the first line, the pattern on the second.
**Output:** the number of occurrences.

**Constraints:** $1 \le n, m \le 10^6$. Time limit 1 second.

```
input
saippuakauppias
pp
output
2
```
--- hint ---
Checking every position naively costs $O(nm)$. After a mismatch, how much of the work already done can be reused?
--- hint ---
Use the prefix function (KMP) or the Z-function of the string `pattern + '#' + text`.
--- solution ---
**Key idea.** Let $s$ = pattern + `#` + text, where `#` occurs in neither string. The prefix function $\pi(i)$ is the length of the longest proper prefix of $s[0..i]$ that is also a suffix of it. Because of the separator, $\pi(i) \le m$ everywhere, and $\pi(i) = m$ exactly when the pattern ends at the corresponding position of the text.

**Computing $\pi$.** For position $i$, start from $k = \pi(i-1)$. While $k > 0$ and $s[i] \ne s[k]$, fall back to $k = \pi(k-1)$, the next shorter border. If $s[i] = s[k]$, set $\pi(i) = k + 1$, else $\pi(i) = 0$. The value of $k$ goes up by at most one per step and every fallback decreases it, so the total work is linear.

**Complexity:** $O(n + m)$ time and memory. The Z-function gives the same bound: count positions in the text part where $z = m$.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    static char buf[1 << 21];
    scanf("%s", buf); string text = buf;
    scanf("%s", buf); string pat = buf;
    string s = pat + '#' + text;
    int n = s.size(), m = pat.size(), count = 0;
    vector<int> pi(n, 0);
    for (int i = 1; i < n; i++) {
        int k = pi[i - 1];
        while (k > 0 && s[i] != s[k]) k = pi[k - 1];
        if (s[i] == s[k]) k++;
        pi[i] = k;
        if (k == m) count++;
    }
    printf("%d\n", count);
}
```

=== PROBLEM ===
id: usaco-2018dec-silver-p1
type: cs
difficulty: 5
category: competitive
title: Convention
source: USACO 2018 December Silver, Problem 1
url: https://usaco.org/index.php?page=viewproblem2&cpid=858
tags: binary search on the answer, greedy, sorting
time: 20 min
--- statement ---
$N$ cows arrive at an airport, cow $i$ at time $t_i$. There are $M$ buses, each holding at most $C$ cows, and $MC \ge N$. Assign every cow to a bus. A bus leaves when the last cow assigned to it arrives, and a cow's waiting time is the departure time of its bus minus its own arrival time. Minimize the largest waiting time over all cows.

**Input:** $N$, $M$, $C$ on the first line; the $N$ arrival times on the second.
**Output:** the minimum possible maximum waiting time.

**Constraints:** $1 \le N, M \le 10^5$, $1 \le C \le N$, $0 \le t_i \le 10^9$.

```
input
6 3 2
1 1 10 14 4 3
output
4
```

The buses take the cows arriving at $\{1, 1\}$, $\{3, 4\}$ and $\{10, 14\}$; the longest wait is $14 - 10 = 4$.
--- hint ---
Is it easier to compute the optimum directly, or to check whether a given maximum wait $W$ is achievable?
--- hint ---
After sorting the arrival times, you can assume every bus takes a contiguous block of cows.
--- hint ---
To test $W$: fill buses greedily from the earliest cow, adding cows while the bus has room and the newest cow arrived at most $W$ after the first cow on the bus. Count the buses used.
--- solution ---
**Reduction to blocks.** Sort the times. The maximum wait of a bus is (last arrival on it) $-$ (first arrival on it). If two buses had interleaved cows, swapping cows between them so that each takes a contiguous block of the sorted order does not increase either bus's range, so we may assume buses take consecutive blocks.

**Feasibility of $W$ is monotone.** If a maximum wait $W$ is achievable, so is any larger value. So binary search on $W \in [0, t_{\max} - t_{\min}]$.

**Greedy check.** Start a bus at the first unassigned cow $i$ and extend it while it has fewer than $C$ cows and the next cow arrives at most $t_i + W$. Making each block as long as possible is optimal: by an exchange argument, any valid partition into blocks can be shifted so that its first block is the greedy one without increasing the number of blocks, and the rest follows by induction. $W$ is feasible exactly when the greedy uses at most $M$ buses.

**Complexity:** $O(N \log N + N \log t_{\max})$.

```python
import sys

def main():
    data = sys.stdin.read().split()
    n, m, c = int(data[0]), int(data[1]), int(data[2])
    t = sorted(map(int, data[3:3 + n]))

    def buses_needed(w):
        buses, i = 0, 0
        while i < n:
            buses += 1
            j = i
            while j < n and j - i < c and t[j] - t[i] <= w:
                j += 1
            i = j
        return buses

    lo, hi = 0, t[-1] - t[0]
    while lo < hi:
        mid = (lo + hi) // 2
        if buses_needed(mid) <= m:
            hi = mid
        else:
            lo = mid + 1
    print(lo)

main()
```

=== PROBLEM ===
id: usaco-2018jan-silver-p2
type: cs
difficulty: 5
category: competitive
title: Rental Service
source: USACO 2018 January Silver, Problem 2
url: https://usaco.org/index.php?page=viewproblem2&cpid=787
tags: greedy, exchange argument, prefix sums, sorting
time: 25 min
--- statement ---
A farmer has $N$ cows; cow $i$ gives $c_i$ gallons of milk per day. Each cow is either milked or rented out (not both). There are $M$ stores; store $j$ buys up to $q_j$ gallons at $p_j$ cents per gallon, and any amount from $0$ to $q_j$ may be sold to it. There are $R$ neighbors; neighbor $k$ pays $r_k$ cents per day to rent one cow. Maximize the total daily income.

**Input:** $N$, $M$, $R$; then $N$ lines with $c_i$; then $M$ lines with $q_j\ p_j$; then $R$ lines with $r_k$.
**Output:** the maximum income in cents (it can exceed 32 bits).

**Constraints:** $1 \le N, M, R \le 10^5$, all values between $1$ and $10^6$.

```
input
5 3 4
6
2
4
7
1
10 25
2 10
15 15
250
80
100
40
output
725
```

Milk the cows giving 6 and 7 gallons: sell 10 gallons at 25 and 3 at 15 for 295. Rent the other three cows for 250, 100 and 80. Total 725.
--- hint ---
If you decide to rent out exactly $k$ cows, which cows should they be, and to which neighbors?
--- hint ---
Rent the $k$ least productive cows to the $k$ highest bidders. Milk the rest and sell to stores in decreasing order of price.
--- hint ---
Precompute the milk income of the best $i$ cows for every $i$ with one sweep over the stores, and prefix sums of the sorted rent offers. Then try every split.
--- solution ---
**Structure of an optimal plan.** Suppose exactly $k$ cows are rented. Renting income does not depend on which cows are rented, so it is the sum of the $k$ largest offers. Milk income only grows when a milked cow is replaced by a more productive one, so the rented cows should be the $k$ least productive (exchange argument: if a rented cow produces more than a milked one, swapping them keeps rent income and does not decrease milk income). Milk is then sold greedily: the highest-priced store first, which is optimal by the usual fractional-knapsack argument.

**Algorithm.** Sort cows in decreasing order of milk, stores in decreasing order of price, offers in decreasing order. Compute `milk[i]`, the income from selling the milk of the top $i$ cows, by advancing a pointer over the stores while adding cows one at a time; this is a single linear sweep because both lists are consumed in order. Compute `rent[j]`, the sum of the top $\min(j, R)$ offers. The answer is $\max_i \big(\text{milk}[i] + \text{rent}[N - i]\big)$.

**Complexity:** $O((N + M + R) \log(N + M + R))$ for sorting, then linear.

```python
import sys

def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, r = data[0], data[1], data[2]
    pos = 3
    cows = sorted(data[pos:pos + n], reverse=True); pos += n
    stores = sorted(zip(data[pos:pos + 2 * m:2], data[pos + 1:pos + 2 * m:2]),
                    key=lambda s: -s[1]); pos += 2 * m
    rents = sorted(data[pos:pos + r], reverse=True)

    milk = [0] * (n + 1)              # income from milking the i best cows
    s, left, income = 0, stores[0][0], 0
    for i in range(n):
        gallons = cows[i]
        while gallons > 0 and s < m:
            sold = min(gallons, left)
            income += sold * stores[s][1]
            gallons -= sold
            left -= sold
            if left == 0:
                s += 1
                left = stores[s][0] if s < m else 0
        milk[i + 1] = income

    rent = [0] * (n + 1)              # income from renting j cows
    for j in range(1, n + 1):
        rent[j] = rent[j - 1] + (rents[j - 1] if j <= r else 0)

    print(max(milk[i] + rent[n - i] for i in range(n + 1)))

main()
```

=== PROBLEM ===
id: atcoder-abc177-e
type: cs
difficulty: 5
category: competitive
title: Pairwise or Setwise Coprime
source: AtCoder ABC 177 E
url: https://atcoder.jp/contests/abc177/tasks/abc177_e
tags: number theory, sieve, gcd
time: 20 min
--- statement ---
You are given $N$ integers $A_1, \dots, A_N$. Classify them:

- `pairwise coprime` if $\gcd(A_i, A_j) = 1$ for every pair $i < j$;
- otherwise `setwise coprime` if $\gcd(A_1, \dots, A_N) = 1$;
- otherwise `not coprime`.

**Input:** $N$, then $A_1, \dots, A_N$.
**Output:** one of the three phrases.

**Constraints:** $2 \le N \le 10^6$, $1 \le A_i \le 10^6$.

```
3 4 5     ->  pairwise coprime
6 10 15   ->  setwise coprime
6 10 16   ->  not coprime
```
--- hint ---
Checking all pairs is far too slow. When do two numbers fail to be coprime, in terms of primes?
--- hint ---
The numbers are pairwise coprime exactly when no prime divides two of them. For a fixed $p$, the number of inputs divisible by $p$ can be read from a count array over the multiples of $p$.
--- solution ---
**Key idea.** $\gcd(A_i, A_j) > 1$ if and only if some prime divides both. So the set is pairwise coprime exactly when every prime divides at most one $A_i$ (counted with multiplicity: two equal values greater than 1 share a prime).

**Algorithm.** Let `cnt[v]` be the number of indices with $A_i = v$, for $v \le V = \max A_i$. For each prime $p \le V$ (from a sieve), sum `cnt[p], cnt[2p], cnt[3p], ...`; if some sum is at least $2$, the set is not pairwise coprime. The total work is $\sum_{p \le V} V/p = O(V \log \log V)$. If the set is not pairwise coprime, compute the gcd of all numbers to decide between the other two answers.

Alternatively, factor each $A_i$ with a smallest-prime-factor sieve and check that no prime is seen twice, in $O(V + N \log V)$.

**Complexity:** $O(N + V \log \log V)$.

```python
import sys
from math import gcd
from functools import reduce

def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = list(map(int, data[1:1 + n]))
    limit = max(a)
    cnt = [0] * (limit + 1)
    for x in a:
        cnt[x] += 1
    is_prime = bytearray([1]) * (limit + 1)
    pairwise = True
    for p in range(2, limit + 1):
        if not is_prime[p]:
            continue
        is_prime[p * p::p] = bytearray(len(range(p * p, limit + 1, p)))
        if sum(cnt[p::p]) >= 2:       # two inputs share the prime p
            pairwise = False
            break
    if pairwise:
        print("pairwise coprime")
    elif reduce(gcd, a) == 1:
        print("setwise coprime")
    else:
        print("not coprime")

main()
```

=== PROBLEM ===
id: atcoder-abc218-e
type: cs
difficulty: 5
category: competitive
title: Destruction
source: AtCoder ABC 218 E
url: https://atcoder.jp/contests/abc218/tasks/abc218_e
tags: graphs, minimum spanning tree, kruskal, dsu
time: 15 min
--- statement ---
A connected undirected graph has $N$ vertices and $M$ edges; edge $i$ joins $A_i$ and $B_i$ and has value $C_i$. You may delete any set of edges as long as the graph stays connected. Deleting edge $i$ earns $C_i$, which is a fine when $C_i$ is negative. Find the maximum total earned. The graph may contain self-loops and parallel edges.

**Input:** $N$ and $M$, then $M$ lines `A B C`.
**Output:** the maximum total.

**Constraints:** $2 \le N \le 2 \cdot 10^5$, $N - 1 \le M \le 2 \cdot 10^5$, $-10^9 \le C_i \le 10^9$.

```
input
4 5
1 2 1
1 3 1
1 4 1
3 2 2
4 2 2
output
4
```

Deleting the two edges of value 2 keeps the graph connected and earns 4.
--- hint ---
Never delete an edge with $C_i \le 0$. Among the rest, which edges must you keep?
--- hint ---
Think of the kept edges. You want them to connect the graph while their positive values add up to as little as possible.
--- solution ---
**Reduction to a minimum spanning tree.** Deleting an edge with $C_i \le 0$ never helps, and keeping extra edges never breaks connectivity, so keep all of them. Among the positive edges, we keep a set $K$ such that the non-positive edges plus $K$ connect the graph, and we want to minimize the sum over $K$. That is exactly Kruskal's algorithm where the non-positive edges are free.

**Algorithm.** Sort all edges by $C$ ascending and process them with a DSU. An edge joining two different components is kept (it belongs to the minimum spanning forest). An edge inside one component is redundant: delete it if $C > 0$ (earn $C$), otherwise keep it. Self-loops are always redundant.

**Why it is optimal.** Any valid choice keeps a connected spanning subgraph, which contains some spanning tree $T'$. Everything earned comes from deleted edges, so it is at most the sum of $\max(C_i, 0)$ over the edges outside $T'$. That bound is largest when $T'$ minimizes the total of $\max(C_i, 0)$. Because $\max(\cdot, 0)$ is non-decreasing, the tree $T$ that Kruskal builds in increasing order of $C$ is also a minimum spanning tree for these weights. The algorithm deletes exactly the positive edges outside $T$, so it attains the bound.

**Complexity:** $O(M \log M)$.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    edges = sorted((int(data[4 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i]))
                   for i in range(m))
    parent = list(range(n + 1))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    earned = 0
    for c, a, b in edges:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb          # spanning-tree edge: keep
        elif c > 0:
            earned += c              # redundant and profitable: delete
    print(earned)

main()
```

=== PROBLEM ===
id: cm-lantern-cover
type: cs
difficulty: 5
category: competitive
title: Lighting the Lantern Row
source: Original
tags: greedy, intervals, exchange argument, sorting
time: 20 min
--- statement ---
A festival street has $n$ lanterns at distinct integer positions $x_1, \dots, x_n$ (not necessarily sorted). Lantern $i$ has reach $r_i \ge 0$: when it is lit, it illuminates every point of the interval $[x_i - r_i, x_i + r_i]$. Light as few lanterns as possible so that the position of every lantern, lit or not, is illuminated. (A lit lantern always illuminates its own position, so a solution always exists.)

**Input:** $n$, then $n$ lines `x_i r_i`.
**Output:** the minimum number of lanterns to light.

**Constraints:** $1 \le n \le 2 \cdot 10^5$, $0 \le x_i, r_i \le 10^9$, positions distinct.

```
input
5
1 0
4 2
6 1
9 3
12 0
output
3
```

The lantern at 1 must be lit (no other lantern reaches it). Then lantern 4 covers $[2, 6]$ and lantern 9 covers $[6, 12]$. Two lanterns are not enough.
--- hint ---
Look at the leftmost lantern position $p$ that is still dark. Some lit lantern has to cover it. Which one is the best choice?
--- hint ---
Among all lanterns whose interval starts at or before $p$, the one whose interval ends farthest to the right dominates the others.
--- hint ---
Sort positions, and sort intervals by left end. A single pointer over the intervals and a running maximum of right ends give every greedy choice in linear time after sorting.
--- solution ---
**Greedy.** Repeat: let $p$ be the leftmost position not yet illuminated. Light the lantern $j$ with $x_j - r_j \le p$ that maximizes $x_j + r_j$. Everything left of $p$ is already covered, so now every position up to $x_j + r_j$ is covered.

**Correctness.** The choice is well defined and covers $p$: the lantern standing at $p$ has left end $\le p$ and right end $\ge p$, so the maximum right end is at least $p$. Exchange argument: in any optimal solution, some lit lantern $k$ covers $p$, so $x_k - r_k \le p$ and hence $x_k + r_k \le x_j + r_j$. Replace $k$ by $j$. Positions left of $p$ are covered by the greedy's earlier lanterns, and positions in $[p, x_k + r_k]$ are still covered by $j$, so the modified solution is valid and no larger. Induction on the number of greedy steps finishes the proof.

**Implementation.** Sort the positions, and sort the intervals by left end. Sweep the positions; the candidate set only grows as $p$ moves right, so keep a pointer into the sorted intervals and a running maximum of right ends.

**Complexity:** $O(n \log n)$.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:1 + 2 * n:2]]
    r = [int(v) for v in data[2:2 + 2 * n:2]]
    positions = sorted(x)
    by_left = sorted((xi - ri, xi + ri) for xi, ri in zip(x, r))
    lit, i, j, best_right = 0, 0, 0, None
    while i < n:
        p = positions[i]                      # leftmost dark lantern
        while j < n and by_left[j][0] <= p:
            if best_right is None or by_left[j][1] > best_right:
                best_right = by_left[j][1]
            j += 1
        lit += 1                              # light the farthest-reaching candidate
        while i < n and positions[i] <= best_right:
            i += 1
    print(lit)

main()
```
--- notes ---
Verified against exhaustive search over all subsets for $n \le 8$. The same greedy solves covering a whole segment with intervals (LeetCode 1326, Minimum Number of Taps to Open to Water a Garden).

=== PROBLEM ===
id: cm-circular-calm-arc
type: cs
difficulty: 5
category: competitive
title: Longest Calm Arc on a Circular Track
source: Original
tags: sliding window, monotonic queue, two pointers, circular array
time: 25 min
--- statement ---
A circular running track has $n$ checkpoints in order; checkpoint $i$ has elevation $h_i$, and checkpoint $n$ is followed by checkpoint $1$. An arc is a run of $L$ consecutive checkpoints along the circle ($1 \le L \le n$), possibly wrapping past checkpoint $n$. An arc is calm if its highest and lowest elevations differ by at most $K$. Find the length of the longest calm arc.

**Input:** $n$ and $K$, then $h_1, \dots, h_n$.
**Output:** the maximum length of a calm arc.

**Constraints:** $1 \le n \le 2 \cdot 10^5$, $0 \le K, h_i \le 10^9$.

```
input
6 3
5 1 2 9 7 4
output
3
```

The arc $7, 4, 5$ (checkpoints 5, 6, 1) is calm. Without wrapping around, the best would be only 2.
--- hint ---
Handle the circle by concatenating the array with itself. Which windows of the doubled array correspond to arcs?
--- hint ---
Windows of length at most $n$. If a window is calm, so is every window inside it, so two pointers apply.
--- hint ---
To know the maximum and minimum of the current window in $O(1)$ amortized time, keep two monotonic deques of indices.
--- solution ---
**Reduction.** Let $b = h \,\|\, h$ (length $2n$). Every arc is a window $b[l..r]$ with $r - l + 1 \le n$, and every such window is an arc.

**Two pointers.** Calmness is monotone: shrinking a window cannot increase max $-$ min. So for each right end $r$ the best left end $l(r)$ is non-decreasing in $r$. Move $r$ from $0$ to $2n - 1$; after adding $b[r]$, advance $l$ while the window is not calm or longer than $n$; then record $r - l + 1$.

**Window max and min.** Keep a deque of indices with decreasing values for the maximum: before appending $r$, pop from the back every index with value $\le b[r]$ (they can never be the maximum again while $r$ is in the window). The front is the maximum; pop it when it falls left of $l$. A symmetric deque gives the minimum. Each index enters and leaves each deque once.

**Complexity:** $O(n)$ time and memory.

```python
import sys
from collections import deque

def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    h = [int(v) for v in data[2:2 + n]]
    b = h + h
    maxq, minq = deque(), deque()
    left, best = 0, 0
    for right in range(2 * n):
        while maxq and b[maxq[-1]] <= b[right]:
            maxq.pop()
        maxq.append(right)
        while minq and b[minq[-1]] >= b[right]:
            minq.pop()
        minq.append(right)
        while b[maxq[0]] - b[minq[0]] > k or right - left + 1 > n:
            left += 1
            if maxq[0] < left:
                maxq.popleft()
            if minq[0] < left:
                minq.popleft()
        best = max(best, right - left + 1)
    print(best)

main()
```
--- notes ---
Verified against an $O(n^3)$ brute force on random small inputs. LeetCode 1438 is the non-circular version of the same window technique.

=== PROBLEM ===
id: cm-courier-tree-route
type: cs
difficulty: 5
category: competitive
title: Courier Route on a Tree
source: Original
tags: trees, dfs, steiner tree
time: 20 min
--- statement ---
A town's roads form a tree with $n$ junctions; road $i$ joins $u_i$ and $v_i$ and has length $w_i$. A courier starts at junction $1$ and must visit $m$ given distinct junctions (in any order). The route may end anywhere. Find the minimum total distance.

**Input:** $n$ and $m$; then $n - 1$ lines `u v w`; then one line with the $m$ junctions to visit.
**Output:** the minimum route length.

**Constraints:** $1 \le m \le n \le 2 \cdot 10^5$, $1 \le w_i \le 10^9$. The answer can exceed 32 bits.

```
input
6 3
1 2 3
1 3 4
3 4 1
3 5 6
5 6 2
2 4 6
output
20
```

One optimal route is $1 \to 2 \to 1 \to 3 \to 4 \to 3 \to 5 \to 6$, of length $6 + 6 + 8 = 20$.
--- hint ---
Which roads must the courier use at all? How many times must each be used if the route returned to junction $1$?
--- hint ---
A road must be used if and only if its far side (away from junction 1) contains a junction to visit. A closed route uses each such road at least twice.
--- hint ---
Not returning saves the roads on the path from $1$ to the final junction, each used once instead of twice. End as far from junction 1 as possible.
--- solution ---
**Key idea.** Root the tree at $1$. Let $S$ be the set of roads $(p, v)$, with $p$ the parent, whose subtree under $v$ contains a junction to visit; together they form the smallest subtree containing $1$ and all targets. Let $W$ be their total length. The answer is

$$2W - \max_{t \text{ target}} \text{dist}(1, t).$$

**Lower bound.** Suppose the route ends at $e$. A road of $S$ not on the path from $1$ to $e$ separates a target from both $1$ and $e$, so the route crosses it at least twice; a road on that path is crossed at least once. Roads outside $S$ only add length. So the cost is at least $2W - \text{dist}(1, e)$ restricted to $e$ in the subtree, and $\text{dist}(1, e)$ is largest at a leaf of that subtree, which is a target.

**Achievability.** Do a depth-first traversal of the subtree $S$ that visits the branch containing the farthest target last, and stop at that target. Every road is used twice except those on the final path, used once.

**Algorithm.** One iterative DFS computes depths, then a pass in reverse visiting order marks which subtrees contain a target and sums the lengths of the marked parent roads.

**Complexity:** $O(n)$.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    adj = [[] for _ in range(n + 1)]
    pos = 2
    for _ in range(n - 1):
        u, v, w = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        adj[u].append((v, w))
        adj[v].append((u, w))
    target = [False] * (n + 1)
    for v in data[pos:pos + m]:
        target[int(v)] = True

    parent, up, dist = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    parent[1] = -1
    order, stack = [], [1]
    while stack:
        u = stack.pop()
        order.append(u)
        for v, w in adj[u]:
            if v != parent[u]:
                parent[v], up[v], dist[v] = u, w, dist[u] + w
                stack.append(v)

    needed = target[:]          # does the subtree of v contain a target?
    total = 0
    for v in reversed(order):
        if v != 1 and needed[v]:
            total += up[v]
            needed[parent[v]] = True
    print(2 * total - max(dist[v] for v in range(1, n + 1) if target[v]))

main()
```
--- notes ---
Verified against trying every visiting order on random trees with up to 7 junctions. When every junction must be visited, this is Codeforces 61D (Eternal Victory).
