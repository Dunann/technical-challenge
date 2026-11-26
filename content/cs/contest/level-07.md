# Competitive programming, difficulty 7

LeetCode hard, Codeforces 1900–2100, USACO Gold, AtCoder ABC E–F. About an hour each for the target solver.

=== PROBLEM ===
id: lc-1000-minimum-cost-to-merge-stones
type: cs
difficulty: 7
category: competitive
title: Minimum Cost to Merge Stones
source: LeetCode 1000
url: https://leetcode.com/problems/minimum-cost-to-merge-stones/
tags: dynamic programming, interval dp
time: 1 hr
--- statement ---
There are $n$ piles of stones in a row; pile $i$ has `stones[i]` stones. One move merges exactly $k$ consecutive piles into a single pile and costs the total number of stones in those $k$ piles. Return the minimum total cost to end with a single pile, or $-1$ if that is impossible.

**Input:** `stones` and `k`. **Output:** one integer.

**Constraints:** $1 \le n \le 30$, $1 \le$ `stones[i]` $\le 100$, $2 \le k \le 30$.

```
stones = [3, 2, 4, 1],    k = 2  ->  20
stones = [3, 2, 4, 1],    k = 3  ->  -1
stones = [3, 5, 1, 2, 6], k = 3  ->  25
```

In the last example, merge $[5, 1, 2]$ for 8, then $[3, 8, 6]$ for 17.
--- hint ---
Each move reduces the number of piles by $k - 1$. When is a single pile reachable at all?
--- hint ---
For $k = 2$ this is the classic interval DP. For general $k$, an interval cannot always be merged into one pile. Into how few piles can stones $i..j$ be merged?
--- hint ---
Let $f(i, j)$ be the least cost to reduce stones $i..j$ to $(j - i) \bmod (k - 1) + 1$ piles. Split off a prefix $i..m$ that becomes exactly one pile.
--- solution ---
**Feasibility.** Every move removes exactly $k - 1$ piles, so one pile is reachable from $n$ piles only if $(n - 1) \bmod (k - 1) = 0$; and then it is reachable (merge the first $k$ piles repeatedly).

**State.** For an interval $i..j$, the same argument shows it can be reduced to $p(i,j) = (j - i) \bmod (k - 1) + 1$ piles and no fewer. Let $f(i, j)$ be the least cost to do so, with $f(i, i) = 0$.

**Transition.** In the final configuration of $i..j$, the first pile comes from some prefix $i..m$ that was merged into one pile, which requires $(m - i) \bmod (k-1) = 0$; the rest $m+1..j$ is reduced to the remaining piles independently. So

$$f(i, j) = \min_{\substack{i \le m < j \\ m \equiv i \ (\mathrm{mod}\ k-1)}} \big(f(i, m) + f(m + 1, j)\big),$$

and if $p(i, j) = 1$ (that is, $(j - i) \bmod (k - 1) = 0$), the two parts give exactly $k$ piles that are merged at the end, so add $\text{stones}[i] + \dots + \text{stones}[j]$. The answer is $f(0, n-1)$.

**Complexity:** $O(n^3 / k)$ time, $O(n^2)$ memory.

```python
from itertools import accumulate

def merge_stones(stones, k):
    n = len(stones)
    if (n - 1) % (k - 1):
        return -1
    prefix = [0] + list(accumulate(stones))
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            best = min(dp[i][m] + dp[m + 1][j] for m in range(i, j, k - 1))
            if (j - i) % (k - 1) == 0:          # the k piles merge into one
                best += prefix[j + 1] - prefix[i]
            dp[i][j] = best
    return dp[0][n - 1]
```

=== PROBLEM ===
id: lc-943-find-the-shortest-superstring
type: cs
difficulty: 7
category: competitive
title: Find the Shortest Superstring
source: LeetCode 943
url: https://leetcode.com/problems/find-the-shortest-superstring/
tags: bitmask dp, traveling salesman, strings
time: 1 hr
--- statement ---
Given a list of distinct lowercase words, none of which is a substring of another, return a shortest string that contains every word as a substring. If several have the minimum length, return any of them.

**Input:** `words`. **Output:** one string.

**Constraints:** $1 \le$ `len(words)` $\le 12$, each word has length between 1 and 20.

```
words = ["alex", "loves", "leetcode"]                ->  "alexlovesleetcode" (any order works)
words = ["catg", "ctaagt", "gcta", "ttca", "atgcatc"]  ->  "gctaagttcatgcatc"
```
--- hint ---
Because no word contains another, in a shortest superstring the words start at distinct positions and appear in some order. How long is the superstring for a fixed order?
--- hint ---
For a fixed order, glue consecutive words with their maximum overlap. Minimizing length means maximizing the sum of overlaps along the order.
--- hint ---
That is a maximum-weight Hamiltonian path: $\text{gain}[\text{mask}][i]$ is the largest total overlap of an ordering of the words in mask that ends with word $i$. Store the choices to rebuild the string.
--- solution ---
**Reduction.** In any superstring, order the words by their first occurrence. Since no word is a substring of another, both the starts and the ends of consecutive words are strictly increasing, so consecutive words overlap by at most their maximum overlap $\text{ov}(a, b)$ (the longest suffix of $a$ that is a prefix of $b$). So the length is at least $\sum |w| - \sum \text{ov}(\text{consecutive pairs})$, with equality when each pair is glued with its maximum overlap. We need the order maximizing the total overlap.

**Bitmask DP.** Precompute $\text{ov}$ for all pairs. Let $\text{gain}[S][i]$ be the best total overlap of an ordering of set $S$ ending with word $i$; $\text{gain}[\{i\}][i] = 0$ and

$$\text{gain}[S \cup \{j\}][j] = \max_{i \in S} \big(\text{gain}[S][i] + \text{ov}(i, j)\big).$$

Record the maximizing $i$. Take the best end word for the full set, follow the recorded choices back to recover the order, and glue the words.

**Complexity:** $O(n^2 L^2)$ for overlaps (or $O(n^2 L)$ with KMP) plus $O(2^n n^2) \approx 6 \cdot 10^5$ for the DP.

```python
def shortest_superstring(words):
    n = len(words)
    overlap = [[0] * n for _ in range(n)]
    for i, a in enumerate(words):
        for j, b in enumerate(words):
            if i != j:
                for length in range(min(len(a), len(b)), 0, -1):
                    if a.endswith(b[:length]):
                        overlap[i][j] = length
                        break
    full = (1 << n) - 1
    gain = [[-1] * n for _ in range(1 << n)]
    parent = [[-1] * n for _ in range(1 << n)]
    for i in range(n):
        gain[1 << i][i] = 0
    for mask in range(1, full + 1):
        for i in range(n):
            if gain[mask][i] < 0:
                continue
            for j in range(n):
                if not mask >> j & 1:
                    nxt, value = mask | 1 << j, gain[mask][i] + overlap[i][j]
                    if value > gain[nxt][j]:
                        gain[nxt][j], parent[nxt][j] = value, i
    last = max(range(n), key=lambda i: gain[full][i])
    order, mask = [], full
    while last != -1:
        order.append(last)
        prev = parent[mask][last]
        mask ^= 1 << last
        last = prev
    order.reverse()
    result = words[order[0]]
    for a, b in zip(order, order[1:]):
        result += words[b][overlap[a][b]:]
    return result
```

=== PROBLEM ===
id: lc-2421-number-of-good-paths
type: cs
difficulty: 7
category: competitive
title: Number of Good Paths
source: LeetCode 2421
url: https://leetcode.com/problems/number-of-good-paths/
tags: trees, dsu, sorting, offline processing
time: 50 min
--- statement ---
A tree has $n$ nodes numbered $0..n-1$; node $i$ has value `vals[i]`. A good path is a simple path whose two end nodes have the same value and whose every node has value at most that value. A single node counts as a good path, and a path and its reverse count once. Return the number of good paths.

