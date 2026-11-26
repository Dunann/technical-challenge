# Competitive programming, level 9

=== PROBLEM ===
id: cf-868f
type: cs
difficulty: 9
category: competitive
title: Split an Array Into $k$ Blocks With Fewest Equal Pairs
source: Codeforces 868F
url: https://codeforces.com/problemset/problem/868/F
tags: dynamic programming, divide and conquer optimization, two pointers
time: 3 hr
--- statement ---
You are given an array $a_1, \dots, a_n$. The cost of a contiguous block is the number of unordered pairs of distinct positions inside the block that hold equal values. Cut the array into exactly $k$ non-empty contiguous blocks (every element in exactly one block) so that the sum of the block costs is as small as possible.

**Input.** The first line contains $n$ and $k$. The second line contains $a_1, \dots, a_n$.

**Output.** One integer: the minimum possible total cost.

**Constraints.** $2 \le n \le 10^5$, $2 \le k \le \min(n, 20)$, $1 \le a_i \le n$.

**Example.**

```text
Input:
8 3
1 2 1 1 2 2 1 2
Output:
2
```

One optimal split is $[1, 2, 1]\,[1, 2, 2]\,[1, 2]$ with costs $1 + 1 + 0$.
--- hint ---
Write the direct DP $f_t(i) = \min_{j < i} \big(f_{t-1}(j) + w(j+1, i)\big)$, where $w(l, r)$ is the cost of the block $a_l..a_r$. It has $k$ layers of $O(n^2)$ transitions. What structure of $w$ could make the best $j$ move monotonically with $i$?
--- hint ---
$w$ satisfies the quadrangle inequality, so the optimal split point is non-decreasing in $i$ and each layer can be computed by divide and conquer. The remaining difficulty is that $w(l, r)$ cannot be tabulated for all pairs.
--- hint ---
Inside one layer, evaluate $w$ with a sliding window that keeps a count of each value, as in Mo's algorithm. Count how far the two window ends travel over a whole divide-and-conquer pass.
--- solution ---
**Key observations.**

- Let $f_t(i)$ be the minimum cost of splitting $a_1..a_i$ into $t$ blocks. Then $f_1(i) = w(1, i)$ and $f_t(i) = \min_{j < i} \big(f_{t-1}(j) + w(j+1, i)\big)$; the answer is $f_k(n)$.
- Quadrangle inequality: for $a \le b \le c \le d$, $w(a, d) + w(b, c) \ge w(a, c) + w(b, d)$. Indeed $w(a, d) - w(b, d)$ counts the equal pairs with at least one end in $[a, b-1]$ and both ends in $[a, d]$, while $w(a, c) - w(b, c)$ counts the same pairs restricted to $[a, c] \subseteq [a, d]$.
- With this inequality, if $\mathrm{opt}(i)$ is the smallest optimal $j$ for $i$, then $\mathrm{opt}(i) \le \mathrm{opt}(i+1)$ (exchange argument on two crossing choices; the same holds for the largest optimal $j$).
- $w$ can be maintained incrementally: adding an element $x$ to a window raises the cost by the number of copies of $x$ already present; removing one lowers it by the number of other copies.

**Algorithm.** For each layer $t = 2, \dots, k$ run `solve(lo, hi, optLo, optHi)`: take $\text{mid} = (lo + hi)/2$, scan $j$ from $optLo$ to $\min(\text{mid} - 1, optHi)$, evaluating $f_{t-1}(j) + w(j+1, \text{mid})$ with one global sliding window, record the best $j^*$, then recurse on $[lo, \text{mid}-1]$ with candidates $[optLo, j^*]$ and on $[\text{mid}+1, hi]$ with candidates $[j^*, optHi]$.

**Correctness.** By monotonicity, the optimal split point of every row in the left half lies in $[optLo, j^*]$ and of every row in the right half in $[j^*, optHi]$, so each row's scan contains an optimal $j$. The window always contains exactly $a_{j+1..\text{mid}}$, so the computed costs are exact.

**Complexity.** In one call the window moves $O\big((hi - lo) + (optHi - optLo)\big)$ steps, including the jump from the parent's last window; summing over one recursion level gives $O(n)$, so a layer costs $O(n \log n)$ and the whole algorithm $O(k\, n \log n)$ time and $O(n)$ memory.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

int n, k;
vector<int> a, cnt;
vector<ll> prv, cur;
int L = 0, R = -1;   // current window a[L..R]
ll cost = 0;         // number of equal pairs inside the window

// Move the window to [l, r]; amortized cheap because D&C queries are local.
ll windowCost(int l, int r) {
    while (R < r) cost += cnt[a[++R]]++;
    while (L > l) cost += cnt[a[--L]]++;
    while (R > r) cost -= --cnt[a[R--]];
    while (L < l) cost -= --cnt[a[L++]];
    return cost;
}

// cur[i] for i in [lo, hi]: best split of a[0..i] whose last segment is a[j+1..i],
// with the optimal j known to lie in [optLo, optHi].
void solve(int lo, int hi, int optLo, int optHi) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, best = -1;
    ll bestVal = LLONG_MAX;
    for (int j = optLo; j <= min(mid - 1, optHi); j++) {
        if (prv[j] == LLONG_MAX) continue;
        ll v = prv[j] + windowCost(j + 1, mid);
        if (v < bestVal) { bestVal = v; best = j; }
    }
    cur[mid] = bestVal;
    if (best < 0) best = optLo;
    solve(lo, mid - 1, optLo, best);
    solve(mid + 1, hi, best, optHi);
}

int main() {
    scanf("%d %d", &n, &k);
    a.resize(n); cnt.assign(n + 1, 0);
    for (auto &x : a) scanf("%d", &x);
    prv.assign(n, LLONG_MAX);
    for (int i = 0; i < n; i++) prv[i] = windowCost(0, i);   // one segment
    for (int t = 2; t <= k; t++) {
        cur.assign(n, LLONG_MAX);
        solve(0, n - 1, 0, n - 1);
        prv = cur;
    }
    printf("%lld\n", prv[n - 1]);
}
```
--- notes ---
The same "divide and conquer plus a Mo-style window" pattern solves any partition DP whose cost is a pair count or a distinct count (for example Codeforces 833B, The Bakery, with a segment tree instead).

=== PROBLEM ===
id: cf-932f
type: cs
difficulty: 9
category: competitive
title: Escape Through Leaf
source: Codeforces 932F
url: https://codeforces.com/problemset/problem/932/F
tags: dynamic programming, trees, li chao tree, convex hull trick, small to large
time: 3 hr
--- statement ---
A tree with $n$ nodes is rooted at node $1$, and node $i$ carries two integers $a_i$ and $b_i$. From a node $x$ you may jump to any node $y \ne x$ in the subtree of $x$; such a jump costs $a_x \cdot b_y$. A route is a sequence of one or more jumps, and its cost is the sum of the jump costs. For every node, find the minimum cost of a route from it to some leaf. A leaf's own answer is $0$. The root is never a leaf, even if it has only one neighbor.

**Input.** The first line contains $n$. The second line contains $a_1, \dots, a_n$, the third line $b_1, \dots, b_n$. Each of the next $n - 1$ lines contains an edge $u\ v$.

**Output.** $n$ integers: the answers for nodes $1, \dots, n$.

**Constraints.** $2 \le n \le 10^5$, $-10^5 \le a_i, b_i \le 10^5$.

**Example.**

```text
Input:
5
3 -2 4 1 5
2 -1 6 -3 4
1 2
1 3
2 4
2 5
Output:
-11 -8 0 0 0
```

Node $2$ jumps to leaf $5$ for $(-2) \cdot 4 = -8$. Node $1$ does best by jumping to node $2$ for $3 \cdot (-1) = -3$ and then following node $2$'s route, for a total of $-11$.
--- hint ---
Let $dp_v$ be the answer for $v$. Show that $dp_v = \min_{u} (a_v b_u + dp_u)$ over all proper descendants $u$ of $v$.
--- hint ---
For fixed $v$ this is a minimum of the lines $y = b_u x + dp_u$ evaluated at $x = a_v$. You need, for every node, the lower envelope of the lines of its whole subtree.
--- hint ---
Build the envelope of a subtree by merging the children's structures. A Li Chao tree over $x \in [-10^5, 10^5]$ supports merging two trees by re-inserting one tree's lines into the other; small-to-large merging of convex hulls also works.
--- solution ---
**Key observations.**

- The first jump of an optimal route from $v$ goes to some descendant $u$, and the rest of the route is an optimal route from $u$. Hence $dp_v = \min_{u \in \mathrm{sub}(v),\, u \ne v} (a_v b_u + dp_u)$ for non-leaves, and $dp_v = 0$ for leaves other than the root.
- Each processed node $u$ contributes the line $\ell_u(x) = b_u x + dp_u$, and $dp_v$ is the minimum of the lines in $v$'s subtree at $x = a_v$. All query points are integers in $[-10^5, 10^5]$, so a Li Chao tree over that range works.
- Two Li Chao trees over the same range merge by walking them together: insert the line stored at a node of the second tree into the first tree, then merge left children and right children recursively. Every line is stored in exactly one node, and each re-insertion only pushes a line deeper, so the total work over the whole tree is $O(n \log C)$ amortized (each line's depth only grows, and the depth is at most $\log C$).

**Algorithm.** Depth-first search. For node $v$: process all children, merge their Li Chao trees into one, set $dp_v = 0$ if $v$ is a non-root leaf, otherwise query the merged tree at $a_v$; finally insert $\ell_v$ and pass the tree to the parent.

**Correctness.** When $v$ is queried, its tree holds exactly the lines of its proper descendants, so the query returns the formula above. A Li Chao tree returns the minimum of its lines at any integer point of its range, and merging preserves the set of lines.

**Complexity.** $O(n \log C)$ amortized for all insertions and merges with $C = 2 \cdot 10^5 + 1$, plus $O(\log C)$ per query. Values reach about $10^{15}$ in absolute value, so use 64-bit integers.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
const int LO = -100000, HI = 100000;

struct Line { ll m, c; ll at(ll x) const { return m * x + c; } };
struct Node { Line ln; int l = 0, r = 0; };
vector<Node> T(1);   // node 0 = empty

// Li Chao tree over integer x in [lo, hi], keeping the minimum.
int insert(int t, Line ln, int lo = LO, int hi = HI) {
    if (!t) { T.push_back({ln}); return T.size() - 1; }
    int mid = lo + (hi - lo) / 2;
    bool leftBetter = ln.at(lo) < T[t].ln.at(lo);
    bool midBetter = ln.at(mid) < T[t].ln.at(mid);
    if (midBetter) swap(T[t].ln, ln);
    if (lo == hi) return t;
    if (leftBetter != midBetter) { int c = insert(T[t].l, ln, lo, mid); T[t].l = c; }
    else { int c = insert(T[t].r, ln, mid + 1, hi); T[t].r = c; }
    return t;
}
ll query(int t, ll x, int lo = LO, int hi = HI) {
    ll best = LLONG_MAX;
    while (t) {
        best = min(best, T[t].ln.at(x));
        int mid = lo + (hi - lo) / 2;
        if (x <= mid) { t = T[t].l; hi = mid; } else { t = T[t].r; lo = mid + 1; }
    }
    return best;
}
// Merge tree b into tree a: re-insert every line of b.
int merge(int a, int b, int lo = LO, int hi = HI) {
    if (!a || !b) return a ^ b;
    int mid = lo + (hi - lo) / 2;
    int bl = T[b].l, br = T[b].r;
    a = insert(a, T[b].ln, lo, hi);
    int L = merge(T[a].l, bl, lo, mid); T[a].l = L;
    int R = merge(T[a].r, br, mid + 1, hi); T[a].r = R;
    return a;
}

int n;
vector<ll> A, B, dp;
vector<vector<int>> adj;
vector<int> root;

void dfs(int v, int p) {
    root[v] = 0;
    bool leaf = true;
    for (int u : adj[v]) if (u != p) {
        leaf = false;
        dfs(u, v);
        root[v] = merge(root[v], root[u]);
    }
    dp[v] = (leaf && v != 1) ? 0 : query(root[v], A[v]);
    root[v] = insert(root[v], {B[v], dp[v]});
}

int main() {
    scanf("%d", &n);
    A.resize(n + 1); B.resize(n + 1); dp.resize(n + 1); adj.resize(n + 1); root.resize(n + 1);
    for (int i = 1; i <= n; i++) scanf("%lld", &A[i]);
    for (int i = 1; i <= n; i++) scanf("%lld", &B[i]);
    for (int i = 0; i < n - 1; i++) {
        int u, v; scanf("%d %d", &u, &v);
        adj[u].push_back(v); adj[v].push_back(u);
    }
    dfs(1, 0);
    for (int i = 1; i <= n; i++) printf("%lld ", dp[i]);
    printf("\n");
}
```

