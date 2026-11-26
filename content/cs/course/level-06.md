Course review problems (algorithms, theory of computation, NLP, deep learning), difficulty 6.

=== PROBLEM ===
id: cc-fks-perfect-hashing
type: cs
difficulty: 6
category: course
title: Two-Level Perfect Hashing in Linear Space
source: MIT 6.1220 style · CLRS (3rd ed.) §11.5
url: https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/
tags: hashing, perfect hashing, universal hashing, markov inequality
time: 35 min
--- statement ---
You are given a static set $S$ of $n$ keys and a universal hash family for every table size. Build a two-level table: a first-level hash $h$ into $m = n$ buckets, where bucket $j$ receives $n_j$ keys, and for each bucket a second-level table of size $m_j = n_j^2$ with its own hash $h_j$.

1. Show that $\E\big[\sum_j n_j^2\big] < 2n$.
2. Show that a random $h_j$ from a universal family on $n_j^2$ slots is collision-free on bucket $j$ with probability at least $1/2$.
3. Describe a construction that retries bad choices, and show that it uses $O(n)$ space in the worst case, $O(n)$ expected construction time, and $O(1)$ worst-case lookup time.
--- hint ---
$\sum_j n_j^2 = n + 2 \cdot \#\{\text{unordered pairs of keys that collide under } h\}$.
--- hint ---
For part 2, bound the expected number of colliding pairs in bucket $j$ and use Markov's inequality.
--- solution ---
1. Since $n_j^2 = n_j + 2\binom{n_j}{2}$, we have $\sum_j n_j^2 = n + 2X$ where $X$ is the number of colliding pairs. Universality gives $\E[X] \le \binom n2 \cdot \frac1n = \frac{n-1}{2}$, so $\E[\sum_j n_j^2] \le n + (n-1) = 2n - 1 < 2n$.

2. With $n_j^2$ slots, the expected number of colliding pairs in bucket $j$ is at most $\binom{n_j}{2}/n_j^2 < 1/2$. By Markov's inequality, $\Pr[\text{at least one collision}] < 1/2$.

3. Construction: pick $h$; if $\sum_j n_j^2 \ge 4n$, pick again. By Markov and part 1, $\Pr[\sum_j n_j^2 \ge 4n] < 1/2$, so the expected number of tries is at most $2$, each costing $O(n)$. Then for each bucket, pick $h_j$ until it is collision-free; by part 2 the expected number of tries is at most $2$, each costing $O(n_j)$ to check (plus $O(n_j^2)$ to clear the table, which also sums to $O(n)$). Total expected time is $O(n + \sum_j n_j^2) = O(n)$.

The final structure stores $n$ first-level slots, $\sum_j n_j^2 < 4n$ second-level slots, and $O(1)$ words describing each hash function, so $O(n)$ space in the worst case. A lookup evaluates $h$, then $h_j$, and compares with one stored key: $O(1)$ in the worst case.

=== PROBLEM ===
id: cc-project-selection-min-cut
type: cs
difficulty: 6
category: course
title: Project Selection as a Minimum Cut
source: MIT 6.1220 style · Kleinberg–Tardos §7.11 (instance is original)
tags: max flow, min cut, reductions, closure
time: 40 min
answer: $5$, by choosing $\{B, D, E, F, G, H\}$
accept: 5
--- statement ---
There are projects $A, \dots, H$ with profits (negative profit means cost):

| project | A | B | C | D | E | F | G | H |
|---|---|---|---|---|---|---|---|---|
| profit | $+5$ | $+7$ | $-8$ | $-4$ | $+5$ | $-6$ | $+6$ | $-3$ |

Prerequisites: $A$ needs $C$ and $D$; $B$ needs $D$ and $F$; $C$ needs $H$; $E$ needs $F$ and $H$; $G$ needs $H$. A chosen set must contain the prerequisites of each of its members.

