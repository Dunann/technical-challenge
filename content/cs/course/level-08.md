Course review problems (algorithms, theory of computation, NLP, deep learning), difficulty 8.

=== PROBLEM ===
id: cc-randomized-ski-rental
type: cs
difficulty: 8
category: course
title: Optimal Randomized Ski Rental
source: MIT 6.1220 style · Karlin, Manasse, McGeoch & Owicki (1994)
url: https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/
tags: online algorithms, randomized algorithms, yao's principle, competitive analysis
time: 1.5 hr
answer: $\frac{e}{e-1} \approx 1.582$
accept: e/(e-1) | 1.582 | 1.58
--- statement ---
Consider continuous ski rental: renting costs $1$ per unit time, buying costs $1$, and the season lasts an unknown time $y \ge 0$ (possibly forever). A randomized online algorithm picks a buying time $x$ from a distribution chosen in advance, so it pays $y$ if $y < x$ and $x + 1$ if $y \ge x$. The optimum pays $\min(y, 1)$. The algorithm is $c$-competitive if $\E_x[\mathrm{ALG}(y)] \le c \cdot \min(y,1)$ for every $y$.

1. Show that buying at a time $x$ with density $f(x) = \frac{e^x}{e - 1}$ on $[0,1]$ is $\frac{e}{e-1}$-competitive.
2. Prove that no randomized algorithm is better than $\frac{e}{e-1}$-competitive.
--- hint ---
For part 1, compute $\E[\mathrm{ALG}(y)]$ separately for $y \le 1$ and $y > 1$; you will need $\int_0^y (x+1)e^x\,dx = ye^y$.
--- hint ---
For part 2, use Yao's principle: find a distribution over $y$ that makes every deterministic buying time equally expensive in expectation. Try a density $h$ on $[0,1)$ with $h = 1 - H$, where $H$ is its CDF, plus a point mass on "the season never ends".
--- solution ---
1. For $y \le 1$,
$$\E[\mathrm{ALG}(y)] = \int_0^y (x+1)f(x)\,dx + y\int_y^1 f(x)\,dx = \frac{ye^y + y(e - e^y)}{e-1} = \frac{e}{e-1}\,y.$$
For $y > 1$ the algorithm always buys, paying $\int_0^1 (x+1) f(x)\,dx = \frac{e}{e-1}$, while OPT pays $1$. So the ratio is $\frac{e}{e-1}$ for every $y$.

2. **Yao's principle.** If a randomized algorithm satisfies $\E_x[\mathrm{ALG}_x(y)] \le c\,\mathrm{OPT}(y)$ for all $y$, then for any distribution on $y$, averaging gives $\E_x \E_y[\mathrm{ALG}_x(y)] \le c\,\E_y[\mathrm{OPT}(y)]$, so some deterministic $x$ has $\E_y[\mathrm{ALG}_x] \le c\,\E_y[\mathrm{OPT}]$.

Let $y$ have density $e^{-y}$ on $[0,1)$ and, with the remaining probability $e^{-1}$, $y = \infty$. Then $\E[\mathrm{OPT}] = \int_0^1 y e^{-y}\,dy + e^{-1} = (1 - 2e^{-1}) + e^{-1} = 1 - e^{-1}$. For a deterministic buying time $x \in [0,1]$,
$$\E[\mathrm{ALG}_x] = \int_0^x y e^{-y}\,dy + (x+1)e^{-x} = \big(1 - (x+1)e^{-x}\big) + (x+1)e^{-x} = 1.$$
Buying at $x > 1$ costs at least $\int_0^1 ye^{-y}dy + 2e^{-1} = 1$, and never buying costs $\infty$. So every deterministic algorithm has $\E[\mathrm{ALG}] \ge 1$ and
$$c \ge \frac{1}{1 - e^{-1}} = \frac{e}{e-1} \approx 1.582.$$
--- notes ---
With integer days and buying price $B$, the optimal randomized ratio is $1/\big(1 - (1 - 1/B)^B\big)$, for example $1.535$ for $B = 10$ (a linear program over buying-day distributions gives the same values), compared with $2 - 1/B$ for deterministic strategies.