The recursion can be $10^5$ deep; Codeforces allows this, but locally you may need a larger stack (for example `-Wl,--stack=268435456` with MinGW).
--- notes ---
The editorial merges convex hulls small-to-large in $O(n \log^2 n)$. Li Chao tree merging is shorter and runs in $O(n \log C)$.

=== PROBLEM ===
id: cf-1149c
type: cs
difficulty: 9
category: competitive
title: Tree Generator: Diameters Under Bracket Swaps
source: Codeforces 1149C
url: https://codeforces.com/problemset/problem/1149/C
tags: segment tree, trees, bracket sequences, diameter
time: 3 hr
--- statement ---
A rooted tree with $n$ vertices can be encoded by a bracket sequence of length $2(n-1)$: walk around the tree from the root, going down each edge once and up once, and write `(` for every step down and `)` for every step up.

You are given the encoding of an $n$-vertex tree, followed by $q$ changes. Each change swaps two characters of the current string; it is guaranteed that the result is again the encoding of some rooted tree (and differs from the previous string). After reading the initial string and after every change, print the diameter (the largest number of edges on a simple path) of the tree that the current string encodes.

**Input.** The first line contains $n$ and $q$. The second line contains the string. Each of the next $q$ lines contains two positions $a_i, b_i$ (1-based) whose characters are swapped.

**Output.** $q + 1$ lines: the diameter for the initial string and after each change.

**Constraints.** $3 \le n \le 10^5$, $1 \le q \le 10^5$, $2 \le a_i, b_i \le 2n - 3$.

**Example.**

```text
Input:
5 3
(()(()))
2 3
4 7
2 3
Output:
3
4
2
3
```

The strings are `(()(()))`, `()((()))`, `()()()()` and `(())()()`. The second is a root with a leaf child and a path of length $3$ below its other child, giving diameter $4$; the third is a star with four leaves.
--- hint ---
Let $d_t$ be the depth after reading $t$ characters. Express the depth of the lowest common ancestor of the vertices visited at times $t_1 \le t_2$ in terms of $d$.
--- hint ---
The diameter equals $\max_{a \le b \le c} (d_a - 2 d_b + d_c)$. You need a structure that maintains this maximum when two characters change.
--- hint ---
Use a segment tree over the $\pm 1$ steps. Each node stores its total sum, the maximum and minimum prefix depth, the best $d_a - 2d_b$ with $a \le b$, the best $-2d_b + d_c$ with $b \le c$, and the best $d_a - 2d_b + d_c$, all relative to the start of the node's segment.
--- solution ---
**Key observations.**

- The walk is a depth-first traversal. If vertex $u$ is visited at time $t_u$ and $v$ at time $t_v \ge t_u$, the shallowest vertex visited in between is $\mathrm{lca}(u, v)$, so its depth is $\min_{t_u \le t \le t_v} d_t$. Hence
$$\mathrm{dist}(u, v) = \max_{t_u \le b \le t_v} \big(d_{t_u} - 2 d_b + d_{t_v}\big),$$
and the diameter is $\max_{a \le b \le c} (d_a - 2d_b + d_c)$ over all times.
- That maximum is decomposable. For a segment with steps summing to $s$, keep $mx, mn$ (max and min prefix depth), $lm = \max_{a \le b}(d_a - 2d_b)$, $mr = \max_{b \le c}(-2d_b + d_c)$ and $lmr = \max_{a \le b \le c}(d_a - 2d_b + d_c)$. When the right part is shifted by the left part's sum $s$:
$$\begin{aligned} lm &= \max(lm_L,\ lm_R - s,\ mx_L - 2(mn_R + s)),\\ mr &= \max(mr_L,\ mr_R - s,\ -2 mn_L + mx_R + s),\\ lmr &= \max(lmr_L,\ lmr_R,\ lm_L + mx_R + s,\ mx_L + mr_R - s). \end{aligned}$$
- A single step $\pm1$ gives $(s, mx, mn, lm, mr, lmr) = (\pm1, \pm1, \pm1, \mp1, \mp1, 0)$. Time $0$ (the root before the first step) need not be included: the root is visited again at the end, where the depth is also $0$.

**Algorithm.** Build a segment tree over the $2(n-1)$ steps with the combine rule above; print the root's $lmr$. For each swap, update the two leaves and print the root's $lmr$ again.

**Correctness.** The combine rule enumerates where the indices $a \le b \le c$ fall (all left, all right, or split between the halves in the two possible places), and the shift by $s$ converts relative depths to absolute ones; so the root stores the exact maximum. By the first observation this maximum is the diameter.

**Complexity.** $O(n)$ to build and $O(\log n)$ per swap, $O(n)$ memory.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

// Summary of a block of +1/-1 steps; depths are relative to the block start.
struct Info {
    int sum, mx, mn;   // total change, max and min depth reached
    int lm;            // max d[a] - 2 d[b] over a <= b
    int mr;            // max -2 d[b] + d[c] over b <= c
    int lmr;           // max d[a] - 2 d[b] + d[c] over a <= b <= c
};
Info leaf(int s) { return {s, s, s, -s, -s, 0}; }
Info combine(const Info &L, const Info &R) {
    int s = L.sum;   // every depth in R is shifted by s
    Info r;
    r.sum = L.sum + R.sum;
    r.mx = max(L.mx, R.mx + s);
    r.mn = min(L.mn, R.mn + s);
    r.lm = max({L.lm, R.lm - s, L.mx - 2 * (R.mn + s)});
    r.mr = max({L.mr, R.mr - s, -2 * L.mn + R.mx + s});
    r.lmr = max({L.lmr, R.lmr, L.lm + R.mx + s, L.mx + R.mr - s});
    return r;
}

int m;
vector<Info> seg;
string str;
void build(int x, int l, int r) {
    if (l == r) { seg[x] = leaf(str[l] == '(' ? 1 : -1); return; }
    int mid = (l + r) / 2;
    build(2 * x, l, mid); build(2 * x + 1, mid + 1, r);
    seg[x] = combine(seg[2 * x], seg[2 * x + 1]);
}
void update(int x, int l, int r, int pos) {
    if (l == r) { seg[x] = leaf(str[l] == '(' ? 1 : -1); return; }
    int mid = (l + r) / 2;
    if (pos <= mid) update(2 * x, l, mid, pos); else update(2 * x + 1, mid + 1, r, pos);
    seg[x] = combine(seg[2 * x], seg[2 * x + 1]);
}