**Input:** `vals` and the list `edges`. **Output:** one integer.

**Constraints:** $1 \le n \le 3 \cdot 10^4$, $0 \le$ `vals[i]` $\le 10^5$.

```
vals = [1, 3, 2, 1, 3], edges = [[0,1],[0,2],[2,3],[2,4]]  ->  6
vals = [1, 1, 2, 2, 3], edges = [[0,1],[1,2],[2,3],[2,4]]  ->  7
vals = [1], edges = []                                    ->  1
```

In the first example, besides the 5 single nodes, the path $1 - 0 - 2 - 4$ (values 3, 1, 2, 3) is good.
--- hint ---
Fix a value $v$. Delete every node with value greater than $v$. Which pairs of nodes with value $v$ are connected by a good path?
--- hint ---
Exactly the pairs in the same remaining component. Now add nodes in increasing order of value instead of deleting them.
--- hint ---
Process values in increasing order with a DSU. An edge becomes usable at value $\max(\text{vals}[a], \text{vals}[b])$. After adding those edges, count the nodes of value $v$ in each component.
--- solution ---
**Key idea.** For two nodes $a, b$ with $\text{vals}[a] = \text{vals}[b] = v$, the unique tree path is good exactly when it avoids every node of value greater than $v$, that is, when $a$ and $b$ are in the same component of the forest induced by nodes with value $\le v$. So for each $v$, if a component of that forest contains $c$ nodes of value $v$, it contributes $\binom{c}{2}$ paths.

**Offline sweep.** Sort edges by $\max(\text{vals}[a], \text{vals}[b])$ and nodes by value. For each distinct value $v$ in increasing order, union all edges whose larger endpoint value is $v$; now the DSU components are exactly those of the forest with values $\le v$ (restricted to nodes already touched). Then group the nodes of value $v$ by their DSU root and add $\binom{c}{2}$ per group. Add $n$ for the single-node paths.

**Complexity:** $O(n \log n)$ for sorting plus near-linear DSU work.

```python
def number_of_good_paths(vals, edges):
    n = len(vals)
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    edges = sorted(edges, key=lambda e: max(vals[e[0]], vals[e[1]]))
    nodes = sorted(range(n), key=lambda v: vals[v])
    answer, e, i = n, 0, 0
    while i < n:
        value = vals[nodes[i]]
        while e < len(edges) and max(vals[edges[e][0]], vals[edges[e][1]]) == value:
            a, b = edges[e]
            parent[find(a)] = find(b)
            e += 1
        count = {}
        while i < n and vals[nodes[i]] == value:
            r = find(nodes[i])
            count[r] = count.get(r, 0) + 1
            i += 1
        answer += sum(c * (c - 1) // 2 for c in count.values())
    return answer
```

=== PROBLEM ===
id: lc-1044-longest-duplicate-substring
type: cs
difficulty: 7
category: competitive
title: Longest Duplicate Substring
source: LeetCode 1044
url: https://leetcode.com/problems/longest-duplicate-substring/
tags: strings, hashing, binary search, suffix array
time: 50 min
--- statement ---
Given a string `s`, return any longest substring that occurs at least twice in `s` (occurrences may overlap). If no substring repeats, return the empty string.

**Input:** `s` (lowercase letters). **Output:** a string.

**Constraints:** $2 \le$ `len(s)` $\le 3 \cdot 10^4$.

```
s = "banana"  ->  "ana"
s = "abcd"    ->  ""
```
--- hint ---
If some substring of length $L$ repeats, does some substring of length $L - 1$ repeat?
--- hint ---
Binary search on $L$. To test a length in linear time, compare fingerprints of all windows of length $L$.
--- hint ---
Use a polynomial rolling hash from prefix hashes. To be safe against collisions, confirm a hash match by comparing the actual substrings.
--- solution ---
**Monotonicity.** If a substring of length $L$ occurs twice, its first $L - 1$ characters also occur twice. So the set of lengths with a repeat is $\{0, 1, \dots, L^*\}$ and we binary search for $L^*$.

**Testing one length.** With prefix hashes $H_i$ of a polynomial hash modulo a large prime (here $2^{61} - 1$ with a fixed odd base), the hash of $s[i..i+L)$ is $H_{i+L} - H_i \cdot B^L$. Scan all windows, storing hashes in a dictionary. When a hash repeats, compare the two substrings directly; this makes the test exact, and with a 61-bit modulus collisions are so rare that the comparisons cost nothing on average.

**Alternative.** Build the suffix array and LCP array; $L^*$ is the maximum LCP of adjacent suffixes. This is deterministic and $O(n \log n)$.

**Complexity:** $O(n \log n)$ expected time.

```python
def longest_dup_substring(s):
    n = len(s)
    MOD, BASE = (1 << 61) - 1, 911382323
    prefix, power = [0] * (n + 1), [1] * (n + 1)
    for i, ch in enumerate(s):
        prefix[i + 1] = (prefix[i] * BASE + ord(ch)) % MOD
        power[i + 1] = power[i] * BASE % MOD

    def find_repeat(length):
        seen = {}
        for i in range(n - length + 1):
            h = (prefix[i + length] - prefix[i] * power[length]) % MOD
            for j in seen.get(h, ()):
                if s[j:j + length] == s[i:i + length]:   # rule out collisions
                    return i
            seen.setdefault(h, []).append(i)
        return -1

    lo, hi, start = 1, n - 1, 0
    while lo <= hi:                      # invariant: lengths < lo repeat, lengths > hi do not
        mid = (lo + hi) // 2
        pos = find_repeat(mid)
        if pos >= 0:
            start, lo = pos, mid + 1
        else:
            hi = mid - 1
    return s[start:start + hi]
```

=== PROBLEM ===
id: cf-1385e
type: cs
difficulty: 7
category: competitive
title: Directing Edges
source: Codeforces 1385E
url: https://codeforces.com/problemset/problem/1385/E
tags: graphs, topological sort, constructive
time: 45 min
--- statement ---
A graph has $n$ vertices and $m$ edges, with no self-loops or multiple edges, and is not necessarily connected. Some edges are already directed; the others are undirected and you must give each of them a direction. Decide whether this can be done so that the resulting directed graph has no directed cycle, and if so, output one such orientation.

**Input:** $t$ test cases. Each has $n$ and $m$, then $m$ lines `t x y`: $t = 1$ is a directed edge $x \to y$, $t = 0$ is an undirected edge between $x$ and $y$.
**Output:** `NO`, or `YES` followed by all $m$ edges as `x y` meaning $x \to y$, in any order. Directed edges must keep their direction.

**Constraints:** $2 \le n \le 2 \cdot 10^5$, $1 \le m \le \min(2 \cdot 10^5, n(n-1)/2)$, the sums of $n$ and $m$ over all tests are at most $2 \cdot 10^5$.

```
input
2
5 5
0 2 1
1 1 5
1 5 4
0 5 2
1 3 5
4 5
1 4 1
1 1 3
0 1 2
1 2 4
1 3 2
output
YES
2 1
1 5
5 4
2 5
3 5
NO
```

In the second test the directed edges already form the cycle $4 \to 1 \to 3 \to 2 \to 4$.
--- hint ---
If the directed edges alone contain a cycle, the answer is clearly `NO`. Is the converse true?
--- hint ---
If the directed edges form a DAG, take any topological order of all $n$ vertices. How should each undirected edge be directed relative to that order?
--- solution ---
**Key idea.** The answer is `YES` if and only if the directed edges alone form a DAG.

