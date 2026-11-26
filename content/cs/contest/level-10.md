# Competitive programming, level 10

=== PROBLEM ===
id: cf-438e
type: cs
difficulty: 10
category: competitive
title: The Child and Binary Tree
source: Codeforces 438E
url: https://codeforces.com/problemset/problem/438/E
tags: fft, ntt, generating functions, polynomial square root, polynomial inverse
time: 6 hr
--- statement ---
You are given a set $C = \{c_1, \dots, c_n\}$ of distinct positive integers. Consider rooted binary trees in which every vertex has an optional left child and an optional right child (left and right are distinguished, so a root with only a left child differs from a root with only a right child). Every vertex carries a weight taken from $C$, and the weight of a tree is the sum of its vertex weights.

For every $s$ from $1$ to $m$, count the non-empty trees of weight exactly $s$, modulo $998244353$. Two trees are different if their shapes differ or some corresponding vertex has a different weight.

**Input.** The first line holds $n$ and $m$. The second line holds $c_1, \dots, c_n$.

**Output.** $m$ lines; line $s$ holds the number of trees of weight $s$ modulo $998244353$.

**Constraints.** $1 \le n, m \le 10^5$, $1 \le c_i \le 10^5$, all $c_i$ distinct. Time limit 7 seconds.

**Example.**

```text
Input:
2 6
1 3
Output:
1
2
6
18
57
190
```

For $s = 2$ the two trees are a root of weight $1$ with a single child of weight $1$, placed either on the left or on the right.
--- hint ---
Let $F(x) = \sum_{s \ge 0} f_s x^s$ with $f_0 = 1$ for the empty tree, and $C(x) = \sum_i x^{c_i}$. A non-empty tree is a root plus a left tree and a right tree. Write an equation for $F$.
--- hint ---
$F = 1 + C F^2$. Solve the quadratic and pick the root that is a power series. Rewrite it so that you never divide by $C(x)$, whose constant term is $0$.
--- hint ---
$F = \dfrac{2}{1 + \sqrt{1 - 4C}}$. You need a power-series square root and inverse modulo $x^{m+1}$. Both can be computed by Newton iteration that doubles the precision at each step, with NTT for the products.
--- solution ---
**Key observations.** With $f_0 = 1$ for the empty tree, every non-empty tree is a root of weight $c \in C$ with two (possibly empty) subtrees, so
$$F(x) = 1 + C(x)\,F(x)^2 .$$
The roots are $F = \frac{1 \pm \sqrt{1-4C}}{2C}$. Only the minus sign gives a power series (the numerator must vanish at $x = 0$). Multiplying numerator and denominator by $1 + \sqrt{1-4C}$ gives
$$F = \frac{1 - (1 - 4C)}{2C\,(1 + \sqrt{1-4C})} = \frac{2}{1 + \sqrt{1 - 4C}},$$
where $\sqrt{1-4C}$ is the series with constant term $1$. The denominator has constant term $2$, so it is invertible.

**Algorithm.** Work modulo $x^{m+1}$ over $\mathbb{Z}_{998244353}$ (an NTT-friendly prime).

1. Build $A = 1 - 4C$ truncated to degree $m$.
2. Square root by Newton iteration: start with $B = 1$; while the precision $\ell < m+1$, double $\ell$ and set $B \leftarrow \tfrac{1}{2}\left(B + A \cdot B^{-1}\right) \bmod x^{\ell}$.
3. Inverse by Newton iteration: start with $B = a_0^{-1}$; while $\ell < m+1$, double $\ell$ and set $B \leftarrow B\,(2 - A B) \bmod x^{\ell}$.
4. Output the coefficients $1..m$ of $2 \cdot (1 + \sqrt{A})^{-1}$.

**Correctness.** If $B$ is correct modulo $x^{\ell}$ then $A B - 1 = O(x^{\ell})$, and the inverse step gives $1 - A B' = (1 - AB)^2 = O(x^{2\ell})$. For the square root, if $B^2 - A = O(x^{\ell})$ then $\left(\tfrac{B + A/B}{2}\right)^2 - A = \tfrac{(B^2 - A)^2}{4B^2} = O(x^{2\ell})$. So each step doubles the number of correct coefficients, and the closed form above equals $F$.

**Complexity.** One doubling step at precision $\ell$ costs $O(\ell \log \ell)$ (the square root step calls the inverse, which is itself a geometric sum of such costs). Summing over $\ell = 1, 2, 4, \dots$ gives $O(m \log m)$ overall.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
const ll MOD = 998244353, G = 3;
typedef vector<ll> poly;

ll power(ll b, ll e) { ll r = 1; b %= MOD; for (; e; e >>= 1, b = b * b % MOD) if (e & 1) r = r * b % MOD; return r; }

void ntt(poly& a, bool invert) {
    int n = a.size();
    for (int i = 1, j = 0; i < n; i++) {          // bit-reversal permutation
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j ^= bit;
        if (i < j) swap(a[i], a[j]);
    }
    for (int len = 2; len <= n; len <<= 1) {
        ll w = power(G, (MOD - 1) / len);
        if (invert) w = power(w, MOD - 2);
        for (int i = 0; i < n; i += len) {
            ll wn = 1;
            for (int j = 0; j < len / 2; j++, wn = wn * w % MOD) {
                ll u = a[i + j], v = a[i + j + len / 2] * wn % MOD;
                a[i + j] = (u + v) % MOD;
                a[i + j + len / 2] = (u - v + MOD) % MOD;
            }
        }
    }
    if (invert) { ll inv = power(n, MOD - 2); for (ll& x : a) x = x * inv % MOD; }
}

poly multiply(poly a, poly b, int keep) {          // (a*b) mod x^keep
    int n = 1;
    while (n < (int)(a.size() + b.size())) n <<= 1;
    a.resize(n); b.resize(n);
    ntt(a, false); ntt(b, false);
    for (int i = 0; i < n; i++) a[i] = a[i] * b[i] % MOD;
    ntt(a, true);
    a.resize(keep);
    return a;
}

poly inverse(const poly& a, int n) {               // b with a*b = 1 mod x^n, needs a[0] != 0
    poly b = {power(a[0], MOD - 2)};
    for (int len = 1; len < n; ) {
        len <<= 1;
        poly a_cut(a.begin(), a.begin() + min((int)a.size(), len));
        poly t = multiply(a_cut, b, len);          // t = a*b
        for (ll& x : t) x = (MOD - x) % MOD;
        t[0] = (t[0] + 2) % MOD;                   // t = 2 - a*b
        b = multiply(b, t, len);                   // Newton step: b <- b(2 - ab)
    }
    b.resize(n);
    return b;
}