int main() {
    int n, q;
    scanf("%d %d", &n, &q);
    char buf[200005];
    scanf("%s", buf);
    str = buf; m = str.size();
    seg.resize(4 * m);
    build(1, 0, m - 1);
    printf("%d\n", seg[1].lmr);
    while (q--) {
        int a, b; scanf("%d %d", &a, &b); a--; b--;
        swap(str[a], str[b]);
        update(1, 0, m - 1, a); update(1, 0, m - 1, b);
        printf("%d\n", seg[1].lmr);
    }
}
```

=== PROBLEM ===
id: cf-1073g
type: cs
difficulty: 9
category: competitive
title: Sums of LCPs Between Two Sets of Suffixes
source: Codeforces 1073G
url: https://codeforces.com/problemset/problem/1073/G
tags: strings, suffix array, sparse table, monotonic stack
time: 3 hr
--- statement ---
For strings $s$ and $t$ let $\mathrm{LCP}(s, t)$ be the length of their longest common prefix. You are given a string $s$ of length $n$ and $q$ queries. Each query consists of two sets of starting positions, $A = \{a_1 < \dots < a_k\}$ and $B = \{b_1 < \dots < b_l\}$. For each query compute
$$\sum_{i=1}^{k} \sum_{j=1}^{l} \mathrm{LCP}\big(s[a_i..n],\ s[b_j..n]\big).$$

**Input.** The first line contains $n$ and $q$; the second line contains $s$. Each query takes three lines: $k$ and $l$; then $a_1, \dots, a_k$; then $b_1, \dots, b_l$.

**Output.** One integer per query.

**Constraints.** $1 \le n, q \le 2 \cdot 10^5$; $s$ consists of lowercase letters; $1 \le k_i, l_i \le n$; positions are 1-based and strictly increasing within each set; $\sum k_i \le 2 \cdot 10^5$ and $\sum l_i \le 2 \cdot 10^5$.

**Example.**

```text
Input:
6 2
ababba
2 3
1 3
2 3 5
2 2
1 4
1 4
Output:
6
9
```

In the first query only $\mathrm{LCP}(\texttt{ababba}, \texttt{abba}) = 2$ and $\mathrm{LCP}(\texttt{abba}, \texttt{abba}) = 4$ are non-zero. In the second, $6 + 0 + 0 + 3 = 9$.
--- hint ---
With a suffix array and the LCP array, the LCP of two suffixes is a range minimum. Each query is then a problem about a short sorted list of positions in the suffix array.
--- hint ---
Merge the two sets by suffix rank into one list $x_1, x_2, \dots$, and let $h_i$ be the LCP of the adjacent suffixes $x_i, x_{i+1}$ (a range minimum). The LCP of $x_i$ and $x_j$ for $i < j$ is $\min(h_i, \dots, h_{j-1})$. A position that belongs to both sets appears twice; give that adjacent pair the value $n - p + 1$.
--- hint ---
Now you need the sum over pairs $i < j$ of different types of the minimum over $h_i..h_{j-1}$. Sweep $j$ left to right with one monotonic stack per type, each storing (value, multiplicity) and its running sum.
--- solution ---
**Key observations.**

- Build the suffix array, ranks, and the LCP array of adjacent suffixes (Kasai), plus a sparse table for range minimum. For distinct positions $p, p'$, $\mathrm{LCP}(p, p')$ is the minimum of the LCP array between their ranks; for $p = p'$ it is $n - p + 1$.
- For one query, sort all $k + l$ items (position, type) by rank. If $h_i$ is the LCP between consecutive items, then the LCP of items $i < j$ is $\min(h_i, \dots, h_{j-1})$, including the case of an equal position appearing in both sets, since its value $n - p + 1$ is at least every LCP involving that suffix.
- The answer is $\sum_{j} \sum_{i < j,\ \text{type}_i \ne \text{type}_j} \min(h_i, \dots, h_{j-1})$, an "all-pairs range minimum" sum.

**Algorithm.** For each query, sweep $j = 2, 3, \dots$ over the sorted items. Before handling $j$, push item $j-1$ onto the stack of its type with value $+\infty$ and multiplicity $1$; then in both stacks replace all entries with value $\ge h_{j-1}$ by one entry $(h_{j-1}, \text{total multiplicity})$, keeping each stack's running sum of value times multiplicity. Then every earlier item $i$ of type $t$ is represented with value $\min(h_i, \dots, h_{j-1})$, so add the running sum of the stack of the other type to the answer.

**Correctness.** By induction on $j$, each stack holds, for every earlier item of its type, the current minimum of the $h$ values from that item to $j - 1$, grouped into runs of equal value in increasing order; capping at the new $h_{j-1}$ is exactly what the minimum does. Summing over $j$ counts every ordered pair of different types once, which equals the double sum because LCP is symmetric.

**Complexity.** $O(n \log n)$ preprocessing; each query costs $O((k + l) \log(k + l))$ for sorting plus amortized $O(k + l)$ for the stacks. Answers reach about $8 \cdot 10^{15}$, so use 64-bit integers.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

int n, q, LOG;
string s;
vector<int> sa, rnk, lcp;          // lcp[i] = LCP(suffix sa[i], suffix sa[i+1])
vector<vector<int>> sp;            // sparse table over lcp

void buildSA() {
    sa.resize(n); rnk.resize(n); vector<int> tmp(n);
    for (int i = 0; i < n; i++) sa[i] = i, rnk[i] = s[i];
    for (int k = 1;; k <<= 1) {
        auto key = [&](int i) { return make_pair(rnk[i], i + k < n ? rnk[i + k] : -1); };
        sort(sa.begin(), sa.end(), [&](int a, int b) { return key(a) < key(b); });
        tmp[sa[0]] = 0;
        for (int i = 1; i < n; i++) tmp[sa[i]] = tmp[sa[i - 1]] + (key(sa[i - 1]) < key(sa[i]));
        rnk = tmp;
        if (rnk[sa[n - 1]] == n - 1) break;
    }
    lcp.assign(max(n - 1, 1), 0);
    for (int i = 0, h = 0; i < n; i++) {          // Kasai
        if (rnk[i] == n - 1) { h = 0; continue; }
        int j = sa[rnk[i] + 1];
        while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
        lcp[rnk[i]] = h;
        if (h) h--;
    }
    LOG = 1; while ((1 << LOG) < (int)lcp.size()) LOG++;
    sp.assign(LOG + 1, lcp);
    for (int j = 1; j <= LOG; j++)
        for (int i = 0; i + (1 << j) <= (int)lcp.size(); i++)
            sp[j][i] = min(sp[j - 1][i], sp[j - 1][i + (1 << (j - 1))]);
}
int lcpOfPositions(int a, int b) {                // a, b are 0-based start positions
    if (a == b) return n - a;
    int x = min(rnk[a], rnk[b]), y = max(rnk[a], rnk[b]) - 1;   // min of lcp[x..y]
    int j = 31 - __builtin_clz(y - x + 1);
    return min(sp[j][x], sp[j][y - (1 << j) + 1]);
}

int main() {
    scanf("%d %d", &n, &q);
    static char buf[200005]; scanf("%s", buf); s = buf;
    buildSA();
    while (q--) {
        int k, l; scanf("%d %d", &k, &l);
        vector<pair<int, int>> items;              // (rank, type) type 0 = A, 1 = B
        for (int i = 0; i < k + l; i++) {
            int p; scanf("%d", &p); p--;
            items.push_back({rnk[p], i < k ? 0 : 1});
        }
        sort(items.begin(), items.end());
        // stk[t] holds (value, count) for earlier items of type t, values increasing
        vector<pair<ll, ll>> stk[2]; ll sum[2] = {0, 0}; ll ans = 0;
        for (size_t j = 1; j < items.size(); j++) {
            int t = items[j - 1].second;
            stk[t].push_back({LLONG_MAX / 4, 1}); sum[t] += LLONG_MAX / 4;
            ll g = lcpOfPositions(sa[items[j - 1].first], sa[items[j].first]);
            for (int u = 0; u < 2; u++) {           // cap every stored value at g
                ll cnt = 0;
                while (!stk[u].empty() && stk[u].back().first >= g) {
                    cnt += stk[u].back().second;
                    sum[u] -= stk[u].back().first * stk[u].back().second;
                    stk[u].pop_back();
                }
                if (cnt) { stk[u].push_back({g, cnt}); sum[u] += g * cnt; }
            }
            ans += sum[1 - items[j].second];
        }
        printf("%lld\n", ans);
    }
}
```

The temporary value `LLONG_MAX / 4` is capped immediately after it is pushed, so it never reaches the answer.

=== PROBLEM ===
id: cf-1215f
type: cs
difficulty: 9
category: competitive
title: Radio Stations
source: Codeforces 1215F
url: https://codeforces.com/problemset/problem/1215/F
tags: 2-sat, graphs, strongly connected components, prefix encoding
time: 3 hr
--- statement ---
A city must pick a transmitter power $f$, an integer from $1$ to $M$, and a set of radio stations to sign contracts with. Station $i$ can be chosen only if $l_i \le f \le r_i$. There are $n$ complaints, each naming two stations $x, y$ and demanding that at least one of them is chosen. There are also $m$ interfering pairs $u, v$: the two stations of such a pair cannot both be chosen. Find any power $f$ and set of stations that satisfy every condition, or report that none exists.

**Input.** The first line contains $n$, $p$, $M$, $m$ (complaints, stations, maximum power, interfering pairs). Then $n$ lines with $x_i\ y_i$, then $p$ lines with $l_i\ r_i$, then $m$ lines with $u_i\ v_i$.

**Output.** Print `-1` if there is no solution. Otherwise print $k$ and $f$ on the first line and the indices of the $k$ chosen stations on the second line, in any order. Any valid answer is accepted.

**Constraints.** $2 \le n, p, M, m \le 4 \cdot 10^5$; $1 \le x_i < y_i \le p$; $1 \le l_i \le r_i \le M$; $1 \le u_i < v_i \le p$; complaints are pairwise distinct, and so are interfering pairs.

**Example.**

```text
Input:
3 4 5 2
1 2
2 3
3 4
1 2
3 5
2 3
4 5
2 3
1 4
Output:
2 2
1 3
```