1. Reduce the general problem (maximize total profit of a prerequisite-closed set) to a minimum $s$–$t$ cut, and prove the reduction correct.
2. Find the maximum profit for this instance and a set achieving it.
--- hint ---
Connect $s$ to each profitable project with capacity equal to its profit, each costly project to $t$ with capacity equal to its cost, and each prerequisite edge with infinite capacity.
--- hint ---
For a set $X$ of projects, the cut $(\{s\} \cup X, \text{rest})$ is finite exactly when $X$ is closed. What is its capacity in terms of the profit of $X$?
--- solution ---
1. Let $P = \sum_{p_i > 0} p_i$. Build a network with edges $s \to i$ of capacity $p_i$ for $p_i > 0$, $i \to t$ of capacity $-p_i$ for $p_i < 0$, and $i \to j$ of capacity $\infty$ whenever $i$ needs $j$. For a set $X$ of projects consider the cut $(\{s\} \cup X, \overline X \cup \{t\})$. It cuts an infinite edge exactly when some $i \in X$ needs some $j \notin X$, so it is finite iff $X$ is closed. For closed $X$ its capacity is
$$\sum_{i \notin X,\, p_i > 0} p_i + \sum_{i \in X,\, p_i < 0} (-p_i) = P - \sum_{i \in X} p_i.$$
Every finite cut has this form, so a minimum cut corresponds to a closed set of maximum profit, and the maximum profit is $P - (\text{min cut}) = P - (\text{max flow})$.

2. Here $P = 5 + 7 + 5 + 6 = 23$ and the maximum flow is $18$, so the best profit is $5$. Directly: $B$ alone costs $D + F$ for $7 - 4 - 6 = -3$, $E$ alone costs $F + H$ for $5 - 6 - 3 = -4$, $G$ alone gives $6 - 3 = 3$, and $A$ forces $C, D, H$ for $5 - 8 - 4 - 3 < 0$. Taking $B, E, G$ together shares $F$ and $H$: $7 + 5 + 6 - 4 - 6 - 3 = 5$. Adding $A$ (and $C$) changes the total by $5 - 8 = -3$. Checking all $2^8$ subsets confirms that $\{B, D, E, F, G, H\}$ is the unique optimum, with profit $5$.

=== PROBLEM ===
id: cc-complement-of-ww-is-context-free
type: cs
difficulty: 6
category: course
title: The Complement of $\{ww\}$ Is Context-Free
source: MIT 18.404 style · adapted from Sipser, Chapter 2 problems
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: context-free languages, grammars, closure properties
time: 40 min
--- statement ---
Let $\Sigma = \{0, 1\}$. The language $\{ww : w \in \Sigma^*\}$ is not context-free. Prove that its complement
$$\overline{L} = \{ s \in \Sigma^* : s \ne ww \text{ for every } w \}$$
is context-free by giving a context-free grammar and proving it correct. Conclude that the context-free languages are not closed under complement.
--- hint ---
Odd-length strings are easy. An even-length string $s$ of length $2n$ is in $\overline L$ iff $s_i \ne s_{n+i}$ for some $i$.
--- hint ---
Write such an $s$ as $x\,a\,y\;x'\,b\,y'$ with $\abs{x} = \abs{x'}$, $\abs{y} = \abs{y'}$, $a \ne b$. Now regroup the middle part $y x'$.
--- solution ---
Let $E$ be the even-length strings not of the form $ww$. Then $\overline L = (\text{odd-length strings}) \cup E$, and the odd-length strings are regular.

**Claim.** $E = A_0 A_1 \cup A_1 A_0$, where $A_c = \{ u\,c\,v : u, v \in \Sigma^*,\ \abs u = \abs v \}$ is the set of odd-length strings with middle symbol $c$.

$(\subseteq)$ Let $s \in E$ with $\abs s = 2n$ and $s_i \ne s_{n+i}$. Write $s = x\,a\,y\,x'\,b\,y'$ with $\abs x = \abs{x'} = i - 1$, $\abs y = \abs{y'} = n - i$, $a = s_i$, $b = s_{n+i}$. The middle part $yx'$ has length $(n - i) + (i - 1)$; split it instead as $x''y''$ with $\abs{x''} = i - 1$ and $\abs{y''} = n - i$. Then $s = (x\,a\,x'')(y''\,b\,y')$ with the first factor in $A_a$ and the second in $A_b$, and $a \ne b$.

