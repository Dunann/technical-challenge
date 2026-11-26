# Competitive programming, level 8

=== PROBLEM ===
id: cf-1083e
type: cs
difficulty: 8
category: competitive
title: Rectangles Anchored at the Origin
source: Codeforces 1083E
url: https://codeforces.com/problemset/problem/1083/E
tags: dynamic programming, convex hull trick, geometry
time: 1.5 hr
--- statement ---
There are $n$ axis-parallel rectangles, each with one corner at the origin: rectangle $i$ is $[0, x_i] \times [0, y_i]$. Choosing rectangle $i$ costs $a_i$. No rectangle is contained in another one. Choose a set of rectangles that maximizes

$$\text{(area of the union of the chosen rectangles)} - \text{(sum of their costs)}.$$

**Input.** The first line contains $n$. Each of the next $n$ lines contains three integers $x_i$, $y_i$, $a_i$.

**Output.** One integer: the maximum value.

**Constraints.** $1 \le n \le 10^6$; $1 \le x_i, y_i \le 10^9$; $0 \le a_i \le x_i y_i$; no two rectangles are nested.

**Example.**

```text
Input:
3
2 5 3
5 2 4
4 3 1
Output:
12
```

Choosing the rectangles $2 \times 5$ and $4 \times 3$ gives a union of area $10 + 2 \cdot 3 = 16$ at cost $4$.
--- hint ---
Sort the rectangles by $x$. Because none is nested in another, what happens to $y$ in that order? What does the union of a chosen set look like?
--- hint ---
If the chosen rectangles, in increasing $x$, are $j_1, \dots, j_k$, the union is a staircase of area $\sum_t (x_{j_t} - x_{j_{t-1}})\, y_{j_t}$ with $x_{j_0} = 0$. Define $dp_i$ as the best value of a chosen set whose rightmost rectangle is $i$.
--- hint ---
$dp_i = x_i y_i - a_i + \max_{j < i} (dp_j - x_j y_i)$. Each earlier $j$ is a line in the variable $y_i$, and both the slopes and the query points are monotone.
--- solution ---
**Key observations.** After sorting by $x$ increasing, $y$ is decreasing (a larger $x$ together with a larger $y$ would be nesting). For a chosen set $j_1 < \dots < j_k$ in this order, the points with $x_{j_{t-1}} < x \le x_{j_t}$ are covered exactly up to height $y_{j_t}$, so the union has area $\sum_t (x_{j_t} y_{j_t} - x_{j_{t-1}} y_{j_t})$. The value of a set therefore depends only on consecutive pairs, which gives a one-dimensional DP:

$$dp_i = x_i y_i - a_i + \max\big(0,\ \max_{j < i} (dp_j - x_j y_i)\big).$$

The answer is $\max_i dp_i$ (it is at least $0$ because $a_i \le x_i y_i$).

**Algorithm.** Treat each processed rectangle $j$ as the line $f_j(y) = -x_j \cdot y + dp_j$, plus the line $f_0 = 0$ for "nothing before". Lines are added in order of strictly decreasing slope $-x_j$, and the queries $y_i$ come in strictly decreasing order, so a monotone deque (convex hull trick) answers every query: keep the upper envelope; before a query, advance the front pointer while the next line is at least as good at $y_i$; when adding a line, pop lines from the back that are no longer on the envelope.

**Correctness.** The DP is exact because the union area decomposes over consecutive chosen rectangles, so the best set ending at $i$ is the best set ending at some $j < i$ (or the empty set) plus the contribution of $i$. For the deque: with slopes decreasing, the line that is maximal at $y$ has an index that does not decrease as $y$ decreases, so a forward-only pointer never skips the optimum; a line removed from the back is dominated by its two neighbors on the whole real line, so it is never needed later.

**Complexity.** $O(n \log n)$ for sorting and $O(n)$ for the DP. Values reach about $10^{18}$, so use 64-bit integers, and 128-bit products in the envelope test.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
typedef __int128 lll;

int main() {
    int n;
    scanf("%d", &n);
    vector<array<ll, 3>> r(n);  // x, y, a
    for (auto& [x, y, a] : r) scanf("%lld %lld %lld", &x, &y, &a);
    sort(r.begin(), r.end());  // x increasing, so y decreasing (no nesting)

    // Each earlier choice j gives a line  f_j(y) = dp_j - x_j * y.
    // Slopes -x_j decrease as j grows; queries y_i decrease too.
    vector<ll> M, B;  // line i: M[i] * y + B[i]
    M.push_back(0); B.push_back(0);  // "nothing chosen yet"
    size_t head = 0;
    // line b is useless if lines a and (m3, b3) together dominate it
    auto bad = [&](size_t a, size_t b, ll m3, ll b3) {
        return (lll)(b3 - B[a]) * (M[a] - M[b]) >= (lll)(B[b] - B[a]) * (M[a] - m3);
    };
    ll best = 0;
    for (auto [x, y, a] : r) {
        while (head + 1 < M.size() && M[head + 1] * y + B[head + 1] >= M[head] * y + B[head]) head++;
        ll dp = x * y - a + M[head] * y + B[head];
        best = max(best, dp);
        ll m = -x, b = dp;
        while (M.size() - head >= 2 && bad(M.size() - 2, M.size() - 1, m, b)) {
            M.pop_back(); B.pop_back();
        }
        M.push_back(m); B.push_back(b);
        if (head >= M.size()) head = M.size() - 1;
    }
    printf("%lld\n", best);
}
```
--- notes ---
The official editorial (Codeforces Round 526) uses the same DP. If lines and queries arrived in arbitrary order, a Li Chao tree would replace the deque at the cost of a $\log$ factor.

=== PROBLEM ===
id: cf-449d
type: cs
difficulty: 8
category: competitive
title: Counting Groups With Bitwise AND Zero
source: Codeforces 449D
url: https://codeforces.com/problemset/problem/449/D
tags: sos dp, bitmasks, inclusion-exclusion, combinatorics
time: 1.5 hr
--- statement ---
You are given $n$ non-negative integers $a_1, \dots, a_n$. A group is a non-empty set of indices $i_1 < i_2 < \dots < i_k$. Count the groups for which $a_{i_1} \mathbin{\&} a_{i_2} \mathbin{\&} \cdots \mathbin{\&} a_{i_k} = 0$, where $\&$ is bitwise AND. Print the count modulo $10^9 + 7$.

**Input.** The first line contains $n$. The second line contains $a_1, \dots, a_n$.

**Output.** The number of groups with AND equal to $0$, modulo $10^9+7$.

**Constraints.** $1 \le n \le 10^6$; $0 \le a_i \le 10^6$.

**Example.**

```text
Input:
4
3 5 6 1
Output:
5
```

Listed by value, the groups are $\{6, 1\}$, $\{3, 5, 6\}$, $\{3, 6, 1\}$, $\{5, 6, 1\}$ and $\{3, 5, 6, 1\}$.
--- hint ---
It is much easier to count groups whose AND contains a given set of bits than groups whose AND is exactly $0$.
--- hint ---
If $f(m)$ is the number of $a_i$ that are supersets of the bit mask $m$, then $2^{f(m)} - 1$ groups have an AND that contains $m$. How do you get from these counts to "AND is exactly $0$"?
--- hint ---
Inclusion-exclusion over $m$ with sign $(-1)^{|m|}$. Computing $f(m)$ for all $2^{20}$ masks is a sum over supersets, which takes $20 \cdot 2^{20}$ steps with the standard sum-over-subsets technique.
--- solution ---
**Key observations.** Let $B = 20$ (since $2^{20} > 10^6$). For a mask $m$, let $f(m) = \#\{i : a_i \mathbin{\&} m = m\}$. A group has AND $\supseteq m$ exactly when all its elements are supersets of $m$, so there are $g(m) = 2^{f(m)} - 1$ such groups. By inclusion-exclusion on the set of bits that are $1$ in the AND,

$$\#\{\text{groups with AND} = 0\} = \sum_{m} (-1)^{|m|}\, g(m).$$

**Algorithm.** Start with $f(m)$ = the number of $a_i$ equal to $m$. For each bit $b$ and each mask $m$ without bit $b$, add $f(m \mid 2^b)$ to $f(m)$. After all bits, $f(m)$ counts the supersets of $m$. Precompute powers of $2$ up to $n$ and evaluate the signed sum.

**Correctness.** The loop is the standard sum-over-subsets DP (in the superset direction): after processing bits $0, \dots, b$, $f(m)$ sums the original counts over masks $m'$ that agree with $m$ on the bits above $b$ and contain $m$ on the bits up to $b$; at the end this is all supersets. In the signed sum, a group whose AND has bit set $S$ is counted once for each $m \subseteq S$ with sign $(-1)^{|m|}$, and $\sum_{m \subseteq S} (-1)^{|m|}$ is $1$ if $S = \varnothing$ and $0$ otherwise.

**Complexity.** $O(n + B \cdot 2^B)$ time, $O(2^B)$ memory.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
const long long MOD = 1e9 + 7;
const int B = 20, FULL = 1 << B;  // 2^20 > 10^6

int main() {
    int n;
    scanf("%d", &n);
    vector<int> f(FULL, 0);
    for (int i = 0; i < n; i++) { int a; scanf("%d", &a); f[a]++; }
    // Superset sums: f[m] = number of a_i with (a_i & m) == m.
    for (int b = 0; b < B; b++)
        for (int m = 0; m < FULL; m++)
            if (!(m & (1 << b))) f[m] += f[m | (1 << b)];
    vector<long long> pw(n + 1, 1);
    for (int i = 1; i <= n; i++) pw[i] = pw[i - 1] * 2 % MOD;
    // Inclusion-exclusion over the set of bits forced to 1 in the AND.
    long long ans = 0;
    for (int m = 0; m < FULL; m++) {
        long long groups = (pw[f[m]] - 1 + MOD) % MOD;  // nonempty groups whose AND contains m
        if (__builtin_popcount(m) & 1) ans = (ans - groups + MOD) % MOD;
        else ans = (ans + groups) % MOD;
    }
    printf("%lld\n", ans);
}
```