Power $2$ with stations $1$ and $3$ works; power $4$ with stations $2$ and $4$ is another valid answer.
--- hint ---
Without the power, this is plain 2-SAT: one variable per station, a clause $(x \lor y)$ per complaint and $(\lnot u \lor \lnot v)$ per interfering pair. How can you express "$l_i \le f \le r_i$" with clauses of two literals?
--- hint ---
Do not use one variable per value of $f$ (an "exactly one" constraint is not 2-CNF). Use threshold variables instead.
--- hint ---
Let $T_j$ mean "$f \ge j$". Then $T_{j+1} \Rightarrow T_j$, $T_1$ is true, and choosing station $i$ implies $T_{l_i}$ and $\lnot T_{r_i + 1}$.
--- solution ---
**Key observations.**

- Variables: $S_i$ ("station $i$ is chosen") for $i = 1..p$ and $T_j$ ("$f \ge j$") for $j = 1..M$.
- Every value of $f$ corresponds to exactly one assignment of the $T_j$ that is monotone ($T_1 = \dots = T_f = $ true, the rest false), and monotonicity is enforced by the 2-clauses $T_{j+1} \Rightarrow T_j$ together with the unit clause $T_1$ (written as $T_1 \lor T_1$).
- "$S_i \Rightarrow l_i \le f \le r_i$" becomes $S_i \Rightarrow T_{l_i}$ and, if $r_i < M$, $S_i \Rightarrow \lnot T_{r_i+1}$.
- Complaints give $S_x \lor S_y$ and interferences give $\lnot S_u \lor \lnot S_v$.

**Algorithm.** Build the implication graph on $2(p + M)$ literals (each clause $a \lor b$ gives edges $\lnot a \to b$ and $\lnot b \to a$), compute strongly connected components with Tarjan's algorithm (iteratively, since the graph has up to $1.6 \cdot 10^6$ vertices), and report $-1$ if some variable is in the same component as its negation. Otherwise set each variable to true when its component comes earlier in Tarjan's completion order than its negation's component (that is, later in topological order). Output the stations with $S_i$ true and $f = \max\{j : T_j\}$.

**Correctness.** The clause set is satisfiable exactly when the original problem is solvable: a solution $(f, \text{set})$ gives a satisfying assignment by setting $T_j = [j \le f]$, and a satisfying assignment gives a monotone $T$ with $T_1$ true, hence a well-defined $f \ge 1$ that lies in $[l_i, r_i]$ for every chosen station. The SCC test and the assignment rule are the standard, correct 2-SAT procedure.

**Complexity.** $O(n + m + p + M)$ time and memory.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

// 2-SAT: variable v has literals 2v (true) and 2v+1 (false).
int N;
vector<vector<int>> g;
void implies(int a, int b) { g[a].push_back(b); g[b ^ 1].push_back(a ^ 1); }
void clause(int a, int b) { implies(a ^ 1, b); }      // a OR b

vector<int> comp;
void tarjan() {                                        // iterative Tarjan SCC
    int V = 2 * N, timer = 0, ncomp = 0;
    vector<int> low(V), num(V, -1), it(V, 0), stk, call;
    vector<bool> on(V, false);
    comp.assign(V, -1);
    for (int s = 0; s < V; s++) {
        if (num[s] != -1) continue;
        call.push_back(s);
        while (!call.empty()) {
            int v = call.back();
            if (it[v] == 0 && num[v] == -1) { num[v] = low[v] = timer++; stk.push_back(v); on[v] = true; }
            if (it[v] < (int)g[v].size()) {
                int u = g[v][it[v]++];
                if (num[u] == -1) call.push_back(u);
                else if (on[u]) low[v] = min(low[v], num[u]);
                continue;
            }
            call.pop_back();
            if (!call.empty()) low[call.back()] = min(low[call.back()], low[v]);
            if (low[v] == num[v]) {
                while (true) {
                    int w = stk.back(); stk.pop_back(); on[w] = false; comp[w] = ncomp;
                    if (w == v) break;
                }
                ncomp++;
            }
        }
    }
}

int main() {
    int n, p, M, m;
    scanf("%d %d %d %d", &n, &p, &M, &m);
    // variables 0..p-1: station i chosen; p+j-1 (j = 1..M): "f >= j"
    N = p + M; g.assign(2 * N, {});
    auto st = [&](int i) { return 2 * (i - 1); };
    auto ge = [&](int j) { return 2 * (p + j - 1); };
    for (int i = 0; i < n; i++) { int x, y; scanf("%d %d", &x, &y); clause(st(x), st(y)); }
    for (int i = 1; i <= p; i++) {
        int l, r; scanf("%d %d", &l, &r);
        implies(st(i), ge(l));                               // chosen -> f >= l
        if (r < M) implies(st(i), ge(r + 1) ^ 1);            // chosen -> not (f >= r+1)
    }
    for (int i = 0; i < m; i++) { int u, v; scanf("%d %d", &u, &v); clause(st(u) ^ 1, st(v) ^ 1); }
    for (int j = 1; j < M; j++) implies(ge(j + 1), ge(j));   // f >= j+1 -> f >= j
    clause(ge(1), ge(1));                                    // f >= 1
    tarjan();
    vector<int> chosen; int f = 0;
    for (int v = 0; v < N; v++) {
        if (comp[2 * v] == comp[2 * v + 1]) { puts("-1"); return 0; }
        bool val = comp[2 * v] < comp[2 * v + 1];            // Tarjan numbers sinks first
        if (val && v < p) chosen.push_back(v + 1);
        if (val && v >= p) f = max(f, v - p + 1);
    }
    printf("%d %d\n", (int)chosen.size(), f);
    for (int x : chosen) printf("%d ", x);
    printf("\n");
}
```
--- notes ---
The threshold ("prefix") encoding of an integer variable is the general tool for putting range constraints into 2-SAT; it also handles constraints such as "if station $i$ is chosen then $f \ne c$" only when they are monotone in $f$.

=== PROBLEM ===
id: cf-1097f
type: cs
difficulty: 9
category: competitive
title: Multisets Under Union and GCD Product, Modulo 2
source: Codeforces 1097F
url: https://codeforces.com/problemset/problem/1097/F
tags: number theory, mobius inversion, bitsets
time: 3 hr
--- statement ---
There are $n$ multisets, numbered $1$ to $n$, all initially empty. Process $q$ events of four kinds:

- `1 x v`: multiset $x$ becomes $\{v\}$.
- `2 x y z`: multiset $x$ becomes the union (with multiplicities) of multisets $y$ and $z$.
- `3 x y z`: multiset $x$ becomes the "gcd product" of $y$ and $z$, the multiset $\{\gcd(a, b) : a \in y,\ b \in z\}$ taken over all pairs with multiplicity.
- `4 x v`: report the number of copies of $v$ in multiset $x$, modulo $2$.

The indices $x, y, z$ need not be distinct; in events 2 and 3 the right-hand side is computed before the assignment.

**Input.** The first line contains $n$ and $q$; each of the next $q$ lines contains one event.

**Output.** A single string of $0$s and $1$s: the answers to the type-4 events in order.

**Constraints.** $1 \le n \le 10^5$, $1 \le q \le 10^6$, $1 \le x, y, z \le n$, $1 \le v \le 7000$; there is at least one type-4 event.

**Example.**

```text
Input:
3 9
1 1 6
1 2 4
2 3 1 2
3 1 3 3
4 1 2
4 1 6
4 3 4
2 1 1 3
4 1 4
Output:
0110
```

After the fourth event multiset $1$ is $\{6, 4\} \times \{6, 4\} = \{6, 2, 2, 4\}$, so $2$ occurs twice and $6$ once. Finally multiset $1$ becomes $\{6, 2, 2, 4, 6, 4\}$, with two copies of $4$.
--- hint ---
Products of gcds are awkward, but divisibility is not: how many elements of $A \times B$ are divisible by $d$?
--- hint ---
Represent a multiset $S$ by $g_S(d) = \#\{s \in S : d \mid s\} \bmod 2$ for $d = 1..7000$. Union becomes XOR and the gcd product becomes AND, so a bitset of 7000 bits per multiset handles events 1 to 3.
--- hint ---
To answer a query, recover the exact count of $v$ from the divisibility counts by Möbius inversion, and note what $\mu$ looks like modulo $2$.
--- solution ---
**Key observations.**

- For $d \ge 1$ let $g_S(d)$ be the number of elements of $S$ divisible by $d$. Then $g_{Y \cup Z} = g_Y + g_Z$, and since $d \mid \gcd(a, b)$ if and only if $d \mid a$ and $d \mid b$, $g_{Y \times Z} = g_Y \cdot g_Z$. Modulo $2$ these are XOR and AND of bitsets.
- The singleton $\{v\}$ has $g(d) = 1$ exactly for the divisors $d$ of $v$.
- Möbius inversion over multiples: the number of copies of $v$ in $S$ equals $\sum_{v \mid m} \mu(m / v)\, g_S(m)$. Modulo $2$, $\mu(k) \equiv 1$ when $k$ is squarefree and $0$ otherwise.

**Algorithm.** Precompute for every $v \le 7000$ two bitsets: $D_v$ with the divisors of $v$, and $I_v$ with the multiples $m \le 7000$ of $v$ such that $m / v$ is squarefree. Keep one bitset $F_x$ per multiset. Event 1 sets $F_x = D_v$, event 2 sets $F_x = F_y \oplus F_z$, event 3 sets $F_x = F_y \wedge F_z$, and event 4 outputs the parity of the popcount of $F_x \wedge I_v$.

**Correctness.** By the first observation $F_x$ always equals $g_{S_x} \bmod 2$ (all elements stay at most $7000$, since gcds never exceed their arguments). The query formula is Möbius inversion reduced modulo $2$.

**Complexity.** $O(V \log V)$ preprocessing with $V = 7000$, and $O(V / 64)$ word operations per event, about $10^6 \cdot 110$ in total. Memory is about $(n + 2V) \cdot V / 8 \approx 100$ MB, within the 256 MB limit.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
const int V = 7001;
typedef bitset<V> BS;

// A multiset S is stored as f[d] = (number of elements of S divisible by d) mod 2.
BS divisorsOf[V];   // f for the singleton {v}
BS inversion[V];    // inversion[v][m] = 1 iff v | m and m / v is squarefree (mu(m/v) is odd)

int main() {
    vector<bool> squarefree(V, true);
    for (int p = 2; p * p < V; p++)
        for (int m = p * p; m < V; m += p * p) squarefree[m] = false;
    for (int d = 1; d < V; d++)
        for (int m = d; m < V; m += d) {
            divisorsOf[m][d] = 1;
            if (squarefree[m / d]) inversion[d][m] = 1;
        }
    int n, q;
    scanf("%d %d", &n, &q);
    vector<BS> f(n + 1);
    string out;
    while (q--) {
        int type, x, y, z;
        scanf("%d %d %d", &type, &x, &y);
        if (type == 1) f[x] = divisorsOf[y];
        else if (type == 2) { scanf("%d", &z); f[x] = f[y] ^ f[z]; }
        else if (type == 3) { scanf("%d", &z); f[x] = f[y] & f[z]; }
        else out += char('0' + ((f[x] & inversion[y]).count() & 1));
    }
    puts(out.c_str());
}
```

