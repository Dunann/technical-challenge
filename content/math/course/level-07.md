# Course review problems, level 7

Hard problem-set and exam problems, including proofs of standard theorems, from 18.06, 18.600, 18.650 and the mathematics of model families.

=== PROBLEM ===
id: mc-1806-spectral-theorem-courant-fischer
type: math
difficulty: 7
category: course
title: The Spectral Theorem and the Courant–Fischer Theorem
source: MIT 18.06 style · standard theorems
url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
tags: linear algebra, symmetric matrices, spectral theorem, rayleigh quotient, proof
time: 1 hr
--- statement ---
Let $A$ be a real symmetric $n \times n$ matrix. Prove the following without assuming that $A$ is diagonalizable.

1. Every eigenvalue of $A$ (as a complex matrix) is real, and $A$ has a real eigenvector.
2. Eigenvectors for distinct eigenvalues are orthogonal.
3. (Spectral theorem) $A = Q\Lambda Q^T$ for some orthogonal $Q$ and real diagonal $\Lambda$.
4. (Courant–Fischer) If the eigenvalues are $\lambda_1 \ge \lambda_2 \ge \dots \ge \lambda_n$ and $R(x) = \frac{x^T A x}{x^T x}$, then for each $k$
$$
\lambda_k = \max_{\dim S = k}\ \min_{x \in S,\ x \ne 0} R(x),
$$
where $S$ ranges over subspaces of $\R^n$.
--- hint ---
For part 1, compute $\bar{x}^T A x$ in two ways for a complex eigenvector $x$.
--- hint ---
For part 3, use induction on $n$. If $Aq = \lambda q$, show that $A$ maps the orthogonal complement of $q$ into itself.
--- hint ---
For part 4, any $k$-dimensional subspace meets the span of the last $n - k + 1$ eigenvectors in a nonzero vector.
--- solution ---
**1.** Let $Ax = \lambda x$ with $x \in \C^n$, $x \ne 0$, and let $x^*$ be the conjugate transpose. Then $x^* A x = \lambda\, x^* x$. Since $A$ is real and symmetric, $A^* = A$, so $\overline{x^* A x} = (x^* A x)^* = x^* A^* x = x^* A x$ is real. Also $x^* x = \norm{x}^2 > 0$, so $\lambda$ is real. Then $A - \lambda I$ is a real singular matrix and has a nonzero real null vector, which is a real eigenvector.

**2.** If $Ax = \lambda x$ and $Ay = \mu y$ with $\lambda \ne \mu$, then $\lambda\, x^T y = (Ax)^T y = x^T A y = \mu\, x^T y$, so $x^T y = 0$.

**3.** Induct on $n$; $n = 1$ is trivial. The characteristic polynomial has a complex root, which is real by part 1, with a real unit eigenvector $q_1$. Let $W = q_1^\perp$. For $w \in W$, $q_1^T(Aw) = (Aq_1)^T w = \lambda_1 q_1^T w = 0$, so $AW \subseteq W$. Complete $q_1$ to an orthogonal matrix $Q_1 = [\,q_1\ P\,]$, where the columns of $P$ are an orthonormal basis of $W$. Then
$$
Q_1^T A Q_1 = \begin{pmatrix} \lambda_1 & 0 \\ 0 & B \end{pmatrix}, \qquad B = P^T A P,
$$
because $q_1^T A P = \lambda_1 q_1^T P = 0$. $B$ is symmetric of size $n - 1$, so by induction $B = Q_2 \Lambda_2 Q_2^T$. Then $Q = Q_1 \begin{pmatrix} 1 & 0 \\ 0 & Q_2 \end{pmatrix}$ is orthogonal and $Q^T A Q = \mathrm{diag}(\lambda_1, \Lambda_2)$.

**4.** Let $q_1, \dots, q_n$ be orthonormal eigenvectors from part 3 with $Aq_i = \lambda_i q_i$. For $x = \sum c_i q_i \ne 0$, $R(x) = \frac{\sum \lambda_i c_i^2}{\sum c_i^2}$.