$(\supseteq)$ Let $s = (u\,a\,v)(u'\,b\,v')$ with $\abs u = \abs v = k$, $\abs{u'} = \abs{v'} = \ell$, $a \ne b$. Then $\abs s = 2(k + \ell + 1)$ is even with $n = k + \ell + 1$, and $a$ is at position $k + 1$ while $b$ is at position $2k + 1 + \ell + 1 = n + (k + 1)$. So $s_{k+1} \ne s_{n + k + 1}$ and $s$ is not of the form $ww$.

**Grammar.**

```text
S  -> O | A0 A1 | A1 A0
O  -> X | X X O
A0 -> X A0 X | 0
A1 -> X A1 X | 1
X  -> 0 | 1
```

$O$ generates the odd-length strings and $A_c$ generates $\{u\,c\,v : \abs u = \abs v\}$, so $S$ generates $\overline L$.

**Closure.** If CFLs were closed under complement, then $\{ww\}$, the complement of the context-free $\overline L$, would be context-free, which it is not.

=== PROBLEM ===
id: cc-savitch-theorem
type: cs
difficulty: 6
category: course
title: Prove Savitch's Theorem
source: MIT 18.404 style · Sipser §8.1
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: space complexity, savitch, nondeterminism
time: 40 min
--- statement ---
Prove Savitch's theorem: for every function $f(n) \ge \log n$ (you may assume $f$ is space constructible),
$$\mathrm{NSPACE}(f(n)) \subseteq \mathrm{SPACE}(f(n)^2).$$
Then explain why the same recursion does not show $\mathrm{NP} \subseteq \mathrm{P}$, and conclude $\mathrm{PSPACE} = \mathrm{NPSPACE}$.
--- hint ---
Define a procedure $\mathrm{CANYIELD}(c_1, c_2, t)$ that decides whether configuration $c_1$ can reach $c_2$ in at most $t$ steps, by trying every possible midpoint.
--- hint ---
How many configurations does an $f(n)$-space machine have, and how deep does the recursion go?
--- solution ---
Let $N$ be an NTM deciding $A$ in space $f(n)$. Modify $N$ so that before accepting it clears its work tape and moves its heads to the left end, giving a unique accepting configuration $c_{\text{acc}}$. A configuration (state, head positions, work-tape contents) takes $O(f(n))$ space to write (the input head position needs $\log n \le f(n)$ bits), and there are at most $2^{d f(n)}$ configurations for some constant $d$.

Define
- $\mathrm{CANYIELD}(c_1, c_2, 1)$: accept iff $c_1 = c_2$ or $c_1$ yields $c_2$ in one step of $N$.
- $\mathrm{CANYIELD}(c_1, c_2, t)$ for $t > 1$: for each configuration $c_m$ of size at most $f(n)$, if $\mathrm{CANYIELD}(c_1, c_m, \ceil{t/2})$ and $\mathrm{CANYIELD}(c_m, c_2, \floor{t/2})$ both accept, accept. If none works, reject.

Correctness is by induction on $t$: a path of length at most $t$ has a midpoint splitting it into paths of lengths at most $\ceil{t/2}$ and $\floor{t/2}$, and conversely two such paths concatenate.

The deterministic machine $M$ computes $f(n)$ (space constructibility), and runs $\mathrm{CANYIELD}(c_{\text{start}}, c_{\text{acc}}, 2^{d f(n)})$. Any accepting computation can be shortened to one without repeated configurations, of length at most $2^{df(n)}$. The recursion depth is $\log_2 2^{df(n)} = O(f(n))$, and each level stores $c_1, c_2, c_m, t$ in $O(f(n))$ space, reusing the space when a call returns. Total space $O(f(n)^2)$.

The running time satisfies $T(t) = 2 \cdot 2^{df(n)} \cdot T(t/2)$, which gives $2^{O(f(n)^2)}$: the recursion saves space by recomputing, so it gives no polynomial-time simulation.