- If they contain a cycle, no orientation of the other edges removes it.
- If they form a DAG, compute a topological order of all $n$ vertices using only the directed edges (Kahn's algorithm). Orient every undirected edge from the endpoint that comes earlier in this order to the one that comes later. Now every edge, old or new, goes forward in the order, so there can be no directed cycle.

Kahn's algorithm detects the cycle case as well: it places fewer than $n$ vertices.

**Complexity:** $O(n + m)$ per test.

```python
import sys
from collections import deque

def main():
    data = sys.stdin.buffer.read().split()
    t, pos, out = int(data[0]), 1, []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        pos += 2
        edges, adj, indeg = [], [[] for _ in range(n + 1)], [0] * (n + 1)
        for _ in range(m):
            kind, x, y = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            edges.append((kind, x, y))
            if kind == 1:
                adj[x].append(y)
                indeg[y] += 1
        queue = deque(v for v in range(1, n + 1) if indeg[v] == 0)
        rank, placed = [0] * (n + 1), 0
        while queue:
            u = queue.popleft()
            rank[u] = placed
            placed += 1
            for v in adj[u]:
                indeg[v] -= 1
                if indeg[v] == 0:
                    queue.append(v)
        if placed < n:
            out.append("NO")
            continue
        out.append("YES")
        for kind, x, y in edges:
            if kind == 0 and rank[x] > rank[y]:
                x, y = y, x                  # point forward in the topological order
            out.append(f"{x} {y}")
    print("\n".join(out))

main()
```

=== PROBLEM ===
id: cf-1366d
type: cs
difficulty: 7
category: competitive
title: Two Divisors
source: Codeforces 1366D
url: https://codeforces.com/problemset/problem/1366/D
tags: number theory, sieve, gcd, constructive
time: 45 min
--- statement ---
For each of $n$ integers $a_i$, find two divisors $d_1 > 1$ and $d_2 > 1$ of $a_i$ such that $\gcd(d_1 + d_2, a_i) = 1$, or report that no such pair exists.

**Input:** $n$, then $a_1, \dots, a_n$.
**Output:** two lines of $n$ integers: the $d_1$ values and the $d_2$ values, with $-1$ in both lines where no pair exists. Any valid pair is accepted.

**Constraints:** $1 \le n \le 5 \cdot 10^5$, $2 \le a_i \le 10^7$.

```
input
10
2 3 4 5 6 7 8 9 10 24
output
-1 -1 -1 -1 3 -1 -1 -1 2 2
-1 -1 -1 -1 2 -1 -1 -1 5 3
```

For $a = 24$, the pair $(8, 3)$ also works since $\gcd(11, 24) = 1$. For $a = 8$ every two divisors greater than 1 are even, so their sum is even.
--- hint ---
When is the answer clearly impossible? Try prime powers.
--- hint ---
If $a$ has at least two distinct prime factors, split it into two coprime parts $a = x \cdot y$ with $x, y > 1$. What can you say about $\gcd(x + y, a)$?
--- hint ---
Take $x = p^e$, the full power of the smallest prime factor $p$. A smallest-prime-factor sieve up to $10^7$ finds $p$ for every input.
--- solution ---
**Impossible case.** If $a = p^e$, every divisor greater than 1 is a multiple of $p$, so $d_1 + d_2$ is a multiple of $p$ and shares the factor $p$ with $a$. Answer $-1$.

**Construction.** Otherwise let $p$ be the smallest prime factor of $a$, write $a = p^e \cdot r$ with $p \nmid r$ and $r > 1$, and take $d_1 = p^e$, $d_2 = r$. Any prime $q$ dividing $a$ divides exactly one of $d_1, d_2$ (they are coprime and multiply to $a$), so $q \nmid d_1 + d_2$. Hence $\gcd(d_1 + d_2, a) = 1$.

**Sieve.** A linear sieve computes the smallest prime factor of every number up to $10^7$ in $O(10^7)$ time. Then each query needs $O(\log a)$ divisions to strip $p$.

**Complexity:** $O(V + n \log V)$ with $V = 10^7$. In C++ the sieve takes well under a second; Python is too slow at this size.

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    const int LIMIT = 10'000'000;
    vector<int> spf(LIMIT + 1, 0), primes;   // smallest prime factor
    for (int i = 2; i <= LIMIT; i++) {       // linear sieve
        if (spf[i] == 0) { spf[i] = i; primes.push_back(i); }
        for (int p : primes) {
            if (p > spf[i] || (long long)i * p > LIMIT) break;
            spf[i * p] = p;
        }
    }
    int n;
    scanf("%d", &n);
    vector<int> d1(n), d2(n);
    for (int i = 0; i < n; i++) {
        int a;
        scanf("%d", &a);
        int p = spf[a], rest = a;
        while (rest % p == 0) rest /= p;     // a = p^e * rest, gcd(p, rest) = 1
        if (rest == 1) d1[i] = d2[i] = -1;   // prime power
        else { d1[i] = a / rest; d2[i] = rest; }
    }
    string out;
    for (int i = 0; i < n; i++) out += to_string(d1[i]) + (i + 1 < n ? " " : "\n");
    for (int i = 0; i < n; i++) out += to_string(d2[i]) + (i + 1 < n ? " " : "\n");
    fputs(out.c_str(), stdout);
}
```

=== PROBLEM ===
id: cf-1472g
type: cs
difficulty: 7
category: competitive
title: Moving to the Capital
source: Codeforces 1472G
url: https://codeforces.com/problemset/problem/1472/G
tags: graphs, bfs, dynamic programming on a dag
time: 50 min
--- statement ---
A directed graph has $n$ cities with unit-length one-way roads; city 1 is the capital and every city is reachable from it. Let $d_i$ be the shortest distance from the capital to city $i$. A traveler starting at city $s$ may repeatedly do one of the following:

1. move along a road $i \to j$ with $d_i < d_j$;
2. move along a road $i \to j$ with $d_i \ge d_j$ (this action may be used at most once in the whole journey);
3. stop.

For every starting city $s$, find the minimum $d_j$ over all cities $j$ where the traveler can stop.

**Input:** $t$ test cases, each preceded by an empty line. Each has $n$ and $m$, then $m$ roads `u v`.
**Output:** for each test, $n$ numbers, the answers for $s = 1, \dots, n$.

**Constraints:** $2 \le n \le 2 \cdot 10^5$, $1 \le m \le 2 \cdot 10^5$, sums over tests at most $2 \cdot 10^5$; no repeated roads $u \to v$.

```
input
2

6 7
1 2
1 3
2 5
2 4
5 1
3 6
6 2

2 2
1 2
2 1
output
0 0 1 2 0 1
0 0
```

From city 3 in the first test: $3 \to 6$ (type 1), then $6 \to 2$ (type 2, since $d_6 = 2 \ge d_2 = 1$), reaching distance 1.
--- hint ---
Compute $d$ with a BFS. After the single type-2 move, is it ever useful to keep moving?
--- hint ---
No: further type-1 moves only increase $d$. So the journey is some type-1 moves, then possibly one type-2 move, then stop.
--- hint ---
Type-1 moves strictly increase $d$, so they form a DAG. Process cities in decreasing order of $d$ and combine the answers of successors.
--- solution ---
**Structure.** After using the type-2 move, any further moves are of type 1 and only increase $d$, so the traveler should stop right after it. So from $v$ the options are: stop now (value $d_v$); use the type-2 move along $v \to u$ with $d_u \le d_v$ and stop (value $d_u$); or take a type-1 move $v \to u$ with $d_u > d_v$ and continue optimally from $u$ (value $\text{ans}(u)$). Hence

$$\text{ans}(v) = \min\Big(d_v,\ \min_{\substack{v \to u \\ d_u \le d_v}} d_u,\ \min_{\substack{v \to u \\ d_u > d_v}} \text{ans}(u)\Big).$$

**Order of evaluation.** The third term only refers to cities with larger $d$, so evaluating cities in decreasing order of $d$ (the reverse of BFS order) makes every needed value available.

**Complexity:** $O(n + m)$ per test.

```python
import sys
from collections import deque