($\ge$) For $S = \mathrm{span}(q_1, \dots, q_k)$, every $x \in S$ has $c_i = 0$ for $i > k$, so $R(x) \ge \lambda_k$. Hence the max-min is at least $\lambda_k$.

($\le$) Let $S$ be any subspace of dimension $k$ and $T = \mathrm{span}(q_k, \dots, q_n)$, of dimension $n - k + 1$. Since $\dim S + \dim T = n + 1 > n$, there is a nonzero $x \in S \cap T$, and $R(x) \le \lambda_k$ because $c_i = 0$ for $i < k$. So $\min_{x \in S} R(x) \le \lambda_k$ for every such $S$.

Together these give $\lambda_k = \max_{\dim S = k} \min_{x \in S} R(x)$.
--- notes ---
Courant–Fischer immediately gives Weyl's inequality $\abs{\lambda_k(A + E) - \lambda_k(A)} \le \norm{E}_2$ for symmetric $E$, and the interlacing theorem for principal submatrices. Inequalities of this kind, and their analogues for singular values, appear in proofs of the Eckart–Young theorem.

=== PROBLEM ===
id: mc-18600-pattern-waiting-time-martingale
type: math
difficulty: 7
category: course
title: Waiting for $HTHH$ With a Martingale
source: MIT 18.600 style · the "ABRACADABRA" martingale argument (Williams, Probability with Martingales)
url: https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/
tags: probability, martingales, optional stopping, patterns
time: 1 hr
answer: $18$
accept: 18
--- statement ---
A fair coin is tossed repeatedly. Let $\tau$ be the first time the last four tosses read $HTHH$.

1. Using a martingale and the optional stopping theorem, prove that $\E[\tau] = 18$. Check carefully that optional stopping applies.
2. State and justify the general formula: for a pattern $w$ of length $m$, $\E[\tau_w] = \sum 2^k$ over all $k \in \{1, \dots, m\}$ such that the length-$k$ prefix of $w$ equals its length-$k$ suffix.
3. Which patterns of length $4$ have the largest and the smallest expected waiting times?
--- hint ---
Before each toss a new gambler arrives with \$1. He bets everything at fair odds that the next toss is $H$, then (if he won) everything that the following toss is $T$, and so on through the pattern, stopping as soon as he loses or completes it.
--- hint ---
The total net gain of all gamblers is a martingale. At time $\tau$, which gamblers still have money, and how much?
--- hint ---
For optional stopping, show that $\tau$ has a geometric tail and that the martingale has bounded increments.
--- solution ---
**1.** Before toss $j$ gambler $j$ arrives with \$1 and bets on the pattern starting at toss $j$, doubling his stake at each correct toss and losing everything at the first wrong one. Let $M_n$ be the total fortune of all gamblers after $n$ tosses minus the $n$ dollars they brought. Every bet is fair, so $M_n$ is a martingale with $M_0 = 0$.

At time $\tau$ the tosses $\tau - 3, \dots, \tau$ read $HTHH$. Gambler $\tau - 3$ has won four bets and holds \$16. Gambler $\tau - 2$ bet $H$ on a $T$ and lost. Gambler $\tau - 1$ won on $H$ but bet $T$ on toss $\tau$, which was $H$, and lost. Gambler $\tau$ won his first bet and holds \$2. Earlier gamblers either lost or would have completed the pattern before $\tau$, which is impossible. So $M_\tau = 16 + 2 - \tau$.

Optional stopping applies: the disjoint blocks of tosses $\{4i+1, \dots, 4i+4\}$ each equal $HTHH$ with probability $\tfrac1{16}$ independently, so $P(\tau > 4k) \le (15/16)^k$ and $\E[\tau] < \infty$. At most four gamblers are still betting at any time, with stakes of at most \$8 each, so $\abs{M_{n+1} - M_n} \le 1 + 2 + 4 + 8 = 15$ is bounded. A martingale with bounded increments stopped at a time with finite mean satisfies $\E[M_\tau] = M_0 = 0$. Hence $\E[\tau] = 18$.