=== PROBLEM ===
id: cf-543d
type: cs
difficulty: 8
category: competitive
title: Road Improvement for Every Capital
source: Codeforces 543D
url: https://codeforces.com/problemset/problem/543/D
tags: tree dp, rerooting, modular arithmetic
time: 1.5 hr
--- statement ---
A country has $n$ cities connected by $n - 1$ roads that form a tree. Every road is initially bad, and the government will improve some subset of the roads. If the capital is city $x$, the citizens are happy when the path from $x$ to every other city contains at most one bad road. For every city $x$, count the subsets of roads to improve that make the citizens happy when $x$ is the capital, modulo $10^9 + 7$.

**Input.** The first line contains $n$. The second line contains $p_2, \dots, p_n$: there is a road between $p_i$ and $i$.

**Output.** $n$ integers: the counts for capitals $1, 2, \dots, n$, modulo $10^9+7$.

**Constraints.** $2 \le n \le 2 \cdot 10^5$; $1 \le p_i \le i - 1$.

**Example.**

```text
Input:
5
1 1 2 2
Output:
10 12 6 7 7
```

The tree has edges $1\text{-}2$, $1\text{-}3$, $2\text{-}4$, $2\text{-}5$.
--- hint ---
Fix the capital as the root. For a child $c$ of $v$, either the road $v\text{-}c$ stays bad (then everything below $c$ must be improved: one way) or it is improved (then the subtree of $c$ is an independent copy of the same problem). Write the recurrence.
--- hint ---
With $d(v) = \prod_{c} (d(c) + 1)$ over the children, the answer for root $r$ is $d(r)$. To get all roots at once, reroot: for each vertex you also need the same quantity for "the rest of the tree" seen from it.
--- hint ---
The natural rerooting step divides by $d(c) + 1$, which can be $0$ modulo $10^9 + 7$. Use prefix and suffix products over the children instead of division.
--- solution ---
**Key observations.** Root the tree at the capital. Let $d(v)$ be the number of valid choices inside the subtree of $v$ when $v$ plays the role of the capital. For each child $c$: if road $v\text{-}c$ stays bad, every road below $c$ must be improved (1 way); if it is improved, the subtree of $c$ contributes $d(c)$ ways. So $d(v) = \prod_{c} (d(c) + 1)$, and the answer for capital $r$ is $d(r)$ computed with root $r$.

**Algorithm.** Root at city $1$ and compute $d$ bottom-up (since $p_i < i$, process $i = n, \dots, 2$). For each vertex $v \ne 1$ define $u(v)$ as the number of valid choices in the part of the tree outside the subtree of $v$, with $p_v$ as its capital. Then

$$\text{ans}(v) = \Big(\prod_{c} (d(c)+1)\Big) \cdot \big(u(v) + 1\big), \qquad u(c) = \Big(\prod_{s \ne c} (d(s)+1)\Big)\cdot\big(u(v)+1\big),$$

where the products run over the children of $v$ (all of them, or all except $c$), and the factor $u(v) + 1$ is replaced by $1$ when $v$ is the root. Compute the "all children but one" products with prefix and suffix products, visiting vertices in index order $1, \dots, n$.

**Correctness.** With capital $v$, the neighbors of $v$ are its children and its parent, and each neighbor's branch is an independent copy of the rooted problem that contributes (branch count $+1$), by the argument above; the parent's branch, rooted at $p_v$, has count $u(v)$ by definition. The formula for $u(c)$ is the same argument applied to the tree minus the subtree of $c$, with capital $v = p_c$. Prefix/suffix products are exact, while division would fail whenever some $d(s) + 1 \equiv 0 \pmod{10^9+7}$, which can happen (it is the known trap of this problem).

**Complexity.** $O(n)$ time and memory.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
const long long MOD = 1e9 + 7;

int main() {
    int n;
    scanf("%d", &n);
    vector<int> par(n + 1, 0);
    vector<vector<int>> ch(n + 1);
    for (int i = 2; i <= n; i++) { scanf("%d", &par[i]); ch[par[i]].push_back(i); }
    // down[v]: ways inside the subtree of v (rooted at 1) with v as the capital.
    vector<long long> down(n + 1, 1), up(n + 1, 0), ans(n + 1);
    for (int v = n; v >= 1; v--)  // parents have smaller labels
        for (int c : ch[v]) down[v] = down[v] * (down[c] + 1) % MOD;
    // up[c]: ways in the part of the tree outside subtree(c), with par[c] as the capital
    // of that part. Prefix/suffix products avoid dividing by (down + 1), which can be 0 mod p.
    for (int v = 1; v <= n; v++) {
        int k = ch[v].size();
        vector<long long> pre(k + 1, 1), suf(k + 1, 1);
        for (int i = 0; i < k; i++) pre[i + 1] = pre[i] * (down[ch[v][i]] + 1) % MOD;
        for (int i = k - 1; i >= 0; i--) suf[i] = suf[i + 1] * (down[ch[v][i]] + 1) % MOD;
        long long fromAbove = (v == 1) ? 1 : (up[v] + 1);
        ans[v] = pre[k] * fromAbove % MOD;
        for (int i = 0; i < k; i++) up[ch[v][i]] = pre[i] * suf[i + 1] % MOD * fromAbove % MOD;
    }
    for (int v = 1; v <= n; v++) printf("%lld ", ans[v]);
    printf("\n");
}
```

=== PROBLEM ===
id: cf-86d
type: cs
difficulty: 8
category: competitive
title: Powerful Array
source: Codeforces 86D
url: https://codeforces.com/problemset/problem/86/D
tags: mo's algorithm, sqrt decomposition, offline queries
time: 1 hr
--- statement ---
You are given an array of positive integers $a_1, \dots, a_n$. For a subarray $a_l, \dots, a_r$ and a positive integer $s$, let $K_s$ be the number of occurrences of $s$ in the subarray. The power of the subarray is $\sum_s K_s^2 \cdot s$. Answer $t$ queries, each asking for the power of a subarray $[l, r]$.

**Input.** The first line contains $n$ and $t$. The second line contains $a_1, \dots, a_n$. Each of the next $t$ lines contains $l$ and $r$.

**Output.** $t$ lines: the power of each queried subarray.

**Constraints.** $1 \le n, t \le 2 \cdot 10^5$; $1 \le a_i \le 10^6$; $1 \le l \le r \le n$. Time limit 5 seconds.

**Example.**

```text
Input:
6 3
2 1 2 3 2 1
1 3
2 6
1 6
Output:
9
15
25
```
--- hint ---
The answer has no useful structure for merging two halves, but it is cheap to update when one element enters or leaves the subarray.
--- hint ---
Adding one more copy of $s$ when it already occurs $K$ times changes the power by $(2K + 1)s$. Now answer the queries offline, in an order that keeps the total movement of the two endpoints small.
--- solution ---
**Key observations.** Maintain counts $K_s$ for a current window and its power $P$. Inserting $s$ changes $P$ by $((K_s+1)^2 - K_s^2)s = (2K_s + 1)s$; deleting is the reverse. So the window can move by one position in $O(1)$.

**Algorithm (Mo's algorithm).** Choose a block size $S \approx n / \sqrt{t}$. Sort the queries by $\lfloor l / S \rfloor$, and within a block by $r$ (ascending in even blocks, descending in odd blocks, which roughly halves the movement of $r$). Process the queries in that order, moving the window endpoints one step at a time, and record $P$.

**Correctness.** Each recorded value is the power of exactly the window $[l, r]$, because the window is changed only by single-element insertions and deletions that keep $K$ and $P$ exact. Expanding before shrinking keeps the window well defined.

**Complexity.** Within one block of $l$, the right endpoint moves $O(n)$ in total, and the left endpoint moves $O(S)$ per query, so the total is $O(n \cdot n/S + tS) = O(n\sqrt{t})$ updates, about $9 \cdot 10^7$ here, plus $O(t \log t)$ for sorting. Answers can reach about $4 \cdot 10^{16}$, so use 64-bit integers.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

int main() {
    int n, t;
    scanf("%d %d", &n, &t);
    vector<int> a(n);
    for (auto& x : a) scanf("%d", &x);
    vector<int> L(t), R(t), order(t);
    for (int i = 0; i < t; i++) { scanf("%d %d", &L[i], &R[i]); L[i]--; R[i]--; order[i] = i; }
    int block = max(1, (int)(n / sqrt((double)t)));
    // Sort by block of l; inside a block, r ascending on even blocks and descending on odd ones.
    sort(order.begin(), order.end(), [&](int i, int j) {
        int bi = L[i] / block, bj = L[j] / block;
        if (bi != bj) return bi < bj;
        return (bi & 1) ? R[i] > R[j] : R[i] < R[j];
    });
    vector<int> cnt(1000001, 0);
    ll power = 0;
    // Changing K_s by +1 changes K_s^2 * s by (2K_s + 1) s.
    auto add = [&](int i) { int s = a[i]; power += (ll)(2 * cnt[s] + 1) * s; cnt[s]++; };
    auto del = [&](int i) { int s = a[i]; cnt[s]--; power -= (ll)(2 * cnt[s] + 1) * s; };
    vector<ll> ans(t);
    int curL = 0, curR = -1;  // current window [curL, curR], empty
    for (int q : order) {
        while (curR < R[q]) add(++curR);
        while (curL > L[q]) add(--curL);
        while (curR > R[q]) del(curR--);
        while (curL < L[q]) del(curL++);
        ans[q] = power;
    }
    for (ll v : ans) printf("%lld\n", v);
}
```

=== PROBLEM ===
id: cf-438d
type: cs
difficulty: 8
category: competitive
title: Range Modulo, Point Assignment, Range Sum
source: Codeforces 438D
url: https://codeforces.com/problemset/problem/438/D
tags: segment tree, segment tree beats, amortized analysis
time: 1 hr
--- statement ---
Maintain an array $a_1, \dots, a_n$ under $m$ operations of three kinds:

1. `1 l r`: print $a_l + a_{l+1} + \dots + a_r$.
2. `2 l r x`: for every $i \in [l, r]$, replace $a_i$ by $a_i \bmod x$.
3. `3 k x`: set $a_k = x$.

**Input.** The first line contains $n$ and $m$. The second line contains $a_1, \dots, a_n$. Each of the next $m$ lines is an operation in the format above.

**Output.** For each operation of type 1, print the sum on its own line (it may exceed 32 bits).

**Constraints.** $1 \le n, m \le 10^5$; $1 \le a_i, x \le 10^9$; $1 \le l \le r \le n$; $1 \le k \le n$.

**Example.**