=== PROBLEM ===
id: cc-christofides-metric-tsp
type: cs
difficulty: 8
category: course
title: Approximating Metric TSP: Doubling and Christofides
source: MIT 6.1220 style · Williamson & Shmoys, The Design of Approximation Algorithms, ch. 2
url: https://www.designofapproxalgs.com/
tags: approximation algorithms, tsp, matching, inapproximability
time: 1.5 hr
--- statement ---
Let $G = (V, E)$ be a complete graph with nonnegative edge weights satisfying the triangle inequality, and let $\mathrm{OPT}$ be the weight of a shortest Hamiltonian cycle.

1. Show that doubling a minimum spanning tree and shortcutting an Euler tour gives a tour of weight at most $2\,\mathrm{OPT}$.
2. Christofides' algorithm: compute an MST $T$, let $O$ be the set of odd-degree vertices of $T$, add a minimum-weight perfect matching $M$ on $O$, find an Euler tour of $T \cup M$, and shortcut repeated vertices. Prove that the result has weight at most $\frac32\,\mathrm{OPT}$.
3. Show that without the triangle inequality, for any constant $\alpha \ge 1$ there is no polynomial-time $\alpha$-approximation for TSP unless $\mathrm{P} = \mathrm{NP}$.
--- hint ---
Deleting an edge of the optimal tour leaves a spanning tree. Shortcutting never increases weight under the triangle inequality.
--- hint ---
Shortcut the optimal tour to visit only the vertices of $O$. This cycle on $\abs{O}$ vertices splits into two perfect matchings on $O$.
--- solution ---
**Common facts.** Removing one edge of an optimal tour gives a spanning tree, so $w(T) \le \mathrm{OPT}$. If a closed walk visits every vertex, skipping already-visited vertices replaces a path $u \to \cdots \to v$ by the edge $uv$, which by the triangle inequality is no longer; so shortcutting gives a Hamiltonian cycle of weight at most the walk's weight.

1. Doubling every edge of $T$ makes all degrees even, so an Euler tour of weight $2w(T) \le 2\,\mathrm{OPT}$ exists. Shortcutting gives a tour of weight at most $2\,\mathrm{OPT}$.

2. The number of odd-degree vertices of any graph is even, so $\abs{O}$ is even and a perfect matching on $O$ exists (the graph is complete). Shortcut the optimal tour to visit $O$ in the same cyclic order; by the triangle inequality the resulting cycle $C_O$ has weight at most $\mathrm{OPT}$. Since $\abs O$ is even, the edges of $C_O$ alternate between two perfect matchings on $O$, and the lighter one weighs at most $\mathrm{OPT}/2$. So $w(M) \le \mathrm{OPT}/2$.