**2.** The same argument works for any pattern $w$ of length $m$. At time $\tau_w$, the gambler who started $k$ tosses before the end (counting the last toss as $k=1$) still holds money exactly when the last $k$ tosses, which are the last $k$ letters of $w$, equal the first $k$ letters of $w$; he then holds $2^k$. Every other gambler has lost. So $\E[\tau_w] = \sum_{k} 2^k$ over all $k$ for which the length-$k$ prefix and suffix of $w$ agree. The term $k = m$ is always present.

**3.** The term $2^4 = 16$ is always present. $HHHH$ and $TTTT$ overlap at every $k$, giving $16 + 8 + 4 + 2 = 30$, the maximum. Patterns with no proper overlap, such as $HHHT$, $HHTT$, $HTTT$ and their complements, give the minimum $16$. For comparison, $HTHT$ gives $16 + 4 = 20$ and $HTHH$ gives $16 + 2 = 18$.

=== PROBLEM ===
id: mc-18650-gauss-markov-theorem
type: math
difficulty: 7
category: course
title: The Gauss–Markov Theorem and Its Gaussian Strengthening
source: MIT 18.650 style · Rigollet, 18.650 lecture notes (linear regression)
url: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
tags: statistics, linear regression, gauss-markov, cramer-rao, generalized least squares, proof
time: 1 hr
--- statement ---
Consider the linear model $y = X\beta + \varepsilon$, where $X$ is a fixed $n \times p$ matrix of rank $p$, $\E[\varepsilon] = 0$ and $\Cov(\varepsilon) = \sigma^2 I_n$ with $\sigma^2 > 0$. Let $\hat\beta = (X^T X)^{-1} X^T y$.

1. (Gauss–Markov) Let $\tilde\beta = Cy$ be any linear estimator with $\E[\tilde\beta] = \beta$ for every $\beta \in \R^p$. Prove that $\Cov(\tilde\beta) - \Cov(\hat\beta)$ is positive semidefinite, with equality only if $\tilde\beta = \hat\beta$. Conclude that $c^T\hat\beta$ has the smallest variance among linear unbiased estimators of $c^T\beta$.
2. Suppose instead $\Cov(\varepsilon) = \sigma^2 \Sigma$ with $\Sigma$ known and positive definite. Find the best linear unbiased estimator.
3. Now let $\varepsilon \sim N(0, \sigma^2 I_n)$ with $\sigma^2$ known. Show that $\hat\beta$ has the smallest covariance (in the positive semidefinite order) among all unbiased estimators of $\beta$, linear or not.
--- hint ---
Unbiasedness for every $\beta$ forces $CX = I_p$. Write $C = (X^T X)^{-1} X^T + D$.
--- hint ---
For part 2, whiten the model by multiplying by $\Sigma^{-1/2}$.
--- hint ---
For part 3, compute the Fisher information matrix for $\beta$ and use the multivariate Cramér–Rao bound.
--- solution ---
**1.** $\E[Cy] = CX\beta$ equals $\beta$ for all $\beta$ iff $CX = I_p$. Write $C = (X^T X)^{-1} X^T + D$; then $DX = 0$. Since $\Cov(Cy) = \sigma^2 C C^T$,
$$
\Cov(\tilde\beta) = \sigma^2\left[(X^TX)^{-1} + (X^TX)^{-1}X^T D^T + D X (X^TX)^{-1} + DD^T\right] = \sigma^2 (X^TX)^{-1} + \sigma^2 DD^T,
$$
because $DX = 0$ kills the cross terms. $\Cov(\hat\beta) = \sigma^2(X^TX)^{-1}$, so the difference is $\sigma^2 DD^T \succeq 0$. It is zero iff $D = 0$, that is $\tilde\beta = \hat\beta$.