```text
Input:
5 6
7 12 5 9 4
1 1 5
2 2 4 4
1 1 5
3 3 10
2 1 5 6
1 2 5
Output:
37
13
9
```
--- hint ---
There is no lazy tag for "mod $x$": the result depends on each element. When can a whole segment-tree node be skipped?
--- hint ---
If $a \ge x$ then $a \bmod x < a / 2$. How many times can a single element be reduced, and how much does a point assignment add to that budget?
--- solution ---
**Key observations.** Store the sum and the maximum in each segment-tree node. If the maximum of a node is less than $x$, the modulo changes nothing in that node and it can be skipped. Otherwise recurse, and at a leaf replace the value directly. Whenever a value $a \ge x$ is actually changed, $a \bmod x < x$ and $a \bmod x \le a - x$, so $a \bmod x < a/2$: every effective reduction at least halves the element.

**Algorithm.** A segment tree with fields `sum` and `max`. Type 1: ordinary range-sum query. Type 3: point update. Type 2: recurse into the nodes that intersect $[l, r]$ and have `max` $\ge x$; set leaves to $a \bmod x$, then recompute `sum` and `max` on the way up.

**Correctness.** Skipped nodes contain only values below $x$, which the operation leaves unchanged; every other leaf in the range is updated exactly, and internal nodes are recomputed from their children.

**Complexity.** Between assignments, each element can be effectively reduced at most $O(\log A)$ times ($A = 10^9$), and each effective reduction costs $O(\log n)$ to reach its leaf; a point assignment restarts the budget of one element. Every other visited node lies on one of the two boundary paths of $[l, r]$ or is an ancestor of a reduced leaf, so the total time is $O((n + m) \log n \log A)$.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

int n;
vector<ll> sum, mx;

void pull(int v) { sum[v] = sum[2 * v] + sum[2 * v + 1]; mx[v] = max(mx[2 * v], mx[2 * v + 1]); }

void setPoint(int v, int lo, int hi, int pos, ll x) {
    if (lo == hi) { sum[v] = mx[v] = x; return; }
    int mid = (lo + hi) / 2;
    if (pos <= mid) setPoint(2 * v, lo, mid, pos, x); else setPoint(2 * v + 1, mid + 1, hi, pos, x);
    pull(v);
}

// a[i] = a[i] mod x on [l, r]. Subtrees whose maximum is below x are untouched.
void modRange(int v, int lo, int hi, int l, int r, ll x) {
    if (r < lo || hi < l || mx[v] < x) return;
    if (lo == hi) { sum[v] = mx[v] = sum[v] % x; return; }
    int mid = (lo + hi) / 2;
    modRange(2 * v, lo, mid, l, r, x);
    modRange(2 * v + 1, mid + 1, hi, l, r, x);
    pull(v);
}

ll query(int v, int lo, int hi, int l, int r) {
    if (r < lo || hi < l) return 0;
    if (l <= lo && hi <= r) return sum[v];
    int mid = (lo + hi) / 2;
    return query(2 * v, lo, mid, l, r) + query(2 * v + 1, mid + 1, hi, l, r);
}

int main() {
    int m;
    scanf("%d %d", &n, &m);
    sum.assign(4 * n, 0); mx.assign(4 * n, 0);
    for (int i = 1; i <= n; i++) { ll a; scanf("%lld", &a); setPoint(1, 1, n, i, a); }
    while (m--) {
        int type; scanf("%d", &type);
        if (type == 1) { int l, r; scanf("%d %d", &l, &r); printf("%lld\n", query(1, 1, n, l, r)); }
        else if (type == 2) { int l, r; ll x; scanf("%d %d %lld", &l, &r, &x); modRange(1, 1, n, l, r, x); }
        else { int k; ll x; scanf("%d %lld", &k, &x); setPoint(1, 1, n, k, x); }
    }
}
```
--- notes ---
This is the simplest member of the "segment tree beats" family: descend into children only when a cheap summary (here the maximum) cannot decide the outcome, and bound the extra work with a potential argument. The general technique (Ji Ruyi) handles range `chmin` together with range sums.

=== PROBLEM ===
id: cf-732f
type: cs
difficulty: 8
category: competitive
title: Orient the Roads to Maximize the Minimum Reach
source: Codeforces 732F
url: https://codeforces.com/problemset/problem/732/F
tags: graphs, bridges, 2-edge-connected components, dfs
time: 1.5 hr
--- statement ---
A connected undirected graph has $n$ vertices and $m$ edges, with no loops and no multiple edges. You must orient every edge. After orienting, let $r_i$ be the number of vertices reachable from vertex $i$ (including $i$ itself). Orient the edges so that $\min_i r_i$ is as large as possible.

**Input.** The first line contains $n$ and $m$. Each of the next $m$ lines contains an edge $u_j\ v_j$.

**Output.** First print the maximum possible value of $\min_i r_i$. Then print $m$ lines; line $j$ contains the $j$-th edge as `from to`, in the input order. Any optimal orientation is accepted.

**Constraints.** $2 \le n \le 4 \cdot 10^5$; $1 \le m \le 4 \cdot 10^5$; the graph is connected.

**Example.**

```text
Input:
5 6
1 2
2 3
3 1
3 4
4 5
2 4
Output:
4
1 2
2 3
3 1
3 4
5 4
4 2
```

Vertices $1$ to $4$ form a 2-edge-connected block and $4\text{-}5$ is a bridge; pointing the bridge into the block gives every vertex at least $4$ reachable vertices.
--- hint ---
A bridge can be traversed in only one direction after orienting. What does that say about which vertices can reach each other? Think about the graph after removing all bridges.
--- hint ---
A 2-edge-connected graph has a strongly connected orientation (Robbins' theorem), and a DFS produces one. In any orientation, look at a strongly connected component with no outgoing edges.
--- hint ---
The answer is the size of the largest 2-edge-connected component. Root a DFS inside that component and point every bridge toward the root.
--- solution ---
**Key observations.**

- *Upper bound.* In any orientation, the condensation (graph of strongly connected components) is acyclic, so some component $C$ has no outgoing edges; vertices of $C$ reach exactly $|C|$ vertices. A bridge lies on no cycle, so it never lies inside a strongly connected component; hence $C$ is contained in one 2-edge-connected component, and $\min_i r_i \le$ the largest 2-edge-connected component size $s$.
- *Lower bound.* Run a DFS from a vertex $root$ of the largest component. Orient non-bridge tree edges from parent to child and non-tree edges from descendant to ancestor; this makes every 2-edge-connected component strongly connected (every tree edge inside a component is covered by a back edge, the classic proof of Robbins' theorem). Orient each bridge from child to parent, toward $root$. Then from any vertex you can walk up through components and bridges to the component of $root$, so every vertex reaches at least $s$ vertices.

**Algorithm.**

1. Find bridges with the low-link method: $low(v)$ is the smallest discovery time reachable from the subtree of $v$ using one back edge; tree edge $(p, v)$ is a bridge iff $low(v) > tin(p)$.
2. Flood-fill without crossing bridges to get component sizes; pick the largest and a vertex $root$ in it.
3. DFS again from $root$; when an edge is first examined from $v$ toward $u$, orient it $u \to v$ if it is a bridge and $v \to u$ otherwise.

With $n$ up to $4 \cdot 10^5$, use iterative DFS (or a large stack).

**Correctness.** In step 3, when $v$ first examines a non-bridge edge to an already visited vertex $u$, $u$ is an ancestor of $v$ (descendants of $v$ that touch the edge would have examined it first), so the rule gives exactly "tree edges down, back edges up" inside components. Bridges are always tree edges and point toward $root$. Combined with the two bounds above, the printed value $s$ is optimal and achieved.

**Complexity.** $O(n + m)$.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

int n, m;
vector<int> eu, ev;                  // edge endpoints
vector<vector<pair<int, int>>> adj;  // (neighbor, edge id)

int other(int e, int v) { return eu[e] ^ ev[e] ^ v; }

int main() {
    scanf("%d %d", &n, &m);
    eu.resize(m); ev.resize(m); adj.assign(n + 1, {});
    for (int e = 0; e < m; e++) {
        scanf("%d %d", &eu[e], &ev[e]);
        adj[eu[e]].push_back({ev[e], e}); adj[ev[e]].push_back({eu[e], e});
    }
    // Pass 1: bridges by low-link, iterative DFS from vertex 1.
    vector<int> tin(n + 1, -1), low(n + 1), parentEdge(n + 1, -1), it(n + 1, 0);
    vector<bool> bridge(m, false);
    int timer = 0;
    vector<int> st = {1};
    tin[1] = low[1] = timer++;
    while (!st.empty()) {
        int v = st.back();
        if (it[v] < (int)adj[v].size()) {
            auto [u, e] = adj[v][it[v]++];
            if (e == parentEdge[v]) continue;
            if (tin[u] == -1) { tin[u] = low[u] = timer++; parentEdge[u] = e; st.push_back(u); }
            else low[v] = min(low[v], tin[u]);
        } else {
            st.pop_back();
            if (parentEdge[v] != -1) {
                int p = other(parentEdge[v], v);
                low[p] = min(low[p], low[v]);
                if (low[v] > tin[p]) bridge[parentEdge[v]] = true;
            }
        }
    }
    // 2-edge-connected components: flood fill without crossing bridges.
    vector<int> comp(n + 1, -1), compSize;
    for (int s = 1; s <= n; s++) {
        if (comp[s] != -1) continue;
        int id = compSize.size(); compSize.push_back(0);
        vector<int> q = {s}; comp[s] = id;
        while (!q.empty()) {
            int v = q.back(); q.pop_back(); compSize[id]++;
            for (auto [u, e] : adj[v]) if (!bridge[e] && comp[u] == -1) { comp[u] = id; q.push_back(u); }
        }
    }
    int big = max_element(compSize.begin(), compSize.end()) - compSize.begin();
    int root = find(comp.begin() + 1, comp.end(), big) - comp.begin();
    // Pass 2: DFS from the largest component. Non-bridge edges go "forward" in DFS order
    // (tree edges down, back edges up); bridges point back toward the root.
    vector<int> from(m, 0), to(m, 0);
    vector<bool> done(m, false), seen(n + 1, false);
    fill(it.begin(), it.end(), 0);
    st = {root}; seen[root] = true;
    while (!st.empty()) {
        int v = st.back();
        if (it[v] == (int)adj[v].size()) { st.pop_back(); continue; }
        auto [u, e] = adj[v][it[v]++];
        if (done[e]) continue;
        done[e] = true;
        if (bridge[e]) { from[e] = u; to[e] = v; } else { from[e] = v; to[e] = u; }
        if (!seen[u]) { seen[u] = true; st.push_back(u); }
    }
    printf("%d\n", compSize[big]);
    for (int e = 0; e < m; e++) printf("%d %d\n", from[e], to[e]);
}
```