=== PROBLEM ===
id: cf-840d
type: cs
difficulty: 9
category: competitive
title: Destiny: Smallest Frequent Value in a Range
source: Codeforces 840D
url: https://codeforces.com/problemset/problem/840/D
tags: persistent segment tree, data structures, range queries
time: 3 hr
--- statement ---
You are given an array $a_1, \dots, a_n$ and $q$ queries $(l, r, k)$. For each query, find the smallest value $x$ that occurs among $a_l, \dots, a_r$ strictly more than $\frac{r - l + 1}{k}$ times, or report $-1$ if there is none.

**Input.** The first line contains $n$ and $q$. The second line contains $a_1, \dots, a_n$. Each of the next $q$ lines contains $l$, $r$, $k$.

**Output.** One line per query with the answer.

**Constraints.** $1 \le n, q \le 3 \cdot 10^5$, $1 \le a_i \le n$, $1 \le l \le r \le n$, $2 \le k \le 5$.

**Example.**

```text
Input:
8 4
3 1 3 2 3 2 2 1
1 5 2
2 7 3
1 8 4
1 2 2
Output:
3
2
2
-1
```

In the third query the threshold is $8/4 = 2$; values $2$ and $3$ both occur $3$ times, and the smaller one is reported. In the last query no value occurs more than once in $a_1 a_2$.
--- hint ---
Build a segment tree over the value range $1..n$ that counts how many elements fall into each value interval, and make it persistent: version $i$ describes the prefix $a_1..a_i$. How do you get the counts for $a_l..a_r$?
--- hint ---
To find the smallest value whose count exceeds $T = (r-l+1)/k$, walk down from the root and enter a child only if its count is greater than $T$, trying the left child first.
--- hint ---
Bound the number of nodes visited: at one depth the value intervals are disjoint, so how many of them can hold more than $T$ elements?
--- solution ---
**Key observations.**

- A persistent segment tree over values stores, for each prefix $a_1..a_i$, the number of elements in every value interval of the tree. Each insertion copies one root-to-leaf path, so all $n$ versions take $O(n \log n)$ nodes. The count of a node's interval inside $a_l..a_r$ is the difference between the corresponding nodes of versions $r$ and $l - 1$.
- A value with count greater than $T$ lies in a leaf whose every ancestor also has count greater than $T$. So the depth-first search may prune any node with count at most $T$, and the first leaf reached in left-first order is the smallest answer.
- At a fixed depth the intervals are disjoint and their counts sum to at most $r - l + 1 = kT$, so fewer than $k$ nodes per depth have count greater than $T$. The search visits only those nodes and their children.

**Algorithm.** Build versions $0..n$ by inserting $a_i$ into version $i - 1$. For a query, run the pruned left-first search on the pair of roots $(r, l - 1)$ with the test $\text{count} \cdot k > r - l + 1$ (integer arithmetic), returning the first leaf found or $-1$.

**Correctness.** Pruning removes only subtrees in which no single value can exceed the threshold (a value's count is at most its ancestor's count). Among the remaining leaves, the left-first order finds the smallest one first.

**Complexity.** $O(n \log n)$ time and memory to build, $O(k \log n)$ per query. With $n = 3 \cdot 10^5$ this is about $6 \cdot 10^6$ nodes of three integers each, well within the 512 MB limit.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

// Persistent segment tree over values 1..n; version i counts values of a[1..i].
const int MAXNODES = 300000 * 21;
int L[MAXNODES], R[MAXNODES], cnt[MAXNODES], nodes = 1;   // node 0 = empty tree

int insert(int prev, int lo, int hi, int val) {
    int cur = nodes++;
    L[cur] = L[prev]; R[cur] = R[prev]; cnt[cur] = cnt[prev] + 1;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (val <= mid) L[cur] = insert(L[prev], lo, mid, val);
        else R[cur] = insert(R[prev], mid + 1, hi, val);
    }
    return cur;
}

// Smallest value in [lo, hi] whose count in (a version difference) times k exceeds len.
int query(int u, int v, int lo, int hi, int k, int len) {
    if ((long long)(cnt[u] - cnt[v]) * k <= len) return -1;   // nothing frequent enough here
    if (lo == hi) return lo;
    int mid = (lo + hi) / 2;
    int res = query(L[u], L[v], lo, mid, k, len);
    if (res != -1) return res;
    return query(R[u], R[v], mid + 1, hi, k, len);
}

int main() {
    int n, q;
    scanf("%d %d", &n, &q);
    vector<int> root(n + 1, 0);
    for (int i = 1; i <= n; i++) {
        int a; scanf("%d", &a);
        root[i] = insert(root[i - 1], 1, n, a);
    }
    while (q--) {
        int l, r, k; scanf("%d %d %d", &l, &r, &k);
        printf("%d\n", query(root[r], root[l - 1], 1, n, k, r - l + 1));
    }
}
```

=== PROBLEM ===
id: cf-1391e
type: cs
difficulty: 9
category: competitive
title: Pairs of Pairs: A Long Path or a Sparse Pairing
source: Codeforces 1391E
url: https://codeforces.com/problemset/problem/1391/E
tags: constructive algorithms, dfs tree, graphs
time: 3 hr
--- statement ---
You are given a connected simple undirected graph with $n$ vertices and $m$ edges. A pairing is a set of disjoint pairs of vertices (the two vertices of a pair need not be adjacent). A pairing is valid if, for every two of its pairs $\{a, b\}$ and $\{c, d\}$, the subgraph induced by $\{a, b, c, d\}$ has at most $2$ edges.

Find one of the following (one of them always exists):

- a simple path with at least $\lceil n/2 \rceil$ vertices, or
- a valid pairing that covers at least $\lceil n/2 \rceil$ vertices.

**Input.** The first line contains the number of test cases $t$. Each test starts with $n$ and $m$, followed by $m$ lines with an edge $u\ v$.

**Output.** For each test, either print `PATH`, then the number of vertices $k$, then the $k$ vertices in path order; or print `PAIRING`, then the number of pairs $k$, then $k$ lines with the two vertices of each pair. Any valid answer is accepted.

**Constraints.** $1 \le t \le 10^5$; $2 \le n \le 5 \cdot 10^5$; $1 \le m \le 10^6$; the graph is connected, without loops or multiple edges; $\sum n \le 5 \cdot 10^5$ and $\sum m \le 10^6$.

**Example.**

```text
Input:
2
4 4
1 2
2 3
3 4
4 1
7 6
1 2
1 3
1 4
1 5
2 6
3 7
Output:
PATH
4
4 3 2 1
PAIRING
3
2 3
4 5
6 7
```

In the second test, the pairs $\{2, 3\}$ and $\{6, 7\}$ induce the two edges $2$–$6$ and $3$–$7$; every other two pairs induce at most two edges as well.
--- hint ---
Run a depth-first search and look at the DFS tree. If it is deep, you already have the path.
--- hint ---
In a DFS tree of an undirected graph, every edge joins a vertex to one of its ancestors. Which vertices can never be adjacent to each other?
--- hint ---
If the depth is less than $\lceil n/2 \rceil$, pair up vertices of equal depth. Count how many stay unpaired, and check the "at most 2 edges" condition using the ancestor property.
--- solution ---
**Key observations.**

- In a DFS tree of an undirected graph, every graph edge connects an ancestor with a descendant. In particular, two different vertices at the same depth are never adjacent, and a vertex has exactly one ancestor at each smaller depth.
- If some vertex has depth at least $\lceil n/2 \rceil$ (counting the root as depth $1$), the tree path from it to the root is the required path.
- Otherwise there are at most $\lceil n/2 \rceil - 1$ depths. Pair vertices of equal depth arbitrarily; at most one vertex per depth stays unpaired, so at least $n - \lceil n/2 \rceil + 1 \ge \lceil n/2 \rceil$ vertices are paired.

**Algorithm.** Iterative DFS from vertex $1$, recording depth and parent. If the maximum depth is at least $\lceil n/2 \rceil$, print the path from the deepest vertex up to the root. Otherwise bucket the vertices by depth and pair them inside each bucket.

**Correctness.** Take pairs $\{a, b\}$ at depth $i$ and $\{c, d\}$ at depth $j$. If $i = j$, all four vertices share a depth and induce no edges. If $i < j$, the edges $ab$ and $cd$ cannot exist (same depth), and $a$, $b$ are not related as ancestor and descendant, so $c$ has at most one neighbor among them (its unique ancestor at depth $i$), and the same holds for $d$. So at most $2$ edges are induced.

**Complexity.** $O(n + m)$ per test.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    int t; scanf("%d", &t);
    while (t--) {
        int n, m; scanf("%d %d", &n, &m);
        vector<vector<int>> adj(n + 1);
        for (int i = 0; i < m; i++) {
            int u, v; scanf("%d %d", &u, &v);
            adj[u].push_back(v); adj[v].push_back(u);
        }
        // Iterative DFS from node 1; depth counts nodes on the root path (root has depth 1).
        vector<int> dep(n + 1, 0), par(n + 1, 0), it(n + 1, 0), stk = {1};
        dep[1] = 1;
        while (!stk.empty()) {
            int v = stk.back();
            if (it[v] < (int)adj[v].size()) {
                int u = adj[v][it[v]++];
                if (!dep[u]) { dep[u] = dep[v] + 1; par[u] = v; stk.push_back(u); }
            } else stk.pop_back();
        }
        int need = (n + 1) / 2;
        int deep = max_element(dep.begin(), dep.end()) - dep.begin();
        if (dep[deep] >= need) {                      // the tree path to the root is long enough
            printf("PATH\n%d\n", dep[deep]);
            for (int v = deep; v; v = par[v]) printf("%d ", v);
            printf("\n");
            continue;
        }
        vector<vector<int>> byDepth(n + 1);           // pair up nodes of equal depth
        for (int v = 1; v <= n; v++) byDepth[dep[v]].push_back(v);
        vector<pair<int, int>> pairs;
        for (auto &level : byDepth)
            for (size_t i = 0; i + 1 < level.size(); i += 2) pairs.push_back({level[i], level[i + 1]});
        printf("PAIRING\n%d\n", (int)pairs.size());
        for (auto [a, b] : pairs) printf("%d %d\n", a, b);
    }
}
```