For a single linear combination, let $a^T y$ be any linear unbiased estimator of $c^T\beta$, so $X^T a = c$. Write $a = X(X^TX)^{-1}c + d$; then $X^T d = 0$, so $d$ is orthogonal to $X(X^TX)^{-1}c$ and
$$
\Var(a^T y) = \sigma^2\norm{a}^2 = \sigma^2\norm{X(X^TX)^{-1}c}^2 + \sigma^2\norm{d}^2 \ge \sigma^2 c^T (X^TX)^{-1} c = \Var(c^T\hat\beta),
$$
with equality iff $d = 0$.

**2.** Let $z = \Sigma^{-1/2} y = \Sigma^{-1/2}X\beta + \Sigma^{-1/2}\varepsilon$. The new errors have covariance $\sigma^2 I$, and linear unbiased estimators based on $z$ are the same as those based on $y$ because $\Sigma^{-1/2}$ is invertible. By part 1 the BLUE is OLS on the whitened model:
$$
\hat\beta_{\mathrm{GLS}} = (X^T\Sigma^{-1}X)^{-1} X^T \Sigma^{-1} y, \qquad \Cov(\hat\beta_{\mathrm{GLS}}) = \sigma^2 (X^T\Sigma^{-1}X)^{-1}.
$$

**3.** The log-likelihood is $\ell(\beta) = -\frac{1}{2\sigma^2}\norm{y - X\beta}^2 + \text{const}$, with score $\frac{1}{\sigma^2}X^T(y - X\beta)$ and Fisher information $I(\beta) = \frac{1}{\sigma^2}X^TX$. The Gaussian family is regular, so the multivariate Cramér–Rao bound gives $\Cov(T) \succeq I(\beta)^{-1} = \sigma^2 (X^TX)^{-1}$ for every unbiased estimator $T$. $\hat\beta$ attains it. (Alternatively, $X^T y$ is complete and sufficient and $\hat\beta$ is an unbiased function of it, so Lehmann–Scheffé applies.)

=== PROBLEM ===
id: mc-mg-infinity-queue-poisson
type: math
difficulty: 7
category: course
title: The $M/G/\infty$ Queue Is Poisson
source: Standard result · Ross, Introduction to Probability Models (Poisson processes)
tags: poisson process, thinning, order statistics, queues, proof
time: 1 hr
--- statement ---
Customers arrive at a system with infinitely many servers according to a Poisson process of rate $\lambda$, starting from an empty system at time $0$. Service times are i.i.d. with distribution function $G$ and independent of the arrival process. Let $N(t)$ be the number of customers in service at time $t$ and $D(t)$ the number who have departed by time $t$.

1. Prove that, given that exactly $n$ customers arrived in $[0, t]$, their arrival times are distributed as the order statistics of $n$ i.i.d. uniform random variables on $[0, t]$.
2. Prove that $N(t)$ and $D(t)$ are independent Poisson random variables with means $\lambda\int_0^t (1 - G(s))\, ds$ and $\lambda\int_0^t G(s)\, ds$.
3. Deduce the limiting distribution of $N(t)$ as $t \to \infty$ when the mean service time $m$ is finite, and note what it does not depend on.
--- hint ---
For part 1, write the joint density of the first $n$ arrival times together with the event of no arrival in $(T_n, t]$, using exponential interarrival times.
--- hint ---
For part 2, condition on the number of arrivals $A(t) = n$. A customer arriving at a uniform time $U$ on $[0, t]$ is still in service at $t$ with probability $p = \frac1t\int_0^t (1 - G(t - u))\, du$, independently of the other customers.
--- solution ---
**1.** Let $T_1 < T_2 < \dots$ be the arrival times, with i.i.d. $\mathrm{Exp}(\lambda)$ gaps. For $0 < t_1 < \dots < t_n < t$, the joint density of $(T_1, \dots, T_n)$ on the event $A(t) = n$ (no arrival in $(t_n, t]$) is
$$
\lambda e^{-\lambda t_1}\cdot \lambda e^{-\lambda(t_2 - t_1)} \cdots \lambda e^{-\lambda(t_n - t_{n-1})}\cdot e^{-\lambda(t - t_n)} = \lambda^n e^{-\lambda t}.
$$
Dividing by $P(A(t) = n) = e^{-\lambda t}(\lambda t)^n / n!$ gives the conditional density $n!/t^n$ on $\{0 < t_1 < \dots < t_n < t\}$, which is the joint density of the order statistics of $n$ i.i.d. $\mathrm{Uniform}[0,t]$ variables.