Since $\mathrm{NSPACE}(n^k) \subseteq \mathrm{SPACE}(n^{2k})$, every language in NPSPACE is in PSPACE, so $\mathrm{PSPACE} = \mathrm{NPSPACE}$.
--- notes ---
Without space constructibility, try $f = 1, 2, 3, \dots$ in turn and check at each stage whether $N$ can reach any configuration using more space than the current bound (Sipser §8.1).

=== PROBLEM ===
id: cc-kneser-ney-continuation
type: cs
difficulty: 6
category: course
title: Interpolated Kneser–Ney by Hand
source: Original
url: https://web.stanford.edu/~jurafsky/slp3/
tags: n-gram, language models, smoothing, kneser-ney
time: 30 min
answer: $P_{KN}(\text{san} \mid \text{visited}) = \frac{9}{40}$
accept: 9/40 | 0.225
--- statement ---
Train an interpolated Kneser–Ney bigram model with discount $d = 0.75$ on

```text
<s> i like san francisco </s>
<s> i like san francisco </s>
<s> i visited san francisco </s>
<s> i like tea </s>
<s> you drink tea </s>
<s> you visited paris </s>
```

using
$$P_{KN}(w \mid v) = \frac{\max(C(v\,w) - d, 0)}{C(v)} + \lambda(v)\, P_{\text{cont}}(w), \qquad \lambda(v) = \frac{d}{C(v)}\,\abs{\{w' : C(v\,w') > 0\}},$$
$$P_{\text{cont}}(w) = \frac{\abs{\{v' : C(v'\,w) > 0\}}}{\abs{\{(v', w') : C(v'\,w') > 0\}}},$$
where $C(v) = \sum_{w} C(v\,w)$ counts $v$ as the first word of a bigram.

1. Compute $P_{KN}(\text{san} \mid \text{visited})$.
2. Compute $P_{KN}(\text{tea} \mid \text{visited})$ and $P_{KN}(\text{francisco} \mid \text{visited})$. Both bigrams are unseen, and `francisco` is more frequent than `tea`. Which gets more probability, and why?
--- hint ---
List the distinct bigram types. There are $15$.
--- hint ---
`visited` is followed by two distinct words, each once, so $C(\text{visited}) = 2$ and $\lambda(\text{visited}) = 0.75$.
--- solution ---
The $15$ bigram types are `<s> i`, `<s> you`, `i like`, `i visited`, `like san`, `like tea`, `san francisco`, `francisco </s>`, `visited san`, `visited paris`, `tea </s>`, `you drink`, `drink tea`, `you visited`, `paris </s>`.

Continuation counts: `san` follows $\{\text{like}, \text{visited}\}$, `tea` follows $\{\text{like}, \text{drink}\}$, `francisco` follows only `san`. So $P_{\text{cont}}(\text{san}) = P_{\text{cont}}(\text{tea}) = 2/15$ and $P_{\text{cont}}(\text{francisco}) = 1/15$.

For the context `visited`: $C(\text{visited}) = 2$ and $\lambda(\text{visited}) = 0.75 \cdot 2/2 = 0.75$.

1. $P_{KN}(\text{san} \mid \text{visited}) = \frac{1 - 0.75}{2} + 0.75 \cdot \frac{2}{15} = 0.125 + 0.1 = \frac{9}{40}$.
2. $P_{KN}(\text{tea} \mid \text{visited}) = 0.75 \cdot \frac{2}{15} = 0.1$ and $P_{KN}(\text{francisco} \mid \text{visited}) = 0.75 \cdot \frac{1}{15} = 0.05$.

`tea` gets twice the probability even though `francisco` occurs $3$ times and `tea` only $2$. Kneser–Ney backs off to how many different contexts a word completes, not how often it occurs: `francisco` is frequent only after `san`, so it is a poor guess after a new context. A unigram backoff would make the opposite choice.

The probabilities for context `visited` sum to $1$: the discounted counts give $2 \cdot 0.125 = 0.25$ and $\lambda = 0.75$ times $\sum_w P_{\text{cont}}(w) = 1$.