=== PROBLEM ===
id: cf-1082g
type: cs
difficulty: 8
category: competitive
title: Maximum Weight Subgraph via Minimum Cut
source: Codeforces 1082G
url: https://codeforces.com/problemset/problem/1082/G
tags: flows, minimum cut, maximum closure, project selection
time: 1 hr
--- statement ---
A simple undirected graph has $n$ vertices with weights $a_i$ and $m$ edges with weights $w_i$. A subgraph is a set of vertices $V'$ together with a set of edges whose endpoints both lie in $V'$. Its weight is the sum of its edge weights minus the sum of its vertex weights. Find the maximum weight of a subgraph (the empty subgraph has weight $0$).

**Input.** The first line contains $n$ and $m$. The second line contains $a_1, \dots, a_n$. Each of the next $m$ lines contains $v_i\ u_i\ w_i$, an edge between $v_i$ and $u_i$ of weight $w_i$.

**Output.** One integer: the maximum weight.

**Constraints.** $1 \le n \le 1000$; $0 \le m \le 1000$; $1 \le a_i, w_i \le 10^9$; no loops or multiple edges.

**Example.**

```text
Input:
4 5
3 2 4 5
1 2 4
2 3 3
1 3 2
3 4 1
2 4 6
Output:
2
```

Only the whole graph has positive weight: $16 - 14 = 2$.
--- hint ---
Taking an edge forces taking both of its endpoints. This is a "pick items with profits, subject to prerequisite constraints" problem.
--- hint ---
Build a network: source to each edge-node with capacity $w$, each vertex-node to the sink with capacity $a$, and infinite capacity from an edge-node to its endpoints. What does a finite cut correspond to?
--- solution ---
**Key observations.** This is a maximum-weight closure (project selection) problem: edges are projects with profit $w_e$, vertices are tools with cost $a_v$, and an edge requires both endpoints. In the network

- $S \to e$ with capacity $w_e$ for every edge $e$,
- $e \to u$ and $e \to v$ with capacity $\infty$ for $e = \{u, v\}$,
- $v \to T$ with capacity $a_v$ for every vertex $v$,

a finite $S$-$T$ cut $(X, \bar X)$ corresponds to choosing the edges and vertices on the source side $X$: no infinite edge crosses the cut, so a chosen edge has both endpoints chosen. Its capacity is $\sum_{e \notin X} w_e + \sum_{v \in X} a_v$, hence

$$\text{weight}(X) = \sum_e w_e - \text{cut}(X).$$

**Algorithm.** Compute a maximum flow (Dinic) and print $\sum_e w_e - \text{maxflow}$.

**Correctness.** Every valid subgraph (edges with both endpoints chosen) gives a finite cut with the stated capacity, and every finite cut gives a valid subgraph; adding unnecessary vertices never helps, and the correspondence is exact, so maximizing the weight is minimizing the cut, which equals the maximum flow by the max-flow min-cut theorem.

**Complexity.** The network has $n + m + 2 \le 2002$ nodes and $3m + n \le 4000$ arcs, so Dinic's algorithm runs in well under a second in practice (about $0.05$ s on random maximal inputs) even though its worst-case bound $O(V^2 E)$ is much larger. Capacities up to $10^9$ and sums up to $10^{12}$ need 64-bit integers.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Dinic's maximum flow.
struct Dinic {
    struct E { int to; ll cap; };
    vector<E> es; vector<vector<int>> g; vector<int> level, it;
    Dinic(int n) : g(n), level(n), it(n) {}
    void addEdge(int u, int v, ll c) {
        g[u].push_back(es.size()); es.push_back({v, c});
        g[v].push_back(es.size()); es.push_back({u, 0});
    }
    bool bfs(int s, int t) {
        fill(level.begin(), level.end(), -1); level[s] = 0;
        queue<int> q; q.push(s);
        while (!q.empty()) {
            int v = q.front(); q.pop();
            for (int id : g[v]) if (es[id].cap > 0 && level[es[id].to] < 0) {
                level[es[id].to] = level[v] + 1; q.push(es[id].to);
            }
        }
        return level[t] >= 0;
    }
    ll dfs(int v, int t, ll f) {
        if (v == t) return f;
        for (int& i = it[v]; i < (int)g[v].size(); i++) {
            E& e = es[g[v][i]];
            if (e.cap > 0 && level[e.to] == level[v] + 1) {
                ll got = dfs(e.to, t, min(f, e.cap));
                if (got > 0) { e.cap -= got; es[g[v][i] ^ 1].cap += got; return got; }
            }
        }
        return 0;
    }
    ll maxflow(int s, int t) {
        ll flow = 0;
        while (bfs(s, t)) {
            fill(it.begin(), it.end(), 0);
            while (ll f = dfs(s, t, LLONG_MAX)) flow += f;
        }
        return flow;
    }
};

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    // Nodes: source 0, edges 1..m, vertices m+1..m+n, sink m+n+1.
    int S = 0, T = n + m + 1;
    Dinic d(n + m + 2);
    for (int i = 1; i <= n; i++) { ll a; scanf("%lld", &a); d.addEdge(m + i, T, a); }
    ll total = 0;
    const ll INF = (ll)4e18;
    for (int e = 1; e <= m; e++) {
        int u, v; ll w; scanf("%d %d %lld", &u, &v, &w);
        total += w;
        d.addEdge(S, e, w);          // lose w if the edge is not taken
        d.addEdge(e, m + u, INF);    // taking the edge forces both endpoints
        d.addEdge(e, m + v, INF);
    }
    printf("%lld\n", total - d.maxflow(S, T));
}
```

=== PROBLEM ===
id: cf-1202e
type: cs
difficulty: 8
category: competitive
title: Occurrences of All Pairwise Concatenations
source: Codeforces 1202E
url: https://codeforces.com/problemset/problem/1202/E
tags: strings, aho-corasick, counting
time: 1.5 hr
--- statement ---
You are given a text $t$ and $n$ strings $s_1, \dots, s_n$, all over lowercase English letters. Let $f(t, s)$ be the number of (possibly overlapping) occurrences of $s$ in $t$. Compute

$$\sum_{i=1}^{n} \sum_{j=1}^{n} f(t,\ s_i + s_j),$$

where $+$ is concatenation. Pairs $(i, j)$ are counted separately even if they produce equal strings.

**Input.** The first line contains $t$. The second line contains $n$. Each of the next $n$ lines contains $s_i$.

**Output.** One integer: the sum.

**Constraints.** $1 \le |t| \le 2 \cdot 10^5$; $1 \le n \le 2 \cdot 10^5$; $|s_i| \ge 1$; $\sum |s_i| \le 2 \cdot 10^5$.

**Example.**

```text
Input:
abababa
3
a
ab
ba
Output:
10
```

The nonzero terms are `a`+`ba` and `ab`+`a` (3 occurrences of `aba` each), and `ab`+`ab` and `ba`+`ba` (2 occurrences each).
--- hint ---
An occurrence of $s_i + s_j$ is determined by the position where $s_i$ ends and $s_j$ begins. Count, for every position of $t$, how many patterns end there and how many start there.
--- hint ---
"How many patterns end at position $p$" for all $p$ at once is exactly what an Aho–Corasick automaton gives. For "start at", run the same thing on reversed strings.
--- solution ---
**Key observations.** Let $E[p]$ be the number of indices $i$ such that $s_i$ occurs in $t$ ending at position $p$, and $S[p]$ the number of indices $j$ such that $s_j$ occurs starting at position $p$. An occurrence of $s_i + s_j$ is the same thing as an occurrence of $s_i$ ending at some $p$ together with an occurrence of $s_j$ starting at $p+1$, so the answer is

$$\sum_{p} E[p] \cdot S[p+1].$$

**Algorithm.** Build an Aho–Corasick automaton of $s_1, \dots, s_n$. For each node store `cnt` = number of patterns that are suffixes of the node's string; with suffix links computed in BFS order, `cnt[v] += cnt[link[v]]`. Feeding $t$ through the automaton, $E[p]$ is `cnt` of the state after reading $t[p]$. Build a second automaton from the reversed patterns and feed the reversed text; this gives the number of patterns starting at each position. Sum the products.

**Correctness.** After reading $t[0..p]$, the automaton state is the longest suffix of $t[0..p]$ that is a prefix of some pattern; every pattern that ends at $p$ is a suffix of that state's string, and the suffix-link chain lists exactly those suffixes that are trie nodes, so `cnt` counts the patterns ending at $p$ (with multiplicity for duplicate patterns). Reversal turns "starts at $p$" into "ends at $|t| - 1 - p$".

**Complexity.** $O((|t| + \sum |s_i|) \cdot 26)$ time and memory. The answer is at most $|t| \cdot n^2 \le 8 \cdot 10^{15}$ (for example $t = $ `aaa...a` with every $s_i = $ `a`), so it fits in 64 bits.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Aho-Corasick automaton; cnt[v] = number of patterns that are suffixes of node v's string.
struct AhoCorasick {
    vector<array<int, 26>> next;
    vector<int> link, cnt;
    AhoCorasick() { newNode(); }
    int newNode() { next.push_back({}); next.back().fill(-1); link.push_back(0); cnt.push_back(0); return next.size() - 1; }
    void insert(const string& s) {
        int v = 0;
        for (char ch : s) {
            int c = ch - 'a';
            if (next[v][c] == -1) { int u = newNode(); next[v][c] = u; }
            v = next[v][c];
        }
        cnt[v]++;
    }
    void build() {  // BFS: fill missing transitions and accumulate cnt along suffix links
        queue<int> q;
        for (int c = 0; c < 26; c++) {
            if (next[0][c] == -1) next[0][c] = 0;
            else { link[next[0][c]] = 0; q.push(next[0][c]); }
        }
        while (!q.empty()) {
            int v = q.front(); q.pop();
            cnt[v] += cnt[link[v]];
            for (int c = 0; c < 26; c++) {
                int u = next[v][c];
                if (u == -1) next[v][c] = next[link[v]][c];
                else { link[u] = next[link[v]][c]; q.push(u); }
            }
        }
    }
    // result[i] = number of patterns occurring in t that end at position i
    vector<ll> endsAt(const string& t) {
        vector<ll> res(t.size());
        int v = 0;
        for (size_t i = 0; i < t.size(); i++) { v = next[v][t[i] - 'a']; res[i] = cnt[v]; }
        return res;
    }
};

int main() {
    ios::sync_with_stdio(false); cin.tie(nullptr);
    string t; int n;
    cin >> t >> n;
    AhoCorasick fwd, bwd;
    for (int i = 0; i < n; i++) {
        string s; cin >> s;
        fwd.insert(s);
        reverse(s.begin(), s.end());
        bwd.insert(s);
    }
    fwd.build(); bwd.build();
    string rt(t.rbegin(), t.rend());
    vector<ll> endCnt = fwd.endsAt(t), revEnd = bwd.endsAt(rt);
    int L = t.size();
    // patterns starting at i+1 = reversed patterns ending at L-2-i in the reversed text
    ll ans = 0;
    for (int i = 0; i + 1 < L; i++) ans += endCnt[i] * revEnd[L - 2 - i];
    cout << ans << "\n";
}
```
--- notes ---
A common alternative splits patterns by length: short patterns via hashing at every position, long ones (at most $\sqrt{\sum |s_i|}$ of them) via a linear-time matcher each. Aho–Corasick avoids the case split.