poly sqrt_poly(const poly& a, int n) {             // b with b*b = a mod x^n, needs a[0] = 1
    poly b = {1};
    const ll inv2 = (MOD + 1) / 2;
    for (int len = 1; len < n; ) {
        len <<= 1;
        poly a_cut(a.begin(), a.begin() + min((int)a.size(), len));
        poly t = multiply(a_cut, inverse(b, len), len);
        b.resize(len);
        for (int i = 0; i < len; i++) b[i] = (b[i] + t[i]) * inv2 % MOD;   // b <- (b + a/b)/2
    }
    b.resize(n);
    return b;
}

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    poly a(m + 1, 0);                              // a = 1 - 4C(x)
    a[0] = 1;
    for (int i = 0; i < n; i++) {
        int c; scanf("%d", &c);
        if (c <= m) a[c] = (a[c] + MOD - 4) % MOD;
    }
    poly s = sqrt_poly(a, m + 1);
    s[0] = (s[0] + 1) % MOD;                       // 1 + sqrt(1 - 4C)
    poly f = inverse(s, m + 1);                    // F = 2 / (1 + sqrt(1 - 4C))
    for (int i = 1; i <= m; i++) printf("%lld\n", f[i] * 2 % MOD);
}
```
--- notes ---
The same machinery (Newton iteration on power series) gives $\log$, $\exp$ and powers of series. A slower but simpler alternative is online (relaxed) convolution with divide and conquer, $O(m \log^2 m)$, computing $f$ directly from $f_s = \sum_{c} \sum_{i+j = s-c} f_i f_j$.

=== PROBLEM ===
id: cf-1037h
type: cs
difficulty: 10
category: competitive
title: Security: Smallest Greater Substring in a Range
source: Codeforces 1037H
url: https://codeforces.com/problemset/problem/1037/H
tags: strings, suffix automaton, segment tree merging, persistent segment tree
time: 6 hr
--- statement ---
You are given a string $s$ of lowercase letters and $q$ queries. A query gives $l$, $r$ and a non-empty lowercase string $x$. Look at all distinct non-empty substrings of $s_l s_{l+1} \dots s_r$ and keep those that are lexicographically greater than $x$. Print the smallest one, or $-1$ if there is none. (Lexicographic order is the usual one: a proper prefix is smaller than the longer string.)

**Input.** The first line holds $s$. The second line holds $q$. Each of the next $q$ lines holds $l$, $r$ and $x$.

**Output.** One line per query: the answer string or $-1$.

**Constraints.** $1 \le |s| \le 10^5$, $1 \le q \le 2 \cdot 10^5$, $1 \le l \le r \le |s|$, the total length of all $x$ is at most $2 \cdot 10^5$. Time limit 4 seconds, memory 512 MB.

**Example.**

```text
Input:
abcab
4
1 5 ab
2 4 c
3 5 b
1 2 b
Output:
abc
ca
c
-1
```
--- hint ---
Show that the answer, if it exists, has the form $x_1 \dots x_i\,c$: a prefix of $x$ of some length $i$ followed by one character $c$, with $c > x_{i+1}$ (any $c$ when $i = |x|$). Which $i$ should you prefer?
--- hint ---
Prefer the largest feasible $i$, then the smallest $c$. So each query reduces to $O(26\,|x|)$ questions of the form "does the string $t$ occur inside $s_l \dots s_r$?", and $t$ always extends a prefix of $x$ by one letter, so you can walk along $x$ in an automaton.
--- hint ---
In a suffix automaton, the occurrences of $t$ are described by the end-position set of its state. Store these sets as segment trees over positions, merged up the suffix-link tree without destroying the children (persistent merging). Then "$t$ occurs in the window" is a range non-emptiness query.
--- solution ---
**Key observations.** Let $y$ be the answer. Either $x$ is a proper prefix of $y$, or they first differ at some position $i+1$ with $y_{i+1} > x_{i+1}$. In both cases the string $z = y_1 \dots y_{i+1}$ (a prefix of $y$, hence also a substring of the window) is greater than $x$ and not greater than $y$, so $y = z$. Hence every candidate is $x_1 \dots x_i c$. A candidate with a longer common prefix $i$ is smaller than any candidate with a shorter one (at position $i'+1 \le i$ the shorter one has a letter greater than $x_{i'+1}$, the longer one has $x_{i'+1}$). So take the largest $i$ for which some valid $c$ exists, and then the smallest such $c$.

A string $t$ occurs inside $s_l \dots s_r$ exactly when it has an end position $e$ (0-indexed) with $l - 1 + |t| - 1 \le e \le r - 1$.

**Algorithm.**

1. Build the suffix automaton of $s$. For the state created when appending $s_e$, start a segment tree containing only position $e$.
2. Process states by decreasing length and merge each state's tree into its suffix-link parent. Merging creates new nodes instead of modifying old ones, so every state keeps a tree of exactly its end-position set.
3. For a query, walk along $x$: state $p_i$ is the state of $x_1 \dots x_i$; stop as soon as the next state does not exist or has no end position in the allowed range.
4. For $i$ from the last reached prefix down to $0$: for $c$ from $x_{i+1}+1$ (or from `a` if $i = |x|$) to `z`, test whether the transition $p_i \xrightarrow{c} q$ exists and $q$ has an end position in $[l-1+i,\ r-1]$. The first success gives the answer $x_1 \dots x_i c$; if none succeeds, print $-1$.

**Correctness.** The end-position set of a state is the union of the sets of its children in the suffix-link tree plus its own prefix position, which is what step 2 builds. Step 3 computes exactly the prefixes of $x$ that occur in the window (a prefix that does not occur stops all longer ones). Step 4 tries candidates in increasing lexicographic order by the observation above.

**Complexity.** Building takes $O(|s| \log |s|)$ time and memory. Each query costs $O(26\,|x| \log |s|)$, so $O(26 \cdot 2 \cdot 10^5 \cdot \log |s|)$ in total.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXS = 200005, MAXNODES = 200005 * 40;
int nxt[MAXS][26], link_[MAXS], len_[MAXS], root[MAXS], sz = 1, last = 0;
int lc[MAXNODES], rc[MAXNODES], cnt = 0;   // segment tree nodes; node 0 = empty
int n;

int insert(int pos, int lo, int hi) {      // tree holding only {pos}
    int v = ++cnt;
    if (lo < hi) {
        int mid = (lo + hi) / 2;
        if (pos <= mid) lc[v] = insert(pos, lo, mid); else rc[v] = insert(pos, mid + 1, hi);
    }
    return v;
}
int merge(int a, int b) {                  // persistent union: a and b stay valid
    if (!a || !b) return a ^ b;
    int v = ++cnt;
    lc[v] = merge(lc[a], lc[b]);
    rc[v] = merge(rc[a], rc[b]);
    return v;
}
bool hasPos(int v, int lo, int hi, int ql, int qr) {   // does tree v contain a position in [ql, qr]?
    if (!v || qr < lo || hi < ql || ql > qr) return false;
    if (ql <= lo && hi <= qr) return true;
    int mid = (lo + hi) / 2;
    return hasPos(lc[v], lo, mid, ql, qr) || hasPos(rc[v], mid + 1, hi, ql, qr);
}
void extend(int c, int pos) {              // standard suffix automaton step
    int cur = sz++;
    len_[cur] = len_[last] + 1;
    root[cur] = insert(pos, 0, n - 1);
    int p = last;
    while (p != -1 && !nxt[p][c]) { nxt[p][c] = cur; p = link_[p]; }
    if (p == -1) link_[cur] = 0;
    else {
        int q = nxt[p][c];
        if (len_[p] + 1 == len_[q]) link_[cur] = q;
        else {
            int cl = sz++;
            len_[cl] = len_[p] + 1;
            memcpy(nxt[cl], nxt[q], sizeof nxt[q]);
            link_[cl] = link_[q];
            while (p != -1 && nxt[p][c] == q) { nxt[p][c] = cl; p = link_[p]; }
            link_[q] = link_[cur] = cl;
        }
    }
    last = cur;
}

int main() {
    static char buf[MAXS];
    scanf("%s", buf);
    string s = buf;
    n = s.size();
    link_[0] = -1;
    for (int i = 0; i < n; i++) extend(s[i] - 'a', i);
    // endpos(v) = union over the suffix-link subtree: merge children into parents by decreasing len
    vector<int> order(sz);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [](int a, int b) { return len_[a] > len_[b]; });
    for (int v : order) if (link_[v] > 0) root[link_[v]] = merge(root[link_[v]], root[v]);

    int q;
    scanf("%d", &q);
    while (q--) {
        int l, r;
        scanf("%d %d %s", &l, &r, buf);
        l--; r--;
        string x = buf;
        int m = x.size();
        // state[i] = state of x[0..i) if it occurs inside s[l..r], else stop
        vector<int> state = {0};
        for (int i = 0; i < m; i++) {
            int v = nxt[state[i]][x[i] - 'a'];
            if (!v || !hasPos(root[v], 0, n - 1, l + i, r)) break;
            state.push_back(v);
        }
        string ans = "-1";
        for (int i = (int)state.size() - 1; i >= 0; i--) {
            int from = (i == m) ? 0 : x[i] - 'a' + 1;   // next char must exceed x[i]
            int found = -1;
            for (int c = from; c < 26 && found < 0; c++) {
                int v = nxt[state[i]][c];
                if (v && hasPos(root[v], 0, n - 1, l + i, r)) found = c;
            }
            if (found >= 0) { ans = x.substr(0, i) + char('a' + found); break; }
        }
        puts(ans.c_str());
    }
}
```
--- notes ---
The official solution uses a suffix tree (built from a suffix array) and a segment tree over its leaves instead of a suffix automaton. A merge-sort tree or a persistent segment tree over the suffix array order answers the same "is there a start position in a range" questions.

=== PROBLEM ===
id: cf-1307g
type: cs
difficulty: 10
category: competitive
title: Cow and Exercise: Raising the Shortest Path
source: Codeforces 1307G
url: https://codeforces.com/problemset/problem/1307/G
tags: min-cost flow, linear programming duality, convexity, shortest paths
time: 5 hr
--- statement ---
A directed graph has $n$ vertices and $m$ edges; edge $i$ goes from $u_i$ to $v_i$ and has length $w_i$. Vertex $n$ is reachable from vertex $1$. For each of $q$ independent plans you get a budget $x$: you may increase the lengths of edges by non-negative real amounts whose total is at most $x$. Find the largest possible length of the shortest path from $1$ to $n$ after the increases.

**Input.** The first line holds $n$ and $m$. Each of the next $m$ lines holds $u_i$, $v_i$, $w_i$. Then a line with $q$, followed by $q$ lines with one budget $x$ each.

**Output.** For each plan, the maximum shortest-path length. An absolute or relative error of $10^{-6}$ is accepted.

**Constraints.** $2 \le n \le 50$, $1 \le m \le n(n-1)$, no self-loops and no parallel edges (edges in both directions between two vertices are allowed), $1 \le w_i \le 10^6$, $1 \le q \le 10^5$, $0 \le x \le 10^5$. Time limit 1 second.

**Example.**

```text
Input:
4 5
1 2 1
2 4 1
1 3 2
3 4 2
1 4 5
4
0
2
4
10
Output:
2.0000000000
4.0000000000
5.0000000000
7.0000000000
```

With $x = 4$: add $3$ to the path $1 \to 2 \to 4$ and $1$ to the path $1 \to 3 \to 4$; both then have length $5$, as does the edge $1 \to 4$.
--- hint ---
Suppose you have $k$ edge-disjoint paths from $1$ to $n$ with total length $L$. What does that say about the best achievable shortest path for budget $x$?
--- hint ---
The bound $\frac{L + x}{k}$ from the previous hint is tight when you choose the paths well. Write the problem as a linear program (potentials $d_v$, increases $z_e$) and take its dual: it is a min-cost flow with unit capacities and costs $w$.
--- hint ---
Let $\mathrm{cost}_k$ be the minimum total length of $k$ edge-disjoint paths. The answer is $\min_k \frac{\mathrm{cost}_k + x}{k}$. Successive shortest paths gives all $\mathrm{cost}_k$ at once.
--- solution ---
**Key observations.**

*Upper bound.* Take $k$ edge-disjoint paths $1 \to n$ of total length $\mathrm{cost}$. Since they share no edge, the increases add at most $x$ to their total length, so the shortest of them has length at most $\frac{\mathrm{cost} + x}{k}$.

*Tightness.* Fix a target $D$. The least budget that makes every path at least $D$ long is the linear program
$$\min \sum_e z_e \quad\text{s.t.}\quad d_v - d_u - z_e \le w_e \ \ (e = u \to v),\quad d_n - d_1 \ge D,\quad z \ge 0 .$$
Its dual is: choose a flow $0 \le f_e \le 1$ from $1$ to $n$ of value $F$ maximizing $F D - \sum_e w_e f_e$. For a fixed value $F$ the best flow is a min-cost flow, whose cost $\mathrm{cost}(F)$ is convex and piecewise linear with breakpoints at integers. Hence the needed budget is $\max_{k \ge 0} (kD - \mathrm{cost}_k)$, and $D$ is achievable with budget $x$ exactly when $D \le \frac{\mathrm{cost}_k + x}{k}$ for every $k \ge 1$. So
$$\text{answer}(x) = \min_{1 \le k \le K} \frac{\mathrm{cost}_k + x}{k},$$
where $K$ is the maximum number of edge-disjoint paths.