def main():
    data = sys.stdin.buffer.read().split()      # empty lines disappear here
    t, pos, out = int(data[0]), 1, []
    for _ in range(t):
        n, m = int(data[pos]), int(data[pos + 1])
        pos += 2
        adj = [[] for _ in range(n + 1)]
        for _ in range(m):
            adj[int(data[pos])].append(int(data[pos + 1]))
            pos += 2
        dist = [-1] * (n + 1)
        dist[1] = 0
        order, queue = [1], deque([1])          # BFS order has non-decreasing distance
        while queue:
            u = queue.popleft()
            for v in adj[u]:
                if dist[v] < 0:
                    dist[v] = dist[u] + 1
                    order.append(v)
                    queue.append(v)
        best = dist[:]
        for u in reversed(order):
            for v in adj[u]:
                if dist[v] > dist[u]:
                    best[u] = min(best[u], best[v])   # type 1, then continue
                else:
                    best[u] = min(best[u], dist[v])   # the one type-2 move
        out.append(" ".join(map(str, best[1:])))
    print("\n".join(out))

main()
```

=== PROBLEM ===
id: cf-1311f
type: cs
difficulty: 7
category: competitive
title: Moving Points
source: Codeforces 1311F
url: https://codeforces.com/problemset/problem/1311/F
tags: fenwick tree, coordinate compression, sorting
time: 45 min
--- statement ---
There are $n$ points on a line; point $i$ starts at the distinct integer coordinate $x_i$ and moves with constant speed $v_i$, so at time $t \ge 0$ it is at $x_i + t v_i$. For a pair of points let $d(i, j)$ be the minimum distance between them over all times $t \ge 0$ (zero if they ever meet). Compute $\sum_{i < j} d(i, j)$.

**Input:** $n$; then $x_1, \dots, x_n$; then $v_1, \dots, v_n$.
**Output:** the sum.

**Constraints:** $2 \le n \le 2 \cdot 10^5$, $1 \le x_i \le 10^8$ (distinct), $-10^8 \le v_i \le 10^8$.

```
input
5
2 1 4 3 5
2 2 2 3 4
output
19
```

A second example: $x = (1, 3, 2)$, $v = (-100, 2, 3)$ gives $3$.
--- hint ---
Take two points with $x_i < x_j$. When is their minimum distance zero, and what is it otherwise?
--- hint ---
If $v_i > v_j$ the left point catches up, so $d = 0$. Otherwise the gap never shrinks and $d = x_j - x_i$.
--- hint ---
Sort by position. For each point $j$, you need the count and the sum of positions of earlier points with speed at most $v_j$. Two Fenwick trees over compressed speeds do it.
--- solution ---
**Pair formula.** For $x_i < x_j$, the gap at time $t$ is $(x_j - x_i) + t(v_j - v_i)$. If $v_i > v_j$ it reaches $0$ at some $t > 0$; otherwise it is non-decreasing in $t$, so the minimum is at $t = 0$. Hence

$$\sum_{i<j} d(i, j) = \sum_{\substack{x_i < x_j \\ v_i \le v_j}} (x_j - x_i).$$

**Counting.** Sort points by $x$ and sweep from left to right. For point $j$, let $c$ be the number and $S$ the sum of positions of earlier points with speed at most $v_j$; it contributes $c \cdot x_j - S$. Keep two Fenwick trees indexed by compressed speed rank, one counting points and one summing positions.

**Complexity:** $O(n \log n)$. The answer can reach about $10^{18}$, so use 64-bit integers in C++. The Python version takes under a second at the maximum size.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    xs = list(map(int, data[1:1 + n]))
    vs = list(map(int, data[1 + n:1 + 2 * n]))
    points = sorted(zip(xs, vs))
    rank = {v: r for r, v in enumerate(sorted(set(vs)), 1)}
    size = len(rank)
    count, total = [0] * (size + 1), [0] * (size + 1)   # Fenwick trees by speed rank
    answer = 0
    for x, v in points:
        r = rank[v]
        c = s = 0
        i = r
        while i > 0:                    # earlier points with speed <= v
            c += count[i]
            s += total[i]
            i -= i & -i
        answer += c * x - s
        i = r
        while i <= size:
            count[i] += 1
            total[i] += x
            i += i & -i
    print(answer)

main()
```

=== PROBLEM ===
id: usaco-2018dec-gold-p1
type: cs
difficulty: 7
category: competitive
title: Fine Dining
source: USACO 2018 December Gold, Problem 1
url: https://usaco.org/index.php?page=viewproblem2&cpid=861
tags: graphs, dijkstra, multi-source shortest paths
time: 45 min
--- statement ---
A farm has $N$ pastures and $M$ undirected trails with positive travel times; the barn is pasture $N$ and every pasture can reach it. There is a cow in each of pastures $1, \dots, N-1$, and each cow travels to the barn. $K$ pastures contain haybales; haybale $i$ is in pasture $p_i$ and has yumminess $y_i$ (a pasture may hold several). A cow is willing to stop at one haybale if doing so increases her travel time by at most that haybale's yumminess. For each cow, decide whether there is a haybale she would stop at.

**Input:** $N$, $M$, $K$; then $M$ lines `a b t`; then $K$ lines `p y`.
**Output:** $N - 1$ lines; line $i$ is 1 if the cow in pasture $i$ can dine, else 0.

**Constraints:** $2 \le N \le 5 \cdot 10^4$, $1 \le M \le 10^5$, $1 \le K \le N$, $1 \le t \le 10^4$, $1 \le y \le 10^9$.

```
input
4 5 1
1 4 10
2 1 20
4 2 3
2 3 5
4 3 2
2 7
output
1
1
1
```

The cow at pasture 1 can go $1 \to 4 \to 2 \to 4$: a detour of 6 to reach the haybale of yumminess 7.
--- hint ---
Let $D(v)$ be the distance from $v$ to the barn. The cow at $v$ dines if some haybale $(p, y)$ has $\text{dist}(v, p) + D(p) - y \le D(v)$.
--- hint ---
Running Dijkstra from every haybale is too slow. Treat $D(p) - y$ as a starting cost at $p$ and run one multi-source shortest path computation.
--- hint ---
The starting costs can be negative, but all edge weights are positive, so Dijkstra with a heap initialized with every haybale still works.
--- solution ---
**Reformulation.** Let $D(v)$ be the shortest distance from $v$ to the barn (one Dijkstra from $N$). Visiting haybale $(p, y)$ costs at least $\text{dist}(v, p) + D(p)$, and this is achievable, so the cow at $v$ dines if and only if

$$E(v) = \min_{(p, y)} \big(\text{dist}(v, p) + D(p) - y\big) \le D(v).$$

**One more Dijkstra.** $E$ is the shortest-path distance in the same graph from a virtual source that is joined to each haybale pasture $p$ by an edge of weight $D(p) - y$. Instead of adding that source, initialize $E(p) = \min_y (D(p) - y)$ over haybales at $p$, push all these into the heap, and run Dijkstra. Negative starting values are fine because every real edge is non-negative: the usual proof that popped vertices are final only needs non-negative edges after the source.