=== PROBLEM ===
id: cf-993e
type: cs
difficulty: 8
category: competitive
title: Segments With Exactly k Elements Below x
source: Codeforces 993E
url: https://codeforces.com/problemset/problem/993/E
tags: fft, convolution, prefix sums, counting
time: 1.5 hr
--- statement ---
You are given an array $a_1, \dots, a_n$ and a number $x$. For every $k = 0, 1, \dots, n$, count the segments $[l, r]$ ($1 \le l \le r \le n$) that contain exactly $k$ elements smaller than $x$.

**Input.** The first line contains $n$ and $x$. The second line contains $a_1, \dots, a_n$.

**Output.** $n + 1$ integers: the counts for $k = 0, 1, \dots, n$.

**Constraints.** $1 \le n \le 2 \cdot 10^5$; $-10^9 \le x, a_i \le 10^9$.

**Example.**

```text
Input:
5 3
1 4 2 3 5
Output:
4 8 3 0 0 0
```
--- hint ---
Replace each element by $1$ if it is smaller than $x$ and $0$ otherwise, and take prefix sums $c_0 = 0, c_1, \dots, c_n$. A segment corresponds to a pair $i < j$, and its count is $c_j - c_i$.
--- hint ---
Let $\text{cnt}[v]$ be the number of prefixes with $c = v$. Since $c$ is non-decreasing, for $k \ge 1$ the answer is $\sum_v \text{cnt}[v]\,\text{cnt}[v+k]$. That is a correlation of a sequence with itself.
--- solution ---
**Key observations.** With $c_i$ = the number of elements below $x$ among the first $i$ (and $c_0 = 0$), segment $(i, j]$ has exactly $c_j - c_i$ such elements. The sequence $c$ is non-decreasing, so for $k \ge 1$ every pair of prefix indices with values $v$ and $v + k$ automatically has the right order. Hence

$$\text{ans}[k] = \sum_{v} \text{cnt}[v]\,\text{cnt}[v+k] \quad (k \ge 1), \qquad \text{ans}[0] = \sum_v \binom{\text{cnt}[v]}{2}.$$

**Algorithm.** Let $A[v] = \text{cnt}[v]$ and $B[n - v] = \text{cnt}[v]$. In the product $A \cdot B$, the coefficient of $n + k$ is $\sum_v \text{cnt}[v + k]\,\text{cnt}[v]$. Compute the product with an FFT of size at least $2(n+1)$ and round the coefficients; compute $\text{ans}[0]$ directly.

**Correctness.** Each segment is counted once, by its pair of prefix indices $(i, j)$ with $i < j$. For $k \ge 1$ the condition $c_j - c_i = k$ forces $i < j$, so counting unordered value pairs is the same as counting ordered index pairs; for $k = 0$ we must count pairs of distinct indices with equal value, which is the binomial sum.

**Complexity.** $O(n \log n)$. Coefficients are at most about $2 \cdot 10^{10}$; since $\sum_v \text{cnt}[v] = n + 1$, the floating-point error of a double FFT of this size is far below $0.5$, so rounding is exact (a single number-theoretic transform modulo $998244353$ would not suffice, because the coefficients exceed the modulus).

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
typedef complex<double> cd;
const double PI = acos(-1.0);

void fft(vector<cd>& a, bool invert) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {  // bit-reversal permutation
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(a[i], a[j]);
    }
    for (int len = 2; len <= n; len <<= 1) {
        double ang = 2 * PI / len * (invert ? -1 : 1);
        for (int i = 0; i < n; i += len)
            for (int k = 0; k < len / 2; k++) {
                cd w = polar(1.0, ang * k);
                cd u = a[i + k], v = a[i + k + len / 2] * w;
                a[i + k] = u + v; a[i + k + len / 2] = u - v;
            }
    }
    if (invert) for (cd& x : a) x /= n;
}

int main() {
    int n; ll x;
    scanf("%d %lld", &n, &x);
    // cnt[v] = number of prefixes (including the empty one) with exactly v elements < x
    vector<ll> cnt(n + 1, 0);
    int pre = 0; cnt[0] = 1;
    for (int i = 0; i < n; i++) { ll a; scanf("%lld", &a); if (a < x) pre++; cnt[pre]++; }
    // For k >= 1 we need sum_v cnt[v] * cnt[v + k]: a correlation, computed as cnt * reverse(cnt).
    int sz = 1;
    while (sz < 2 * (n + 1)) sz <<= 1;
    vector<cd> A(sz), B(sz);
    for (int v = 0; v <= n; v++) { A[v] = cnt[v]; B[n - v] = cnt[v]; }
    fft(A, false); fft(B, false);
    for (int i = 0; i < sz; i++) A[i] *= B[i];
    fft(A, true);
    // coefficient of index n + k is sum_v cnt[v + k] * cnt[v]
    ll zero = 0;
    for (int v = 0; v <= n; v++) zero += cnt[v] * (cnt[v] - 1) / 2;  // pairs i < j with equal prefix
    printf("%lld", zero);
    for (int k = 1; k <= n; k++) printf(" %lld", (ll)llround(A[n + k].real()));
    printf("\n");
}
```

=== PROBLEM ===
id: cf-845g
type: cs
difficulty: 8
category: competitive
title: Minimum XOR Path in a Graph
source: Codeforces 845G
url: https://codeforces.com/problemset/problem/845/G
tags: linear algebra, gf(2), xor basis, graphs, cycle space
time: 1 hr
--- statement ---
A connected undirected graph has $n$ vertices and $m$ weighted edges; loops and multiple edges are allowed. The length of a walk is the bitwise XOR of the weights of its edges, where an edge used several times contributes its weight that many times. Find the minimum length of a walk from vertex $1$ to vertex $n$.

**Input.** The first line contains $n$ and $m$. Each of the next $m$ lines contains $x\ y\ w$: an edge between $x$ and $y$ of weight $w$.

**Output.** One integer: the minimum XOR length of a walk from $1$ to $n$.

**Constraints.** $1 \le n \le 10^5$; $n - 1 \le m \le 10^5$; $0 \le w \le 10^8$; the graph is connected.

**Example.**

```text
Input:
3 3
1 2 10
2 3 12
2 2 7
Output:
1
```

The simple path has length $10 \oplus 12 = 6$; going once around the loop at vertex $2$ gives $6 \oplus 7 = 1$.
--- hint ---
Walking to a cycle, around it, and back along the same route changes the XOR by exactly the XOR of the cycle. So which values are achievable?
--- hint ---
Fix a spanning tree with $d(v)$ = XOR from $1$ to $v$ in the tree. Every walk from $1$ to $n$ has length $d(n)$ XOR some element of the span (over $\mathrm{GF}(2)$) of the fundamental cycle values $d(x) \oplus d(y) \oplus w$.
--- hint ---
Keep a linear basis of those cycle values in echelon form (one vector per leading bit), then minimize $d(n)$ greedily from the highest bit.
--- solution ---
**Key observations.** Treat weights as vectors in $\mathrm{GF}(2)^{27}$. Take any spanning tree and let $d(v)$ be the tree-path XOR from vertex $1$. For a non-tree edge $(x, y, w)$, the fundamental cycle has value $c = d(x) \oplus d(y) \oplus w$ (a loop gives $c = w$).

- Every value $d(n) \oplus z$ with $z$ in the span of the cycle values is achievable: to add a cycle, walk to it, go around, and walk back the same way (the detour cancels).
- Every walk achieves such a value: the edge multiset of a closed walk, mod 2, is an element of the cycle space, which is spanned by the fundamental cycles; any walk from $1$ to $n$ is the tree path plus a closed walk mod 2.

So the answer is $\min_{z \in \operatorname{span}} d(n) \oplus z$.

**Algorithm.** BFS from vertex $1$ to get $d$. Insert $d(x) \oplus d(y) \oplus w$ for every edge into an XOR basis (tree edges give $0$ and are ignored automatically): reduce the value by existing basis vectors from the highest bit down, and store it under its leading bit if it is nonzero. Finally, for bits from high to low, replace the answer $r$ by $r \oplus b$ whenever that is smaller.

**Correctness.** The basis is in echelon form, so its span is unchanged by the reduction steps. Greedy minimization is correct because deciding the highest bit first is optimal: the basis vector with leading bit $k$ is the only one that can change bit $k$ without changing higher bits, so whether to use it is forced by bit $k$ of the current value.

**Complexity.** $O((n + m) + m \cdot B)$ with $B = 27$ bits.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

int basis[30];  // basis[b] has highest set bit b, or is 0

void insertVector(int x) {
    for (int b = 29; b >= 0 && x; b--) {
        if (!(x >> b & 1)) continue;
        if (!basis[b]) { basis[b] = x; return; }
        x ^= basis[b];
    }
}

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    vector<array<int, 3>> edges(m);
    vector<vector<pair<int, int>>> adj(n + 1);
    for (auto& [x, y, w] : edges) {
        scanf("%d %d %d", &x, &y, &w);
        adj[x].push_back({y, w}); adj[y].push_back({x, w});
    }
    // d[v] = xor of some path from 1 to v (along a BFS spanning tree)
    vector<int> d(n + 1, -1);
    d[1] = 0;
    queue<int> q; q.push(1);
    while (!q.empty()) {
        int v = q.front(); q.pop();
        for (auto [u, w] : adj[v]) if (d[u] == -1) { d[u] = d[v] ^ w; q.push(u); }
    }
    // Every edge closes a cycle with the tree; its xor value is d[x]^d[y]^w (0 for tree edges).
    for (auto [x, y, w] : edges) insertVector(d[x] ^ d[y] ^ w);
    // Any walk's xor is d[n] xor (a combination of cycle values): minimize greedily.
    int ans = d[n];
    for (int b = 29; b >= 0; b--) if (basis[b]) ans = min(ans, ans ^ basis[b]);
    printf("%d\n", ans);
}
```