**Algorithm.** Give every edge capacity $1$ and cost $w_e$. Run successive shortest paths (Bellman–Ford or SPFA on the residual graph, which has no negative cycles) from $1$ to $n$, recording the cumulative cost $\mathrm{cost}_k$ after the $k$-th augmentation. For each query evaluate the minimum over $k$.

**Correctness.** Successive shortest paths produces a minimum-cost flow of every integer value $k$, so the recorded $\mathrm{cost}_k$ are exactly the values needed; the formula is the LP duality argument above.

**Complexity.** At most $n - 1$ augmentations (vertex $1$ has at most $n-1$ outgoing edges), each $O(nm)$, so $O(n^2 m)$ preprocessing and $O(n)$ per query (or $O(\log n)$ with a binary search over the convex pieces).

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;

struct Edge { int to, cap; ll cost; };
vector<Edge> edges;
vector<vector<int>> adj;

void add_edge(int u, int v, ll w) {
    adj[u].push_back(edges.size()); edges.push_back({v, 1, w});    // capacity 1, cost w
    adj[v].push_back(edges.size()); edges.push_back({u, 0, -w});   // residual edge
}

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    adj.assign(n + 1, {});
    for (int i = 0; i < m; i++) {
        int u, v; ll w;
        scanf("%d %d %lld", &u, &v, &w);
        add_edge(u, v, w);
    }
    // Successive shortest paths (Bellman-Ford / SPFA is fine: n <= 50).
    // After k augmentations, cost[k] = minimum cost of k edge-disjoint paths 1 -> n.
    vector<ll> cost = {0};
    while (true) {
        vector<ll> dist(n + 1, LLONG_MAX);
        vector<int> prev_edge(n + 1, -1);
        vector<bool> in_queue(n + 1, false);
        deque<int> dq = {1};
        dist[1] = 0;
        while (!dq.empty()) {
            int u = dq.front(); dq.pop_front(); in_queue[u] = false;
            for (int id : adj[u]) {
                const Edge& e = edges[id];
                if (e.cap > 0 && dist[u] + e.cost < dist[e.to]) {
                    dist[e.to] = dist[u] + e.cost;
                    prev_edge[e.to] = id;
                    if (!in_queue[e.to]) { in_queue[e.to] = true; dq.push_back(e.to); }
                }
            }
        }
        if (dist[n] == LLONG_MAX) break;
        for (int v = n; v != 1; v = edges[prev_edge[v] ^ 1].to) {   // push one unit
            edges[prev_edge[v]].cap--;
            edges[prev_edge[v] ^ 1].cap++;
        }
        cost.push_back(cost.back() + dist[n]);
    }
    int k_max = cost.size() - 1;
    int q;
    scanf("%d", &q);
    while (q--) {
        ll x;
        scanf("%lld", &x);
        double best = 1e18;
        for (int k = 1; k <= k_max; k++) best = min(best, (double)(cost[k] + x) / k);
        printf("%.10f\n", best);
    }
}
```

=== PROBLEM ===
id: cf-1299d
type: cs
difficulty: 10
category: competitive
title: Around the World: Zero-XOR Cycles Through Vertex 1
source: Codeforces 1299D
url: https://codeforces.com/problemset/problem/1299/D
tags: linear algebra, gf(2), xor basis, cycle space, dp over subspaces
time: 6 hr
--- statement ---
You are given a connected undirected graph with $n$ vertices and $m$ edges, without loops or multiple edges. Each edge has a weight $0 \le w < 32$. No simple cycle of length greater than $3$ passes through vertex $1$. The cost of a walk is the XOR of the weights of its edges, each edge counted as many times as the walk uses it. A closed walk is *nontrivial* if it uses some edge an odd number of times.

You may delete any subset of the edges incident to vertex $1$. Count the subsets whose deletion leaves no nontrivial closed walk of cost $0$ through vertex $1$. Print the count modulo $10^9 + 7$.

**Input.** The first line holds $n$ and $m$. Each of the next $m$ lines holds $a_i$, $b_i$, $w_i$.

**Output.** The number of valid subsets modulo $10^9+7$.

**Constraints.** $1 \le n, m \le 10^5$, $a_i \ne b_i$, $0 \le w_i < 32$; the graph is connected and satisfies the cycle condition above.

**Example.**

```text
Input:
8 10
1 2 1
1 3 2
2 3 4
3 4 1
4 5 2
5 3 7
1 6 5
6 7 1
7 8 2
8 6 7
Output:
5
```

The block $\{2,3,4,5\}$ contains a cycle of cost $4$ and forms a triangle of cost $7$ with vertex $1$; the block $\{6,7,8\}$ contains a cycle of cost $4$. Keeping an edge to both blocks makes two different cycles of cost $4$, whose combination is a nontrivial closed walk of cost $0$.
--- hint ---
The costs of closed walks from vertex $1$ are exactly the XOR-costs of the elements of the cycle space of $1$'s component. A bad walk exists if and only if the costs of a cycle basis are linearly dependent over $\mathrm{GF}(2)^5$.
--- hint ---
Delete vertex $1$. Each remaining component is joined to $1$ by one edge, or by two edges to adjacent vertices $a, b$ (a triangle). Depending on which of its edges to $1$ you keep, a component contributes a subspace of $\mathrm{GF}(2)^5$ (or makes the choice invalid). The contributions of different components must form a direct sum.
--- hint ---
$\mathrm{GF}(2)^5$ has only $374$ subspaces. Run a DP over the components whose state is the subspace spanned so far, with a precomputed table of direct sums.
--- solution ---
**Key observations.**

1. Fix a spanning tree; every non-tree edge closes one fundamental cycle, and these cycles form a basis of the cycle space. Every element of the cycle space of $1$'s component is realised by a closed walk from $1$ (connecting paths are walked twice and cancel), and it is nontrivial exactly when the element is non-zero. So a nontrivial zero-cost walk exists if and only if the basis costs are linearly dependent.
2. After removing vertex $1$, take a component $K$. If $K$ had three edges to $1$, or two edges to non-adjacent vertices, there would be a simple cycle of length at least $4$ through $1$. If it has two edges $1a$ and $1b$, the edge $ab$ must be a bridge of $K$ (another $a$–$b$ path would again give a long cycle). So $K$'s cycles are its internal cycles plus, when both edges are kept, the triangle $1ab$.
3. The cycle space of $1$'s component is the direct sum of the parts coming from the kept components. The cost map is injective on it if and only if each component's vectors are independent and the subspaces they span intersect pairwise trivially as they are added one by one.

**Algorithm.**

1. Enumerate the $374$ subspaces of $\mathrm{GF}(2)^5$, each stored as a 32-bit mask of its elements, and precompute for every pair whether they meet only in $0$ and, if so, the index of their sum.
2. For each component of the graph without vertex $1$: BFS, computing XOR distances $d$ from its first vertex, and insert the value $d_u \oplus d_v \oplus w$ of every non-tree edge into a subspace; if a value already lies in it, the component is internally dependent.
3. Options for the component: delete all its edges to $1$ (subspace $\{0\}$, 1 way). If it is independent: with one edge, keep it (its subspace $S$, 1 way); with two edges, keep exactly one ($S$, 2 ways) or keep both ($S + \langle t \rangle$ with $t = w_{1a} \oplus w_{1b} \oplus d_a \oplus d_b$, 1 way, valid only if $t \notin S$).
4. DP: $dp[X]$ is the number of ways for the processed components to span $X$. For each option $(Y, \text{ways})$ and each $X$ with $X \cap Y = \{0\}$, add $dp[X] \cdot \text{ways}$ to $dp'[X + Y]$. The answer is $\sum_X dp[X]$.

**Correctness.** By observations 1–3, a choice is valid exactly when every kept component is independent and the chosen subspaces form a direct sum. The DP enumerates the choices component by component and keeps exactly the information (the current sum) needed to test the next step.

**Complexity.** $O(n + m)$ for the BFS, $O(374^2 \cdot 32)$ for the tables, and $O(3 \cdot 374)$ per component for the DP.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
const ll MOD = 1e9 + 7;

// A subspace of GF(2)^5 is stored as the 32-bit set of its elements (bit v set <=> v in subspace).
unsigned span_add(unsigned sub, int v) {          // span(sub, v)
    unsigned res = sub;
    for (int u = 0; u < 32; u++) if (sub >> u & 1) res |= 1u << (u ^ v);
    return res;
}

int main() {
    // Enumerate all 374 subspaces by closing {0} under adding vectors.
    map<unsigned, int> id;
    vector<unsigned> subs = {1u};
    id[1u] = 0;
    for (size_t i = 0; i < subs.size(); i++)
        for (int v = 1; v < 32; v++) {
            unsigned t = span_add(subs[i], v);
            if (!id.count(t)) { id[t] = subs.size(); subs.push_back(t); }
        }
    int S = subs.size();                           // 374
    // sum_id[x][y] = id of X+Y if X and Y meet only in 0, else -1
    vector<vector<int>> sum_id(S, vector<int>(S, -1));
    for (int x = 0; x < S; x++)
        for (int y = 0; y < S; y++) {
            if ((subs[x] & subs[y]) != 1u) continue;
            unsigned t = subs[x];
            for (int v = 0; v < 32; v++) if (subs[y] >> v & 1) t = span_add(t, v);
            sum_id[x][y] = id[t];
        }

    int n, m;
    scanf("%d %d", &n, &m);
    vector<vector<array<int, 3>>> adj(n + 1);     // (neighbor, weight, edge id)
    vector<int> w1(n + 1, -1);                     // weight of edge 1-v, if present
    for (int i = 0; i < m; i++) {
        int a, b, w;
        scanf("%d %d %d", &a, &b, &w);
        if (a == 1) w1[b] = w;
        else if (b == 1) w1[a] = w;
        else { adj[a].push_back({b, w, i}); adj[b].push_back({a, w, i}); }
    }
    vector<int> d(n + 1, -1);
    vector<bool> used_edge(m, false);
    vector<ll> dp(S, 0);
    dp[0] = 1;
    for (int start = 2; start <= n; start++) {
        if (w1[start] < 0 || d[start] >= 0) continue;
        // BFS over the component of start (vertex 1 removed); collect cycle values
        vector<int> touch;                         // component vertices adjacent to 1
        unsigned space = 1u;
        bool bad = false;
        queue<int> bfs;
        bfs.push(start); d[start] = 0;
        while (!bfs.empty()) {
            int u = bfs.front(); bfs.pop();
            if (w1[u] >= 0) touch.push_back(u);
            for (auto [v, w, e] : adj[u]) {
                if (used_edge[e]) continue;
                used_edge[e] = true;
                if (d[v] < 0) { d[v] = d[u] ^ w; bfs.push(v); }
                else {                             // non-tree edge closes a cycle
                    int c = d[u] ^ d[v] ^ w;
                    if (space >> c & 1) bad = true; else space = span_add(space, c);
                }
            }
        }
        vector<pair<int, ll>> options = {{0, 1}};  // remove every edge to 1: contributes {0}
        if (!bad) {
            if (touch.size() == 1) options.push_back({id[space], 1});
            else {                                 // triangle 1-a-b: keep one edge (2 ways) or both
                options.push_back({id[space], 2});
                int a = touch[0], b = touch[1];
                int c = w1[a] ^ w1[b] ^ d[a] ^ d[b];
                if (!(space >> c & 1)) options.push_back({id[span_add(space, c)], 1});
            }
        }
        vector<ll> ndp(S, 0);
        for (auto [x, ways] : options)
            for (int y = 0; y < S; y++)
                if (dp[y] && sum_id[x][y] >= 0)
                    ndp[sum_id[x][y]] = (ndp[sum_id[x][y]] + dp[y] * ways) % MOD;
        dp = ndp;
    }
    ll ans = 0;
    for (ll v : dp) ans = (ans + v) % MOD;
    printf("%lld\n", ans);
}
```
--- notes ---
The number of subspaces of $\mathrm{GF}(2)^5$ is the sum of the Gaussian binomials $\binom{5}{k}_2$: $1 + 31 + 155 + 155 + 31 + 1 = 374$.