The search must be a true depth-first search (a vertex is expanded as soon as it is discovered). A BFS tree does not have the ancestor property.

=== PROBLEM ===
id: ioi-2021-candies
type: cs
difficulty: 9
category: competitive
title: Distributing Candies
source: IOI 2021, Distributing Candies
url: https://oj.uz/problem/view/IOI21_candies
tags: segment tree, offline processing, sweep line
time: 4 hr
--- statement ---
There are $n$ boxes numbered $0$ to $n-1$; box $i$ holds at most $c_i$ candies and starts empty. On each of $q$ days an operation $(l, r, v)$ with $v \ne 0$ is applied to every box $k$ with $l \le k \le r$: if $v > 0$, the box's content $p$ becomes $\min(c_k, p + v)$; if $v < 0$, it becomes $\max(0, p + v)$. Report the content of every box after all $q$ days.

The original task asks for a function `distribute_candies(c, l, r, v)` called by a grader; here it is restated with the sample grader's input and output.

**Input.** Line 1: $n$. Line 2: $c_0, \dots, c_{n-1}$. Line 3: $q$. Then $q$ lines with $l_j\ r_j\ v_j$.

**Output.** One line with the final contents $s_0, \dots, s_{n-1}$.

**Constraints.** $1 \le n, q \le 200\,000$; $1 \le c_i \le 10^9$; $0 \le l_j \le r_j \le n - 1$; $-10^9 \le v_j \le 10^9$, $v_j \ne 0$.

**Example.**

```text
Input:
4
5 3 8 4
4
0 3 6
1 2 -4
0 1 3
2 3 -1
Output:
5 3 1 3
```

Box $2$ goes $0 \to 6 \to 2 \to 2 \to 1$, and box $3$ goes $0 \to 4 \to 4 \to 4 \to 3$.
--- hint ---
Swap the roles of boxes and days: sweep over the boxes from left to right, and maintain the operations that affect the current box (an operation becomes active at box $l_j$ and inactive after box $r_j$).
--- hint ---
For one box, let $P_t$ be the sum of the values of the box's operations among days $1..t$ ($P_0 = 0$). If the values $P_t, \dots, P_q$ span a range smaller than the capacity, the box can touch at most one wall after time $t$. Find the latest $t$ at which the suffix range reaches $c$.
--- hint ---
Keep $P$ in a segment tree over time with range add, max and min. Find that $t$ by walking down the tree from the right while accumulating the max and min of the part already passed.
--- solution ---
**Key observations.**

- Fix a box with capacity $c$ and let $P_t$ ($t = 0..q$) be the prefix sums of the values of the operations that cover it, with $P_0 = 0$ (a day whose operation does not cover the box contributes $0$). The box's history is determined by $P$ alone.
- If $\max(P_0..P_q) - \min(P_0..P_q) < c$, the box never becomes full (its content at time $s$ is $P_s - \min_{u \le s} P_u < c$), so the final content is $P_q - \min_t P_t$.
- Otherwise let $t$ be the largest index with $\max(P_t..P_q) - \min(P_t..P_q) \ge c$, and let $M, m$ be the max and min of $P_{t+1}, \dots, P_q$, whose range is less than $c$. Then $P_t$ lies outside $[m, M]$.
  - If $P_t < m$, then $M - P_t \ge c$: between time $t$ and the time of the maximum the content rises by at least $c$ net (hitting the empty wall only helps), so the box is full at or before that time; afterwards every drop from the running maximum is less than $c$, so it never empties again, and the final content is $c - (M - P_q)$.
  - If $P_t > M$, symmetrically the box is empty at or before the time of the minimum and never fills again, and the final content is $P_q - m$.
- An operation $(l, r, v)$ on day $j$ adds $v$ to $P_j, \dots, P_q$ exactly for the boxes $l..r$. So, sweeping over the boxes, each operation causes one suffix range-add when it starts and one opposite add when it ends.

**Algorithm.** Keep a segment tree over times $0..q$ with lazy range add and subtree max and min. For box $k = 0, 1, \dots$: apply the suffix adds of operations starting at $k$ and the reverse adds of operations that ended at $k - 1$, and keep $P_q$ as a running total. If the root's range is below $c_k$, output $P_q - \min$. Otherwise walk from the root: if the right child together with the already collected suffix has range at least $c_k$, go right; otherwise absorb the right child into the collected max and min and go left. The leaf reached is $t$; apply the two cases above.

**Correctness.** The case analysis gives the final content as a function of $P$. The walk finds the largest $t$ because the suffix range is non-increasing in $t$ and the descent always prefers the right part.

**Complexity.** $O((n + q) \log q)$ time and $O(n + q)$ memory. Prefix sums reach $2 \cdot 10^{14}$ in absolute value, so use 64-bit integers.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

// Segment tree over times 0..q holding P[t] = sum of the current box's operations 1..t.
int T;
vector<ll> mx, mn, lz;
void add(int x, int lo, int hi, int l, int r, ll v) {
    if (r < lo || hi < l) return;
    if (l <= lo && hi <= r) { mx[x] += v; mn[x] += v; lz[x] += v; return; }
    int mid = (lo + hi) / 2;
    add(2 * x, lo, mid, l, r, v); add(2 * x + 1, mid + 1, hi, l, r, v);
    mx[x] = max(mx[2 * x], mx[2 * x + 1]) + lz[x];
    mn[x] = min(mn[2 * x], mn[2 * x + 1]) + lz[x];
}

// last = P[q]. Returns the final content of a box with capacity c.
ll finalAmount(ll c, ll last) {
    if (mx[1] - mn[1] < c) return last - mn[1];   // never full; empty at the global minimum
    // Find the largest t with max(P[t..q]) - min(P[t..q]) >= c, walking right to left.
    int x = 1, lo = 0, hi = T - 1;
    ll acc = 0, curMax = LLONG_MIN, curMin = LLONG_MAX;   // max/min of P[t+1..q]
    while (lo < hi) {
        acc += lz[x];
        int mid = (lo + hi) / 2, R = 2 * x + 1;
        ll rMax = max(curMax, mx[R] + acc), rMin = min(curMin, mn[R] + acc);
        if (rMax - rMin >= c) { x = R; lo = mid + 1; }
        else { curMax = rMax; curMin = rMin; x = 2 * x; hi = mid; }
    }
    ll pt = mx[x] + acc;                          // P[t]
    if (pt < curMin) return c - (curMax - last);  // box is full at the later maximum
    return last - curMin;                         // box is empty at the later minimum
}

