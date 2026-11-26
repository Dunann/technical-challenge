Course review problems (algorithms, theory of computation, NLP, deep learning), difficulty 10.

=== PROBLEM ===
id: cc-union-find-inverse-ackermann
type: cs
difficulty: 10
category: course
title: Union–Find Runs in Inverse-Ackermann Amortized Time
source: MIT 6.1220 style · Tarjan (1975); CLRS (3rd ed.) §21.4
url: https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/
tags: amortized analysis, potential method, union-find, ackermann function
time: 6 hr
--- statement ---
A disjoint-set forest uses union by rank and path compression. Define, for $j \ge 1$,
$$A_0(j) = j + 1, \qquad A_k(j) = A_{k-1}^{(j+1)}(j) \ (k \ge 1),$$
where $f^{(i)}$ is $f$ iterated $i$ times, and $\alpha(n) = \min\{k : A_k(1) \ge n\}$.

Prove that any sequence of $m$ operations MAKE-SET, UNION and FIND, of which $n$ are MAKE-SET, takes $O(m\,\alpha(n))$ time.

You may use these facts about union by rank: ranks strictly increase along every path toward a root; a node's rank never changes once it is not a root; every rank is at most $n - 1$.
--- hint ---
Use a potential on each node. For a non-root $x$ of rank $r \ge 1$ whose parent has rank $r'$, measure how far $r'$ is above $r$ on the Ackermann scale: the level $\ell(x) = \max\{k : r' \ge A_k(r)\}$ and the iteration count $i(x) = \max\{i : r' \ge A_{\ell(x)}^{(i)}(r)\}$.
--- hint ---
Let $\phi(x) = \alpha(n)\cdot r$ for roots and rank-$0$ nodes, and $\phi(x) = (\alpha(n) - \ell(x))\,r - i(x)$ otherwise. On a find path, show that every node except at most $\alpha(n) + 2$ of them loses potential.
--- solution ---
Write $x.r$ for ranks and $x.p$ for parents, and use $\phi$ from the hints with $\Phi = \sum_x \phi(x)$.

**Ranges.** $A_k(j)$ is increasing in both $j$ and $k$, and $A_k(j) > j$. For a non-root $x$ with $x.r \ge 1$: $x.p.r \ge x.r + 1 = A_0(x.r)$, so $\ell(x) \ge 0$; and $A_{\alpha(n)}(x.r) \ge A_{\alpha(n)}(1) \ge n > x.p.r$, so $\ell(x) < \alpha(n)$. Also $i(x) \ge 1$ by definition of $\ell$, and $i(x) \le x.r$ because $A_{\ell}^{(x.r+1)}(x.r) = A_{\ell+1}(x.r) > x.p.r$. Hence
$$0 \le (\alpha(n) - \ell(x))\,x.r - i(x) \le \alpha(n)\,x.r,$$
so $0 \le \phi(x) \le \alpha(n)\,x.r$ for every node, $\Phi \ge 0$, and $\Phi = 0$ initially.