In $T \cup M$ (a multigraph) every vertex of $O$ gains exactly one edge and the others gain none, so all degrees are even, and $T \cup M$ is connected. An Euler tour has weight $w(T) + w(M) \le \frac32\,\mathrm{OPT}$, and shortcutting keeps the bound. All steps run in polynomial time (minimum-weight perfect matching by Edmonds' algorithm).

3. Reduce from Hamiltonian cycle. Given a graph $H$ on $n$ vertices, give each pair weight $1$ if it is an edge of $H$ and $\alpha n + 1$ otherwise. If $H$ has a Hamiltonian cycle then $\mathrm{OPT} = n$; otherwise every tour uses a non-edge and weighs more than $\alpha n$. An $\alpha$-approximation would output a tour of weight at most $\alpha n$ exactly when $H$ is Hamiltonian, deciding an NP-complete problem in polynomial time.
--- notes ---
Christofides' bound of $3/2$ stood for over $40$ years; Karlin, Klein and Oveis Gharan (2021) improved it to $3/2 - 10^{-36}$ with a randomized algorithm.

=== PROBLEM ===
id: cc-tqbf-pspace-complete
type: cs
difficulty: 8
category: course
title: TQBF Is PSPACE-Complete
source: MIT 18.404 style · Sipser §8.3
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: pspace, tqbf, completeness, reductions
time: 1.5 hr
--- statement ---
$\mathrm{TQBF}$ is the set of true fully quantified Boolean formulas in prenex form, such as $\forall x\,\exists y\,[(x \vee y) \wedge (\overline x \vee \overline y)]$.

1. Show that $\mathrm{TQBF} \in \mathrm{PSPACE}$.
2. Show that every $A \in \mathrm{PSPACE}$ reduces to $\mathrm{TQBF}$ in polynomial time.
3. Explain why the "obvious" formula $\phi_{c_1,c_2,t} = \exists m\,[\phi_{c_1,m,t/2} \wedge \phi_{m,c_2,t/2}]$ does not give a polynomial-time reduction, and how your construction avoids the problem.
--- hint ---
For hardness, let $M$ decide $A$ in space $n^k$. Build a formula $\phi_{c_1,c_2,t}$ meaning "configuration $c_1$ can reach $c_2$ in at most $t$ steps", as in Savitch's theorem.
--- hint ---
Use a universal quantifier so that $\phi_{\cdot,\cdot,t/2}$ appears only once: $\forall (c_3, c_4) \in \{(c_1,m), (m, c_2)\}$.
--- solution ---
1. Evaluate recursively: for $\exists x\,\psi$ (resp. $\forall x\,\psi$), evaluate $\psi$ with $x = 0$ and with $x = 1$ and return the OR (resp. AND); with no quantifiers left, evaluate the formula. The recursion depth is the number of variables $m$, each level stores one bit and a pointer, and the base case uses linear space, so the space is $O(m + \abs\phi) = O(\abs\phi)$.

2. Let $M$ decide $A$ in space $f(n) = n^k$ (modified to have a unique accepting configuration). Encode a configuration by $O(f(n))$ Boolean variables (one block of variables per cell, as in Cook–Levin). Configurations number at most $2^{df(n)}$.

   - **Base.** $\phi_{c_1,c_2,1}$ says $c_1 = c_2$ or $c_1$ yields $c_2$ in one step. Equality is a conjunction of bitwise equivalences, and "yields" is the Cook–Levin window condition on two rows. Both have size $O(f(n))$.
   - **Step.** For $t > 1$,
     $$\phi_{c_1,c_2,t} = \exists m\ \forall c_3\ \forall c_4\ \Big[\big((c_3 = c_1 \wedge c_4 = m) \vee (c_3 = m \wedge c_4 = c_2)\big) \to \phi_{c_3,c_4,\ceil{t/2}}\Big],$$
     where $\exists m$ and $\forall c_i$ quantify blocks of $O(f(n))$ variables.

   Correctness follows by induction on $t$, exactly as in Savitch's theorem: a computation of length at most $t$ has a midpoint $m$, and the $\forall$ forces both halves to be valid. Each level adds $O(f(n))$ symbols and contains one copy of the next level, and there are $\log_2 2^{df(n)} = O(f(n))$ levels, so $\phi_{c_{\text{start}}, c_{\text{accept}}, 2^{df(n)}}$ has size $O(f(n)^2)$ and is written in polynomial time. It is true iff $M$ accepts $w$. Quantifiers can be moved to the front because each one binds fresh variables (for example $A \to \exists x\,B \equiv \exists x\,(A \to B)$ when $x$ is not free in $A$), giving prenex form.

3. The obvious formula contains two copies of the half-length formula, so its size satisfies $S(t) = 2S(t/2) + O(f(n))$, which gives $S = \Omega(t) = 2^{\Omega(f(n))}$: exponential. The universal quantifier over $(c_3, c_4)$ reuses one copy for both halves, changing the recurrence to $S(t) = S(t/2) + O(f(n))$.

=== PROBLEM ===
id: cc-bpp-in-sigma2
type: cs
difficulty: 8
category: course
title: BPP Lies in the Second Level of the Polynomial Hierarchy
source: MIT 18.404 style · Sipser–Gács–Lautemann theorem (Lautemann's proof); Arora & Barak, Computational Complexity, ch. 7
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: bpp, polynomial hierarchy, randomized complexity, probabilistic method
time: 1.5 hr
--- statement ---
Prove that $\mathrm{BPP} \subseteq \Sigma_2^p \cap \Pi_2^p$.
--- hint ---
First amplify: for $L \in \mathrm{BPP}$ there is a polynomial-time $M(x, r)$ with $\abs r = m = \mathrm{poly}(n)$ that errs with probability at most $2^{-n}$. Let $A_x = \{r : M(x,r) \text{ accepts}\}$.
--- hint ---
Show that $x \in L$ iff a few shifts $A_x \oplus t_1, \dots, A_x \oplus t_k$ cover all of $\{0,1\}^m$.
--- solution ---
Let $L \in \mathrm{BPP}$. Running the machine $O(n)$ times and taking a majority gives a polynomial-time $M(x, r)$ with $\abs r = m = \mathrm{poly}(n)$ and error at most $2^{-n}$. So $\abs{A_x} \ge (1 - 2^{-n})2^m$ if $x \in L$ and $\abs{A_x} \le 2^{-n}2^m$ if $x \notin L$. Let $k = \ceil{m/n} + 1$ and assume $n$ is large enough that $k < 2^n$ (small $n$ are handled by a lookup table).

**Claim.** $x \in L \iff \exists t_1, \dots, t_k \in \{0,1\}^m\ \forall r \in \{0,1\}^m:\ \bigvee_{i=1}^k M(x, r \oplus t_i) \text{ accepts}.$

The condition says $\bigcup_i (A_x \oplus t_i) = \{0,1\}^m$, where $A_x \oplus t = \{a \oplus t : a \in A_x\}$.

- If $x \notin L$: $\abs{\bigcup_i (A_x \oplus t_i)} \le k\,2^{-n}2^m < 2^m$, so no choice of shifts covers everything.
- If $x \in L$: choose $t_1, \dots, t_k$ independently and uniformly. For a fixed $r$, $r \oplus t_i$ is uniform, so $\Pr[r \notin A_x \oplus t_i] \le 2^{-n}$ independently for each $i$, and $\Pr[r \text{ uncovered}] \le 2^{-nk}$. A union bound over the $2^m$ strings $r$ gives $\Pr[\text{some } r \text{ uncovered}] \le 2^{m - nk} < 1$ since $nk > m$. So some choice of shifts covers $\{0,1\}^m$.

The right side is a $\Sigma_2^p$ predicate: polynomially many bits are existentially then universally quantified, and the inner check runs $M$ $k$ times. Hence $L \in \Sigma_2^p$. Since $\mathrm{BPP}$ is closed under complement, $\overline L \in \Sigma_2^p$ as well, so $L \in \Pi_2^p$.

=== PROBLEM ===
id: cc-inside-outside-posterior
type: cs
difficulty: 8
category: course
title: Inside–Outside Posteriors for PP Attachment
source: Original
url: https://web.stanford.edu/~jurafsky/slp3/
tags: pcfg, inside-outside, parsing, dynamic programming
time: 1.5 hr
answer: $\frac{10}{29} \approx 0.345$
accept: 10/29 | 0.345 | 0.3448
--- statement ---
A PCFG in Chomsky normal form has rules

```text
S   -> NP VP     1.0
VP  -> V NP      0.7    |  VP PP   0.3
NP  -> NP PP     0.2    |  Det N   0.5    |  I   0.3
PP  -> P NP      1.0
V   -> saw       1.0
Det -> the       1.0
N   -> man 0.4   |  telescope 0.3  |  park 0.3
P   -> with 0.6  |  in 0.4
```

For a sentence $w_1 \cdots w_n$, the inside probability is $\beta(A, i, j) = P(A \Rightarrow^* w_{i+1}\cdots w_j)$ and the outside probability $\alpha(A, i, j)$ is the total probability of deriving $w_1 \cdots w_i\, A\, w_{j+1} \cdots w_n$ from $S$.

1. Write the recursions for $\beta$ and $\alpha$ and prove that the posterior probability that $A$ spans $(i, j)$ is
$$P(A \text{ spans } (i,j) \mid w) = \frac{\alpha(A,i,j)\,\beta(A,i,j)}{\beta(S, 0, n)}.$$
2. For `I saw the man with the telescope in the park`, compute the posterior probability that `the man with the telescope` is an NP.
3. Is that NP in the single most probable parse?
--- hint ---
$\alpha(B, i, k)$ collects contributions from every parent $A \to B\,C$ spanning $(i, j)$ with $j > k$, and from every parent $A \to C\,B$ spanning $(h, k)$ with $h < i$.
--- hint ---
Positions: `I` $(0,1)$, `saw` $(1,2)$, `the man` $(2,4)$, `with the telescope` $(4,7)$, `in the park` $(7,10)$. The NP in question spans $(2,7)$. You should find $\beta(\mathrm{NP},2,7) = 0.0036$.
--- solution ---
1. Inside: $\beta(A, i, i+1) = P(A \to w_{i+1})$ and $\beta(A, i, j) = \sum_{A \to BC}\sum_{i<k<j} P(A\to BC)\,\beta(B,i,k)\,\beta(C,k,j)$. Outside: $\alpha(S, 0, n) = 1$, $\alpha(A, 0, n) = 0$ for $A \ne S$, and
$$\alpha(B,i,k) = \sum_{A \to BC}\sum_{j>k} \alpha(A,i,j)\,P(A\to BC)\,\beta(C,k,j) + \sum_{A \to CB}\sum_{h<i}\alpha(A,h,k)\,P(A \to CB)\,\beta(C,h,i).$$
Proof of the posterior: a tree $T$ containing the node $A$ over $(i,j)$ splits into the subtree under that node and the rest. Its probability is the product of the probabilities of the rules in the two parts, and the two parts can be chosen independently. Summing over all inside parts gives $\beta(A,i,j)$ and over all outside parts gives $\alpha(A,i,j)$ (by induction on the recursions, which enumerate the outside part by its lowest rule). So $\sum_{T \ni (A,i,j)} P(T) = \alpha(A,i,j)\beta(A,i,j)$. Dividing by $P(w) = \beta(S,0,n)$ gives the posterior.

2. Inside: $\beta(\mathrm{NP},2,4) = 0.5 \cdot 0.4 = 0.2$, $\beta(\mathrm{NP},5,7) = \beta(\mathrm{NP},8,10) = 0.15$, $\beta(\mathrm{PP},4,7) = 0.6 \cdot 0.15 = 0.09$, $\beta(\mathrm{PP},7,10) = 0.4 \cdot 0.15 = 0.06$, and $\beta(\mathrm{NP},2,7) = 0.2 \cdot 0.2 \cdot 0.09 = 0.0036$. Continuing up the chart gives $\beta(S,0,10) = 6.5772 \times 10^{-5}$.

   Outside: $\alpha(\mathrm{VP},1,10) = \beta(\mathrm{NP},0,1) = 0.3$, so $\alpha(\mathrm{NP},2,10) = 0.3 \cdot 0.7 = 0.21$ and $\alpha(\mathrm{VP},1,7) = 0.3 \cdot 0.3 \cdot 0.06 = 0.0054$. The NP over $(2,7)$ is either the object of $V$ inside $\mathrm{VP}(1,7)$ or the left child of $\mathrm{NP}(2,10) \to \mathrm{NP}\ \mathrm{PP}$:
   $$\alpha(\mathrm{NP},2,7) = 0.0054 \cdot 0.7 + 0.21 \cdot 0.2 \cdot 0.06 = 0.0063.$$
   Posterior: $0.0063 \cdot 0.0036 / (6.5772 \times 10^{-5}) = 2.268 \times 10^{-5}/6.5772 \times 10^{-5} = 10/29 \approx 0.345$.

3. The sentence has $5$ parses with probabilities $2.0412 \times 10^{-5}$, $1.3608 \times 10^{-5}$ (twice), and $9.072 \times 10^{-6}$ (twice). The most probable attaches both PPs to the VP, so it does not contain the NP `the man with the telescope`, even though that NP has posterior $0.345$. Enumerating the $5$ parses confirms both the total $6.5772 \times 10^{-5}$ and the posterior $10/29$.

=== PROBLEM ===
id: cc-infonce-mutual-information-bound
type: cs
difficulty: 8
category: course
title: InfoNCE Is a Lower Bound on Mutual Information
source: MIT 6.7960 style · van den Oord et al. (2018); Poole et al. (2019)
url: https://arxiv.org/abs/1905.06922
tags: contrastive learning, infonce, mutual information, information theory
time: 1.5 hr
--- statement ---
Let $(X, Y) \sim p(x, y)$. Draw $Y \sim p(y)$, a positive $X_1 \sim p(x \mid Y)$, and negatives $X_2, \dots, X_N \sim p(x)$ independently. For any critic $f(x, y)$, define
$$\mathcal L_N = -\E\left[\log\frac{e^{f(X_1, Y)}}{\sum_{j=1}^N e^{f(X_j, Y)}}\right].$$

1. Prove that $I(X; Y) \ge \log N - \mathcal L_N$.
2. Show that the bound can never exceed $\log N$, and explain what this means for estimating large mutual information with small batches.
3. Show that the critic $f(x, y) = \log\frac{p(y\mid x)}{p(y)}$ minimizes $\mathcal L_N$.
--- hint ---
Randomize the position of the positive: let $K$ be uniform on $\{1, \dots, N\}$ and put the positive at index $K$. Then $\mathcal L_N$ is the cross-entropy of a classifier that predicts $K$ from $(Y, X_{1:N})$.
--- hint ---
Cross-entropy is at least conditional entropy. Then bound $I(K; Y, X_{1:N})$ by $I(X;Y)$.
--- solution ---
1. Let $K$ be uniform on $\{1,\dots,N\}$, $Y \sim p(y)$, $X_K \sim p(x\mid Y)$, and the other $X_j \sim p(x)$ independently. Define the classifier $q(k \mid y, x_{1:N}) = e^{f(x_k,y)}/\sum_j e^{f(x_j,y)}$. By symmetry over the position of the positive, $\mathcal L_N = \E[-\log q(K \mid Y, X_{1:N})]$. Cross-entropy is at least the true conditional entropy (Gibbs' inequality), so
$$\mathcal L_N \ge H(K \mid Y, X_{1:N}) = \log N - I(K; Y, X_{1:N}).$$
Now bound the mutual information. Marginally, $X_{1:N}$ are i.i.d. $p(x)$ whatever $K$ is, so $I(K; X_{1:N}) = 0$ and $I(K; Y, X_{1:N}) = I(K; Y \mid X_{1:N})$. Given $(K, X_{1:N})$, $Y \sim p(y \mid X_K)$, and $X_K \sim p(x)$ marginally, so $H(Y \mid K, X_{1:N}) = H(Y \mid X)$. Therefore
$$I(K; Y \mid X_{1:N}) = H(Y \mid X_{1:N}) - H(Y \mid X) \le H(Y) - H(Y\mid X) = I(X;Y).$$
(For continuous variables, the same steps hold with differential entropies, or with the corresponding KL divergences.) Combining, $\log N - \mathcal L_N \le I(X; Y)$.

2. $\mathcal L_N \ge 0$ because each term is $-\log$ of a probability, so $\log N - \mathcal L_N \le \log N$. To certify $I(X;Y) = 10$ nats you need $N \ge e^{10} \approx 22{,}000$ samples per positive; with a batch of $256$ the estimate saturates at $\log 256 \approx 5.5$ nats. This is one reason contrastive methods use large batches or memory banks.

3. The posterior of $K$ given $(Y, X_{1:N})$ is
$$P(K = k \mid y, x_{1:N}) = \frac{p(x_k\mid y)\prod_{j\ne k}p(x_j)}{\sum_i p(x_i \mid y)\prod_{j \ne i} p(x_j)} = \frac{p(x_k\mid y)/p(x_k)}{\sum_i p(x_i\mid y)/p(x_i)},$$
and $p(x\mid y)/p(x) = p(y\mid x)/p(y)$. With $f = \log\frac{p(y\mid x)}{p(y)}$ the classifier $q$ equals this posterior, so the cross-entropy attains its minimum $H(K \mid Y, X_{1:N})$. Any $f(x,y) + c(y)$ works equally well.

=== PROBLEM ===
id: cc-min-norm-least-squares-double-descent
type: cs
difficulty: 8
category: course
title: Exact Double Descent for Min-Norm Least Squares
source: MIT 6.7960 style · Hastie, Montanari, Rosset & Tibshirani (2022); Belkin, Hsu & Xu (2020)
url: https://arxiv.org/abs/1903.08560
tags: double descent, generalization, linear regression, random matrices
time: 2 hr
answer: $\frac{29}{38} \approx 0.763$
accept: 29/38 | 0.763 | 0.7632
--- statement ---
Let $X \in \R^{n\times p}$ have i.i.d. $\mathcal N(0,1)$ entries, $y = X\beta + \varepsilon$ with $\varepsilon \sim \mathcal N(0, \sigma^2 I_n)$ independent of $X$, and let $\hat\beta = X^{+}y$ be the minimum-norm least-squares solution. For a fresh $x \sim \mathcal N(0, I_p)$, the excess test error is $\E\big[(x^\top\hat\beta - x^\top\beta)^2\big] = \E\norm{\hat\beta - \beta}^2 =: R$.

1. For $p \le n - 2$, show $R = \sigma^2\,\frac{p}{n-p-1}$.
2. For $p \ge n + 2$, show $R = \norm{\beta}^2\big(1 - \frac np\big) + \sigma^2\,\frac{n}{p-n-1}$.
3. Evaluate $R$ for $n = 20$, $p = 40$, $\norm\beta^2 = 1$, $\sigma^2 = 0.25$, and describe the shape of $R$ as a function of $p$.

You may use: if $W \sim \mathrm{Wishart}_q(\nu, I)$ with $\nu > q + 1$, then $\E[W^{-1}] = I_q/(\nu - q - 1)$.
--- hint ---
When $p > n$, $X^+ = X^\top(XX^\top)^{-1}$ and $X^+X$ is the orthogonal projection onto the row space of $X$.
--- hint ---
The distribution of $X$ is invariant under $X \mapsto XQ$ for orthogonal $Q$, so the row space is a uniformly random $n$-dimensional subspace. What is $\E[X^+X]$?
--- solution ---
1. For $p < n$, $X^\top X$ is invertible almost surely and $\hat\beta = \beta + (X^\top X)^{-1}X^\top\varepsilon$. Then
$$R = \sigma^2\,\E\operatorname{tr}\big((X^\top X)^{-1}\big) = \sigma^2\,\frac{p}{n-p-1},$$
since $X^\top X \sim \mathrm{Wishart}_p(n, I)$.

2. For $p > n$, $\hat\beta = X^+X\beta + X^+\varepsilon = P\beta + X^+\varepsilon$, where $P$ is the projection onto the row space. So $\hat\beta - \beta = -(I-P)\beta + X^+\varepsilon$, and the cross term has mean zero because $\varepsilon$ is independent with mean zero.

   Bias: $\E\norm{(I-P)\beta}^2 = \beta^\top(I - \E P)\beta$. By rotation invariance $\E P = cI$, and $\operatorname{tr}P = n$ gives $c = n/p$. So the bias is $\norm\beta^2(1 - n/p)$.

   Variance: $\E\norm{X^+\varepsilon}^2 = \sigma^2\E\operatorname{tr}\big((X^+)^\top X^+\big) = \sigma^2\E\operatorname{tr}\big((XX^\top)^{-1}\big) = \sigma^2\frac{n}{p-n-1}$, since $XX^\top \sim \mathrm{Wishart}_n(p, I)$.

3. $R = 1 \cdot \frac12 + 0.25 \cdot \frac{20}{19} = \frac12 + \frac{5}{19} = \frac{29}{38} \approx 0.763$. A Monte Carlo average over $20{,}000$ draws gives $0.763$.

   Shape (holding $n$, $\norm\beta^2$ and $\sigma^2$ fixed): for $p < n$ the risk is pure variance and blows up as $p \to n - 1$; for $p > n + 1$ it comes down from infinity. When $\sigma^2 < \norm\beta^2$ it reaches a second minimum below $\norm\beta^2$ (here about $0.762$ near $p = 42$) and then rises back toward $\norm\beta^2$, the risk of predicting $0$, as $p \to \infty$. This rise, peak and second descent is the double descent curve. The peak at $p \approx n$ comes from the smallest singular value of $X$ approaching $0$, which makes interpolating the noise expensive.