=== PROBLEM ===
id: usaco-2018dec-platinum-p1
type: cs
difficulty: 8
category: competitive
title: Balance Beam
source: USACO 2018 December, Platinum Problem 1
url: http://www.usaco.org/index.php?page=viewproblem2&cpid=864
tags: probability, optimal stopping, convex hull, geometry
time: 1.5 hr
--- statement ---
Bessie stands on a beam with positions $0, 1, \dots, N+1$. At each step, while at position $k$ with $1 \le k \le N$, she may either stop and receive $f(k)$, or flip a fair coin and move to $k-1$ or $k+1$. Reaching position $0$ or $N+1$ ends the game with reward $0$. For each starting position $k = 1, \dots, N$, find the expected reward under optimal play.

**Input.** The first line contains $N$. Then follow $f(1), \dots, f(N)$, separated by whitespace.

**Output.** $N$ lines: line $k$ contains $\lfloor 10^5 \cdot E_k \rfloor$, where $E_k$ is the optimal expected reward when starting at $k$.

**Constraints.** $2 \le N \le 10^5$; $0 \le f(k) \le 10^9$.

**Example.**

```text
Input:
5
2 7 3 1 8
Output:
350000
700000
733333
766666
800000
```

From position $3$, the best plan is to walk until reaching $2$ or $5$ and stop there, for an expected reward of $\tfrac{2}{3} \cdot 7 + \tfrac{1}{3} \cdot 8 = \tfrac{22}{3}$.
--- hint ---
Suppose Bessie decides in advance to stop as soon as she reaches position $a$ or $b$ (with $a < k < b$). What is her expected reward from $k$? This is the gambler's ruin problem.
--- hint ---
The optimal value function $E$ satisfies $E(k) = \max\big(f(k), \tfrac{1}{2}(E(k-1) + E(k+1))\big)$. A function with $E(k) \ge \tfrac12(E(k-1)+E(k+1))$ everywhere is concave on the integers.
--- hint ---
$E$ is the smallest concave function that lies above all points $(k, f(k))$, including $(0, 0)$ and $(N+1, 0)$: the upper convex hull.
--- solution ---
**Key observations.** Put $f(0) = f(N+1) = 0$. If Bessie stops at the first time she hits $a$ or $b$ ($a \le k \le b$), the walk is a fair random walk, so she hits $b$ first with probability $\tfrac{k-a}{b-a}$ and her expected reward is the linear interpolation

$$\frac{(b-k) f(a) + (k-a) f(b)}{b-a}.$$

Let $H$ be the upper convex hull of the points $(k, f(k))$ for $k = 0, \dots, N+1$, viewed as a function on $[0, N+1]$. Claim: $E_k = H(k)$.

**Correctness.**

- *Achievable.* For $k$ between consecutive hull vertices $a < b$, the strategy "walk until reaching $a$ or $b$, then stop" earns exactly $H(k)$, by the interpolation formula.
- *Optimal.* $H$ is concave, so $H(k) \ge \tfrac12 (H(k-1) + H(k+1))$, and $H(k) \ge f(k)$, with $H(0) = H(N+1) = 0$. Hence $H(X_t)$ evaluated along the walk is a supermartingale up to the stopping time, and for any strategy the expected reward is at most $\E[H(X_\tau)] \le H(k)$ by optional stopping (the walk on a finite segment stops almost surely and $H$ is bounded).

**Algorithm.** Build the upper hull of the $N + 2$ points, which are already sorted by $x$, with a monotone stack (pop the last vertex while it lies on or below the segment from the previous vertex to the new point). Then for each $k$ find the hull edge $[a, b]$ containing $k$ with a moving pointer and output

$$\left\lfloor \frac{10^5 \big((b - k) f(a) + (k - a) f(b)\big)}{b - a} \right\rfloor$$

in exact integer arithmetic. The numerator can reach about $10^{19}$, so use 128-bit integers.

**Complexity.** $O(N)$.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

int main() {
    int n;
    scanf("%d", &n);
    vector<ll> f(n + 2, 0);  // f[0] = f[n+1] = 0: falling off pays nothing
    for (int i = 1; i <= n; i++) scanf("%lld", &f[i]);
    // Upper convex hull of the points (i, f[i]); x is already sorted.
    vector<int> hull;
    for (int i = 0; i <= n + 1; i++) {
        while (hull.size() >= 2) {
            int a = hull[hull.size() - 2], b = hull.back();
            // drop b if it lies on or below the segment from a to i
            if ((__int128)(f[b] - f[a]) * (i - a) <= (__int128)(f[i] - f[a]) * (b - a)) hull.pop_back();
            else break;
        }
        hull.push_back(i);
    }
    // The answer at i is the hull's height there: interpolate between neighbouring hull vertices.
    int h = 0;
    for (int i = 1; i <= n; i++) {
        while (hull[h + 1] < i) h++;
        int a = hull[h], b = hull[h + 1];
        __int128 num = (__int128)f[a] * (b - i) + (__int128)f[b] * (i - a);
        __int128 scaled = num * 100000 / (b - a);  // floor, everything is nonnegative
        printf("%lld\n", (ll)scaled);
    }
}
```
--- notes ---
The same "smallest concave majorant" answer appears in optimal stopping for any symmetric random walk on a line. The official analysis is on the USACO site (December 2018 Platinum).

=== PROBLEM ===
id: ioi-2011-race
type: cs
difficulty: 8
category: competitive
title: Race Course of Exact Length With Fewest Edges
source: IOI 2011, Race
url: https://oj.uz/problem/view/IOI11_race
tags: trees, centroid decomposition, divide and conquer
time: 2 hr
--- statement ---
A tree has $N$ vertices numbered $0, \dots, N-1$ and $N - 1$ weighted edges (weights are non-negative integers). Find a simple path whose total weight is exactly $K$ and that uses as few edges as possible. Print the number of edges on such a path, or $-1$ if no path has weight exactly $K$.

The original task asks for a function `best_path(N, K, H, L)` called by a grader; here it is restated with standard input and output.

**Input.** The first line contains $N$ and $K$. Each of the next $N - 1$ lines contains $u\ v\ \ell$: an edge between $u$ and $v$ of weight $\ell$.

**Output.** The minimum number of edges of a path of weight exactly $K$, or $-1$.

**Constraints.** $1 \le N \le 2 \cdot 10^5$; $1 \le K \le 10^6$; $0 \le \ell \le 10^6$. Time limit 3 seconds.

**Example.**

```text
Input:
7 11
0 1 4
1 2 5
1 3 2
3 4 3
0 5 6
5 6 1
Output:
3
```

The path $6 - 5 - 0 - 1$ has weight $1 + 6 + 4 = 11$; no path with one or two edges has weight $11$.
--- hint ---
For a fixed vertex $c$, how fast can you find the best path that passes through $c$? Paths that avoid $c$ lie entirely inside one of the components of the tree minus $c$.
--- hint ---
Process the branches of $c$ one at a time with an array $\text{best}[d]$ = fewest edges from $c$ to a vertex at distance $d$ in the branches already processed. Query before inserting so that the two halves of a path come from different branches.
--- hint ---
Choose $c$ as the centroid, so every component after removing it has at most half the vertices. Reset only the array entries you touched.
--- solution ---
**Key observations.** Every path either passes through a chosen vertex $c$ or lies within one component of the tree with $c$ removed. Choosing $c$ as a centroid makes every component at most half as large, so the recursion has depth $O(\log N)$ and each vertex appears in $O(\log N)$ levels.

**Algorithm.** Recursive centroid decomposition. At centroid $c$:

1. Set $\text{best}[0] = 0$ (the path may start at $c$).
2. For each neighbor branch, collect all pairs $(\text{dist}, \text{edges})$ from $c$ with $\text{dist} \le K$ by DFS. First, for each pair, update the answer with $\text{best}[K - \text{dist}] + \text{edges}$; then insert all pairs into $\text{best}$ (keeping the minimum edge count).
3. Reset the touched entries of $\text{best}$, remove $c$, and recurse into each remaining component.

**Correctness.** A simple path through $c$ consists of two (possibly empty) halves going into different branches, or one half and the empty path at $c$. Querying all pairs of the current branch before inserting them guarantees that the two halves combined come from different branches, so they form a simple path; every such path is considered when its later half's branch is processed. Paths not through $c$ are found in the recursion.

**Complexity.** Each level of the decomposition does $O(N)$ work in total, so $O(N \log N)$ time with an $O(K)$ array (allocated once). The recursion depth of the DFS can reach $N$ on a path-shaped tree, so use a large stack or iterative DFS.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

const int INF = 1e9;
int n, K, answer = INF;
vector<vector<pair<int, int>>> adj;  // (neighbor, length)
vector<int> sz, best;                // best[d] = fewest edges from the centroid to distance d
vector<bool> removed;

int calcSize(int v, int p) {
    sz[v] = 1;
    for (auto [u, w] : adj[v]) if (u != p && !removed[u]) sz[v] += calcSize(u, v);
    return sz[v];
}

int findCentroid(int v, int p, int total) {
    for (auto [u, w] : adj[v])
        if (u != p && !removed[u] && 2 * sz[u] > total) return findCentroid(u, v, total);
    return v;
}

// Collect (distance, edges) for all vertices of one branch with distance <= K.
void collect(int v, int p, int dist, int depth, vector<pair<int, int>>& out) {
    if (dist > K) return;
    out.push_back({dist, depth});
    for (auto [u, w] : adj[v]) if (u != p && !removed[u]) collect(u, v, dist + w, depth + 1, out);
}

void solve(int v) {
    int c = findCentroid(v, -1, calcSize(v, -1));
    removed[c] = true;
    vector<int> touched;
    best[0] = 0;
    for (auto [u, w] : adj[c]) {
        if (removed[u]) continue;
        vector<pair<int, int>> branch;
        collect(u, c, w, 1, branch);
        // Pair with earlier branches first, then insert: the two halves never share a branch.
        for (auto [d, e] : branch) if (best[K - d] < INF) answer = min(answer, best[K - d] + e);
        for (auto [d, e] : branch) if (e < best[d]) { best[d] = e; touched.push_back(d); }
    }
    for (int d : touched) best[d] = INF;  // reset only what was used
    for (auto [u, w] : adj[c]) if (!removed[u]) solve(u);
}

int main() {
    scanf("%d %d", &n, &K);
    adj.assign(n, {}); sz.assign(n, 0); removed.assign(n, false); best.assign(K + 1, INF);
    for (int i = 0; i + 1 < n; i++) {
        int a, b, l; scanf("%d %d %d", &a, &b, &l);
        adj[a].push_back({b, l}); adj[b].push_back({a, l});
    }
    solve(0);
    printf("%d\n", answer == INF ? -1 : answer);
}
```
--- notes ---
An alternative with the same flavor is small-to-large merging of maps keyed by (distance from root), giving $O(N \log^2 N)$. Official statement and analysis: IOI 2011 Day 1 (Pattaya, Thailand).