=== PROBLEM ===
id: cc-layernorm-backward
type: cs
difficulty: 6
category: course
title: The Backward Pass of Layer Normalization
source: Original
url: https://arxiv.org/abs/1607.06450
tags: normalization, backpropagation, jacobians
time: 35 min
answer: $\nabla_x y_1 = \tfrac16(1, 1, 1, -1, -1, -1)$
accept: (1/6,1/6,1/6,-1/6,-1/6,-1/6)
--- statement ---
Layer normalization without the affine part maps $x \in \R^d$ to $y = (x - \mu\mathbf 1)/\sigma$, where $\mu = \frac1d \sum_i x_i$ and $\sigma^2 = \frac1d \sum_i (x_i - \mu)^2$ (take $\epsilon = 0$).

1. Let $g = \partial L / \partial y$. Show that
$$\frac{\partial L}{\partial x} = \frac{1}{\sigma}\Big(g - \bar g\,\mathbf 1 - \overline{g \odot y}\; y\Big),$$
where $\bar g = \frac1d\sum_i g_i$ and $\overline{g \odot y} = \frac1d \sum_i g_i y_i$.
2. Show that $\partial L/\partial x$ is orthogonal to both $\mathbf 1$ and $y$, and explain why this had to happen.
3. For $x = (5, 2, 2, 3, 3, 3)$, compute $\nabla_x y_1$. Explain the sign of $\partial y_1/\partial x_2$.
--- hint ---
Use $\partial \mu/\partial x_j = 1/d$ and $\partial \sigma/\partial x_j = (x_j - \mu)/(d\sigma) = y_j/d$.
--- hint ---
$y$ does not change if you add a constant to every $x_i$ or scale $x$ about its mean. What does that say about directional derivatives?
--- solution ---
1. From $y_i = (x_i - \mu)/\sigma$,
$$\frac{\partial y_i}{\partial x_j} = \frac{\delta_{ij} - 1/d}{\sigma} - \frac{x_i - \mu}{\sigma^2}\cdot\frac{y_j}{d} = \frac1\sigma\Big(\delta_{ij} - \frac1d - \frac{y_i y_j}{d}\Big).$$
So $\partial L/\partial x_j = \sum_i g_i\, \partial y_i/\partial x_j = \frac1\sigma\big(g_j - \bar g - \overline{g\odot y}\, y_j\big)$.

2. The Jacobian is $J = \frac1\sigma\big(I - \frac1d \mathbf 1 \mathbf 1^\top - \frac1d y y^\top\big)$, which is symmetric. Since $\sum_i y_i = 0$ and $\sum_i y_i^2 = d$, we get $J\mathbf 1 = 0$ and $J y = \frac1\sigma(y - 0 - y) = 0$. Hence $\langle \partial L/\partial x, \mathbf 1\rangle = g^\top J \mathbf 1 = 0$ and likewise for $y$. This had to happen because $y$ is invariant under $x \mapsto x + c\mathbf 1$ and under $x \mapsto \mu\mathbf 1 + s(x - \mu \mathbf 1)$ for $s > 0$, whose tangent directions at $x$ are $\mathbf 1$ and $x - \mu\mathbf 1 = \sigma y$. The loss cannot change along those directions.

3. Here $\mu = 3$, $x - \mu\mathbf 1 = (2, -1, -1, 0, 0, 0)$, $\sigma^2 = 6/6 = 1$, so $y = (2, -1, -1, 0, 0, 0)$. Row $1$ of $J$ is $\delta_{1j} - \frac16 - \frac{2 y_j}{6}$:
$$\nabla_x y_1 = \Big(1 - \tfrac16 - \tfrac46,\ -\tfrac16 + \tfrac26,\ -\tfrac16 + \tfrac26,\ -\tfrac16,\ -\tfrac16,\ -\tfrac16\Big) = \tfrac16(1, 1, 1, -1, -1, -1).$$
Raising $x_2$ (which is below the mean) pulls it toward the others, shrinking $\sigma$; dividing by a smaller $\sigma$ enlarges $y_1$ more than the small rise in $\mu$ reduces it. A finite-difference check confirms all six entries.