**Complexity:** $O((N + M) \log N)$ for two Dijkstra runs.

```python
import sys, heapq

def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    adj = [[] for _ in range(n + 1)]
    pos = 3
    for _ in range(m):
        a, b, t = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        adj[a].append((b, t))
        adj[b].append((a, t))

    def dijkstra(start):
        dist = start[:]
        heap = [(d, v) for v, d in enumerate(dist) if d < float('inf')]
        heapq.heapify(heap)
        while heap:
            d, u = heapq.heappop(heap)
            if d > dist[u]:
                continue
            for v, t in adj[u]:
                if d + t < dist[v]:
                    dist[v] = d + t
                    heapq.heappush(heap, (d + t, v))
        return dist

    INF = float('inf')
    start = [INF] * (n + 1)
    start[n] = 0
    home = dijkstra(start)                # distance to the barn
    seed = [INF] * (n + 1)
    for _ in range(k):
        p, y = int(data[pos]), int(data[pos + 1])
        pos += 2
        seed[p] = min(seed[p], home[p] - y)
    dine = dijkstra(seed)                 # best detour value from each pasture
    print("\n".join("1" if dine[v] <= home[v] else "0" for v in range(1, n)))

main()
```

=== PROBLEM ===
id: usaco-2019jan-gold-p1
type: cs
difficulty: 7
category: competitive
title: Cow Poetry
source: USACO 2019 January Gold, Problem 1
url: https://usaco.org/index.php?page=viewproblem2&cpid=897
tags: dynamic programming, knapsack, combinatorics, modular exponentiation
time: 50 min
--- statement ---
Bessie knows $N$ words; word $i$ has $s_i$ syllables and belongs to rhyme class $c_i$. A poem has $M$ lines, and each line is a sequence of words (repetition allowed) with exactly $K$ syllables in total. The poem must follow a rhyme scheme given as $M$ uppercase letters: lines with the same letter must end with words of the same rhyme class. (Lines with different letters may still end in the same class.) Count the valid poems modulo $10^9 + 7$.

**Input:** $N$, $M$, $K$; then $N$ lines `s c`; then $M$ lines each with one letter.
**Output:** the number of poems modulo $10^9 + 7$.

**Constraints:** $1 \le N, K \le 5000$, $1 \le M \le 10^5$, $1 \le s_i \le K$, $1 \le c_i \le N$.

```
input
3 3 10
3 1
4 1
3 2
A
B
A
output
960
```
--- hint ---
First count the lines. How many lines of exactly $K$ syllables end with a given word?
--- hint ---
Let $W(s)$ be the number of ordered word sequences with $s$ syllables (an unbounded knapsack counting ordered sequences). A line ending with word $i$ is any sequence of $K - s_i$ syllables followed by word $i$.
--- hint ---
For a letter used $e$ times, all its lines share one class $c$; with $L(c)$ lines ending in class $c$ there are $\sum_c L(c)^e$ choices. Different letters are independent.
--- solution ---
**Lines.** Let $W(0) = 1$ and $W(s) = \sum_i W(s - s_i)$ over words with $s_i \le s$: the number of ordered sequences of words with $s$ syllables (condition on the last word). A line ending with word $i$ is any sequence of $K - s_i$ syllables followed by word $i$, so the number of lines ending in class $c$ is

$$L(c) = \sum_{i : c_i = c} W(K - s_i).$$

**Rhyme scheme.** Group the lines of the poem by letter. If a letter is used $e$ times, its lines must all end in one common class $c$, and each of those lines can independently be any of the $L(c)$ lines ending in $c$: that gives $\sum_c L(c)^e$ ways. Letters do not constrain each other, so the answer is

$$\prod_{\text{letters } \ell} \ \sum_{c} L(c)^{e_\ell} \pmod{10^9 + 7}.$$

**Complexity:** $O(NK)$ for the knapsack (about $2.5 \cdot 10^7$) and $O(26 N \log M)$ for the powers. C++ is the safe choice for the knapsack.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
const ll MOD = 1'000'000'007;