=== PROBLEM ===
id: lc-2916-subarrays-distinct-element-sum-of-squares-ii
type: cs
difficulty: 8
category: competitive
title: Sum of Squared Distinct Counts Over All Subarrays
source: LeetCode 2916
url: https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/
tags: fenwick tree, segment tree, contribution technique, sweep line
time: 1 hr
--- statement ---
For an integer array $nums$ of length $n$, the distinct count of a subarray is the number of different values in it. Compute the sum, over all $\tfrac{n(n+1)}{2}$ non-empty subarrays, of the square of the distinct count, modulo $10^9 + 7$.

LeetCode asks for a function `sumCounts(nums)`; here it is restated with standard input and output.

**Input.** The first line contains $n$. The second line contains $nums_1, \dots, nums_n$.

**Output.** The sum of squared distinct counts, modulo $10^9 + 7$.

**Constraints.** $1 \le n \le 10^5$; $1 \le nums_i \le 10^5$.

**Example.**

```text
Input:
5
2 1 3 1 2
Output:
70
```
--- hint ---
Sweep the right endpoint $r$ and keep, for every left endpoint $l \le r$, the distinct count $d(l, r)$. When $nums_r$ arrives, which $d(l, \cdot)$ values increase?
--- hint ---
If the previous occurrence of $nums_r$ is at $p$ (or $0$), exactly the left endpoints $l \in (p, r]$ gain $1$. Since $(d+1)^2 - d^2 = 2d + 1$, the sum of squares changes by $2 \sum_{l=p+1}^{r} d(l, r-1) + (r - p)$.
--- solution ---
**Key observations.** Let $d(l, r)$ be the distinct count of $nums[l..r]$, with $d(r, r-1) = 0$. When the right end moves from $r - 1$ to $r$, and $p$ is the last index before $r$ with $nums_p = nums_r$ ($p = 0$ if none), then $d(l, r) = d(l, r-1) + 1$ for $p < l \le r$ and $d(l, r) = d(l, r-1)$ otherwise. Hence the quantity $Q_r = \sum_{l \le r} d(l, r)^2$ satisfies

$$Q_r = Q_{r-1} + 2\sum_{l=p+1}^{r} d(l, r-1) + (r - p),$$

and the answer is $\sum_r Q_r$.

**Algorithm.** Keep the values $d(l, \cdot)$ in a structure that supports range add and range sum: a Fenwick tree pair or a lazy segment tree. For each $r$: look up $p$, query $s = \sum_{l=p+1}^{r} d(l)$, update $Q \mathrel{+}= 2s + (r - p)$, add $1$ on $[p+1, r]$, and add $Q$ to the answer (all modulo $10^9+7$).

**Correctness.** The update rule follows from the observation, since each left endpoint in $(p, r]$ sees $nums_r$ for the first time, and the others have already seen that value. Summing $Q_r$ over $r$ counts every subarray exactly once, by its right endpoint.

**Complexity.** $O(n \log n)$ time, $O(n)$ memory. The raw sums $\sum d$ fit in 64 bits (at most $n^2 = 10^{10}$); reduce modulo $10^9+7$ only when combining.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
const ll MOD = 1e9 + 7;

// Fenwick tree with range add and range sum (two BITs).
struct RangeBIT {
    int n; vector<ll> b1, b2;
    RangeBIT(int n) : n(n), b1(n + 1, 0), b2(n + 1, 0) {}
    void upd(vector<ll>& b, int i, ll v) { for (; i <= n; i += i & -i) b[i] += v; }
    void rangeAdd(int l, int r, ll v) {  // 1-based, inclusive
        upd(b1, l, v); upd(b1, r + 1, -v);
        upd(b2, l, v * (l - 1)); upd(b2, r + 1, -v * r);
    }
    ll prefix(int i) {
        ll s1 = 0, s2 = 0;
        for (int j = i; j > 0; j -= j & -j) { s1 += b1[j]; s2 += b2[j]; }
        return s1 * i - s2;
    }
    ll rangeSum(int l, int r) { return prefix(r) - prefix(l - 1); }
};

int sumCounts(const vector<int>& nums) {
    int n = nums.size();
    RangeBIT bit(n);              // position l holds d(l, r) = distinct count of nums[l..r]
    unordered_map<int, int> last; // value -> last index (1-based)
    ll squares = 0, ans = 0;      // squares = sum over l <= r of d(l, r)^2  (mod p)
    for (int r = 1; r <= n; r++) {
        int p = last.count(nums[r - 1]) ? last[nums[r - 1]] : 0;
        last[nums[r - 1]] = r;
        // d(l, r) = d(l, r-1) + 1 exactly for l in (p, r]; (d+1)^2 - d^2 = 2d + 1.
        ll s = bit.rangeSum(p + 1, r) % MOD;
        squares = (squares + 2 * s + (r - p)) % MOD;
        bit.rangeAdd(p + 1, r, 1);
        ans = (ans + squares) % MOD;
    }
    return ans;
}

int main() {
    int n; scanf("%d", &n);
    vector<int> a(n);
    for (auto& x : a) scanf("%d", &x);
    printf("%d\n", sumCounts(a));
}
```

=== PROBLEM ===
id: lc-2945-find-maximum-non-decreasing-array-length
type: cs
difficulty: 8
category: competitive
title: Longest Non-Decreasing Array After Merging Subarrays
source: LeetCode 2945
url: https://leetcode.com/problems/find-maximum-non-decreasing-array-length/
tags: dynamic programming, monotonic queue, greedy, prefix sums
time: 1.5 hr
--- statement ---
You are given an array $nums$ of positive integers. In one operation you may choose a subarray and replace it by a single element equal to its sum. After any number of operations the array must be non-decreasing. Find the maximum possible length of the final array.

Equivalently: split $nums$ into the largest number of contiguous parts whose sums form a non-decreasing sequence.

LeetCode asks for a function `findMaximumLength(nums)`; here it is restated with standard input and output.

**Input.** The first line contains $n$. The second line contains $nums_1, \dots, nums_n$.

**Output.** The maximum length.

**Constraints.** $1 \le n \le 10^5$; $1 \le nums_i \le 10^5$.

**Example.**

```text
Input:
7
3 1 2 5 1 1 4
Output:
4
```

One optimal split is $[3], [1, 2], [5], [1, 1, 4]$ with sums $3, 3, 5, 6$.
--- hint ---
Let $s$ be the prefix sums. For a prefix of length $i$, record both the best number of parts $dp_i$ and the smallest possible last part $last_i$. Part $(j, i]$ may follow a split of the prefix $j$ when $s_i - s_j \ge last_j$, that is, $s_i \ge s_j + last_j$.
--- hint ---
Show that $dp$ is non-decreasing in $i$, and that among the usable $j$ the largest one is best for both $dp_i$ and $last_i$.
--- hint ---
The condition $s_i \ge s_j + last_j$ has a threshold that only grows with $i$. Keep candidates $j$ in a deque with increasing keys $s_j + last_j$.
--- solution ---
**Key observations.** Let $s_i$ be prefix sums, and for each prefix length $i$ define $dp_i$ (the maximum number of parts) and $last_i$ (the minimum possible last part among splits with $dp_i$ parts). Transition from $j$ to $i$ is allowed when $s_i - s_j \ge last_j$.

1. $dp$ is non-decreasing: merging element $i+1$ into the last part of an optimal split of prefix $i$ keeps the sequence non-decreasing.
2. Claim, by induction on $i$: some split of prefix $i$ has both the maximum number of parts $dp_i$ and the smallest final part among *all* valid splits of prefix $i$; call that final part $last_i$. Given the claim for all $j < i$, a part $(j, i]$ can follow some valid split of prefix $j$ exactly when $s_i - s_j \ge last_j$. Let $j^*$ be the largest such $j$. It minimizes the final part $s_i - s_j$, and by observation 1 it also maximizes $dp_j + 1$. Appending $(j^*, i]$ to the split given by the claim for $j^*$ achieves both, so $dp_i = dp_{j^*} + 1$ and $last_i = s_i - s_{j^*}$.

**Algorithm.** Process $i = 1..n$ with a deque of candidate indices whose keys $s_j + last_j$ are increasing. Pop from the front while the front key is at most $s_i$, remembering the last popped index as $j^*$ (popped indices stay usable for all later $i$ since $s$ increases). Set $dp_i$, $last_i$. Before pushing $i$, pop from the back every candidate whose key is at least $s_i + last_i$: index $i$ is larger and usable no later than them.

**Correctness.** By observation 2, each $i$ needs only the largest usable index. An index removed from the back is dominated by a larger index with a smaller or equal key, so it is never the largest usable one. Indices removed from the front are usable now and forever, and the deque is ordered by index, so the last one removed is the largest usable index.

**Complexity.** $O(n)$ time and memory.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

int findMaximumLength(const vector<int>& nums) {
    int n = nums.size();
    vector<ll> s(n + 1, 0), last(n + 1, 0);  // s = prefix sums; last[i] = smallest possible final part
    vector<int> dp(n + 1, 0);                // dp[i] = most parts for the prefix of length i
    for (int i = 0; i < n; i++) s[i + 1] = s[i] + nums[i];
    // j is usable for i when s[i] >= s[j] + last[j]. Keep candidates j in a deque with
    // increasing key s[j] + last[j]; the best usable j is the largest one.
    deque<int> dq = {0};
    int bestJ = 0;
    for (int i = 1; i <= n; i++) {
        while (!dq.empty() && s[dq.front()] + last[dq.front()] <= s[i]) { bestJ = dq.front(); dq.pop_front(); }
        dp[i] = dp[bestJ] + 1;
        last[i] = s[i] - s[bestJ];
        ll key = s[i] + last[i];
        while (!dq.empty() && s[dq.back()] + last[dq.back()] >= key) dq.pop_back();
        dq.push_back(i);
    }
    return dp[n];
}

int main() {
    int n; scanf("%d", &n);
    vector<int> a(n);
    for (auto& x : a) scanf("%d", &x);
    printf("%d\n", findMaximumLength(a));
}
```