=== PROBLEM ===
id: cf-855f
type: cs
difficulty: 10
category: competitive
title: Nagini: Range Chmin With Paired Sums
source: Codeforces 855F
url: https://codeforces.com/problemset/problem/855/F
tags: segment tree beats, data structures, amortized analysis
time: 5 hr
--- statement ---
Snakes land on the plane parallel to the $x$-axis. A snake is a horizontal segment at height $k \ne 0$ covering the integer positions $x$ with $l \le x < r$. For an integer position $x$, let $p$ be the smallest positive height of a snake covering $x$ and $g$ the smallest absolute value of a negative height of a snake covering $x$. If both exist, the danger at $x$ is $p + g$; otherwise it is $0$.

Process $q$ operations:

- `1 l r k`: add a snake at height $k$ covering $[l, r)$;
- `2 l r`: print the total danger of the positions in $[l, r)$.

**Input.** The first line holds $q$. Each of the next $q$ lines holds one operation in the format above.

**Output.** One line per operation of type 2.

**Constraints.** $1 \le q \le 5 \cdot 10^4$, $1 \le l < r \le 10^5$, $-10^9 \le k \le 10^9$, $k \ne 0$. Time limit 4 seconds.

**Example.**

```text
Input:
7
1 1 6 5
1 3 8 -2
2 1 8
1 2 5 3
2 1 8
1 6 8 4
2 4 8
Output:
21
17
24
```

After the first two snakes, positions $3, 4, 5$ have danger $5 + 2 = 7$. The third snake lowers $p$ to $3$ at positions $3, 4$. The last snake gives positions $6, 7$ danger $4 + 2$.
--- hint ---
Keep $P[x]$ (smallest positive height, $\infty$ if none) and $G[x]$ (smallest absolute negative height). A snake is a range "chmin" on one of the two arrays. A position counts only once both values are finite.
--- hint ---
Each position becomes "active" (finite on both sides) at most once. Find positions that are covered on a side for the first time with an ordered set of still-uncovered positions; activate them with a point update.
--- hint ---
Range chmin with range sum is the classic segment tree beats: per node store the maximum, the strict second maximum, how many positions hold the maximum, and the sum. Here count and sum only over active positions.
--- solution ---
**Key observations.** Danger$(x) = P[x] + G[x]$ for active $x$ and $0$ otherwise, so the answer is $\sum_{\text{active } x \in [l,r)} P[x] + \sum_{\text{active } x \in [l,r)} G[x]$. Both arrays only ever decrease by range chmin. Inactive positions must still have their values tracked (they may become active later), but they must not contribute to sums.

**Algorithm.** Two independent beats trees, one for $P$ and one for $G$, all values initially $\infty$. Each node stores `max1` (maximum value over all its positions), `max2` (largest value strictly below `max1`), `cnt` (number of *active* positions whose value is `max1`) and `sum` (sum over active positions).