**Non-root potentials never increase.** For a non-root $x$, $x.r$ is fixed and $x.p.r$ can only grow (linking raises a root's rank; path compression gives $x$ a parent of larger rank). So $\ell(x)$ never decreases, and while $\ell(x)$ is unchanged $i(x)$ never decreases. If $\ell(x)$ increases, $(\alpha(n) - \ell(x))x.r$ drops by at least $x.r$ while $i(x)$ can drop by at most $x.r - 1$. So whenever $\ell(x)$ or $i(x)$ changes, $\phi(x)$ decreases by at least $1$.

**MAKE-SET** costs $O(1)$ and adds a node of potential $0$.

**LINK** of roots $x, y$ with $y$ becoming the parent costs $O(1)$. Only $x$, $y$ and the children of $y$ can change potential. The children of $y$ are non-roots, so they do not increase. $x$ goes from $\alpha(n)\,x.r$ to at most $\alpha(n)\,x.r$. $y$ stays a root and its rank grows by at most $1$, so $\phi(y)$ grows by at most $\alpha(n)$. Amortized cost $O(\alpha(n))$. UNION is two FINDs and a LINK.

**FIND** on a path $x_0, x_1, \dots, x_s$ ($x_s$ the root) costs $O(s + 1)$. No potential increases: the root is unchanged and the other nodes are non-roots. Call $x$ on the path *special* if it is the root, or has rank $0$ (only $x_0$ can), or is the last node on the path with its level among $x_0, \dots, x_{s-1}$. There are at most $\alpha(n) + 2$ special nodes.

Let $x$ be non-special, with $\ell(x) = k$ and $i(x) = i$. Then a later non-root node $y$ on the path has $\ell(y) = k$. Before compression,
$$y.p.r \ge A_k(y.r) \ge A_k(x.p.r) \ge A_k\big(A_k^{(i)}(x.r)\big) = A_k^{(i+1)}(x.r),$$
using $y.r \ge x.p.r$ (ranks increase along the path) and monotonicity of $A_k$. After compression $x.p$ is the root, whose rank is at least $y.p.r$. So either $i(x)$ increases or $\ell(x)$ increases, and $\phi(x)$ drops by at least $1$.

Hence $\Delta\Phi \le -(s + 1 - (\alpha(n) + 2))$. Scaling the potential by the constant hidden in the $O(s+1)$ cost, the amortized cost of FIND is $O(s + 1) - (s - \alpha(n) - 1) = O(\alpha(n))$.

**Total.** Every operation has amortized cost $O(\alpha(n))$, and $\Phi \ge 0 = \Phi_0$, so the actual total cost is at most the amortized total, $O(m\,\alpha(n))$.
--- notes ---
$A_1(j) = 2j + 1$, $A_2(j) = 2^{j+1}(j+1) - 1$, $A_3(1) = 2047$, and $A_4(1)$ is far larger than $2^{2048}$, so $\alpha(n) \le 4$ for any input that fits in the universe. Tarjan (1979) and Fredman–Saks (1989) showed the bound is tight: no pointer-machine or cell-probe structure does better than $\Omega(m\,\alpha(m, n))$.

=== PROBLEM ===
id: cc-ip-equals-pspace
type: cs
difficulty: 10
category: course
title: Prove IP = PSPACE
source: MIT 18.404 style · Sipser §10.4; Shamir (1992), with Shen's degree reduction
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: interactive proofs, pspace, arithmetization, sum-check
time: 8 hr
--- statement ---
An interactive proof system for $L$ has a probabilistic polynomial-time verifier $V$ that exchanges polynomially many messages with an all-powerful prover $P$, such that for $x \in L$ some prover makes $V$ accept with probability at least $2/3$, and for $x \notin L$ every prover makes $V$ accept with probability at most $1/3$. $\mathrm{IP}$ is the class of languages with such systems.

1. Prove $\mathrm{IP} \subseteq \mathrm{PSPACE}$.
2. Prove $\mathrm{TQBF} \in \mathrm{IP}$, and conclude $\mathrm{IP} = \mathrm{PSPACE}$.
--- hint ---
For part 1, compute the best prover's acceptance probability by a recursion over partial transcripts: maximize over prover messages, sum over verifier messages, and count random strings consistent with the transcript.
--- hint ---
For part 2, arithmetize the 3CNF matrix over a large prime field. Quantifiers become $f(0)f(1)$ and $1 - (1 - f(0))(1 - f(1))$, which square degrees; prevent the blowup with the linearization operator $L_x f = (1 - x)f|_{x=0} + x f|_{x=1}$ between quantifiers. Then strip one operator per round as in sum-check.
--- solution ---
**Part 1.** Let $V$ use $q$ random bits and exchange $k$ messages, all of polynomial length. For a partial transcript $h$, let $R_h$ be the set of random strings $\rho$ for which $V$'s messages in $h$ are the ones $V$ would send with randomness $\rho$. Define $\mathrm{Val}(h)$ as the number of $\rho \in R_h$ on which $V$ accepts if $h$ is complete; $\max_{m}\mathrm{Val}(hm)$ if the prover speaks next; and $\sum_{m}\mathrm{Val}(hm)$ if the verifier speaks next. By induction on the remaining rounds, $\mathrm{Val}(h)$ is the largest number of $\rho \in R_h$ on which any prover strategy (which sees only $h$, not $\rho$) can make $V$ accept, so the best acceptance probability is $\mathrm{Val}(\emptyset)/2^{q}$. The recursion has polynomial depth and each level stores one message and one counter of $q + 1$ bits, and membership $\rho \in R_h$ is checked by running $V$. So the optimal probability is computable in polynomial space, and comparing it with $1/2$ decides $L$. Hence $\mathrm{IP} \subseteq \mathrm{PSPACE}$.

**Part 2.** Let $\psi = Q_1x_1\cdots Q_nx_n\,\phi$ with $\phi$ a 3CNF with $m$ clauses. Arithmetize over $\mathbb F_p$: a literal $x$ becomes $x$, $\overline x$ becomes $1 - x$, a clause becomes $1 - \prod(1 - \text{literal})$, and $\phi$ becomes the product $P_\phi$ of its clauses. On $\{0,1\}^n$, $P_\phi$ equals $\phi$, and each variable has degree at most $m$ in $P_\phi$.

Operators on polynomials: $\forall_x f = f|_{x=0}\cdot f|_{x=1}$, $\exists_x f = 1 - (1 - f|_{x=0})(1 - f|_{x=1})$, and $L_x f = (1 - x)f|_{x=0} + xf|_{x=1}$. On $0/1$ values, $\forall_x$ and $\exists_x$ compute AND and OR, and $L_x f$ agrees with $f$ when $x \in \{0,1\}$ while having degree at most $1$ in $x$. Consider
$$\mathcal O = Q_1x_1\; L_{x_1}\; Q_2x_2\; L_{x_1}L_{x_2}\; \cdots\; Q_nx_n\; L_{x_1}\cdots L_{x_n}\; P_\phi,$$
applied right to left. Since every operator respects Boolean values, $\mathcal O$ is the constant $1$ if $\psi$ is true and $0$ otherwise. It has $n + n(n+1)/2 = O(n^2)$ operators. The innermost $n$ linearizations act on polynomials of degree at most $m$ in their variable. Every later operator acts on degree at most $2$: a quantifier acts on a polynomial that is linear in every variable and leaves degree at most $2$ in the remaining ones, and the linearizations that follow act on those. Let $d = \max(m, 2)$.

*Protocol.* The prover claims $\mathcal O = 1$. In general the claim is "operator $\mathcal G$ applied to the polynomial $f$ (the rest of the expression, with every free variable other than $\mathcal G$'s set to the random values chosen so far) equals $c$". The prover sends a univariate polynomial $h(x)$ of degree at most $d$, claimed to be $f$ as a function of $\mathcal G$'s variable $x$. The verifier checks:

- for $\forall_x$: $c = h(0)h(1)$; for $\exists_x$: $c = 1 - (1 - h(0))(1 - h(1))$; for $L_x$ with $x$ currently set to $r$: $c = (1 - r)h(0) + rh(1)$.

It rejects if the check fails; otherwise it picks a fresh uniform $r' \in \mathbb F_p$, sets $x := r'$, and continues with the claim $f = h(r')$ about the remaining expression. After the last operator the claim is $P_\phi(r_1, \dots, r_n) = c$, which the verifier evaluates itself.

*Completeness.* The honest prover sends the true $f$, every check passes, and the final evaluation matches. Acceptance probability $1$.

*Soundness.* Suppose the current claim is false. To pass the check the prover must send $h \ne h^*$, where $h^*$ is the true polynomial (which satisfies the check with the true value, not $c$). Two distinct polynomials of degree at most $d$ agree on at most $d$ points, so $\Pr_{r'}[h(r') = h^*(r')] \le d/p$; otherwise the next claim is false again. A false claim survives to the end only with probability at most $O(n^2)\,d/p$ by a union bound, and a false final claim is caught. Choosing a prime $p \ge n^4 m$ (polynomially many bits) makes the error $o(1)$, below $1/3$ for large $n$.

All messages are polynomials of degree at most $d$ over $\mathbb F_p$ and there are $O(n^2)$ rounds, so the verifier runs in polynomial time. Hence $\mathrm{TQBF} \in \mathrm{IP}$. Since TQBF is PSPACE-complete and IP is closed under polynomial-time reductions (the verifier applies the reduction first), $\mathrm{PSPACE} \subseteq \mathrm{IP}$, and with part 1, $\mathrm{IP} = \mathrm{PSPACE}$.
--- notes ---
Without linearization the quantifier operators double the degree each time, giving degree $2^n$ and exponentially long messages. Shamir's original proof controls the degree differently; Shen's operator $L_x$ is the version used in most courses. The result does not relativize: there are oracles $A$ with $\mathrm{IP}^A \ne \mathrm{PSPACE}^A$.

=== PROBLEM ===
id: cc-overparameterized-gd-convergence
type: cs
difficulty: 10
category: course
title: Gradient Descent Provably Fits Overparameterized Two-Layer Networks
source: MIT 6.7960 style · Du, Zhai, Póczos & Singh, ICLR 2019
url: https://arxiv.org/abs/1810.02054
tags: neural tangent kernel, optimization, overparameterization, concentration
time: 8 hr
--- statement ---
Data: $(x_1, y_1), \dots, (x_n, y_n)$ with $\norm{x_i} = 1$ and $\abs{y_i} \le C$. Model: $f(x) = \frac{1}{\sqrt m}\sum_{r=1}^m a_r\,\sigma(w_r^\top x)$ with $\sigma(z) = \max(z, 0)$, fixed signs $a_r$ drawn uniformly from $\{\pm1\}$, and $w_r(0) \sim \mathcal N(0, I_d)$ independently. Only the $w_r$ are trained, by gradient flow on $L = \frac12\sum_i (u_i - y_i)^2$ where $u_i = f(x_i)$ (use $\sigma'(z) = \mathbf 1[z \ge 0]$).

Let $H^\infty_{ij} = \E_{w \sim \mathcal N(0,I)}\big[x_i^\top x_j\,\mathbf 1[w^\top x_i \ge 0,\ w^\top x_j \ge 0]\big]$ and assume $\lambda_0 = \lambda_{\min}(H^\infty) > 0$.

Prove: if $m = \Omega\big(n^6/(\lambda_0^4\delta^3)\big)$, then with probability at least $1 - \delta$ over the initialization, for all $t \ge 0$,
$$\norm{u(t) - y}^2 \le e^{-\lambda_0 t}\,\norm{u(0) - y}^2.$$
--- hint ---
Show $\frac{du}{dt} = H(t)(y - u)$ with $H_{ij}(t) = \frac{x_i^\top x_j}{m}\sum_r \mathbf 1[w_r(t)^\top x_i \ge 0,\ w_r(t)^\top x_j \ge 0]$. If $\lambda_{\min}(H(s)) \ge \lambda_0/2$ on $[0,t]$, the loss decays exponentially and each $w_r$ moves by $O\big(\sqrt n\,\norm{y - u(0)}/(\sqrt m\,\lambda_0)\big)$.
--- hint ---
An activation pattern $\mathbf 1[w_r^\top x_i \ge 0]$ can flip inside a ball of radius $R$ around $w_r(0)$ only if $\abs{w_r(0)^\top x_i} < R$, which has probability at most $2R/\sqrt{2\pi}$. Use this with Markov's inequality to show $H$ stays close to $H(0)$ for all weights in such balls, then close the argument by looking at the first time some $w_r$ leaves its ball.
--- solution ---
**Dynamics.** $\partial u_i/\partial w_r = \frac{1}{\sqrt m}a_r x_i\mathbf 1[w_r^\top x_i \ge 0]$ and $\frac{dw_r}{dt} = -\frac{\partial L}{\partial w_r} = \frac{1}{\sqrt m}\sum_j (y_j - u_j)a_r x_j\mathbf 1[w_r^\top x_j \ge 0]$. Since $a_r^2 = 1$, $\frac{du_i}{dt} = \sum_r \big\langle \frac{\partial u_i}{\partial w_r}, \frac{dw_r}{dt}\big\rangle = \sum_j H_{ij}(t)(y_j - u_j)$. Note $H(t) \succeq 0$, being a Gram matrix.

**Lemma 1 (initialization).** Each $H_{ij}(0)$ is an average of $m$ i.i.d. terms in $[-1,1]$ with mean $H^\infty_{ij}$. By Hoeffding and a union bound over $n^2$ entries, with probability $1 - \delta$ every $\abs{H_{ij}(0) - H^\infty_{ij}} \le \sqrt{2\log(2n^2/\delta)/m}$, so $\norm{H(0) - H^\infty}_2 \le \norm{H(0) - H^\infty}_F \le \lambda_0/4$ once $m = \Omega(n^2\log(n/\delta)/\lambda_0^2)$. Then $\lambda_{\min}(H(0)) \ge \frac34\lambda_0$.

**Lemma 2 (stability).** Let $R = c\,\delta\lambda_0/n^2$ for a small constant $c$. Let $A_{ir}$ be the event $\abs{w_r(0)^\top x_i} < R$. Since $w_r(0)^\top x_i \sim \mathcal N(0,1)$, $\Pr[A_{ir}] \le 2R/\sqrt{2\pi}$. If $A_{ir}$ fails, then $\mathbf 1[w^\top x_i \ge 0] = \mathbf 1[w_r(0)^\top x_i \ge 0]$ for every $w$ with $\norm{w - w_r(0)} \le R$. So for any weights $W$ with every $\norm{w_r - w_r(0)} \le R$,
$$\abs{H_{ij}(W) - H_{ij}(0)} \le \frac1m\sum_r\big(\mathbf 1[A_{ir}] + \mathbf 1[A_{jr}]\big).$$
The right side does not depend on $W$, and its sum over $i,j$ has expectation at most $4n^2R/\sqrt{2\pi}$. By Markov, with probability $1 - \delta$, $\sum_{ij}\abs{H_{ij}(W) - H_{ij}(0)} \le \frac{4n^2R}{\sqrt{2\pi}\,\delta}$ for all such $W$ simultaneously, and for small $c$ this is below $\lambda_0/4$. Combined with Lemma 1, $\lambda_{\min}(H(W)) > \lambda_0/2$ throughout the balls.

**Lemma 3 (convergence and movement).** If $\lambda_{\min}(H(s)) \ge \lambda_0/2$ for $s \in [0, t]$, then $\frac{d}{ds}\norm{y - u}^2 = -2(y - u)^\top H(s)(y - u) \le -\lambda_0\norm{y - u}^2$, so $\norm{y - u(s)}^2 \le e^{-\lambda_0 s}\norm{y - u(0)}^2$. Moreover
$$\Big\|\frac{dw_r}{ds}\Big\| \le \frac{1}{\sqrt m}\sum_j\abs{y_j - u_j(s)} \le \frac{\sqrt n}{\sqrt m}e^{-\lambda_0 s/2}\norm{y - u(0)},$$
and integrating, $\norm{w_r(t) - w_r(0)} \le R' := \frac{2\sqrt n\,\norm{y - u(0)}}{\sqrt m\,\lambda_0}$.

**Lemma 4 (initial residual).** $\E[u_i(0)] = 0$ by the random signs, and $\E[u_i(0)^2] = \E[\sigma(g)^2] = \frac12$ for $g \sim \mathcal N(0,1)$. So $\E\norm{y - u(0)}^2 = \norm y^2 + n/2 = O(n)$, and by Markov $\norm{y - u(0)}^2 = O(n/\delta)$ with probability $1 - \delta$.

**Closing the argument.** On the intersection of the good events (rescale $\delta$ by $3$), $R' = O\big(n/(\sqrt{m\delta}\,\lambda_0)\big)$. If $R' < R$, suppose some $w_r$ eventually leaves its ball and let $t_0$ be the first time some $\norm{w_r(t_0) - w_r(0)} = R$ (the $w_r$ are continuous in $t$). On $[0, t_0)$ all weights are in their balls, so by Lemma 2 $\lambda_{\min}(H) > \lambda_0/2$, and by Lemma 3 $\norm{w_r(t_0) - w_r(0)} \le R' < R$, a contradiction. So the weights stay in their balls forever, $\lambda_{\min}(H(t)) > \lambda_0/2$ for all $t$, and Lemma 3 gives the claimed exponential convergence.

**Width.** $R' < R$ means $\frac{n}{\sqrt{m\delta}\,\lambda_0} \lesssim \frac{\delta\lambda_0}{n^2}$, that is, $m = \Omega\big(\frac{n^6}{\lambda_0^4\delta^3}\big)$, which also covers Lemma 1's requirement.
--- notes ---
Du et al. also prove that $\lambda_0 > 0$ whenever no two $x_i$ are parallel, and give a discrete-time version for gradient descent with step size $O(\lambda_0/n^2)$. This is the "lazy training" or neural tangent kernel regime: each weight moves by $O(1/\sqrt m)$ and the network behaves like its linearization. Later work reduced the width requirement substantially.