**2.** By part 1, given $A(t) = n$, the unordered arrival times are i.i.d. uniform on $[0, t]$, and service times are i.i.d. and independent of them. So each of the $n$ customers is independently still in service at $t$ (event $U + S > t$) with probability
$$
p = \frac1t \int_0^t P(S > t - u)\, du = \frac1t \int_0^t (1 - G(s))\, ds,
$$
and has departed otherwise. Given $A(t) = n$, $(N(t), D(t))$ is multinomial with parameters $n$, $(p, 1 - p)$. Unconditioning, for $j, k \ge 0$,
$$
P(N = j, D = k) = e^{-\lambda t}\frac{(\lambda t)^{j+k}}{(j+k)!}\binom{j+k}{j} p^j (1-p)^k = e^{-\lambda t p}\frac{(\lambda t p)^j}{j!}\cdot e^{-\lambda t (1-p)}\frac{(\lambda t (1-p))^k}{k!}.
$$
The joint mass function factors, so $N(t)$ and $D(t)$ are independent Poisson with means $\lambda t p = \lambda\int_0^t (1 - G(s))\,ds$ and $\lambda t(1-p) = \lambda\int_0^t G(s)\,ds$.

**3.** As $t \to \infty$, $\int_0^t (1 - G(s))\, ds \to \int_0^\infty P(S > s)\, ds = m$, and Poisson distributions converge when their means do, so $N(t) \Rightarrow \mathrm{Poisson}(\lambda m)$. The limit depends on $G$ only through its mean (an insensitivity property).

=== PROBLEM ===
id: mc-em-gaussian-mixture
type: math
difficulty: 7
category: course
title: EM for a Two-Component Gaussian Mixture
source: Standard derivation · Bishop, Pattern Recognition and Machine Learning, Chapter 9
tags: em algorithm, gaussian mixtures, maximum likelihood, latent variables, proof
time: 1 hr
--- statement ---
Data $x_1, \dots, x_n \in \R$ are modeled as i.i.d. draws from $p(x \mid \theta) = w\,\varphi(x; \mu_1, \sigma_1^2) + (1 - w)\,\varphi(x; \mu_2, \sigma_2^2)$, where $\varphi(x; \mu, \sigma^2)$ is the normal density and $\theta = (w, \mu_1, \mu_2, \sigma_1^2, \sigma_2^2)$. Introduce a latent label $z_i \in \{1, 2\}$ for each point.

