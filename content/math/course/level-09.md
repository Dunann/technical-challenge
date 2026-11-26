# Course review problems, level 9

Graduate-depth proofs building on 18.06, 18.600, 18.650 and the mathematics of model families.

=== PROBLEM ===
id: mc-1806-perron-positive-matrices
type: math
difficulty: 9
category: course
title: Perron's Theorem for Positive Matrices
source: Standard theorem · Perron (1907); see Meyer, Matrix Analysis and Applied Linear Algebra, Section 8.2
tags: linear algebra, perron-frobenius, eigenvalues, spectral radius, markov chains, proof
time: 3 hr
--- statement ---
Let $A$ be an $n \times n$ real matrix with every entry strictly positive, and let $\rho = \max\{\abs{\lambda} : \lambda \text{ an eigenvalue of } A\}$ be its spectral radius. Write $x \ge y$ and $x > y$ for entrywise inequalities. Prove:

1. $\rho > 0$, $\rho$ is an eigenvalue of $A$, and it has an eigenvector $v > 0$.
2. Every other eigenvalue $\lambda$ satisfies $\abs{\lambda} < \rho$.
3. $\rho$ has geometric and algebraic multiplicity $1$.
4. The only eigenvectors of $A$ with all entries $\ge 0$ are the positive multiples of $v$.
5. If $w > 0$ is the left eigenvector ($w^TA = \rho w^T$), then $(A/\rho)^k \to \dfrac{v w^T}{w^T v}$ as $k \to \infty$.

You may use that $\rho(B) < 1$ implies $B^k \to 0$, and the Jordan form.
--- hint ---
For an eigenpair $(\lambda, x)$ with $\abs{\lambda} = \rho$, the triangle inequality gives $\rho\abs{x} \le A\abs{x}$. Show that equality must hold: if not, apply $A$ once more to get a strict inequality with room to spare.
--- hint ---
For part 2, equality in $\abs{\sum_j a_{ij}x_j} \le \sum_j a_{ij}\abs{x_j}$ with all $a_{ij} > 0$ forces all $x_j$ to have the same complex argument.
--- hint ---
For algebraic simplicity, suppose $(A - \rho I)y = v$ and multiply on the left by the positive left eigenvector $w^T$.
--- solution ---
**1.** If $\rho = 0$, $A$ would be nilpotent, but $A^k$ has positive entries for all $k$. So $\rho > 0$; replacing $A$ by $A/\rho$ we may assume $\rho = 1$.

Let $\lambda$ be an eigenvalue with $\abs\lambda = 1$ and eigenvector $x$. Then $\abs{x} = \abs{Ax} \le A\abs{x}$. Let $z = A\abs{x} - \abs{x} \ge 0$ and suppose $z \ne 0$. Since $A > 0$, $Az > 0$, and $y := A\abs{x} > 0$. Then $Ay - y = Az > 0$, so $Ay \ge (1 + \varepsilon)y$ for some $\varepsilon > 0$. With $B = A/(1+\varepsilon)$ we get $B^k y \ge y$ for all $k$. But $\rho(B) = 1/(1+\varepsilon) < 1$, so $B^k y \to 0$, contradicting $y > 0$. Hence $A\abs{x} = \abs{x}$, and $\abs{x} = A\abs{x} > 0$. So $1 = \rho$ is an eigenvalue with positive eigenvector $v = \abs{x}$. The argument also shows: **every eigenvector $x$ for an eigenvalue of modulus $\rho$ has $\abs{x} > 0$ and $A\abs{x} = \rho\abs{x}$.**

**2.** Let $\abs\lambda = \rho = 1$ with eigenvector $x$. By part 1, $\abs{Ax} = \abs{x} = A\abs{x}$, so for each $i$, $\abs{\sum_j a_{ij}x_j} = \sum_j a_{ij}\abs{x_j}$. Since all $a_{ij} > 0$ and all $x_j \ne 0$, equality in the triangle inequality forces $x_j = e^{i\theta}\abs{x_j}$ for a common $\theta$. Then $Ax = e^{i\theta}A\abs{x} = e^{i\theta}\abs{x} = x$, so $\lambda = 1$.

**3.** *Geometric.* The eigenspace for the real eigenvalue $1$ of the real matrix $A$ has a real basis. If it contained a real eigenvector $u$ independent of $v$, let $c = \min_i u_i/v_i$. Then $u - cv$ is a nonzero eigenvector for $1$ with a zero entry, contradicting the statement in bold in part 1.