int main() {
    int n, q;
    scanf("%d", &n);
    vector<ll> c(n);
    for (auto &x : c) scanf("%lld", &x);
    scanf("%d", &q);
    vector<vector<pair<int, ll>>> events(n + 1);  // (time, delta) applied from box k on
    for (int j = 1; j <= q; j++) {
        int l, r; ll v; scanf("%d %d %lld", &l, &r, &v);
        events[l].push_back({j, v});
        events[r + 1].push_back({j, -v});
    }
    T = q + 1;
    mx.assign(4 * T, 0); mn.assign(4 * T, 0); lz.assign(4 * T, 0);
    ll last = 0;
    for (int k = 0; k < n; k++) {
        for (auto [j, v] : events[k]) { add(1, 0, T - 1, j, T - 1, v); last += v; }
        printf("%lld ", finalAmount(c[k], last));
    }
    printf("\n");
}
```
--- notes ---
The subtasks of the original are instructive: all operations covering every box (then all boxes share one $P$, and only the capacities differ) and all capacities equal.

=== PROBLEM ===
id: ioi-2018-werewolf
type: cs
difficulty: 9
category: competitive
title: Werewolf
source: IOI 2018, Werewolf
url: https://oj.uz/problem/view/IOI18_werewolf
tags: kruskal reconstruction tree, dsu, binary lifting, offline queries, fenwick tree
time: 4 hr
--- statement ---
A connected undirected graph has $N$ cities numbered $0$ to $N - 1$ and $M$ roads. A werewolf makes $Q$ trips; trip $i$ goes from city $S_i$ to city $E_i$ with thresholds $L_i \le R_i$. The trip starts in human form and must end in wolf form, and the werewolf transforms exactly once, while standing in some city. In human form it may only visit cities with index at least $L_i$; in wolf form only cities with index at most $R_i$. (So the transformation city lies in $[L_i, R_i]$.) The route may be arbitrarily long. For each trip, decide whether it is possible.

The original task asks for a function `check_validity` called by a grader; here it is restated with the sample grader's input and output.

**Input.** The first line contains $N$, $M$, $Q$. Each of the next $M$ lines contains a road $X_j\ Y_j$. Each of the next $Q$ lines contains $S_i\ E_i\ L_i\ R_i$.

**Output.** $Q$ lines, each $1$ if trip $i$ is possible and $0$ otherwise.

**Constraints.** $2 \le N \le 200\,000$; $N - 1 \le M \le 400\,000$; $1 \le Q \le 200\,000$; the graph is connected with no loops or multiple roads; $0 \le L_i \le S_i \le N - 1$; $0 \le E_i \le R_i \le N - 1$; $S_i \ne E_i$; $L_i \le R_i$.

**Example.**

```text
Input:
5 5 3
0 3
3 1
1 4
4 2
2 0
4 0 1 3
3 0 2 2
4 3 2 3
Output:
1
0
1
```

The roads form the cycle $0$–$3$–$1$–$4$–$2$–$0$. In the second trip the human can never leave city $3$ (both of its neighbors are below $2$), and city $3$ is above $R = 2$.
--- hint ---
Trip $i$ is possible exactly when the set of cities reachable from $S_i$ through cities $\ge L_i$ intersects the set of cities reachable from $E_i$ through cities $\le R_i$.
--- hint ---
Both sets are connected components of a "threshold" subgraph. Add cities to a union-find structure in decreasing order of index (for the human) and in increasing order (for the wolf), and record each merge as a tree edge. Every component you can ever ask about becomes a subtree.
--- hint ---
With an Euler tour of both trees, each city becomes a point $(\mathrm{tin}_H, \mathrm{tin}_W)$ and each query becomes "is there a point in a rectangle", which can be answered offline with a sweep and a Fenwick tree.
--- solution ---
**Key observations.**

- Human tree $H$: insert cities in the order $N - 1, N - 2, \dots, 0$; when city $v$ is inserted, for every neighbor $u > v$ make $v$ the parent of the current root of $u$'s component. Every component of the subgraph induced by cities $\ge L$ is the subtree of $H$ rooted at the highest ancestor with index $\ge L$ of any of its cities (indices decrease toward the root of $H$).
- Wolf tree $W$: the same with the order $0, 1, \dots, N-1$ and neighbors $u < v$; components of cities $\le R$ are subtrees of $W$.
- For trip $i$, climb from $S_i$ in $H$ (binary lifting) to the highest ancestor $a$ with index $\ge L_i$, and from $E_i$ in $W$ to the highest ancestor $b$ with index $\le R_i$. The trip is possible if and only if subtree$(a)$ in $H$ and subtree$(b)$ in $W$ share a city.
- In Euler-tour order each subtree is an interval, so the question is whether some city $x$ has $\mathrm{tin}_H(x)$ in the first interval and $\mathrm{tin}_W(x)$ in the second.

**Algorithm.** Build both trees with union-find; compute subtree sizes and Euler-tour indices (parents always come after children in the insertion order, so no explicit DFS is needed) and binary-lifting tables. For each query find $a$ and $b$ and create two sweep events, at $x = \mathrm{tin}_H(a) - 1$ (sign $-$) and at $x = \mathrm{tin}_H(a) + \mathrm{size}_H(a) - 1$ (sign $+$), each asking for the number of points with $\mathrm{tin}_W$ in $b$'s interval. Sweep $x$ upward, inserting the point of each city into a Fenwick tree over $\mathrm{tin}_W$ and answering events. A trip is possible exactly when its total is positive.

**Correctness.** If a valid route exists, the transformation city lies in both components, hence in both subtrees, giving a point in the rectangle. Conversely, a city $x$ in both components can be reached from $S_i$ in human form and can reach $E_i$ in wolf form, and $L_i \le x \le R_i$ holds automatically, so the werewolf can transform at $x$.

**Complexity.** $O((N + M)\, \alpha(N) + (N + Q) \log N)$ time and $O(N \log N)$ memory for the lifting tables.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
const int LOG = 18;
int N, M, Q;
vector<vector<int>> adj;

struct LineTree {               // reconstruction tree: the parent of a component is the vertex that merged it
    vector<int> par, tin, sz;
    vector<array<int, LOG>> up;
    // order: vertices in the order they are activated; a vertex connects to already-active neighbours.
    void build(const vector<int> &order, const vector<int> &pos) {
        par.assign(N, -1); vector<int> dsu(N); iota(dsu.begin(), dsu.end(), 0);
        function<int(int)> find = [&](int x) { while (dsu[x] != x) x = dsu[x] = dsu[dsu[x]]; return x; };
        for (int v : order)
            for (int u : adj[v]) if (pos[u] < pos[v]) {
                int r = find(u);
                if (r != v) { par[r] = v; dsu[r] = v; }
            }
        int root = order.back(); par[root] = root;
        sz.assign(N, 1); tin.assign(N, 0); vector<int> nxt(N);
        for (int i = 0; i < N; i++) if (order[i] != root) sz[par[order[i]]] += sz[order[i]];   // children first
        nxt[root] = 1;                                   // parents come later in `order`
        for (int i = N - 1; i >= 0; i--) {
            int x = order[i];
            if (x != root) { tin[x] = nxt[par[x]]; nxt[par[x]] += sz[x]; nxt[x] = tin[x] + 1; }
        }
        up.assign(N, {});
        for (int i = N - 1; i >= 0; i--) {
            int x = order[i]; up[x][0] = par[x];
            for (int k = 1; k < LOG; k++) up[x][k] = up[up[x][k - 1]][k - 1];
        }
    }
    // Highest ancestor of x whose activation position is <= limit (ancestors have larger positions).
    int climb(int x, int limit, const vector<int> &pos) {
        for (int k = LOG - 1; k >= 0; k--) if (pos[up[x][k]] <= limit) x = up[x][k];
        return x;
    }
};

int main() {
    scanf("%d %d %d", &N, &M, &Q);
    adj.assign(N, {});
    for (int j = 0; j < M; j++) { int x, y; scanf("%d %d", &x, &y); adj[x].push_back(y); adj[y].push_back(x); }
    vector<int> human(N), wolf(N), posH(N), posW(N);
    for (int i = 0; i < N; i++) { human[i] = N - 1 - i; wolf[i] = i; posH[N - 1 - i] = i; posW[i] = i; }
    LineTree H, W;
    H.build(human, posH);   // human form: cities >= L, activated from N-1 down
    W.build(wolf, posW);    // wolf form: cities <= R, activated from 0 up
    // Each city x is the point (H.tin[x], W.tin[x]); a query asks for a point in a rectangle.
    vector<array<int, 5>> ev;                           // (x, type, ylo, yhi, query*2+sign)
    for (int x = 0; x < N; x++) ev.push_back({H.tin[x], 0, W.tin[x], 0, 0});
    for (int i = 0; i < Q; i++) {
        int s, e, l, r; scanf("%d %d %d %d", &s, &e, &l, &r);
        int a = H.climb(s, posH[l], posH), b = W.climb(e, posW[r], posW);
        int ylo = W.tin[b], yhi = W.tin[b] + W.sz[b] - 1;
        ev.push_back({H.tin[a] - 1, 1, ylo, yhi, 2 * i});
        ev.push_back({H.tin[a] + H.sz[a] - 1, 1, ylo, yhi, 2 * i + 1});
    }
    sort(ev.begin(), ev.end());                         // points before queries at equal x
    vector<int> bit(N + 1, 0), cnt(Q, 0);
    auto sum = [&](int i) { int s = 0; for (i++; i > 0; i -= i & -i) s += bit[i]; return s; };
    for (auto &e : ev) {
        if (e[1] == 0) { for (int i = e[2] + 1; i <= N; i += i & -i) bit[i]++; continue; }
        int c = sum(e[3]) - sum(e[2] - 1);
        cnt[e[4] / 2] += (e[4] % 2 ? c : -c);
    }
    for (int i = 0; i < Q; i++) printf("%d\n", cnt[i] > 0 ? 1 : 0);
}
```
--- notes ---
The two trees are a vertex-weighted form of the Kruskal reconstruction tree. The same idea answers "which vertices can $v$ reach using only vertices (or edges) above a threshold" in $O(\log N)$ per query.

=== PROBLEM ===
id: icpc-wf-2017-money-for-nothing
type: cs
difficulty: 9
category: competitive
title: Money for Nothing
source: ICPC World Finals 2017, Problem D
url: https://open.kattis.com/problems/money
tags: divide and conquer, monotone matrix, monge, geometry
time: 3 hr
--- statement ---
You act as a middleman for widgets. There are $m$ producers: producer $i$ sells widgets at price $p_i$ each and can deliver one widget per day starting on day $d_i$. There are $n$ consumers: consumer $j$ pays $q_j$ per widget and wants one widget per day up to, but not including, day $e_j$. You sign a contract with exactly one producer $i$ and one consumer $j$. You then buy one widget per day from day $d_i$ to day $e_j - 1$ and resell it, earning
$$(q_j - p_i)\,(e_j - d_i).$$
A pair is profitable only if $q_j > p_i$ and $e_j > d_i$. Print the largest profit over all profitable pairs, or $0$ if no pair is profitable.

**Input.** The first line contains $m$ and $n$. Each of the next $m$ lines contains $p_i\ d_i$; each of the next $n$ lines contains $q_j\ e_j$.

**Output.** One integer, the maximum profit.

**Constraints.** $1 \le m, n \le 500\,000$; $1 \le p_i, d_i, q_j, e_j \le 10^9$.

**Example.**

```text
Input:
3 3
4 1
2 5
6 0
9 4
7 8
5 10
Output:
21
```