1. Derive the E-step (the responsibilities) and the closed-form M-step updates.
2. Prove that the observed-data log-likelihood $\ell(\theta) = \sum_i \ln p(x_i \mid \theta)$ never decreases from one EM iteration to the next.
3. Show that $\sup_\theta \ell(\theta) = +\infty$ for every data set, so the maximum likelihood estimator does not exist. What does this mean for EM in practice?
--- hint ---
The complete-data log-likelihood is $\sum_i \left[\mathbb{1}\{z_i = 1\}\left(\ln w + \ln\varphi(x_i;\mu_1,\sigma_1^2)\right) + \mathbb{1}\{z_i = 2\}\left(\ln(1 - w) + \ln\varphi(x_i;\mu_2,\sigma_2^2)\right)\right]$. Its conditional expectation replaces each indicator by a posterior probability.
--- hint ---
For part 2, for any distribution $q$ on the labels, $\ln p(x \mid \theta) = \E_q[\ln p(x, z \mid \theta)] - \E_q[\ln q(z)] + \mathrm{KL}\big(q \,\|\, p(z \mid x, \theta)\big)$.
--- hint ---
For part 3, center one component at a data point and let its variance go to $0$.
--- solution ---
**1. E-step.** With current parameters $\theta_t$, the responsibility of component $1$ for point $i$ is
$$
r_i = P(z_i = 1 \mid x_i, \theta_t) = \frac{w\,\varphi(x_i;\mu_1,\sigma_1^2)}{w\,\varphi(x_i;\mu_1,\sigma_1^2) + (1-w)\,\varphi(x_i;\mu_2,\sigma_2^2)}.
$$
The expected complete-data log-likelihood is
$$
Q(\theta \mid \theta_t) = \sum_i \Big[r_i\big(\ln w + \ln\varphi(x_i;\mu_1,\sigma_1^2)\big) + (1 - r_i)\big(\ln(1-w) + \ln\varphi(x_i;\mu_2,\sigma_2^2)\big)\Big].
$$
**M-step.** $Q$ separates. Maximizing $(\sum r_i)\ln w + (\sum(1 - r_i))\ln(1-w)$ gives $w' = \frac1n\sum_i r_i$. Each Gaussian part is a weighted normal log-likelihood, maximized by the weighted mean and variance:
$$
\mu_1' = \frac{\sum_i r_i x_i}{\sum_i r_i}, \qquad \sigma_1'^2 = \frac{\sum_i r_i (x_i - \mu_1')^2}{\sum_i r_i},
$$
and the same with weights $1 - r_i$ for component $2$.

**2.** For each $i$ and any distribution $q_i$ on $z_i$, by Bayes' rule $\ln p(x_i \mid \theta) = \ln p(x_i, z_i \mid \theta) - \ln p(z_i \mid x_i, \theta)$ for every $z_i$; averaging over $q_i$ gives
$$
\ln p(x_i \mid \theta) = \underbrace{\E_{q_i}[\ln p(x_i, z_i \mid \theta)] - \E_{q_i}[\ln q_i(z_i)]}_{F_i(q_i, \theta)} + \mathrm{KL}\big(q_i \,\|\, p(z_i \mid x_i, \theta)\big).
$$
The KL term is nonnegative, so $\ell(\theta) \ge F(q, \theta) := \sum_i F_i(q_i, \theta)$, with equality when $q_i = p(z_i \mid x_i, \theta)$. The E-step sets $q^{(t)}_i = p(z_i \mid x_i, \theta_t)$, so $\ell(\theta_t) = F(q^{(t)}, \theta_t)$. As a function of $\theta$, $F(q^{(t)}, \theta) = Q(\theta \mid \theta_t) + \text{const}$, and the M-step maximizes it. Therefore
$$
\ell(\theta_{t+1}) \ge F(q^{(t)}, \theta_{t+1}) \ge F(q^{(t)}, \theta_t) = \ell(\theta_t).
$$

**3.** Fix $w = \tfrac12$, $\mu_1 = x_1$, and any $\mu_2$, $\sigma_2$. Then $p(x_1 \mid \theta) \ge \frac{1}{2\sqrt{2\pi}\,\sigma_1}$, and for every $i$, $p(x_i \mid \theta) \ge \tfrac12\varphi(x_i;\mu_2,\sigma_2^2) > 0$, a bound that does not depend on $\sigma_1$. Letting $\sigma_1 \to 0$ sends $\ell(\theta) \to \infty$. So the global MLE does not exist. What one actually wants is a good local maximizer in the interior of the parameter space (the theory of the likelihood equations for mixtures shows that a suitable one is consistent). EM, run from sensible starting points, typically converges to such a local maximizer or another stationary point. Occasionally a component collapses onto a single data point and its variance shrinks toward zero; implementations guard against this with a variance floor, a prior on the variances, or restarts.
--- notes ---
The same argument shows that EM increases the likelihood for any latent-variable model in which the M-step can be carried out; when it cannot be done exactly, any step that increases $Q$ (generalized EM) also works.

=== PROBLEM ===
id: mc-18600-maximum-entropy-exponential-families
type: math
difficulty: 7
category: course
title: Maximum Entropy Distributions Are Exponential Families
source: MIT 18.600 style · Cover and Thomas, Elements of Information Theory, Chapter 12
tags: probability, entropy, kl divergence, exponential families, geometric distribution, proof
time: 1 hr
answer: $H_{\max} = (1+\mu)\ln(1+\mu) - \mu\ln\mu$; for $\mu = 1$ it is $2\ln 2 \approx 1.386$ nats
accept: 2ln2 | 2ln(2) | 1.386 | 1.3863
--- statement ---
1. Let $S$ be a countable set, $T: S \to \R^d$, and suppose $g(x) = \exp\left(\eta^T T(x) - A(\eta)\right)$ is a probability mass function on $S$ with $\E_g[T(X)] = t$. Prove that every probability mass function $p$ on $S$ with $\E_p[T(X)] = t$ has entropy $H(p) = -\sum_x p(x)\ln p(x) \le H(g)$, with equality only if $p = g$.
2. Find the distribution on $\{0, 1, 2, \dots\}$ with mean $\mu > 0$ that has maximum entropy, and show that the maximum is $(1+\mu)\ln(1+\mu) - \mu\ln\mu$. Evaluate it for $\mu = 1$.
3. State and prove the analogous results for differential entropy: among densities on $[0, \infty)$ with mean $\mu$, and among densities on $\R$ with variance $\sigma^2$.
--- hint ---
Write $H(p) = -\sum_x p(x) \ln g(x) - D(p \,\|\, g)$, where $D$ is the Kullback–Leibler divergence.
--- hint ---
$-\sum_x p(x)\ln g(x)$ depends on $p$ only through $\E_p[T(X)]$.
--- solution ---
**1.** Since $\ln g(x) = \eta^T T(x) - A(\eta)$,
$$
-\sum_x p(x) \ln g(x) = A(\eta) - \eta^T \E_p[T(X)] = A(\eta) - \eta^T t,
$$
which is finite and the same for every $p$ with $\E_p[T] = t$, including $p = g$, where it equals $H(g)$. The divergence $D(p\,\|\,g) = \sum_x p(x)\ln\frac{p(x)}{g(x)}$ is well defined and nonnegative: each term is at least $p(x) - g(x)$ because $\ln u \ge 1 - 1/u$, and $\sum_x (p(x) - g(x)) = 0$. Equality holds only if $p = g$. Hence
$$
H(p) = -\sum_x p(x)\ln g(x) - D(p\,\|\,g) = H(g) - D(p\,\|\,g) \le H(g).
$$

**2.** Take $T(k) = k$: the candidates are $g(k) = (1 - q)q^k$ with $q = e^\eta \in (0,1)$, the geometric distributions, with mean $\frac{q}{1-q}$. Mean $\mu$ requires $q = \frac{\mu}{1+\mu}$. By part 1 this geometric distribution is the unique maximizer, and
$$
H(g) = -\ln(1-q) - \mu\ln q = \ln(1+\mu) - \mu\ln\mu + \mu\ln(1+\mu) = (1+\mu)\ln(1+\mu) - \mu\ln\mu .
$$
For $\mu = 1$ this is $2\ln 2 \approx 1.386$ nats ($2$ bits): the geometric distribution with $q = \tfrac12$.

**3.** The same argument works with integrals: for densities $f$ and $g = \exp(\eta^T T - A(\eta))$ with $\E_f[T] = \E_g[T]$, $h(f) = h(g) - D(f\,\|\,g) \le h(g)$, with equality iff $f = g$ almost everywhere.
- On $[0,\infty)$ with $T(x) = x$: $g(x) = \frac1\mu e^{-x/\mu}$, the exponential distribution, with $h(g) = 1 + \ln\mu$.
- On $\R$ with $T(x) = (x, x^2)$ and fixed mean $m$ and variance $\sigma^2$: $g$ is $N(m, \sigma^2)$, with $h(g) = \tfrac12\ln(2\pi e\sigma^2)$. Since entropy is unchanged by translation, the Gaussian maximizes entropy among all densities with variance $\sigma^2$.