ll power(ll b, ll e) {
    ll r = 1;
    b %= MOD;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

int main() {
    int n, m, k;
    scanf("%d %d %d", &n, &m, &k);
    vector<int> len(n), cls(n);
    for (int i = 0; i < n; i++) scanf("%d %d", &len[i], &cls[i]);
    vector<ll> ways(k + 1, 0);                 // ordered word sequences with s syllables
    ways[0] = 1;
    for (int s = 1; s <= k; s++)
        for (int i = 0; i < n; i++)
            if (len[i] <= s) ways[s] = (ways[s] + ways[s - len[i]]) % MOD;
    vector<ll> lines(n + 1, 0);                // lines of k syllables ending in class c
    for (int i = 0; i < n; i++) lines[cls[i]] = (lines[cls[i]] + ways[k - len[i]]) % MOD;
    array<int, 26> letters{};
    for (int i = 0; i < m; i++) {
        char e[4];
        scanf("%s", e);
        letters[e[0] - 'A']++;
    }
    ll answer = 1;
    for (int cnt : letters) {
        if (cnt == 0) continue;
        ll choices = 0;                        // all lines with this letter share a class
        for (int c = 1; c <= n; c++) choices = (choices + power(lines[c], cnt)) % MOD;
        answer = answer * choices % MOD;
    }
    printf("%lld\n", answer);
}
```

=== PROBLEM ===
id: atcoder-abc214-e
type: cs
difficulty: 7
category: competitive
title: Packing Under Range Regulations
source: AtCoder ABC 214 E
url: https://atcoder.jp/contests/abc214/tasks/abc214_e
tags: greedy, heap, exchange argument, intervals
time: 45 min
--- statement ---
There are $10^9$ boxes numbered $1, 2, \dots, 10^9$, each holding at most one ball, and $N$ balls; ball $i$ must go into a box numbered between $L_i$ and $R_i$ inclusive. Decide whether all balls can be placed. Answer $T$ independent test cases.

**Input:** $T$; then each test: $N$ and $N$ lines `L R`.
**Output:** `Yes` or `No` for each test.

**Constraints:** $1 \le T, N \le 2 \cdot 10^5$, the sum of $N$ is at most $2 \cdot 10^5$, $1 \le L_i \le R_i \le 10^9$.

```
input
2
3
1 2
2 3
3 3
5
1 2
2 3
3 3
1 3
999999999 1000000000
output
Yes
No
```

In the second test, four balls need boxes among 1, 2, 3.
--- hint ---
Fill boxes from left to right. When several balls can use the current box, which one should get it?
--- hint ---
The one whose range ends first (earliest deadline). Keep the available balls in a min-heap by $R$.
--- hint ---
There are $10^9$ boxes, so you cannot visit them one by one: when the heap is empty, jump directly to the next $L$.
--- solution ---
**Greedy.** Sort balls by $L$. Sweep a current box $b$: add every ball with $L \le b$ to a min-heap keyed by $R$; pop the ball with the smallest $R$; if $R < b$ that ball can no longer be placed, so answer `No`; otherwise put it in box $b$ and move to $b + 1$. When the heap is empty, set $b$ to the next unread $L$.

**Why earliest deadline first is optimal.** Suppose some valid placement exists and consider the first box $b$ where it differs from the greedy. The greedy puts ball $g$ (smallest $R$ among available balls) in $b$; the placement puts some ball $h$ there, or leaves $b$ empty. In the placement, $g$ is in a later box $b'$ (it is available at $b$ and not yet placed). Swap: put $g$ in $b$ and $h$ in $b'$. This is valid because $L_h \le b < b'$ and $R_h \ge R_g \ge b'$. If $b$ was empty, just move $g$ to $b$. Repeating this turns any valid placement into the greedy one, so the greedy fails only when no placement exists.

**Complexity:** $O(N \log N)$ per test; the sweep makes at most $N$ placements and at most $N$ jumps.

```python
import sys, heapq

def main():
    data = sys.stdin.buffer.read().split()
    t, pos, out = int(data[0]), 1, []
    for _ in range(t):
        n = int(data[pos])
        balls = sorted((int(data[pos + 1 + 2 * i]), int(data[pos + 2 + 2 * i])) for i in range(n))
        pos += 1 + 2 * n
        ends = []                             # right ends of available balls
        box, i, ok = 0, 0, True
        while i < n or ends:
            if not ends:
                box = max(box, balls[i][0])   # jump over boxes nobody can use
            while i < n and balls[i][0] <= box:
                heapq.heappush(ends, balls[i][1])
                i += 1
            if heapq.heappop(ends) < box:     # the most urgent ball missed its range
                ok = False
                break
            box += 1
        out.append("Yes" if ok else "No")
    print("\n".join(out))

main()
```

=== PROBLEM ===
id: cses-2166-prefix-sum-queries
type: cs
difficulty: 7
category: competitive
title: Prefix Sum Queries
source: CSES 2166
url: https://cses.fi/problemset/task/2166
tags: segment tree, monoid merge
time: 45 min
--- statement ---
You have an array $x_1, \dots, x_n$ and must process $q$ queries of two kinds:

- `1 k u`: set $x_k = u$;
- `2 a b`: print the maximum prefix sum of the subarray $x_a, \dots, x_b$, that is $\max_{a - 1 \le j \le b} (x_a + \dots + x_j)$, where the empty prefix (sum $0$) is allowed.

**Input:** $n$ and $q$; then the array; then $q$ queries.
**Output:** the answer to each query of the second kind.

**Constraints:** $1 \le n, q \le 2 \cdot 10^5$, $-10^9 \le x_i, u \le 10^9$. Time limit 1 second.

```
input
8 4
1 2 -1 3 1 -5 1 4
2 2 6
1 4 -2
2 2 6
2 3 4
output
5
2
0
```
--- hint ---
If you know the maximum prefix sum of a left block and of a right block, what else do you need to get the maximum prefix sum of their concatenation?
--- hint ---
Store in each segment-tree node the pair (sum, best prefix). Merging is $(s_1 + s_2, \max(p_1, s_1 + p_2))$.
--- hint ---
A range query combines $O(\log n)$ nodes in left-to-right order. The merge is associative but not commutative, so keep the left and right partial results separately.
--- solution ---
**Monoid.** For a block, store $s$ (its sum) and $p$ (its maximum prefix sum, at least $0$). For the concatenation of blocks $A$ then $B$, a prefix either ends inside $A$, or covers all of $A$ and continues into $B$:

$$(s, p)_{AB} = \big(s_A + s_B,\ \max(p_A,\ s_A + p_B)\big).$$

This operation is associative with identity $(0, 0)$, so a segment tree of these pairs supports point updates and range queries.

**Query order.** In a bottom-up segment tree, nodes collected from the left boundary are appended to a left accumulator and nodes from the right boundary are prepended to a right accumulator; the answer is $\text{merge}(\text{left}, \text{right})$. Since the merge is not commutative, this order matters.

**Complexity:** $O((n + q) \log n)$. Values reach about $2 \cdot 10^{14}$, so use 64-bit integers. C++ for the 1-second limit.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

struct Node { ll sum, best; };              // best = max prefix sum, empty prefix allowed
Node combine(const Node& a, const Node& b) { return {a.sum + b.sum, max(a.best, a.sum + b.best)}; }

int size_;
vector<Node> tree;

void update(int i, ll value) {
    i += size_;
    tree[i] = {value, max(0LL, value)};
    for (i /= 2; i >= 1; i /= 2) tree[i] = combine(tree[2 * i], tree[2 * i + 1]);
}

Node query(int lo, int hi) {                // inclusive, 0-based
    Node left = {0, 0}, right = {0, 0};
    for (lo += size_, hi += size_ + 1; lo < hi; lo /= 2, hi /= 2) {
        if (lo & 1) left = combine(left, tree[lo++]);
        if (hi & 1) right = combine(tree[--hi], right);
    }
    return combine(left, right);
}

int main() {
    int n, q;
    scanf("%d %d", &n, &q);
    size_ = 1;
    while (size_ < n) size_ *= 2;
    tree.assign(2 * size_, {0, 0});
    for (int i = 0; i < n; i++) {
        ll x;
        scanf("%lld", &x);
        tree[size_ + i] = {x, max(0LL, x)};
    }
    for (int v = size_ - 1; v >= 1; v--) tree[v] = combine(tree[2 * v], tree[2 * v + 1]);
    while (q--) {
        int type;
        ll a, b;
        scanf("%d %lld %lld", &type, &a, &b);
        if (type == 1) update(a - 1, b);
        else printf("%lld\n", query(a - 1, b - 1).best);
    }
}
```

=== PROBLEM ===
id: cses-1686-coin-collector
type: cs
difficulty: 7
category: competitive
title: Coin Collector
source: CSES 1686
url: https://cses.fi/problemset/task/1686
tags: graphs, strongly connected components, dag dp
time: 45 min
--- statement ---
A game has $n$ rooms and $m$ one-way tunnels; room $i$ holds $k_i$ coins. You may start in any room, move through tunnels as long as you like (revisiting rooms is allowed), and stop anywhere. Coins in a room are collected the first time you enter it. Find the maximum number of coins you can collect.

**Input:** $n$ and $m$; then $k_1, \dots, k_n$; then $m$ lines `a b` for a tunnel $a \to b$.
**Output:** the maximum number of coins.

**Constraints:** $1 \le n \le 10^5$, $1 \le m \le 2 \cdot 10^5$, $1 \le k_i \le 10^9$. Time limit 1 second.

```
input
4 4
4 5 2 7
1 2
2 1
1 3
2 4
output
16
```

The walk $1 \to 2 \to 4$ collects $4 + 5 + 7 = 16$. Room 3 cannot be added, because no tunnel leaves it.
--- hint ---
Inside a strongly connected component you can visit every room and leave from any of them.
--- hint ---
Contract each strongly connected component into one vertex weighted by its total coins. What kind of graph is left?
--- hint ---
On the condensation DAG, the answer is a maximum-weight path, computed by DP in reverse topological order.
--- solution ---
**Condensation.** Within a strongly connected component (SCC), any room can reach any other, so once you enter an SCC you can collect all its coins and leave through any of its outgoing tunnels. Contract each SCC into a vertex whose weight is the sum of its coins. The contracted graph is a DAG, and a walk in the original graph corresponds to a path in the DAG that collects exactly the weights of the components it visits (and every DAG path is realizable).

**DP.** Let $\text{best}(C) = w(C) + \max(0, \max_{C \to D} \text{best}(D))$. The answer is $\max_C \text{best}(C)$.

**Kosaraju's algorithm.** A first DFS records vertices by finishing time. A second pass on the reversed graph, taking start vertices in decreasing finishing time, discovers the SCCs one by one, and they come out in topological order of the condensation (the first one found is a source). So the DP can process components from the last found to the first. Both DFS passes are written iteratively to avoid stack overflow on long chains.

**Complexity:** $O(n + m)$. Sums reach $10^{14}$, so use 64-bit integers.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    vector<ll> coins(n + 1);
    for (int i = 1; i <= n; i++) scanf("%lld", &coins[i]);
    vector<vector<int>> adj(n + 1), radj(n + 1);
    for (int i = 0; i < m; i++) {
        int a, b;
        scanf("%d %d", &a, &b);
        adj[a].push_back(b);
        radj[b].push_back(a);
    }
    vector<int> order, it(n + 1, 0);           // pass 1: finishing order
    vector<bool> seen(n + 1, false);
    for (int s = 1; s <= n; s++) {
        if (seen[s]) continue;
        vector<int> stack = {s};
        seen[s] = true;
        while (!stack.empty()) {
            int u = stack.back();
            if (it[u] < (int)adj[u].size()) {
                int v = adj[u][it[u]++];
                if (!seen[v]) { seen[v] = true; stack.push_back(v); }
            } else {
                order.push_back(u);
                stack.pop_back();
            }
        }
    }
    vector<int> comp(n + 1, -1);               // pass 2: components in topological order
    int count = 0;
    for (int idx = n - 1; idx >= 0; idx--) {
        int s = order[idx];
        if (comp[s] != -1) continue;
        vector<int> stack = {s};
        comp[s] = count;
        while (!stack.empty()) {
            int u = stack.back();
            stack.pop_back();
            for (int v : radj[u])
                if (comp[v] == -1) { comp[v] = count; stack.push_back(v); }
        }
        count++;
    }
    vector<ll> value(count, 0), best(count, 0);
    for (int v = 1; v <= n; v++) value[comp[v]] += coins[v];
    vector<vector<int>> dag(count);
    for (int u = 1; u <= n; u++)
        for (int v : adj[u])
            if (comp[u] != comp[v]) dag[comp[u]].push_back(comp[v]);
    ll answer = 0;
    for (int c = count - 1; c >= 0; c--) {     // successors have larger indices
        ll next = 0;
        for (int d : dag[c]) next = max(next, best[d]);
        best[c] = value[c] + next;
        answer = max(answer, best[c]);
    }
    printf("%lld\n", answer);
}
```

=== PROBLEM ===
id: cm-connected-subtree-counts
type: cs
difficulty: 7
category: competitive
title: Connected Vertex Sets of Every Size
source: Original
tags: trees, dynamic programming, tree knapsack, counting
time: 50 min
--- statement ---
A tree has $n$ vertices. For every $k = 1, \dots, n$, count the sets of exactly $k$ vertices that induce a connected subgraph (equivalently, the subtrees with $k$ vertices). Print the counts modulo $10^9 + 7$.

**Input:** $n$, then $n - 1$ edges.
**Output:** $n$ integers, the counts for $k = 1, \dots, n$.

**Constraints:** $1 \le n \le 5000$.

```
input
5
1 2
1 3
3 4
3 5
output
5 4 4 3 1
```

The four connected sets of size 3 are $\{1,2,3\}$, $\{1,3,4\}$, $\{1,3,5\}$ and $\{3,4,5\}$.
--- hint ---
Root the tree. Every connected set has a unique highest vertex. Count, for each vertex $v$ and size $s$, the connected sets of size $s$ whose highest vertex is $v$.
--- hint ---
Build $v$'s table by adding children one at a time: a child's subtree contributes either nothing or a connected set containing the child. This is a polynomial product.
--- hint ---
Merging tables of lengths $a$ and $b$ costs $ab$. Why is the total over the whole tree only $O(n^2)$, not $O(n^3)$?
--- solution ---
**DP.** Root the tree at vertex 1. For a vertex $v$, let $F_v(x) = \sum_s f_v(s) x^s$, where $f_v(s)$ counts connected sets of size $s$ that contain $v$ and lie in $v$'s subtree (so $v$ is their highest vertex). Such a set is $v$ together with, for each child $c$, either nothing or a connected set containing $c$ inside $c$'s subtree. Hence

$$F_v(x) = x \prod_{c \text{ child of } v} \big(1 + F_c(x)\big),$$

and the answer for size $k$ is $\sum_v f_v(k)$, since each connected set is counted once, at its highest vertex.

**Implementation.** Multiply the factors one child at a time, keeping the current table only up to the number of vertices merged so far. Free a child's table once it is merged.

**Why it is $O(n^2)$.** Merging a child whose subtree has $b$ vertices into a partial table built from $a$ vertices costs $O(ab)$. Charge it to the $ab$ pairs (one vertex from each part). Those two vertices have $v$ as their lowest common ancestor, and each pair of vertices is charged once in total, so the total cost is at most $\binom{n}{2}$. A naive version that pads every table to length $n$ would take $O(n^3)$.

**Complexity:** $O(n^2)$ time, about $1.25 \cdot 10^7$ multiplications for $n = 5000$ (around a second in Python); $O(n^2)$ memory in the worst case for the stored tables, less with freeing.

```python
import sys