- Chmin by $v$ on a range: stop at a node if `max1` $\le v$. If the node is fully inside the range and `max2` $< v <$ `max1`, set `sum -= (max1 - v) * cnt`, `max1 = v` and stop (this is also the lazy tag, pushed to children whose maximum exceeds the parent's). Otherwise recurse and recombine.
- Activation of $x$: walk to the leaf pushing tags, set `cnt = 1` and `sum` to its value, recombine upwards.
- For a snake on side $t$: apply the chmin on tree $t$, then pull every position of $[l, r)$ out of the set of positions still uncovered on side $t$; each such position that is already covered on the other side is activated in both trees.
- A query is the sum of two range-sum queries.

**Correctness.** A node's tag only changes positions holding `max1`, and the condition `max2` $< v$ guarantees that exactly those change, by exactly `max1` $- v$ each; the active ones among them are counted by `cnt`, so `sum` stays correct. Uncovered positions hold $\infty$, so chmin also covers them correctly. Activation happens right after the second side first covers the position, when both stored values are correct.

**Complexity.** Range chmin with sums is $O((W + q) \log W)$ amortized (Ji's potential argument on the number of distinct values in nodes is unaffected by which positions are active). Activations cost $O(W \log W)$ in total since each position is activated once. Here $W = 10^5$ is the number of positions.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
const int N = 100000;
const ll INF = 4e9, NEG = -1;

// Segment tree beats supporting range chmin. Every position keeps a value (INF = not covered);
// only "active" positions contribute to sum and to cnt (the number of active positions equal to max1).
struct Beats {
    vector<ll> max1, max2, sum;
    vector<int> cnt;
    Beats() : max1(4 * N, INF), max2(4 * N, NEG), sum(4 * N, 0), cnt(4 * N, 0) {}
    void pull(int v) {
        int a = 2 * v, b = 2 * v + 1;
        max1[v] = max(max1[a], max1[b]);
        max2[v] = max(max1[a] == max1[v] ? max2[a] : max1[a], max1[b] == max1[v] ? max2[b] : max1[b]);
        cnt[v] = (max1[a] == max1[v] ? cnt[a] : 0) + (max1[b] == max1[v] ? cnt[b] : 0);
        sum[v] = sum[a] + sum[b];
    }
    void apply(int v, ll x) {                  // chmin a node whose max2 < x < max1
        if (x >= max1[v]) return;
        sum[v] -= (max1[v] - x) * cnt[v];
        max1[v] = x;
    }
    void push(int v) { apply(2 * v, max1[v]); apply(2 * v + 1, max1[v]); }
    void chmin(int v, int lo, int hi, int l, int r, ll x) {
        if (r < lo || hi < l || max1[v] <= x) return;
        if (l <= lo && hi <= r && max2[v] < x) { apply(v, x); return; }
        push(v);
        int mid = (lo + hi) / 2;
        chmin(2 * v, lo, mid, l, r, x);
        chmin(2 * v + 1, mid + 1, hi, l, r, x);
        pull(v);
    }
    void activate(int v, int lo, int hi, int pos) {   // position pos starts to count
        if (lo == hi) { cnt[v] = 1; sum[v] = max1[v]; return; }
        push(v);
        int mid = (lo + hi) / 2;
        if (pos <= mid) activate(2 * v, lo, mid, pos); else activate(2 * v + 1, mid + 1, hi, pos);
        pull(v);
    }
    ll query(int v, int lo, int hi, int l, int r) {
        if (r < lo || hi < l) return 0;
        if (l <= lo && hi <= r) return sum[v];
        push(v);
        int mid = (lo + hi) / 2;
        return query(2 * v, lo, mid, l, r) + query(2 * v + 1, mid + 1, hi, l, r);
    }
};

int main() {
    int q;
    scanf("%d", &q);
    Beats tree[2];                             // tree[0]: positive snakes, tree[1]: |negative| snakes
    set<int> uncovered[2];
    for (int x = 1; x <= N; x++) { uncovered[0].insert(x); uncovered[1].insert(x); }
    while (q--) {
        int type, l, r;
        scanf("%d %d %d", &type, &l, &r);
        r--;                                   // half-open [l, r) -> closed [l, r]
        if (type == 1) {
            ll k;
            scanf("%lld", &k);
            int side = k > 0 ? 0 : 1;
            tree[side].chmin(1, 1, N, l, r, llabs(k));
            // positions covered on this side for the first time; each is removed once overall
            auto it = uncovered[side].lower_bound(l);
            while (it != uncovered[side].end() && *it <= r) {
                int x = *it;
                it = uncovered[side].erase(it);
                if (!uncovered[1 - side].count(x)) {   // now covered on both sides
                    tree[0].activate(1, 1, N, x);
                    tree[1].activate(1, 1, N, x);
                }
            }
        } else {
            printf("%lld\n", tree[0].query(1, 1, N, l, r) + tree[1].query(1, 1, N, l, r));
        }
    }
}
```
--- notes ---
The intended solution is square-root decomposition with per-block maps, $O(q \sqrt{W} \log W)$. Segment tree beats was introduced by Ruyi Ji (2016); the standard reference is the Codeforces blog "A simple introduction to Segment tree beats".

=== PROBLEM ===
id: cf-1137f
type: cs
difficulty: 10
category: competitive
title: Matches Are Not a Child's Play: Burning Order Queries
source: Codeforces 1137F
url: https://codeforces.com/problemset/problem/1137/F
tags: link-cut tree, trees, fenwick tree, data structures
time: 8 hr
--- statement ---
A tree has $n$ vertices; vertex $v$ has priority $p_v$, initially $p_v = v$ (all priorities are distinct). The tree is burnt step by step: at each step the leaf with the smallest priority burns and disappears; when a single vertex remains, it burns at the last step $n$. Answer $q$ queries about this hypothetical process without actually changing the tree:

- `up v`: set $p_v$ to $1 + \max_u p_u$;
- `when v`: print the step at which $v$ burns;
- `compare v u`: print whichever of $v$ and $u$ burns first.

**Input.** The first line holds $n$ and $q$. The next $n-1$ lines hold the edges. Each of the next $q$ lines holds a query in the format above.

**Output.** One line per `when` or `compare` query.

**Constraints.** $2 \le n \le 2 \cdot 10^5$, $1 \le q \le 2 \cdot 10^5$, $v \ne u$ in `compare`. Time limit 4 seconds.

**Example.**

```text
Input:
5 7
1 2
2 3
2 4
4 5
when 2
up 1
when 4
compare 3 5
up 3
when 1
compare 2 4
Output:
3
3
3
3
4
```

Initially the order is $1, 3, 2, 4, 5$. After `up 1` it is $3, 5, 4, 2, 1$; after `up 3` it is $5, 4, 1, 2, 3$.
--- hint ---
The vertex of maximum priority always burns last. Let $u$ be the current maximum and $v$ the vertex that becomes the new maximum. Which vertices can burn before all vertices outside the path from $u$ to $v$ are gone?
--- hint ---
After `up v`, every vertex off the path $u \to v$ keeps its relative order and burns first; then the path burns from $u$ towards $v$. So describe the order by a *color* (the time of the last `up` whose path contained the vertex) and the position on that path.
--- hint ---
Root the tree at the current maximum. Then `up v` paints the root-to-$v$ path with a new color and re-roots at $v$: this is `access(v)` plus `make_root(v)` in a link-cut tree in which every preferred path has a single color. A Fenwick tree over colors counts vertices per color.
--- solution ---
**Key observations.** Let $u$ be the current maximum and $P$ the path from $u$ to $v$, and give $v$ the largest priority. Interior vertices of $P$ are not leaves while both path neighbours exist; $v$ never burns while another leaf exists; $u$ burns only when it is the smallest leaf, which happens only when the remaining tree is $P$ itself. So all vertices off $P$ burn first and then $P$ burns from $u$ to $v$. A vertex of $P$ never becomes a leaf while one of its off-path neighbours is present, so the off-path vertices burn in the same relative order as before the update.

Consequently the burning order is: by increasing color, and within one color (a contiguous remainder of a path, which is vertical in the tree rooted at the current maximum) from the deepest vertex upwards. A color class only loses a part next to its upper end, so it stays one vertical path.

**Algorithm.** Maintain a link-cut tree rooted at the current maximum, in which every splay tree (preferred path, ordered by depth) carries one color, and a Fenwick tree with the number of vertices of each color.

- `up v` with new color $c$: walk the `access` loop from $v$; at each splayed node $x$, the part of its path above and including $x$ (left subtree plus $x$) is being repainted, so subtract its size from its old color; the part below $x$ is cut off and keeps its color. Finally splay $v$, give its whole path color $c$, add the path size to $c$, and reverse the path (make $v$ the root).
- `when v`: splay $v$; the answer is (number of vertices with color $< \mathrm{col}(v)$) $+$ (size of the right subtree of $v$, the deeper vertices of its path) $+ 1$.
- `compare v u`: two `when` queries.
- Initialisation: root at $n$, every vertex its own path with color $0$, and perform `up 1`, `up 2`, …, `up n`. These repaint every vertex, so the initial color $0$ is forgotten, and they keep the priority order $1 < 2 < \dots < n$, so the resulting order is the true initial order.

**Correctness.** The order after an update depends only on the previous order of the off-path vertices and on the path, as shown above. The link-cut tree keeps exactly this information: colors and Fenwick counts are updated for every repainted piece, and within a color the depth order is the burning order.

**Complexity.** `access` changes $O(\log n)$ preferred children amortized, each with a Fenwick update, so $O(\log^2 n)$ amortized per `up` and $O(\log n)$ per `when`. Total $O((n + q) \log^2 n)$.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

const int MAXN = 200005, MAXC = 400005;
int ch[MAXN][2], par[MAXN], sz[MAXN], col[MAXN];
bool rev[MAXN];
int fen[MAXC + 1];                                // Fenwick tree: number of vertices of each color
int n, q;

void fen_add(int c, int d) { for (c++; c <= MAXC; c += c & -c) fen[c] += d; }
int fen_sum(int c) { int s = 0; for (c++; c > 0; c -= c & -c) s += fen[c]; return s; }   // colors 0..c

// Link-cut tree. Each splay tree is one preferred path, ordered by depth, and has one color.
bool is_root(int x) { return ch[par[x]][0] != x && ch[par[x]][1] != x; }
void pull(int x) { sz[x] = 1 + sz[ch[x][0]] + sz[ch[x][1]]; }
void push(int x) {
    for (int c : ch[x]) if (c) {
        col[c] = col[x];                          // the whole splay shares one color
        if (rev[x]) { swap(ch[c][0], ch[c][1]); rev[c] ^= 1; }
    }
    rev[x] = false;
}
void rotate(int x) {
    int y = par[x], z = par[y], d = ch[y][1] == x;
    if (!is_root(y)) ch[z][ch[z][1] == y] = x;
    par[x] = z;
    ch[y][d] = ch[x][!d]; if (ch[x][!d]) par[ch[x][!d]] = y;
    ch[x][!d] = y; par[y] = x;
    pull(y); pull(x);
}
void splay(int x) {
    vector<int> stk = {x};
    for (int y = x; !is_root(y); y = par[y]) stk.push_back(par[y]);
    while (!stk.empty()) { push(stk.back()); stk.pop_back(); }
    while (!is_root(x)) {
        int y = par[x];
        if (!is_root(y)) rotate((ch[y][1] == x) == (ch[par[y]][1] == y) ? y : x);
        rotate(x);
    }
}
// Paint the path root..v with color c (it becomes one splay tree), then make v the root.
void up(int v, int c) {
    for (int x = v, last = 0; x; last = x, x = par[x]) {
        splay(x);
        fen_add(col[x], -(sz[ch[x][0]] + 1));    // x and everything above it on its path get repainted
        ch[x][1] = last;                          // the part below x keeps its old color
        pull(x);
    }
    splay(v);
    col[v] = c;
    fen_add(c, sz[v]);
    swap(ch[v][0], ch[v][1]); rev[v] ^= 1;        // make v the root: reverse the path
}
// Step at which v burns: all smaller colors, then the deeper vertices of its own path.
int when(int v) {
    splay(v);
    return fen_sum(col[v] - 1) + sz[ch[v][1]] + 1;
}

int main() {
    scanf("%d %d", &n, &q);
    vector<vector<int>> adj(n + 1);
    for (int i = 0; i < n - 1; i++) {
        int a, b; scanf("%d %d", &a, &b);
        adj[a].push_back(b); adj[b].push_back(a);
    }
    // Root the tree at n (the initial maximum); every vertex starts as its own path.
    vector<int> order = {n};
    vector<bool> seen(n + 1, false);
    seen[n] = true;
    for (size_t i = 0; i < order.size(); i++)
        for (int u : adj[order[i]]) if (!seen[u]) { seen[u] = true; par[u] = order[i]; order.push_back(u); }
    for (int v = 1; v <= n; v++) { sz[v] = 1; col[v] = 0; }
    fen_add(0, n);
    int colors = 0;
    // Performing "up 1", ..., "up n" repaints every vertex and keeps the order of priorities 1..n.
    for (int v = 1; v <= n; v++) up(v, ++colors);
    char type[10];
    while (q--) {
        int v, u;
        scanf("%s %d", type, &v);
        if (type[0] == 'u') up(v, ++colors);
        else if (type[0] == 'w') printf("%d\n", when(v));
        else { scanf("%d", &u); printf("%d\n", when(v) < when(u) ? v : u); }
    }
}
```
--- notes ---
The editorial uses heavy-light decomposition with a set of equal-color intervals in every heavy path instead of a link-cut tree; the complexity is the same.

=== PROBLEM ===
id: ioi-2016-aliens
type: cs
difficulty: 10
category: competitive
title: Aliens
source: IOI 2016, Aliens
url: https://oj.uz/problem/view/IOI16_aliens
tags: dynamic programming, convex hull trick, lagrangian relaxation, aliens trick
time: 8 hr
--- statement ---
An $m \times m$ grid has rows and columns numbered $0, \dots, m-1$. There are $n$ points of interest; point $i$ lies in cell $(r_i, c_i)$ (several points may share a cell). A photo is a square whose two opposite corners lie on the main diagonal: it covers exactly the cells $(x, y)$ with $s \le x \le e$ and $s \le y \le e$ for some $0 \le s \le e < m$. Take at most $k$ photos so that every point of interest is covered, minimizing the number of cells covered by at least one photo. Print that minimum.

(The original task asks for a function `take_photos(n, m, k, r, c)` called by a grader; the format below is that of the sample grader.)

**Input.** The first line holds $n$, $m$, $k$. Each of the next $n$ lines holds $r_i$ and $c_i$.

**Output.** The minimum number of covered cells.

**Constraints.** $1 \le k \le n \le 10^5$, $1 \le m \le 10^6$, $0 \le r_i, c_i < m$. Time limit 2 seconds.

**Example.**

```text
Input:
4 8 2
0 1
3 2
3 5
7 6
Output:
40
```

Photos $[0, 3]$ and $[3, 7]$ cover $16 + 25 - 1 = 40$ cells; so do $[0, 5]$ and $[6, 7]$. With $k = 3$ the answer would be $24$ (photos $[0,1]$, $[2,5]$, $[6,7]$).
--- hint ---
A photo $[s, e]$ covers $(r, c)$ exactly when $s \le \min(r, c)$ and $\max(r, c) \le e$, so each point is an interval. Drop intervals contained in others; sort the rest, and show each photo covers a contiguous group.
--- hint ---
For consecutive photos the union has size $\sum (\text{side})^2 - \sum (\text{overlap of consecutive photos})^2$. This gives an $O(n^2 k)$ DP, and the transition is a convex hull trick in the variable "right end of the group".
--- hint ---
The optimal cost $f(p)$ with exactly $p$ photos is convex in $p$. Charge a penalty $\lambda$ per photo, drop the limit, and binary search $\lambda$ until the unconstrained optimum uses $k$ photos.
--- solution ---
**Key observations.** Map point $i$ to the interval $[\min(r_i,c_i), \max(r_i,c_i)]$. If one interval contains another, the inner one is covered automatically, so remove it. The remaining intervals, sorted by left end, have strictly increasing left ends $L_1 < \dots < L_t$ and right ends $R_1 < \dots < R_t$. Some optimal solution uses photos $[L_{j+1}, R_i]$ for consecutive groups $j+1..i$. For such photos the set of photos containing a given cell is a contiguous range, so inclusion–exclusion over consecutive pairs is exact:
$$\text{area} = \sum_{\text{groups}} (R_i - L_{j+1} + 1)^2 - \sum_{\text{consecutive groups}} \max(0,\, R_j - L_{j+1} + 1)^2 .$$
So with $f_0 = 0$,
$$f_i = \min_{0 \le j < i} \Big( f_j - \max(0, R_j - L_{j+1} + 1)^2 + (R_i - L_{j+1} + 1)^2 \Big) \qquad (\text{the overlap term is } 0 \text{ for } j = 0).$$

**Removing the limit $k$.** The cost satisfies the quadrangle inequality, which makes the optimum with exactly $p$ groups convex in $p$. For a penalty $\lambda \ge 0$ per photo let $g(\lambda) = \min_p (f(p) + \lambda p)$, computed by the DP above with $\lambda$ added to each transition, breaking ties toward fewer photos. Let $\lambda^*$ be the smallest integer for which the tie-broken optimum uses at most $k' = \min(k, t)$ photos. Then $k'$ photos are optimal for $\lambda^*$ too (all costs are integers, so the slopes of $f$ are integers), and the answer is $g(\lambda^*) - \lambda^* k'$. Using at most $k$ photos never helps more than using exactly $k'$, because $f$ is non-increasing up to $t$ photos.

**Algorithm.**

1. Build and filter the intervals ($O(n \log n)$).
2. Binary search $\lambda \in [0, m^2]$. For each $\lambda$, run the DP with a monotone convex hull trick: the candidate $j$ is the line with slope $-2a_j$ and intercept $a_j^2 + f_j - \text{overlap}_j$ where $a_j = L_{j+1} - 1$; slopes decrease and query points $x = R_i$ increase, so a deque suffices, and $f_i = x^2 + \min_j(\text{line}_j(x)) + \lambda$.
3. To make "fewest photos among the cheapest" exact, compare values as pairs (cost, photos); the reference does this by encoding them as cost $\cdot (t+1)$ $+$ photos in 128-bit integers.

**Correctness.** Filtering and the grouping argument show the DP is exact for a fixed number of photos. Convexity of $f$ and integrality give the Lagrangian identity $f(k') = g(\lambda^*) - \lambda^* k'$; exact tie-breaking ensures the binary search predicate is monotone and that $k'$ is attained at $\lambda^*$.

**Complexity.** $O(n \log n + t \log m^2)$, about $40$ linear DP passes.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
typedef __int128 big;

vector<ll> L, R;            // non-dominated intervals, L and R strictly increasing (1-indexed)
int t;
big B;                      // encode (cost, photos) as cost * B + photos, B > max photos

// Minimum over partitions of (area + lambda * photos), ties broken by fewer photos (exact, encoded).
big solve(ll lambda) {
    vector<big> f(t + 1);
    vector<big> slope, icept;  // lines of the lower envelope, slopes decreasing
    size_t head = 0;
    f[0] = 0;
    auto add_line = [&](int j) {   // line for "the next photo starts at interval j+1"
        ll a = L[j + 1] - 1;
        ll ov = (j >= 1 && R[j] >= L[j + 1]) ? (R[j] - L[j + 1] + 1) * (R[j] - L[j + 1] + 1) : 0;
        big m = -2 * (big)a * B, c = (big)(a * a - ov) * B + f[j];
        // drop lines that are never strictly below both neighbours
        while (slope.size() - head >= 2) {
            size_t s = slope.size();
            big m1 = slope[s - 2], c1 = icept[s - 2], m2 = slope[s - 1], c2 = icept[s - 1];
            if ((c - c1) * (m1 - m2) <= (c2 - c1) * (m1 - m)) { slope.pop_back(); icept.pop_back(); }
            else break;
        }
        slope.push_back(m); icept.push_back(c);
    };
    add_line(0);
    for (int i = 1; i <= t; i++) {
        big x = R[i];
        while (slope.size() - head >= 2 && slope[head + 1] * x + icept[head + 1] <= slope[head] * x + icept[head]) head++;
        f[i] = slope[head] * x + icept[head] + x * x * B + (big)lambda * B + 1;
        if (i < t) add_line(i);
    }
    return f[t];
}

int main() {
    int n, m, k;
    scanf("%d %d %d", &n, &m, &k);
    vector<pair<ll, ll>> iv(n);
    for (auto& [l, r] : iv) {
        ll a, b; scanf("%lld %lld", &a, &b);
        l = min(a, b); r = max(a, b);            // a photo [s, e] covers the point iff s <= l and r <= e
    }
    sort(iv.begin(), iv.end(), [](auto& p, auto& q) { return p.first != q.first ? p.first < q.first : p.second > q.second; });
    L = {0}; R = {0};
    for (auto [l, r] : iv)
        if (L.size() == 1 || r > R.back()) { L.push_back(l); R.push_back(r); }   // drop contained intervals
    t = L.size() - 1;
    k = min(k, t);
    B = t + 1;
    // smallest lambda whose optimum (with fewest photos) uses at most k photos
    ll lo = 0, hi = (ll)m * m;
    while (lo < hi) {
        ll mid = (lo + hi) / 2;
        if ((ll)(solve(mid) % B) <= k) hi = mid; else lo = mid + 1;
    }
    big best = solve(lo);
    printf("%lld\n", (ll)(best / B) - lo * k);
}
```
--- notes ---
The technique is now widely called the "Aliens trick" after this problem (also WQS binary search). The subtasks of the original ($n \le 4000$; $n \le 50\,000$ with $k \le 100$) admit $O(n^2)$ with Knuth's optimization and $O(nk)$ with the convex hull trick; only the full task needs the Lagrangian step.

=== PROBLEM ===
id: ioi-2013-wombats
type: cs
difficulty: 10
category: competitive
title: Wombats
source: IOI 2013, Wombats
url: https://oj.uz/problem/view/IOI13_wombats
tags: segment tree, min-plus product, monge matrices, knuth optimization, shortest paths
time: 8 hr
--- statement ---
A city has $R$ horizontal roads (rows $0..R-1$, north to south) and $C$ vertical roads (columns $0..C-1$). Intersection $(P, Q)$ is the crossing of row $P$ and column $Q$. The segment of row $P$ between $(P, Q)$ and $(P, Q+1)$ contains $H[P][Q]$ wombats and can be run in both directions. The segment of column $Q$ between $(P, Q)$ and $(P+1, Q)$ contains $V[P][Q]$ wombats and can be run only southwards. Process events:

- `1 P Q W`: set $H[P][Q] = W$;
- `2 P Q W`: set $V[P][Q] = W$;
- `3 V1 V2`: print the minimum number of wombats passed on a route from $(0, V1)$ to $(R-1, V2)$.

(The original task is function-based, with `init`, `changeH`, `changeV` and `escape`; the format below is that of the sample grader.)

**Input.** The first line holds $R$ and $C$. The next $R$ lines hold $H[P][0..C-2]$, then $R-1$ lines hold $V[P][0..C-1]$. Then a line with $E$, the number of events, and $E$ event lines.

**Output.** One line per event of type 3.

**Constraints.** $2 \le R \le 5000$, $1 \le C \le 200$, at most $500$ changes, at most $200\,000$ queries, all wombat counts between $0$ and $1000$. Time limit 20 seconds, memory 256 MB.

**Example.**

```text
Input:
3 3
1 4
2 1
3 0
5 2 7
1 6 2
4
3 0 2
3 2 0
2 0 1 9
3 0 2
Output:
6
9
9
```

The first route is $(0,0) \to (0,1) \to (1,1) \to (1,2) \to (2,2)$ with $1 + 2 + 1 + 2 = 6$ wombats. After $V[0][1]$ becomes $9$, the best route is $(0,0) \to (1,0) \to (2,0) \to (2,1) \to (2,2)$ with $5 + 1 + 3 + 0 = 9$.
--- hint ---
Without changes, one start column needs one pass per row: relax eastwards, relax westwards, then step south. All $C$ starts cost $O(RC^2)$, too slow to redo after each change.
--- hint ---
For a band of rows, the matrix $M[a][b]$ of cheapest costs from column $a$ at the top of the band to column $b$ just below it composes by min-plus products. Put bands in a segment tree: a change rebuilds one leaf and the $O(\log R)$ products above it.
--- hint ---
A min-plus product of $C \times C$ matrices costs $C^3$. Routes cannot cross without meeting, so the optimal middle column is monotone: $\mathrm{opt}[a][b-1] \le \mathrm{opt}[a][b] \le \mathrm{opt}[a+1][b]$, which gives $O(C^2)$ per product. Leaves holding bands of about $20$ rows keep the memory within the limit.
--- solution ---
**Key observations.** Let a unit for row $P$ be "move along row $P$, then go south along one column" (for the last row, only the first part). The cost matrix of consecutive units is the min-plus product of their matrices. These matrices are Monge: for $a < a'$ and $b < b'$, a route $a \to b'$ and a route $a' \to b$ must share an intersection, and exchanging their tails gives $M[a][b] + M[a'][b'] \le M[a][b'] + M[a'][b]$. Min-plus products of Monge matrices are Monge, and their leftmost optimal middle index $\mathrm{opt}[a][b]$ is non-decreasing in both $a$ and $b$.

**Algorithm.**

1. Split the rows into bands of $20$. A leaf computes its band's matrix by the row-by-row pass for each start column: $O(20 \cdot C^2)$.
2. An internal node stores the product of its children, computed for $a = C-1$ down to $0$ and $b = 0$ up to $C-1$, scanning $k$ only in $[\mathrm{opt}[a][b-1],\ \mathrm{opt}[a+1][b]]$ and keeping the leftmost minimum.
3. A change rebuilds the leaf of its row and the nodes on the path to the root. A query reads $\text{root}[V1][V2]$.

**Correctness.** The leaf pass is a shortest-path computation on a single row (two sweeps suffice on a path) followed by the forced south step. Products of consecutive bands give costs over the union of the bands. The monotone bounds hold for leftmost minima of Monge products, so restricting the scan never misses the minimum.

**Complexity.** With $\mathrm{opt}$ bounds the scanned lengths telescope, so a product costs $O(C^2)$. Build: $O(RC^2)$. Change: $O(20 \cdot C^2 + C^2 \log R)$. Query: $O(1)$. Memory: about $2R/20$ matrices of $C^2$ integers, roughly 80 MB.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

const int BLOCK = 20, INF = 1e9;
int R, C, H[5000][200], V[5000][200];
int leaves;
vector<vector<int>> tree_;                     // tree_[node] = C*C matrix, entry a*C+b
// M[a][b] for a node covering row blocks: cheapest way from column a of its first row
// to column b of the row just below its last row (for the last row: to column b of that row).

void build_leaf(vector<int>& M, int blk) {
    int lo = blk * BLOCK, hi = min(R, lo + BLOCK) - 1;
    vector<int> dist(C);
    for (int a = 0; a < C; a++) {
        fill(dist.begin(), dist.end(), INF);
        dist[a] = 0;
        for (int r = lo; r <= hi; r++) {
            for (int c = 1; c < C; c++) dist[c] = min(dist[c], dist[c - 1] + H[r][c - 1]);       // run east
            for (int c = C - 2; c >= 0; c--) dist[c] = min(dist[c], dist[c + 1] + H[r][c]);      // run west
            if (r < R - 1) for (int c = 0; c < C; c++) dist[c] += V[r][c];                      // go south
        }
        for (int b = 0; b < C; b++) M[a * C + b] = dist[b];
    }
}

// Min-plus product with monotone optimal middle column: opt[a][b-1] <= opt[a][b] <= opt[a+1][b].
void combine(vector<int>& M, const vector<int>& A, const vector<int>& B) {
    vector<int> opt((C + 1) * (C + 1));
    for (int a = C - 1; a >= 0; a--)
        for (int b = 0; b < C; b++) {
            int lo = (b == 0) ? 0 : opt[a * (C + 1) + b - 1];
            int hi = (a == C - 1) ? C - 1 : opt[(a + 1) * (C + 1) + b];
            int best = INF, arg = lo;
            for (int k = lo; k <= hi; k++) {
                int v = A[a * C + k] + B[k * C + b];
                if (v < best) { best = v; arg = k; }   // leftmost minimum
            }
            M[a * C + b] = best;
            opt[a * (C + 1) + b] = arg;
        }
}

void build(int node, int lo, int hi) {
    tree_[node].resize(C * C);
    if (lo == hi) { build_leaf(tree_[node], lo); return; }
    int mid = (lo + hi) / 2;
    build(2 * node, lo, mid);
    build(2 * node + 1, mid + 1, hi);
    combine(tree_[node], tree_[2 * node], tree_[2 * node + 1]);
}

void update(int node, int lo, int hi, int blk) {
    if (lo == hi) { build_leaf(tree_[node], lo); return; }
    int mid = (lo + hi) / 2;
    if (blk <= mid) update(2 * node, lo, mid, blk); else update(2 * node + 1, mid + 1, hi, blk);
    combine(tree_[node], tree_[2 * node], tree_[2 * node + 1]);
}

int main() {
    scanf("%d %d", &R, &C);
    for (int p = 0; p < R; p++) for (int q = 0; q < C - 1; q++) scanf("%d", &H[p][q]);
    for (int p = 0; p < R - 1; p++) for (int q = 0; q < C; q++) scanf("%d", &V[p][q]);
    leaves = (R + BLOCK - 1) / BLOCK;
    tree_.resize(4 * leaves);                  // only about 2 * leaves nodes get matrices
    build(1, 0, leaves - 1);
    int E;
    scanf("%d", &E);
    while (E--) {
        int type, p, q, w;
        scanf("%d %d %d", &type, &p, &q);
        if (type == 3) { printf("%d\n", tree_[1][p * C + q]); continue; }
        scanf("%d", &w);
        if (type == 1) H[p][q] = w; else V[p][q] = w;
        update(1, 0, leaves - 1, p / BLOCK);
    }
}
```
--- notes ---
Without the monotone bounds the product costs $C^3 = 8 \cdot 10^6$ and $500$ changes times $\log(R/20)$ products is too slow; without bands in the leaves the tree needs $2R$ matrices, which exceeds 256 MB. The standard full solution combines both ideas.

=== PROBLEM ===
id: atcoder-agc029-f
type: cs
difficulty: 10
category: competitive
title: Construction of a Tree
source: AtCoder Grand Contest 029, Problem F
url: https://atcoder.jp/contests/agc029/tasks/agc029_f
tags: bipartite matching, hall's theorem, constructive, trees
time: 5 hr
--- statement ---
You are given $N - 1$ subsets $E_1, \dots, E_{N-1}$ of $\{1, \dots, N\}$, each with at least two elements. From each $E_i$ choose two distinct elements $u_i, v_i$ so that the $N - 1$ edges $(u_i, v_i)$ form a tree on the vertices $1, \dots, N$. Print such a choice or report that none exists.

**Input.** The first line holds $N$. Line $i+1$ holds $|E_i|$ followed by the elements of $E_i$.

**Output.** $-1$ if impossible; otherwise $N-1$ lines, the $i$-th holding $u_i$ and $v_i$. Any valid answer is accepted.

**Constraints.** $2 \le N \le 10^5$, $2 \le |E_i| \le N$, $\sum |E_i| \le 2 \cdot 10^5$. Time limit 4 seconds.

**Example.**

```text
Input:
5
2 1 3
3 1 2 4
3 2 3 4
2 4 5
Output:
3 1
4 2
4 3
5 4
```

If instead the sets were $\{1,2\}$, $\{1,2,3\}$, $\{1,2\}$ with $N = 4$, the answer would be $-1$: the first and third sets both force the edge $1$–$2$.
--- hint ---
Root a hypothetical answer at some vertex $r$. Each edge has a lower endpoint, and these are distinct and different from $r$. So each set can be assigned its own vertex, and one vertex is left over.
--- hint ---
A matching that saturates all $N-1$ sets is necessary. Given one, grow a tree from the unmatched vertex: whenever a vertex already in the tree lies in an unused set, attach that set's matched vertex to it.
--- hint ---
If the growth stops early, look at the unused sets: where can their elements be? Count them against the vertices not yet in the tree.
--- solution ---
**Key observations.** If a tree exists, root it anywhere; mapping each edge to its lower endpoint is a matching between the sets and $N - 1$ distinct vertices. So a saturating matching is necessary. Conversely, suppose we have one, with unmatched vertex $r$.

**Algorithm.**

1. Find a maximum bipartite matching between sets and vertices (Hopcroft–Karp). If its size is below $N - 1$, print $-1$.
2. BFS from $r$. When vertex $u$ is taken from the queue, every not-yet-used set $E_i$ containing $u$ becomes used, gets the edge $(u, m_i)$ where $m_i$ is its matched vertex, and $m_i$ joins the queue.
3. If all $N - 1$ sets were used, print the edges; otherwise print $-1$.

**Correctness.** Visited vertices are $r$ and the matched vertices of used sets, so $m_i$ is new when it is attached: the output is connected, has $N - 1$ edges and $N$ vertices, hence is a tree, and each edge lies in its set. If the BFS stops with $k > 0$ unused sets, none of them contains a visited vertex, so all their elements lie among the $N - (N - 1 - k) - 1 = k$ unvisited vertices. Any choice of $k$ edges from these sets lies on $k$ vertices and therefore contains a cycle, so no tree exists at all (independently of which matching was found).

**Complexity.** $O\big((\sum |E_i|) \sqrt{N}\big)$ for Hopcroft–Karp and $O(\sum |E_i|)$ for the BFS.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;

int n, m;                                   // m = n - 1 sets
vector<vector<int>> sets_, has;             // sets_[i] = elements of set i, has[v] = sets containing v
vector<int> match_set, match_vertex, dist_;

// Hopcroft-Karp: sets on the left, vertices on the right.
bool bfs() {
    queue<int> q;
    bool found = false;
    for (int i = 0; i < m; i++) {
        if (match_set[i] < 0) { dist_[i] = 0; q.push(i); } else dist_[i] = -1;
    }
    while (!q.empty()) {
        int i = q.front(); q.pop();
        for (int v : sets_[i]) {
            int j = match_vertex[v];
            if (j < 0) found = true;
            else if (dist_[j] < 0) { dist_[j] = dist_[i] + 1; q.push(j); }
        }
    }
    return found;
}
bool dfs(int i) {
    for (int v : sets_[i]) {
        int j = match_vertex[v];
        if (j < 0 || (dist_[j] == dist_[i] + 1 && dfs(j))) { match_set[i] = v; match_vertex[v] = i; return true; }
    }
    dist_[i] = -1;
    return false;
}

int main() {
    scanf("%d", &n);
    m = n - 1;
    sets_.resize(m); has.resize(n + 1);
    for (int i = 0; i < m; i++) {
        int c; scanf("%d", &c);
        sets_[i].resize(c);
        for (int& v : sets_[i]) { scanf("%d", &v); has[v].push_back(i); }
    }
    match_set.assign(m, -1); match_vertex.assign(n + 1, -1); dist_.assign(m, -1);
    int matched = 0;
    while (bfs()) for (int i = 0; i < m; i++) if (match_set[i] < 0 && dfs(i)) matched++;
    if (matched < m) { puts("-1"); return 0; }
    // Grow the tree from the unmatched vertex: a set touching the tree attaches its matched vertex.
    int root = 1;
    while (match_vertex[root] >= 0) root++;
    vector<pair<int, int>> edge(m);
    vector<bool> used(m, false);
    queue<int> q;
    q.push(root);
    int done = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int i : has[u]) {
            if (used[i]) continue;
            used[i] = true; done++;
            edge[i] = {u, match_set[i]};
            q.push(match_set[i]);
        }
    }
    if (done < m) { puts("-1"); return 0; }
    for (auto [u, v] : edge) printf("%d %d\n", u, v);
}
```
--- notes ---
The proof also gives a Hall-type criterion: a tree exists if and only if every $k$ of the sets together contain at least $k + 1$ vertices, for every $1 \le k \le N - 1$.

=== PROBLEM ===
id: cf-1033g
type: cs
difficulty: 10
category: competitive
title: Chip Game: Counting Outcomes Over All Move Sizes
source: Codeforces 1033G
url: https://codeforces.com/problemset/problem/1033/G
tags: game theory, partizan games, sweep line, counting
time: 8 hr
--- statement ---
There are $n$ piles with $v_1, \dots, v_n$ chips. Alice picks an integer $a \in [1, m]$ and Bob picks $b \in [1, m]$. On her turn Alice removes exactly $a$ chips from some pile with at least $a$ chips; on his turn Bob removes exactly $b$ chips from some pile with at least $b$ chips. A player who cannot move loses. For a fixed pair $(a, b)$ with optimal play, exactly one of the following holds: Alice wins whoever starts; Bob wins whoever starts; the first player wins; the second player wins. Over all $m^2$ pairs $(a, b)$, count how many fall into each class.

**Input.** The first line holds $n$ and $m$. The second line holds $v_1, \dots, v_n$.

**Output.** Four integers: the number of pairs won by Alice, by Bob, by the first player, by the second player.

**Constraints.** $1 \le n \le 100$, $1 \le m \le 10^5$, $1 \le v_i \le 10^{18}$. Time limit 5 seconds.

**Example.**

```text
Input:
2 4
3 7
Output:
6 6 2 2
```

For instance $(a, b) = (1, 2)$ is won by Alice: the residues modulo $3$ are $0$ and $1$, and the pile with residue $1$ admits only Alice's move.
--- hint ---
The case $a = b$ is a parity count. For $a < b$, show that replacing every $v_i$ by $v_i \bmod (a + b)$ does not change the outcome: whenever the loser makes a move that would not exist in the reduced game, the winner answers in the same pile so that $a + b$ chips disappear in total.
--- hint ---
For $a < b$ and $r = v \bmod (a+b)$ there are four kinds of piles: $r < a$ (dead), $a \le r < b$ (only Alice can move), $b \le r < 2a$ (any single move kills it), $r \ge \max(2a, b)$ (Alice can turn it into an Alice-only pile, Bob can only kill it). Decide the outcome from the numbers of piles of each kind.
--- hint ---
Group the pairs by $s = a + b$. For fixed $s$ and one pile, each kind holds for $a$ in at most one interval. Sort the $O(n)$ interval endpoints and sweep, giving $O(m \cdot n \log n)$ overall.
--- solution ---
**Key observations.** Write $x = \min(a,b)$, $y = \max(a,b)$; call the player with move size $x$ the *small* player. If $a = b$, every move removes $a$ chips and the number of moves is $\sum_i \lfloor v_i / a \rfloor$ regardless of play, so its parity decides between first and second player.

For $x < y$, reduce the piles modulo $s = x + y$ (first hint). With $r = v \bmod s$, the kinds are: dead ($r < x$); small-only ($x \le r < y$; the big player has no move there, ever); type A ($y \le r < 2x$; after any move the pile is dead); type B ($r \ge \max(2x, y)$; the small player's move leaves $r - x \in [x, y)$, a small-only pile, the big player's move leaves $r - y < x$, dead). Let $c_A$, $c_B$ be the numbers of type A and B piles.

1. If a small-only pile exists, the small player wins whoever starts: the big player's moves only exist in type A/B piles and each kills one, so the small player answers each by moving in another A/B pile while one remains, and keeps the small-only pile as a spare move for the end.
2. Else if $c_B \ge 2$, the small player wins: moving first, she converts a B pile into case 1; moving second, at least one B pile survives the opponent's first move and she converts it.
3. Else if $c_B = 1$: if the small player starts, she converts it and wins. If the big player starts, he must kill the B pile (otherwise it gets converted), leaving $c_A$ single-move piles with the small player to move; she wins if and only if $c_A$ is odd. So the first player wins when $c_A + 1$ is odd, and the small player wins otherwise.
4. Else only type A piles matter, each worth exactly one move: the first player wins if and only if $c_A$ is odd.

By symmetry the pair $(y, x)$ has the same outcome with the roles of Alice and Bob swapped, so Alice's and Bob's counts are equal.

**Algorithm.** Count the $a = b$ pairs directly in $O(nm)$. For each $s$ from $3$ to $2m$, the valid $x$ form $[\max(1, s - m),\ \lfloor (s-1)/2 \rfloor]$ (intersected with $[1, m]$). For each pile with $r = v \bmod s$, as a function of $x$: small-only for $x \le \min(r, s - r - 1)$; type B for $s - r \le x \le \lfloor r/2 \rfloor$; type A for $\max(s - r, \lfloor r/2 \rfloor + 1) \le x \le r$; dead otherwise. Turn these intervals into $+1/-1$ events, sort them, sweep, and add the length of each constant segment to the class given by rules 1–4. Each $x$ contributes once with Alice as the small player and once with Bob as the small player.

**Correctness.** The reduction lemma and the case analysis determine the outcome of every pair; the sweep evaluates the case analysis on every $x$ exactly once per $s$.

**Complexity.** $O(nm + m \cdot n \log n)$; about two seconds for the largest inputs.

**Reference implementation.**

```cpp
#include <bits/stdc++.h>
using namespace std;
typedef long long ll;
typedef unsigned long long ull;

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    vector<ull> v(n);
    for (auto& x : v) scanf("%llu", &x);
    ll small_wins = 0, first = 0, second = 0;   // counts over ordered pairs with a < b (by symmetry also a > b)
    ll first_eq = 0, second_eq = 0;            // pairs with a = b
    for (int a = 1; a <= m; a++) {             // a = b: the total number of moves is fixed
        int parity = 0;
        for (ull x : v) parity ^= (x / a) & 1;
        (parity ? first_eq : second_eq)++;
    }
    // Pairs with x = min(a, b) < y = max(a, b), grouped by s = x + y. Only v mod s matters.
    // For a pile with r = v mod s, as a function of x (with y = s - x):
    //   r < x            : nobody can move (ignore)
    //   x <= r < y       : only the smaller player can move -> smaller player wins outright
    //   y <= r < 2x      : one move by either player kills the pile (type 3)
    //   max(2x, y) <= r  : smaller player can turn it into a winning pile (type 4)
    vector<array<ll, 3>> ev;                   // (position, kind, +1/-1); kind 0 = only-smaller, 1 = type 3, 2 = type 4
    for (ll s = 3; s <= 2LL * m; s++) {
        ll lo = max(1LL, s - m), hi = min((ll)m, (s - 1) / 2);
        if (lo > hi) continue;
        ev.clear();
        auto add = [&](ll l, ll r, ll kind) {
            l = max(l, lo); r = min(r, hi);
            if (l <= r) { ev.push_back({l, kind, 1}); ev.push_back({r + 1, kind, -1}); }
        };
        for (ull x : v) {
            ll r = x % s;
            add(1, min(r, s - r - 1), 0);
            add(s - r, r / 2, 2);
            add(max(s - r, r / 2 + 1), r, 1);
        }
        sort(ev.begin(), ev.end());
        ll cnt[3] = {0, 0, 0}, cur = lo;
        auto classify = [&](ll len) {
            if (len <= 0) return;
            if (cnt[0] > 0 || cnt[2] >= 2) small_wins += len;
            else if (cnt[2] == 1) ((cnt[1] + 1) % 2 ? first : small_wins) += len;
            else (cnt[1] % 2 ? first : second) += len;
        };
        for (size_t i = 0; i < ev.size(); ) {
            ll pos = ev[i][0];
            classify(pos - cur);
            for (; i < ev.size() && ev[i][0] == pos; i++) cnt[ev[i][1]] += ev[i][2];
            cur = pos;
        }
        classify(hi + 1 - cur);
    }
    // each unordered pair {x, y} gives (a, b) = (x, y) and (y, x): Alice is the smaller player in one of them
    printf("%lld %lld %lld %lld\n", small_wins, small_wins, 2 * first + first_eq, 2 * second + second_eq);
}
```
--- notes ---
In combinatorial game theory terms, small-only piles are positive integers, type A piles are $*$ and type B piles are $\{n \mid 0\}$ games; there are no negative components, which is why the case analysis is so short. The editorial asks, as a bonus, for a solution without the $\log$ factor.