=== PROBLEM ===
id: cc-vae-elbo-gap
type: cs
difficulty: 6
category: course
title: The ELBO Gap in a Linear-Gaussian Model
source: Original
url: https://arxiv.org/abs/1312.6114
tags: vae, variational inference, elbo, kl divergence
time: 35 min
answer: gap $= \frac{1 - \ln 2}{2} \approx 0.153$ at $m = 1$
accept: (1-ln2)/2 | 0.153 | 0.1534
--- statement ---
1. For a latent-variable model $p(x, z) = p(z)p(x \mid z)$ and any density $q(z)$, show that
$$\log p(x) = \underbrace{\E_{q}[\log p(x \mid z)] - \mathrm{KL}(q \,\|\, p(z))}_{\text{ELBO}(q)} + \mathrm{KL}\big(q \,\|\, p(z \mid x)\big).$$
2. Show that $\mathrm{KL}\big(\mathcal N(\mu, \operatorname{diag}\sigma^2) \,\|\, \mathcal N(0, I)\big) = \frac12 \sum_i \big(\mu_i^2 + \sigma_i^2 - 1 - \log \sigma_i^2\big)$.
3. Take $p(z) = \mathcal N(0, 1)$, $p(x \mid z) = \mathcal N(z, 1)$, and a variational family with fixed variance, $q(z) = \mathcal N(m, 1)$. For the observation $x = 2$, find the $m$ that maximizes the ELBO and the remaining gap $\log p(x) - \text{ELBO}$.
--- hint ---
For part 1, write $\log p(x) = \E_q[\log p(x, z) - \log q(z)] + \E_q[\log q(z) - \log p(z \mid x)]$.
--- hint ---
The exact posterior is $\mathcal N(x/2, 1/2)$. The best $q$ in the family matches its mean but cannot match its variance.
--- solution ---
1. Since $p(x) = p(x,z)/p(z \mid x)$ for every $z$, take $\E_q$ of $\log p(x) = \log\frac{p(x,z)}{q(z)} + \log\frac{q(z)}{p(z\mid x)}$. The second term's expectation is $\mathrm{KL}(q\|p(z\mid x)) \ge 0$, and the first is $\E_q[\log p(x\mid z)] + \E_q[\log p(z) - \log q(z)] = \E_q[\log p(x \mid z)] - \mathrm{KL}(q\|p(z))$.

2. The KL is a sum over coordinates. For one coordinate,
$$\E_q\Big[\log\frac{q}{p}\Big] = \E_q\Big[-\tfrac12\log\sigma^2 - \tfrac{(z-\mu)^2}{2\sigma^2} + \tfrac{z^2}{2}\Big] = -\tfrac12\log\sigma^2 - \tfrac12 + \tfrac12(\mu^2 + \sigma^2).$$

3. With $q = \mathcal N(m, 1)$: $\E_q[\log p(x\mid z)] = -\frac12\log 2\pi - \frac12\big((x-m)^2 + 1\big)$ and $\mathrm{KL}(q\|p(z)) = m^2/2$. Maximizing $-\frac12(x-m)^2 - \frac12 m^2$ gives $m = x/2 = 1$, and
$$\text{ELBO} = -\tfrac12\log 2\pi - 1 - \tfrac12 \approx -2.4189.$$
The marginal is $x \sim \mathcal N(0, 2)$, so $\log p(2) = -\frac12 \log 4\pi - 1 \approx -2.2655$. The gap equals $\mathrm{KL}(\mathcal N(1,1)\,\|\,\mathcal N(1, \tfrac12))$:
$$\log\frac{\sqrt{1/2}}{1} + \frac{1}{2 \cdot \frac12} - \frac12 = \frac{1 - \ln 2}{2} \approx 0.153.$$
The ELBO is tight only if the family contains the true posterior; here the posterior variance $1/2$ is out of reach.