def main():
    MOD = 10**9 + 7
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    adj = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        u, v = int(data[1 + 2 * i]), int(data[2 + 2 * i])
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

    answer = [0] * (n + 1)
    dp = [None] * (n + 1)          # dp[v][s]: connected sets of size s with highest vertex v
    for v in reversed(order):
        cur = [0, 1]               # the set {v}
        for c in adj[v]:
            if c == parent[v]:
                continue
            child = dp[c]
            new = cur + [0] * (len(child) - 1)      # the "child unused" term
            for a in range(1, len(cur)):
                ca = cur[a]
                if ca:
                    for b in range(1, len(child)):
                        new[a + b] += ca * child[b]
            cur = [x % MOD for x in new]
            dp[c] = None
        dp[v] = cur
        for s in range(1, len(cur)):
            answer[s] += cur[s]
    print(" ".join(str(x % MOD) for x in answer[1:]))

main()
```
--- notes ---
Verified against enumeration of all vertex subsets on random trees with up to 10 vertices. The same $O(n^2)$ merging argument is behind many "tree knapsack" problems, for example AtCoder ABC 287 F (Components).

=== PROBLEM ===
id: cm-min-first-max-last
type: cs
difficulty: 7
category: competitive
title: Subarrays That Start at the Minimum and End at the Maximum
source: Original
tags: monotonic stack, fenwick tree, offline queries, counting
time: 1 hr
--- statement ---
You are given a permutation $p_1, \dots, p_n$ of $1, \dots, n$. Count the pairs $(l, r)$ with $l \le r$ such that $p_l$ is the minimum and $p_r$ is the maximum of $p_l, p_{l+1}, \dots, p_r$. (Every single element, $l = r$, counts.)

**Input:** $n$, then $p_1, \dots, p_n$.
**Output:** the number of such pairs.

**Constraints:** $1 \le n \le 2 \cdot 10^5$.

```
input
5
2 1 4 3 5
output
8
```

Besides the 5 single elements, the subarrays $(1, 4)$, $(1, 4, 3, 5)$ and $(3, 5)$ qualify.
--- hint ---
For a fixed left end $l$, which right ends keep $p_l$ the minimum? For a fixed right end $r$, which left ends keep $p_r$ the maximum?
--- hint ---
With $\text{ns}(l)$ the next index after $l$ with a smaller value and $\text{pg}(r)$ the previous index before $r$ with a larger value, the condition is $r < \text{ns}(l)$ and $\text{pg}(r) < l$. Both arrays come from monotonic stacks.
--- hint ---
Count pairs $l \le r < \text{ns}(l)$ with $\text{pg}(r) < l$ offline: sweep $l$ upward, make $r$ active once $l > \text{pg}(r)$, and query a Fenwick tree over $r$ for the range $[l, \text{ns}(l) - 1]$.
--- solution ---
**Reformulation.** Let $\text{ns}(l)$ be the smallest index $j > l$ with $p_j < p_l$ (or $n + 1$), and $\text{pg}(r)$ the largest index $j < r$ with $p_j > p_r$ (or $0$). Then $p_l$ is the minimum of $p_l..p_r$ iff $r < \text{ns}(l)$, and $p_r$ is the maximum iff $\text{pg}(r) < l$. So the answer is the number of pairs with

$$l \le r < \text{ns}(l) \quad\text{and}\quad \text{pg}(r) < l.$$

Both arrays take one monotonic-stack pass each.

**Offline counting.** Sweep $l = 1, \dots, n$. Call $r$ active once $l > \text{pg}(r)$; since $\text{pg}(r) < r$, an index $r$ becomes active at $l = \text{pg}(r) + 1 \le r$, and stays active afterwards. Bucket each $r$ by its activation time. At step $l$, activate the indices in its bucket (add 1 at position $r$ of a Fenwick tree), then add the number of active indices in $[l, \text{ns}(l) - 1]$. Every valid pair $(l, r)$ is counted exactly once, at step $l$.

**Complexity:** $O(n \log n)$; the Python version takes under half a second for $n = 2 \cdot 10^5$.

```python
import sys