=== PROBLEM ===
id: ch-polygon-kernel-area
type: cs
difficulty: 8
category: competitive
title: Area of the Kernel of a Simple Polygon
source: Original
tags: geometry, half-plane intersection, exact arithmetic
time: 2 hr
--- statement ---
A simple polygon $P$ is given by its $n$ vertices in counterclockwise order. Its *kernel* is the set of points $p \in P$ such that for every point $q \in P$ the whole segment $pq$ lies in $P$; these are the places where a single guard sees the entire polygon. Compute the area of the kernel. Print $0$ if the kernel is empty or has zero area.

**Input.** The first line contains $n$. Each of the next $n$ lines contains the integer coordinates $x_i\ y_i$ of a vertex, in counterclockwise order.

**Output.** The area of the kernel. An absolute or relative error of at most $10^{-6}$ is accepted.

**Constraints.** $3 \le n \le 10^5$; $|x_i|, |y_i| \le 10^6$; the polygon is simple (edges meet only at shared endpoints of consecutive edges), the vertices are distinct, and no three consecutive vertices are collinear.

**Example.**

```text
Input:
5
0 0
4 2
8 0
7 5
1 6
Output:
17.185314685
```

The vertex $(4, 2)$ is reflex, so the kernel is the part of the polygon above both lines through it; its area is $\tfrac{4915}{286}$.
--- hint ---
Let $e$ be an edge and $H_e$ the closed half-plane on the inner side (the left side, for a counterclockwise polygon) of the line through $e$. Show that a point of the kernel lies in every $H_e$.
--- hint ---
The converse also holds: the kernel is exactly $\bigcap_e H_e$ (a point outside $P$ cannot lie in all $H_e$ either). So the task is a half-plane intersection of $n$ half-planes.
--- hint ---
Sort the half-planes by the angle of their direction and sweep with a deque: before adding a half-plane, drop lines from both ends whose corner point lies strictly outside it. Add a large bounding box, and handle parallel lines explicitly. With integer input, every predicate can be evaluated exactly in 128-bit arithmetic.
--- solution ---
**Key observations.** Let $H_e$ be the closed half-plane to the left of edge $e$ (directed counterclockwise). Then $\text{kernel}(P) = \bigcap_e H_e$.

- *Kernel $\subseteq \bigcap H_e$.* Suppose $p$ is in the kernel but strictly to the right of the line of edge $e$. Take $q$ in the relative interior of $e$. Every point of segment $pq$ other than $q$ is strictly on the outer side of that line, and near an interior point of an edge those points are outside $P$; so $pq \not\subseteq P$, a contradiction.
- *$\bigcap H_e \subseteq$ kernel.* Let $p \in \bigcap H_e$ and $q$ in the interior of $P$, in general position (no vertex on the line $pq$); closedness handles the remaining $q$. If segment $pq$ contains a point outside $P$, then walking from that point to $q$ the segment enters $P$ by crossing some edge $e$ transversally from its outer side to its inner side. Then $p$, which comes earlier on the segment, is strictly on the outer side of the line of $e$, contradicting $p \in H_e$. Taking $q$ arbitrary, this also shows $p \in P$.

**Algorithm (sort-and-sweep half-plane intersection).**

1. Represent each half-plane by a point $a$ and a direction $d$; it allows $x$ with $d \times (x - a) \ge 0$. Add the four sides of a bounding box much larger than the input, so the region stays bounded during the sweep.
2. Sort by the angle of $d$ (exactly: split directions into two half-turns, then compare with the cross product).
3. Sweep with a deque. For each half-plane $h$: while the deque has at least two lines and the intersection point of the last two lies strictly outside $h$, pop the back; do the same at the front. If $h$ is parallel to the back line: if they point in opposite directions, the intersection is empty; if they point the same way, keep the more restrictive one. Then push $h$.
4. Finally, pop from the back while its corner is outside the front line, and from the front while its corner is outside the back line. If fewer than three lines remain, the area is $0$; otherwise the corners of consecutive lines form the kernel polygon, and its area is the shoelace formula.

**Exactness.** The intersection point of two lines through integer points is rational: $(X/W, Y/W)$ with $|W| \le 8 \cdot 10^{12}$ and $|X|, |Y| \lesssim 10^{20}$, and testing it against a half-plane needs products of about $10^{27}$, which fit in 128-bit integers. So all decisions (which line to pop, parallelism) are exact, and only the final area uses floating point (long double, computed relative to the first corner to limit cancellation).

**Correctness.** After sorting, the boundary of a bounded convex intersection visits the useful half-planes in angular order. The deque holds the boundary of the intersection of the half-planes processed so far; a line is removed only when its edge of the current region lies entirely outside the new half-plane, in which case that line no longer contributes to the boundary. The final two loops fix the wrap-around between the two ends of the deque. The bounding box contains $P \supseteq$ kernel, so it does not change the answer. Strictly-outside tests keep degenerate corners (where three lines meet), which only produce zero-length edges and do not change the area.

**Complexity.** $O(n \log n)$ for sorting and $O(n)$ amortized for the sweep.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
typedef __int128 LL;

struct P { ll x, y; };
P operator-(P a, P b) { return {a.x - b.x, a.y - b.y}; }
LL cross(P a, P b) { return (LL)a.x * b.y - (LL)a.y * b.x; }
struct HP { P a, d; };          // allowed side: cross(d, x - a) >= 0 (left of the directed line)
struct Q { LL X, Y, W; };       // rational point (X / W, Y / W), W > 0

int half(P d) { return d.y < 0 || (d.y == 0 && d.x < 0); }
bool angleLess(const HP& s, const HP& t) {
    if (half(s.d) != half(t.d)) return half(s.d) < half(t.d);
    return cross(s.d, t.d) > 0;
}
Q meet(const HP& s, const HP& t) {  // intersection of the two boundary lines (not parallel)
    LL W = cross(t.d, s.d), num = cross(t.d, t.a - s.a);
    Q q = {(LL)s.a.x * W + (LL)s.d.x * num, (LL)s.a.y * W + (LL)s.d.y * num, W};
    if (q.W < 0) { q.X = -q.X; q.Y = -q.Y; q.W = -q.W; }
    return q;
}
bool outside(const HP& h, const Q& q) {  // strictly on the forbidden side, exact
    return (LL)h.d.x * (q.Y - (LL)h.a.y * q.W) - (LL)h.d.y * (q.X - (LL)h.a.x * q.W) < 0;
}

long double kernelArea(vector<HP> hs) {
    const ll B = 3000000;  // bounding box keeps the intersection bounded during the sweep
    hs.push_back({{-B, -B}, {1, 0}}); hs.push_back({{B, -B}, {0, 1}});
    hs.push_back({{B, B}, {-1, 0}});  hs.push_back({{-B, B}, {0, -1}});
    sort(hs.begin(), hs.end(), angleLess);
    deque<HP> dq;
    for (const HP& h : hs) {
        while (dq.size() >= 2 && outside(h, meet(dq[dq.size() - 2], dq.back()))) dq.pop_back();
        while (dq.size() >= 2 && outside(h, meet(dq[0], dq[1]))) dq.pop_front();
        if (!dq.empty() && cross(h.d, dq.back().d) == 0) {
            if ((LL)h.d.x * dq.back().d.x + (LL)h.d.y * dq.back().d.y < 0) return 0;  // opposite: empty
            if (cross(h.d, dq.back().a - h.a) < 0) dq.pop_back();  // same direction: keep the tighter
            else continue;
        }
        dq.push_back(h);
    }
    while (dq.size() >= 3 && outside(dq[0], meet(dq[dq.size() - 2], dq.back()))) dq.pop_back();
    while (dq.size() >= 3 && outside(dq.back(), meet(dq[0], dq[1]))) dq.pop_front();
    if (dq.size() < 3) return 0;
    vector<pair<long double, long double>> pts;
    for (size_t i = 0; i < dq.size(); i++) {
        Q q = meet(dq[i], dq[(i + 1) % dq.size()]);
        pts.push_back({(long double)q.X / q.W, (long double)q.Y / q.W});
    }
    long double area = 0;  // shoelace, relative to the first vertex to limit cancellation
    for (size_t i = 1; i + 1 < pts.size(); i++)
        area += (pts[i].first - pts[0].first) * (pts[i + 1].second - pts[0].second)
              - (pts[i].second - pts[0].second) * (pts[i + 1].first - pts[0].first);
    return max((long double)0, area / 2);
}

int main() {
    int n;
    scanf("%d", &n);
    vector<P> v(n);
    for (auto& p : v) scanf("%lld %lld", &p.x, &p.y);
    vector<HP> hs;  // counterclockwise polygon: the interior is to the left of every edge
    for (int i = 0; i < n; i++) hs.push_back({v[i], v[(i + 1) % n] - v[i]});
    printf("%.9Lf\n", kernelArea(hs));
}
```
--- notes ---
Verification: the reference was compared with an exact (rational) clipping of a large box by all $n$ half-planes on about 1600 random simple polygons (more than 250 of them with empty or zero-area kernels), and on large star-shaped and convex inputs. Lee and Preparata (1979) compute the kernel in $O(n)$ by exploiting the polygon order; the sort-based sweep is simpler and fast enough. A general description of the sweep is in the cp-algorithms article on half-plane intersection.