*Algebraic.* Apply part 1 to $A^T$, which has the same spectrum, to get $w > 0$ with $w^T A = w^T$. If the Jordan block for $1$ had size at least $2$, there would be $y$ with $(A - I)y = v$. Then $0 = w^T(A - I)y = w^T v > 0$, a contradiction. With geometric multiplicity $1$ and no block of size $\ge 2$, the algebraic multiplicity is $1$.

**4.** If $Au = \mu u$ with $u \ge 0$, $u \ne 0$, then $\mu\, w^Tu = w^TAu = w^Tu$, and $w^Tu > 0$, so $\mu = 1$. By part 3, $u$ is a multiple of $v$, necessarily positive.

**5.** Let $E = \{x : w^T x = 0\}$. It is invariant under $A$ (since $w^TAx = w^Tx$) and $\C^n = \mathrm{span}(v) \oplus E$ because $w^T v \ne 0$. The eigenvalues of $A$ restricted to $E$ are the eigenvalues of $A$ other than the simple eigenvalue $1$, so by part 2 the restriction has spectral radius $< 1$ and $A^k x \to 0$ for $x \in E$. Writing $x = \frac{w^Tx}{w^Tv}v + \left(x - \frac{w^Tx}{w^Tv}v\right)$ gives $A^k x \to \frac{w^Tx}{w^Tv}v$, that is $A^k \to \frac{vw^T}{w^Tv}$.
--- notes ---
Applied to a transition matrix $P$ with all entries positive ($\rho = 1$, $v = \mathbf 1$, $w = \pi$), part 5 says $P^k \to \mathbf 1\pi^T$: every row converges to the stationary distribution. Frobenius extended the theorem to irreducible nonnegative matrices, where eigenvalues of modulus $\rho$ can occur, at the $h$-th roots of unity times $\rho$, with $h$ the period.

=== PROBLEM ===
id: mc-18650-mle-asymptotic-normality
type: math
difficulty: 9
category: course
title: Consistency and Asymptotic Normality of the MLE
source: MIT 18.650 style · Cramér (1946); see Lehmann and Casella, Theory of Point Estimation, Section 6.3
url: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
tags: statistics, maximum likelihood, asymptotic normality, fisher information, consistency, proof
time: 3 hr
--- statement ---
Let $X_1, X_2, \dots$ be i.i.d. with density $f(x;\theta_0)$ from a family $\{f(\cdot;\theta) : \theta \in \Theta\}$, and let $\ell(\theta; x) = \ln f(x;\theta)$ and $\ell_n(\theta) = \sum_{i=1}^n \ell(\theta; X_i)$. Assume:

- **(A1)** $\Theta$ is an open interval containing $\theta_0$; the support $\{x : f(x;\theta) > 0\}$ does not depend on $\theta$; and the model is identifiable.
- **(A2)** For every $x$ in the support, $\theta \mapsto \ell(\theta; x)$ is three times continuously differentiable.
- **(A3)** $\int f(x;\theta)\,dx$ may be differentiated twice under the integral sign at $\theta_0$, and $0 < I(\theta_0) = \E_{\theta_0}\left[\ell'(\theta_0;X)^2\right] < \infty$.
- **(A4)** There are $\delta_0 > 0$ and a function $M$ with $\E_{\theta_0}[M(X)] < \infty$ such that $\abs{\ell'''(\theta;x)} \le M(x)$ whenever $\abs{\theta - \theta_0} \le \delta_0$.
- **(A5)** $\E_{\theta_0}\abs{\ell(\theta; X)} < \infty$ whenever $\abs{\theta - \theta_0} \le \delta_0$.

Prove:

1. $\E_{\theta_0}[\ell'(\theta_0;X)] = 0$ and $\E_{\theta_0}[\ell''(\theta_0;X)] = -I(\theta_0)$.
2. With probability tending to $1$, the likelihood equation $\ell_n'(\theta) = 0$ has a root, and the root $\hat\theta_n$ closest to $\theta_0$ (defined arbitrarily if there is none) satisfies $\hat\theta_n \to \theta_0$ in probability.
3. $\sqrt{n}(\hat\theta_n - \theta_0) \to N\left(0, 1/I(\theta_0)\right)$ in distribution.
4. For $X_i \sim \mathrm{Uniform}(0, \theta)$, find the limit law of $n(\theta - \hat\theta_n)$ for the MLE $\hat\theta_n = \max_i X_i$, and say which assumption fails.
--- hint ---
For part 2, use the strong law and Jensen's inequality to show $\frac1n\left[\ell_n(\theta_0 \pm \delta) - \ell_n(\theta_0)\right] \to -\mathrm{KL}(f_{\theta_0} \,\|\, f_{\theta_0 \pm \delta}) < 0$.
--- hint ---
For part 3, expand $0 = \ell_n'(\hat\theta_n)$ around $\theta_0$ to second order with a Lagrange remainder, and solve for $\sqrt n(\hat\theta_n - \theta_0)$.
--- hint ---
The numerator is handled by the CLT, the denominator by the LLN plus (A4), and the two are combined with Slutsky's theorem.
--- solution ---
**1.** Differentiating $\int f(x;\theta)\,dx = 1$ once and twice at $\theta_0$ gives $\int f' = 0$ and $\int f'' = 0$. Since $\ell' = f'/f$ and $\ell'' = f''/f - (f'/f)^2$, we get $\E[\ell'] = \int f' = 0$ and $\E[\ell''] = \int f'' - \E[\ell'^2] = -I(\theta_0)$.

**2.** Fix $0 < \delta \le \delta_0$. By (A5) and the strong law, $\frac1n[\ell_n(\theta_0 + \delta) - \ell_n(\theta_0)] \to \E_{\theta_0}\ln\frac{f(X;\theta_0+\delta)}{f(X;\theta_0)}$ almost surely. By Jensen's inequality, this is $< \ln\E_{\theta_0}\frac{f(X;\theta_0+\delta)}{f(X;\theta_0)} = \ln 1 = 0$, strictly because $\ln$ is strictly concave and, by identifiability, the ratio is not almost surely constant (the common support from (A1) makes the expectation of the ratio exactly $1$). The same holds at $\theta_0 - \delta$. So with probability tending to $1$, $\ell_n(\theta_0) > \max\left(\ell_n(\theta_0 - \delta), \ell_n(\theta_0 + \delta)\right)$. On that event the continuous function $\ell_n$ has a maximum on $[\theta_0 - \delta, \theta_0 + \delta]$ at an interior point, which is a root of $\ell_n'$. Hence the root closest to $\theta_0$ is within $\delta$ with probability tending to $1$. Since $\delta$ was arbitrary, $\hat\theta_n \to \theta_0$ in probability.

**3.** On the event $\abs{\hat\theta_n - \theta_0} \le \delta_0$, whose probability tends to $1$, Taylor's theorem gives
$$
0 = \ell_n'(\hat\theta_n) = \ell_n'(\theta_0) + (\hat\theta_n - \theta_0)\ell_n''(\theta_0) + \tfrac12(\hat\theta_n - \theta_0)^2\ell_n'''(\theta_n^*)
$$
for some $\theta_n^*$ between $\theta_0$ and $\hat\theta_n$. Rearranging,
$$
\sqrt n(\hat\theta_n - \theta_0) = \frac{n^{-1/2}\ell_n'(\theta_0)}{-n^{-1}\ell_n''(\theta_0) - \tfrac12(\hat\theta_n - \theta_0)\, n^{-1}\ell_n'''(\theta_n^*)}.
$$
- Numerator: a normalized sum of i.i.d. terms with mean $0$ and variance $I(\theta_0)$ (part 1), so it converges to $N(0, I(\theta_0))$ by the CLT.
- First term of the denominator: $\to I(\theta_0)$ almost surely by the LLN and part 1.
- Second term: $\abs{n^{-1}\ell_n'''(\theta_n^*)} \le n^{-1}\sum_i M(X_i) \to \E M(X) < \infty$ by (A4) and the LLN, so it is bounded in probability, and $\hat\theta_n - \theta_0 \to 0$ in probability. The product tends to $0$ in probability.

The denominator tends to $I(\theta_0) > 0$ in probability, so by Slutsky's theorem $\sqrt n(\hat\theta_n - \theta_0) \to N(0, I/I^2) = N(0, 1/I(\theta_0))$.

**4.** $P(n(\theta - \hat\theta_n) > t) = P(\text{all } X_i < \theta - t/n) = (1 - \frac{t}{n\theta})^n \to e^{-t/\theta}$, so $n(\theta - \hat\theta_n) \to \mathrm{Exp}$ with mean $\theta$. The rate is $n$, not $\sqrt n$, and the limit is not normal. The support $[0, \theta]$ depends on $\theta$, so (A1) fails, and the likelihood is not even differentiable at its maximum.

=== PROBLEM ===
id: mc-galton-watson-critical-kolmogorov-yaglom
type: math
difficulty: 9
category: course
title: Critical Branching: Kolmogorov's Estimate and Yaglom's Limit
source: Standard theorems · Kolmogorov (1938), Yaglom (1947); finite-variance form due to Kesten, Ney and Spitzer (1966); see Athreya and Ney, Branching Processes, Chapter I
tags: branching processes, galton-watson, generating functions, limit theorems, proof
time: 3 hr
--- statement ---
Let $(Z_n)$ be a Galton–Watson process with $Z_0 = 1$ and offspring distribution with mean $1$ and variance $\sigma^2 \in (0, \infty)$. Let $f$ be the offspring generating function and $f_n$ its $n$-fold iterate, so $\E[s^{Z_n}] = f_n(s)$.

1. Prove that the process dies out almost surely.
2. (Kolmogorov) Prove that $n\,P(Z_n > 0) \to \dfrac{2}{\sigma^2}$.
3. (Yaglom) Prove that, conditionally on $Z_n > 0$, $Z_n/n$ converges in distribution to an exponential random variable with mean $\sigma^2/2$.
4. Check part 2 exactly for the geometric offspring law $p_k = 2^{-(k+1)}$, $k \ge 0$.
--- hint ---
The key lemma: $\dfrac{1}{1 - f(s)} - \dfrac{1}{1 - s} \to \dfrac{\sigma^2}{2}$ as $s \uparrow 1$. Prove it from a second-order expansion of $f$ at $1$.
--- hint ---
Apply the lemma along the sequence $s_k = f_k(0) \uparrow 1$ and average (Cesàro).
--- hint ---
For part 3, compute $\E\left[e^{-\lambda Z_n/n} \mid Z_n > 0\right] = 1 - \dfrac{1 - f_n(e^{-\lambda/n})}{1 - f_n(0)}$, and show the lemma's error term is small uniformly along the orbit $f_k(s)$, $s \in [0,1)$.
--- solution ---
**1.** Since $\sigma^2 > 0$ and the mean is $1$, $p_0 > 0$ and $p_k > 0$ for some $k \ge 2$, so $f$ is strictly convex on $[0,1]$ with $f(1) = 1$, $f'(1) = 1$. Hence $f(s) > s$ for $s < 1$. The extinction probability $q = \lim f_n(0)$ is a fixed point of $f$ in $[0,1]$, so $q = 1$.

**Lemma.** $f''(1) = \E[Z_1(Z_1 - 1)] = \sigma^2$, and $f''$ is continuous on $[0,1]$ (a power series with nonnegative coefficients converging at $1$). Taylor's theorem with $u = 1 - s$ gives $1 - f(s) = u - \frac{\sigma^2}{2}u^2 + o(u^2)$, so
$$
\frac{1}{1 - f(s)} = \frac{1}{u}\cdot\frac{1}{1 - \frac{\sigma^2}{2}u + o(u)} = \frac1u + \frac{\sigma^2}{2} + o(1).
$$
Define $\varepsilon(s) = \frac{1}{1 - f(s)} - \frac{1}{1 - s} - \frac{\sigma^2}{2}$ on $[0,1)$; it is continuous and tends to $0$ as $s \uparrow 1$, so it is bounded.

**2.** Let $u_k = 1 - f_k(0) = P(Z_k > 0)$. It is positive (each individual has at least one child with probability $1 - p_0 > 0$) and $u_k \to 0$ by part 1. Since $f_{k+1}(0) = f(f_k(0))$,
$$
\frac{1}{u_{k+1}} - \frac{1}{u_k} = \frac{\sigma^2}{2} + \varepsilon(f_k(0)) \to \frac{\sigma^2}{2}.
$$
Summing from $k = 0$ to $n - 1$ with $u_0 = 1$ and dividing by $n$ (Cesàro), $\frac{1}{n u_n} \to \frac{\sigma^2}{2}$, that is $n P(Z_n > 0) \to \frac{2}{\sigma^2}$.

**3.** The same telescoping from an arbitrary starting point $s \in [0,1)$ gives
$$
\frac{1}{1 - f_n(s)} = \frac{1}{1 - s} + \frac{n\sigma^2}{2} + \sum_{k=0}^{n-1}\varepsilon(f_k(s)).
$$
Since $f_k(s) \ge f_k(0) \to 1$, for any $\eta > 0$ there is $K$ with $\abs{\varepsilon(f_k(s))} \le \eta$ for all $k \ge K$ and all $s$; with the bound on $\varepsilon$, the sum is $o(n)$ uniformly in $s$. Take $s = e^{-\lambda/n}$, so $\frac{1}{1 - s} = \frac{n}{\lambda} + O(1)$. Then
$$
n\left(1 - f_n(e^{-\lambda/n})\right) \to \frac{1}{1/\lambda + \sigma^2/2}, \qquad n\left(1 - f_n(0)\right) \to \frac{2}{\sigma^2},
$$
and
$$
\E\left[e^{-\lambda Z_n/n} \mid Z_n > 0\right] = 1 - \frac{1 - f_n(e^{-\lambda/n})}{1 - f_n(0)} \to 1 - \frac{\sigma^2\lambda/2}{1 + \sigma^2\lambda/2} = \frac{1}{1 + \sigma^2\lambda/2}.
$$
This is the Laplace transform of the exponential law with mean $\sigma^2/2$. Convergence of Laplace transforms for all $\lambda > 0$ implies convergence in distribution for nonnegative variables.

**4.** Here $f(s) = \frac{1}{2 - s}$, mean $1$, variance $2$. The map $g(s) = \frac{1}{1-s}$ conjugates $f$ to a shift: $\frac{1}{1 - f(s)} = \frac{2 - s}{1 - s} = \frac{1}{1-s} + 1$. So $\frac{1}{1 - f_n(0)} = 1 + n$ and $P(Z_n > 0) = \frac{1}{n+1}$, giving $nP(Z_n > 0) \to 1 = 2/\sigma^2$.

=== PROBLEM ===
id: mc-18600-cramer-large-deviations
type: math
difficulty: 9
category: course
title: Cramér's Theorem on Large Deviations
source: Standard theorem · Cramér (1938); see Dembo and Zeitouni, Large Deviations Techniques and Applications, Section 2.2
tags: probability, large deviations, chernoff bound, exponential tilting, legendre transform, proof
time: 3 hr
answer: $-\left(\ln 2 + \frac34\ln\frac34 + \frac14\ln\frac14\right) \approx -0.1308$
accept: -0.1308 | -0.131
--- statement ---
Let $X_1, X_2, \dots$ be i.i.d. real random variables, not almost surely constant, with $\Lambda(\lambda) = \ln\E[e^{\lambda X_1}] < \infty$ for every $\lambda \in \R$. Let $\mu = \E X_1$, $b = \operatorname{ess\,sup} X_1 \in (\mu, \infty]$, $S_n = X_1 + \dots + X_n$, and
$$
I(a) = \sup_{\lambda \in \R}\left(\lambda a - \Lambda(\lambda)\right).
$$
1. Prove that for every $a > \mu$, $\frac1n\ln P(S_n \ge na) \le -I(a)$ for all $n$.
2. Prove that $\Lambda$ is smooth and strictly convex, and that $\Lambda'$ increases from $\mu$ at $\lambda = 0$ toward $b$ as $\lambda \to \infty$.
3. Prove that for every $a \in (\mu, b)$, $\liminf_{n} \frac1n \ln P(S_n \ge na) \ge -I(a)$, so the limit exists and equals $-I(a)$.
4. Compute $I$ for $N(\mu, \sigma^2)$, for $\mathrm{Poisson}(\lambda_0)$, and for a fair coin ($X_i \in \{0, 1\}$), and evaluate $\lim \frac1n \ln P(S_n \ge \frac34 n)$ for the fair coin.
--- hint ---
Part 1 is the Chernoff bound. Explain why restricting to $\lambda \ge 0$ loses nothing when $a > \mu$.
--- hint ---
For part 3, change measure to the tilted law $dP_\lambda = e^{\lambda x - \Lambda(\lambda)}\,dP$, under which $X$ has mean $\Lambda'(\lambda)$. Choose $\lambda$ so that the tilted mean lies slightly above $a$.
--- hint ---
Bound $P(na \le S_n \le n(a+\varepsilon))$ from below by $e^{-n(\lambda(a+\varepsilon) - \Lambda(\lambda))}$ times a tilted probability that tends to $1$.
--- solution ---
**1.** For $\lambda \ge 0$, Markov's inequality gives $P(S_n \ge na) \le e^{-\lambda na}\E[e^{\lambda S_n}] = e^{-n(\lambda a - \Lambda(\lambda))}$. For $\lambda < 0$, Jensen gives $\Lambda(\lambda) \ge \lambda\mu$, so $\lambda a - \Lambda(\lambda) \le \lambda(a - \mu) < 0$, which is less than the value $0$ at $\lambda = 0$. So $\sup_{\lambda \ge 0} = \sup_{\lambda \in \R} = I(a)$, and the bound follows.

**2.** Since $\E e^{\lambda X}$ is finite for all $\lambda$, dominated convergence allows differentiation under the expectation any number of times. $\Lambda'(\lambda) = \E_\lambda[X]$ and $\Lambda''(\lambda) = \Var_\lambda(X) > 0$, where $P_\lambda$ is the tilted law (equivalent to $P$, so $X$ is not constant under it). So $\Lambda'$ is continuous and strictly increasing, with $\Lambda'(0) = \mu$. Also $\Lambda'(\lambda) < b$ always. If $\Lambda'(\lambda) \le c < b$ for all $\lambda$, pick $c < c' < b$; then $\Lambda(\lambda) \le \Lambda(0) + c\lambda = c\lambda$, but $\E e^{\lambda X} \ge e^{\lambda c'}P(X \ge c')$ with $P(X \ge c') > 0$, so $e^{\lambda(c' - c)}P(X \ge c') \le 1$ for all $\lambda > 0$, which is false. Hence $\Lambda'(\lambda) \uparrow b$.

**3.** Fix $a \in (\mu, b)$ and $\varepsilon > 0$ small with $a + \varepsilon < b$. By part 2 pick $\lambda > 0$ with $\Lambda'(\lambda) = a + \varepsilon/2$. The maximum of the concave function $t \mapsto t(a + \varepsilon/2) - \Lambda(t)$ is at $t = \lambda$, so $\lambda(a + \varepsilon/2) - \Lambda(\lambda) = I(a + \varepsilon/2)$. Under the product tilted law $P_\lambda^{\otimes n}$, with density $e^{\lambda S_n - n\Lambda(\lambda)}$,
$$
P(S_n \ge na) \ge \E_\lambda\left[e^{-\lambda S_n + n\Lambda(\lambda)};\ na \le S_n \le n(a + \varepsilon)\right] \ge e^{-n(\lambda(a+\varepsilon) - \Lambda(\lambda))}\, P_\lambda\left(\tfrac{S_n}{n} \in [a, a + \varepsilon]\right).
$$
Under $P_\lambda$ the $X_i$ are i.i.d. with mean $a + \varepsilon/2$ and finite variance, so the last probability tends to $1$ by the weak law. Hence
$$
\liminf_n \frac1n\ln P(S_n \ge na) \ge -\lambda(a + \varepsilon) + \Lambda(\lambda) = -I(a + \varepsilon/2) - \lambda\varepsilon/2 .
$$
As $\varepsilon \downarrow 0$, the chosen $\lambda$ decreases (since $\Lambda'$ is increasing), so $\lambda\varepsilon \to 0$. $I$ is convex and finite on $(\mu, b)$, hence continuous there, so $I(a + \varepsilon/2) \to I(a)$. Combined with part 1, $\frac1n \ln P(S_n \ge na) \to -I(a)$.

**4.**
- $N(\mu, \sigma^2)$: $\Lambda(\lambda) = \mu\lambda + \sigma^2\lambda^2/2$, $I(a) = \frac{(a - \mu)^2}{2\sigma^2}$.
- $\mathrm{Poisson}(\lambda_0)$: $\Lambda(\lambda) = \lambda_0(e^\lambda - 1)$, $I(a) = a\ln\frac{a}{\lambda_0} - a + \lambda_0$ for $a > 0$.
- Fair coin: $\Lambda(\lambda) = \ln\frac{1 + e^\lambda}{2}$, $I(a) = a\ln(2a) + (1-a)\ln(2(1-a)) = \ln 2 - H(a)$ for $a \in [0,1]$, where $H$ is the entropy in nats.

For $a = \tfrac34$: $I = \ln 2 + \tfrac34\ln\tfrac34 + \tfrac14\ln\tfrac14 \approx 0.1308$, so the limit is about $-0.1308$.