def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:1 + n]]
    next_smaller, stack = [n] * n, []          # 0-based; n means none
    for i in range(n):
        while stack and p[stack[-1]] > p[i]:
            next_smaller[stack.pop()] = i
        stack.append(i)
    prev_greater, stack = [-1] * n, []         # -1 means none
    for i in range(n):
        while stack and p[stack[-1]] < p[i]:
            stack.pop()
        prev_greater[i] = stack[-1] if stack else -1
        stack.append(i)

    starts = [[] for _ in range(n)]            # r becomes active at l = prev_greater[r] + 1
    for r in range(n):
        starts[prev_greater[r] + 1].append(r)
    tree = [0] * (n + 1)                       # Fenwick tree over r
    total = 0
    for l in range(n):
        for r in starts[l]:
            i = r + 1
            while i <= n:
                tree[i] += 1
                i += i & -i
        hi, lo, s = next_smaller[l], l, 0      # active r in [l, next_smaller[l] - 1]
        while hi > 0:
            s += tree[hi]
            hi -= hi & -hi
        while lo > 0:
            s -= tree[lo]
            lo -= lo & -lo
        total += s
    print(total)

main()
```
--- notes ---
Verified against an $O(n^2)$ brute force on random permutations with up to 12 elements. Variation: allow repeated values, and decide how ties should count.

=== PROBLEM ===
id: cm-tree-cut-budget
type: cs
difficulty: 7
category: competitive
title: Splitting a Tree into Light Parts
source: Original
tags: binary search on the answer, greedy, trees, exchange argument
time: 1 hr
--- statement ---
A tree has $n$ vertices; vertex $v$ has weight $w_v \ge 1$. You may delete at most $k$ edges. After the deletions, the weight of a component is the sum of the weights of its vertices. Minimize the largest component weight.

**Input:** $n$ and $k$; then $w_1, \dots, w_n$; then $n - 1$ edges.
**Output:** the minimum possible largest component weight.

**Constraints:** $1 \le n \le 2 \cdot 10^5$, $0 \le k \le n - 1$, $1 \le w_v \le 10^9$.

```
input
6 2
4 3 5 2 6 1
1 2
1 3
3 4
3 5
5 6
output
7
```

Deleting edges 1-3 and 3-5 leaves $\{1, 2\}$, $\{3, 4\}$ and $\{5, 6\}$, each of weight 7. With $k = 1$ the answer would be 14.
--- hint ---
Binary search on the answer $X$. For a fixed $X$, what is the fewest number of deletions that makes every component weigh at most $X$?
--- hint ---
Work bottom-up. After handling the subtree of $v$, some weight stays attached to $v$ and goes up to its parent. You want few deletions, and among those, as little attached weight as possible.
--- hint ---
At $v$, if $w_v$ plus the weights attached to the children exceeds $X$, delete the edges to the children with the heaviest attached weights first.
--- solution ---
**Binary search.** If every component can be kept at most $X$ with $c$ deletions, the same deletions work for any larger $X$, so the minimum number of deletions $\text{cuts}(X)$ is non-increasing. Binary search the smallest $X \in [\max w, \sum w]$ with $\text{cuts}(X) \le k$.

**Greedy for fixed $X$.** Process vertices bottom-up. Each child $c$ reports $r_c$, the weight still attached to $c$. At $v$, let $T = w_v + \sum_c r_c$. While $T > X$, delete the edge to the child with the largest remaining $r_c$ and subtract it. Then report $r_v = T$. The total number of deletions is $\text{cuts}(X)$.

**Correctness.** Claim: for every vertex $v$, the greedy uses the minimum possible number $g_v$ of deletions inside $v$'s subtree (edges below $v$) that make all components there weigh at most $X$, and among such solutions it leaves the least weight $r_v$ attached to $v$. Any other solution for the subtree uses either exactly $g_v$ deletions with attached weight at least $r_v$, or at least $g_v + 1$ deletions. From the parent's point of view the second kind is never better than "greedy inside, then delete the edge above $v$", which costs $g_v + 1$ and attaches nothing. So at $v$ each child offers just two options: keep the edge (cost $g_c$, weight $r_c$) or delete it (cost $g_c + 1$, weight $0$). We must pick a set of children to cut, as small as possible, so that $w_v + \sum_{\text{kept}} r_c \le X$. Cutting the heaviest children first gives the smallest such set, and for that size it removes the most weight, so it also minimizes $r_v$. Induction proves the claim.

**Complexity:** $O(n \log n \log \sum w)$ with sorting of children; about 50 binary-search steps. C++ for speed.

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

int n;
ll k;
vector<ll> w;
vector<int> order_, parent_;
vector<vector<int>> children;

ll cuts_needed(ll x) {                   // fewest deletions so that all parts weigh <= x
    vector<ll> rest(n + 1, 0);           // weight still attached to v
    ll cuts = 0;
    vector<ll> parts;
    for (int idx = n - 1; idx >= 0; idx--) {
        int v = order_[idx];
        parts.clear();
        ll total = w[v];
        for (int c : children[v]) { parts.push_back(rest[c]); total += rest[c]; }
        sort(parts.rbegin(), parts.rend());
        for (size_t i = 0; total > x; i++) { total -= parts[i]; cuts++; }   // heaviest first
        rest[v] = total;
    }
    return cuts;
}

int main() {
    scanf("%d %lld", &n, &k);
    w.assign(n + 1, 0);
    ll lo = 0, hi = 0;
    for (int i = 1; i <= n; i++) {
        scanf("%lld", &w[i]);
        lo = max(lo, w[i]);
        hi += w[i];
    }
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int u, v;
        scanf("%d %d", &u, &v);
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    children.assign(n + 1, {});          // root at 1; BFS order lists parents first
    parent_.assign(n + 1, 0);
    order_ = {1};
    parent_[1] = -1;
    for (size_t i = 0; i < order_.size(); i++) {
        int u = order_[i];
        for (int v : adj[u])
            if (v != parent_[u]) { parent_[v] = u; children[u].push_back(v); order_.push_back(v); }
    }
    while (lo < hi) {                    // smallest x with cuts_needed(x) <= k
        ll mid = lo + (hi - lo) / 2;
        if (cuts_needed(mid) <= k) hi = mid;
        else lo = mid + 1;
    }
    printf("%lld\n", lo);
}
```
--- notes ---
Verified against exhaustive search over all sets of at most $k$ deleted edges on random trees with up to 9 vertices. The loop `for (i = 0; total > x; ...)` never runs past the end of `parts`, because $x \ge w_v$ means deleting all child edges always suffices.