The best pair is the producer $(4, 1)$ with the consumer $(7, 8)$: a margin of $3$ per widget for $7$ days.
--- hint ---
Think of producers as lower-left corners $(d_i, p_i)$ and consumers as upper-right corners $(e_j, q_j)$; the profit is the area of the rectangle they span. Which corners can never be part of an optimal pair?
--- hint ---
After discarding dominated corners, the producers form a staircase with $d$ increasing and $p$ decreasing, and the consumers form one with $e$ increasing and $q$ decreasing. Compare $A(i_1, j_1) + A(i_2, j_2)$ with $A(i_1, j_2) + A(i_2, j_1)$ for $i_1 < i_2$ and $j_1 < j_2$.
--- hint ---
The best consumer index is non-decreasing in the producer index, which allows divide and conquer over producers. Be careful with pairs where both $q_j - p_i$ and $e_j - d_i$ are negative: their product is positive, but they are not allowed.
--- solution ---
**Key observations.**

- A producer $i$ is useless if another producer has $d \le d_i$ and $p \le p_i$; a consumer $j$ is useless if another has $e \ge e_j$ and $q \ge q_j$. After pruning, sorting producers by $d$ gives $d$ strictly increasing and $p$ strictly decreasing; sorting consumers by $e$ gives $e$ increasing and $q$ decreasing.
- For $A(i, j) = (q_j - p_i)(e_j - d_i)$ and $i_1 < i_2$, $j_1 < j_2$:
$$A(i_1, j_1) + A(i_2, j_2) - A(i_1, j_2) - A(i_2, j_1) = (q_{j_1} - q_{j_2})(d_{i_2} - d_{i_1}) + (p_{i_1} - p_{i_2})(e_{j_2} - e_{j_1}) > 0.$$
  Hence, among consumers valid for both rows, if row $i_1$ prefers $j_2$ to $j_1$, so does row $i_2$.
- The valid consumers of producer $i$ (those with $q_j > p_i$ and $e_j > d_i$) form an interval $[a_i, b_i)$ of the consumer staircase, and both ends are non-decreasing in $i$. Combining this with the inequality, the rightmost best valid consumer $\mathrm{opt}(i)$ is non-decreasing over the producers whose interval is non-empty.
- A producer with an empty interval has $b_i \le a_i$. Rows before it need consumers before $b_i$ and rows after it need consumers from $a_i$ on, so giving it the split point $a_i$ (clamped to the current candidate range) loses nothing.

**Algorithm.** Prune and sort both sets. Run `solve(lo, hi, optLo, optHi)` over producers: for the middle producer, scan consumers in $[optLo, optHi]$, skip invalid pairs, and keep the rightmost best value. If no valid consumer is found, use $a_{\text{mid}}$ (the first consumer with $e > d_{\text{mid}}$, by binary search) clamped to $[optLo, optHi]$ as the split. Recurse on the left with $[optLo, \text{split}]$ and on the right with $[\text{split}, optHi]$. The answer is the best value seen, or $0$.

**Correctness.** Dominated corners are never needed, since replacing one by its dominator does not decrease the area of a valid pair or invalidate it. The exchange argument proves the monotonicity of $\mathrm{opt}$ among rows with non-empty intervals, and the interval monotonicity justifies the split chosen for empty rows, so by induction every row's candidate range contains its optimal consumer. Using the raw product without the validity test is a classic bug: a pair with both differences negative would be counted.

**Complexity.** $O((m + n) \log (m + n))$ for sorting and the recursion. Profits reach $10^{18}$, which fits in a signed 64-bit integer.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

vector<ll> P, D, Q, E;   // pruned producers (D up, P down) and consumers (E up, Q down)
ll best = 0;

// Rows lo..hi (producers); the best consumer of each row lies in [optLo, optHi].
void solve(int lo, int hi, int optLo, int optHi) {
    if (lo > hi) return;
    int mid = (lo + hi) / 2, arg = -1;
    ll val = 0;
    for (int j = optLo; j <= optHi; j++) {
        if (Q[j] <= P[mid] || E[j] <= D[mid]) continue;      // no profitable deal
        ll v = (Q[j] - P[mid]) * (E[j] - D[mid]);
        if (arg == -1 || v >= val) { val = v; arg = j; }      // rightmost maximum
    }
    if (arg == -1) {   // no valid consumer: split at the first consumer ending after D[mid]
        arg = upper_bound(E.begin(), E.end(), D[mid]) - E.begin();
        arg = min(max(arg, optLo), optHi);
    } else best = max(best, val);
    solve(lo, mid - 1, optLo, arg);
    solve(mid + 1, hi, arg, optHi);
}

int main() {
    int m, n;
    scanf("%d %d", &m, &n);
    vector<pair<ll, ll>> prod(m), cons(n);
    for (auto &[d, p] : prod) scanf("%lld %lld", &p, &d);
    for (auto &[e, q] : cons) scanf("%lld %lld", &q, &e);
    // A producer is useless if another one starts no later and sells no dearer.
    sort(prod.begin(), prod.end());
    for (auto [d, p] : prod) if (P.empty() || p < P.back()) { D.push_back(d); P.push_back(p); }
    // A consumer is useless if another one ends no earlier and pays no less.
    sort(cons.rbegin(), cons.rend());
    for (auto [e, q] : cons) if (Q.empty() || q > Q.back()) { E.push_back(e); Q.push_back(q); }
    reverse(E.begin(), E.end()); reverse(Q.begin(), Q.end());
    solve(0, (int)P.size() - 1, 0, (int)Q.size() - 1);
    printf("%lld\n", best);
}
```
--- notes ---
Solution sketches by Per Austrin and Jakub Onufry Wojtaszczyk: https://icpc.global/worldfinals/problems/2017-ICPC-World-Finals/finals2017solutions.pdf. They also describe a geometric alternative: the set of producers for which a fixed consumer beats another is a half-plane, so the regions where each consumer is best form a convex subdivision that a sweep can process.

=== PROBLEM ===
id: atcoder-agc010-f
type: cs
difficulty: 9
category: competitive
title: Tree Game
source: AtCoder Grand Contest 010, Problem F
url: https://atcoder.jp/contests/agc010/tasks/agc010_f
tags: game theory, trees, dfs
time: 3 hr
--- statement ---
A tree has $N$ vertices, and vertex $i$ holds $A_i$ stones. Takahashi first puts a piece on a vertex of his choice. Then Takahashi and Aoki take turns, Takahashi first. On a turn, the player removes one stone from the vertex where the piece stands and then moves the piece to an adjacent vertex. A player who cannot remove a stone, because the piece's vertex is empty, loses. Find every starting vertex from which Takahashi wins when both play optimally.

**Input.** The first line contains $N$, the second line $A_1, \dots, A_N$, and each of the next $N - 1$ lines an edge $a_i\ b_i$.

**Output.** The winning starting vertices in increasing order, separated by spaces, on one line (an empty line if there are none).

**Constraints.** $2 \le N \le 3000$, $0 \le A_i \le 10^9$; the edges form a tree.

**Example.**

```text
Input:
5
2 3 1 3 0
1 2
2 3
2 4
4 5
Output:
2 4
```

From vertex $4$, Takahashi moves the piece to the empty vertex $5$ and Aoki loses at once. From vertex $2$ he moves to the leaf $1$; Aoki must keep coming back to vertex $2$, and Takahashi keeps returning to vertex $1$, which runs out of stones first because $A_1 < A_2$.
--- hint ---
Try a single edge $u$–$v$ with the piece on $u$. Who wins, depending on $A_u$ and $A_v$?
--- hint ---
Moving the piece onto a neighbor that has at least as many stones as the current vertex never helps: the opponent can answer by moving straight back, again and again.
--- hint ---
Root the tree at the start vertex. Guess and prove: the player to move at $v$ wins if and only if some child $u$ with $A_u < A_v$ is a losing vertex for the player who moves there (playing inside $u$'s subtree).
--- solution ---
**Key observations.**

- On a single edge with the piece on $u$, the players alternate between the two vertices: the mover always takes stones from $u$ and the opponent from $v$. So the mover wins exactly when $A_u > A_v$.
- Generalization: root the tree at the start vertex and define, bottom-up, that $v$ is winning (for the player about to move at $v$) if and only if it has a child $u$ with $A_u < A_v$ that is losing. Leaves other than the root have no children, so they are losing.
- Moving to a neighbor with at least as many stones is useless: the opponent returns, and keeps returning every time the piece comes back along that edge, so the mover's vertex runs out first. In particular, after a move from $v$ to a child $u$ with $A_u < A_v$, the opponent never benefits from returning to $v$ (that is again a move onto a vertex with at least as many stones), so play effectively stays in $u$'s subtree with the roles swapped. Lowering stone counts during play only removes winning options of the vertices involved, so the argument holds throughout by induction on the total number of stones.

**Algorithm.** For every start vertex $r$, run a DFS from $r$ that evaluates the rule above; output the vertices where the root is winning.

**Correctness.** By induction on the total number of stones and on subtree size, using the two facts: a winning move must go to a neighbor with fewer stones, and after such a move the game is equivalent to the game inside that neighbor's subtree with the players swapped.

**Complexity.** $O(N)$ per start vertex, $O(N^2) \approx 9 \cdot 10^6$ steps in total.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> A;
vector<vector<int>> adj;

// The player to move has the piece on v (arriving from parent p).
// They win iff some child u with fewer stones is a losing position for the opponent.
bool wins(int v, int p) {
    for (int u : adj[v])
        if (u != p && A[u] < A[v] && !wins(u, v)) return true;
    return false;
}

int main() {
    scanf("%d", &n);
    A.resize(n + 1); adj.resize(n + 1);
    for (int i = 1; i <= n; i++) scanf("%lld", &A[i]);
    for (int i = 0; i < n - 1; i++) {
        int a, b; scanf("%d %d", &a, &b);
        adj[a].push_back(b); adj[b].push_back(a);
    }
    vector<int> good;
    for (int v = 1; v <= n; v++) if (wins(v, 0)) good.push_back(v);
    for (size_t i = 0; i < good.size(); i++) printf("%d%c", good[i], i + 1 < good.size() ? ' ' : '\n');
    if (good.empty()) printf("\n");
}
```
--- notes ---
The rule above was checked against an exhaustive search of the game over all stone configurations with $A_i \le 3$ on random trees with up to $6$ vertices.
