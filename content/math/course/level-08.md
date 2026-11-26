# Course review problems, level 8

Exam challenge problems and proofs of standard theorems from 18.06, 18.600, 18.650 and the mathematics of model families.

=== PROBLEM ===
id: mc-1806-eckart-young-proof
type: math
difficulty: 8
category: course
title: Proof of the Eckart–Young Theorem
source: MIT 18.06 style · Eckart and Young (1936); also MIT 18.065
url: https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/
tags: linear algebra, svd, low-rank approximation, eckart-young, weyl inequalities, proof
time: 1.5 hr
--- statement ---
Let $A \in \R^{m \times n}$ have SVD $A = \sum_{i=1}^{r} \sigma_i u_i v_i^T$ with $\sigma_1 \ge \dots \ge \sigma_r > 0$, set $\sigma_i = 0$ for $i > r$, and let $A_k = \sum_{i=1}^{k} \sigma_i u_i v_i^T$. Prove:

1. For every matrix $B$ with $\mathrm{rank}\, B \le k$, $\norm{A - B}_2 \ge \sigma_{k+1} = \norm{A - A_k}_2$ (spectral norm).
2. For all matrices $X, Y$ of the same size and all $i, j \ge 1$, $\sigma_{i+j-1}(X + Y) \le \sigma_i(X) + \sigma_j(Y)$.
3. For every matrix $B$ with $\mathrm{rank}\, B \le k$, $\norm{A - B}_F^2 \ge \sum_{i > k} \sigma_i^2 = \norm{A - A_k}_F^2$ (Frobenius norm).
4. Show by example that the best rank-$k$ approximation in the spectral norm need not be unique.
--- hint ---
For part 1, the null space of $B$ has dimension at least $n - k$, and $\mathrm{span}(v_1, \dots, v_{k+1})$ has dimension $k + 1$.
--- hint ---
For part 2, apply part 1 to $X + Y$ with the rank-$(i + j - 2)$ matrix $X_{i-1} + Y_{j-1}$, where $X_{i-1}$ and $Y_{j-1}$ are truncated SVDs.
--- hint ---
For part 3, apply part 2 with $X = A - B$, $Y = B$ and $j = k + 1$, and use $\sigma_{k+1}(B) = 0$.
--- solution ---
**1.** $\norm{A - A_k}_2 = \norm{\sum_{i>k}\sigma_i u_i v_i^T}_2 = \sigma_{k+1}$. If $k \ge r$ then $\sigma_{k+1} = 0$ and there is nothing to prove, so assume $k < r$. Now let $\mathrm{rank}\, B \le k$. Then $\dim N(B) \ge n - k$ and $V = \mathrm{span}(v_1, \dots, v_{k+1})$ has dimension $k + 1$, so there is a unit vector $w \in N(B) \cap V$. Then $(A - B)w = Aw$ and
$$
\norm{Aw}^2 = \sum_{i=1}^{k+1} \sigma_i^2 (v_i^T w)^2 \ge \sigma_{k+1}^2 \sum_{i=1}^{k+1}(v_i^T w)^2 = \sigma_{k+1}^2 .
$$
So $\norm{A - B}_2 \ge \sigma_{k+1}$. Part 1 says $\sigma_{k+1}(M) = \min_{\mathrm{rank}\, B \le k}\norm{M - B}_2$ for every matrix $M$.

**2.** Let $X_{i-1}$, $Y_{j-1}$ be the truncated SVDs of ranks at most $i - 1$ and $j - 1$. Then $X_{i-1} + Y_{j-1}$ has rank at most $i + j - 2$, so by part 1
$$
\sigma_{i+j-1}(X + Y) \le \norm{X + Y - X_{i-1} - Y_{j-1}}_2 \le \norm{X - X_{i-1}}_2 + \norm{Y - Y_{j-1}}_2 = \sigma_i(X) + \sigma_j(Y).
$$

**3.** Apply part 2 with $X = A - B$, $Y = B$, $j = k + 1$. Since $\mathrm{rank}\, B \le k$, $\sigma_{k+1}(B) = 0$, so $\sigma_{i+k}(A) \le \sigma_i(A - B)$ for every $i \ge 1$. Therefore
$$
\norm{A - B}_F^2 = \sum_{i \ge 1}\sigma_i(A - B)^2 \ge \sum_{i \ge 1}\sigma_{i+k}(A)^2 = \sum_{i > k}\sigma_i^2 = \norm{A - A_k}_F^2 .
$$

**4.** Let $A = \mathrm{diag}(2, 1)$ and $k = 1$. Then $\sigma_2 = 1$, and both $B = \mathrm{diag}(2, 0)$ and $B' = \mathrm{diag}(2.5, 0)$ have rank $1$ with $\norm{A - B}_2 = \norm{\mathrm{diag}(0, 1)}_2 = 1$ and $\norm{A - B'}_2 = \norm{\mathrm{diag}(-0.5, 1)}_2 = 1$. (In the Frobenius norm the minimizer is unique when $\sigma_k > \sigma_{k+1}$.)

=== PROBLEM ===
id: mc-18600-polya-urn-beta-limit
type: math
difficulty: 8
category: course
title: Pólya's Urn Converges to a Beta Distribution
source: MIT 18.600 style · standard theorem
url: https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/
tags: probability, martingales, exchangeability, beta distribution, polya urn, proof
time: 1.5 hr
--- statement ---
An urn starts with $a$ red and $b$ blue balls ($a, b$ positive integers). At each step a ball is drawn uniformly at random and returned together with one new ball of the same color. Let $K_n$ be the number of red balls drawn in the first $n$ steps and $M_n = \frac{a + K_n}{a + b + n}$ the fraction of red balls after $n$ steps.

1. Prove that $M_n$ is a martingale and that $M_n$ converges almost surely and in $L^1$ to a limit $M_\infty$.
2. Prove that any particular sequence of $n$ draws containing $k$ reds has probability $\dfrac{a^{(k)}\, b^{(n-k)}}{(a+b)^{(n)}}$, where $x^{(j)} = x(x+1)\cdots(x+j-1)$. Conclude that the draws are exchangeable.
3. Prove that $M_\infty \sim \mathrm{Beta}(a, b)$.
4. For $a = b = 1$, show that $K_n$ is uniform on $\{0, 1, \dots, n\}$.
--- hint ---
For part 3, write the probability in part 2 as $\int_0^1 p^k (1-p)^{n-k}\, \beta_{a,b}(p)\, dp$, where $\beta_{a,b}$ is the Beta density.
--- hint ---
Part 3 then says that $K_n$ has the same distribution as the number of heads in $n$ flips of a coin whose bias $P$ is drawn from $\mathrm{Beta}(a, b)$. In that second model, where does $K_n/n$ converge?
--- solution ---
**1.** Let $R_n = a + K_n$ and $T_n = a + b + n$. Given the past, the next draw is red with probability $M_n$, so
$$
\E[M_{n+1} \mid \mathcal F_n] = \frac{R_n + M_n}{T_n + 1} = \frac{R_n (1 + 1/T_n)}{T_n + 1} = \frac{R_n}{T_n} = M_n .
$$
$M_n$ is a martingale with values in $[0,1]$. A bounded martingale converges almost surely by the martingale convergence theorem, and in $L^1$ by bounded convergence.

**2.** The $j$-th draw has denominator $a + b + j - 1$, whatever happened before. The numerators of the red draws are $a, a+1, \dots, a+k-1$ in the order they occur, and those of the blue draws are $b, \dots, b + n - k - 1$. So the probability is $\frac{a^{(k)} b^{(n-k)}}{(a+b)^{(n)}}$, which depends only on $k$: the draws are exchangeable.

**3.** Since $x^{(j)} = \Gamma(x + j)/\Gamma(x)$,
$$
\frac{a^{(k)} b^{(n-k)}}{(a+b)^{(n)}} = \frac{B(a + k,\ b + n - k)}{B(a, b)} = \int_0^1 p^k (1 - p)^{n-k}\, \beta_{a,b}(p)\, dp .
$$
Summing over the $\binom nk$ sequences, $P(K_n = k) = \E\left[\binom nk P^k (1-P)^{n-k}\right]$ with $P \sim \mathrm{Beta}(a,b)$. So for each $n$, $K_n$ has the same distribution as $K'_n$, the number of heads in $n$ flips of a coin with random bias $P \sim \mathrm{Beta}(a,b)$. In the second model, $\E[(K'_n/n - P)^2] = \E[P(1-P)]/n \to 0$, so $K'_n/n \to P$ in distribution. In the urn, $K_n/n - M_n \to 0$ surely and $M_n \to M_\infty$ almost surely, so $K_n/n \to M_\infty$ in distribution. Since $K_n/n$ and $K'_n/n$ have the same law for every $n$, their limits in distribution agree: $M_\infty \sim \mathrm{Beta}(a, b)$.

**4.** For $a = b = 1$, $P(K_n = k) = \binom nk \frac{k!\,(n-k)!}{(n+1)!} = \frac{1}{n+1}$.
--- notes ---
Part 3 is a concrete case of de Finetti's theorem: an infinite exchangeable sequence of $0$–$1$ variables is a mixture of i.i.d. Bernoulli sequences, and the mixing measure is the law of the limiting frequency.

=== PROBLEM ===
id: mc-18650-ols-sampling-distribution
type: math
difficulty: 8
category: course
title: Sampling Distribution of OLS, $t$ and $F$ Tests
source: MIT 18.650 style · Rigollet, 18.650 lecture notes (linear regression)
url: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
tags: statistics, linear regression, chi-squared distribution, t test, f test, projections, proof
time: 1.5 hr
--- statement ---
Let $y = X\beta + \varepsilon$ with $X$ a fixed $n \times p$ matrix of rank $p < n$ and $\varepsilon \sim N(0, \sigma^2 I_n)$. Let $\hat\beta = (X^TX)^{-1}X^Ty$, $H = X(X^TX)^{-1}X^T$, residuals $e = y - X\hat\beta$, $\mathrm{RSS} = \norm{e}^2$ and $s^2 = \mathrm{RSS}/(n - p)$. Prove:

1. $\hat\beta \sim N\left(\beta, \sigma^2 (X^TX)^{-1}\right)$.
2. $\mathrm{RSS}/\sigma^2 \sim \chi^2_{n-p}$; in particular $s^2$ is unbiased for $\sigma^2$.
3. $\hat\beta$ and $\mathrm{RSS}$ are independent.
4. $\dfrac{\hat\beta_j - \beta_j}{s\sqrt{[(X^TX)^{-1}]_{jj}}} \sim t_{n-p}$.
5. For a $q \times p$ matrix $R$ of rank $q$, under $H_0: R\beta = 0$,
$$
F = \frac{(R\hat\beta)^T\left[R(X^TX)^{-1}R^T\right]^{-1}(R\hat\beta)}{q\, s^2} \sim F_{q,\, n-p}.
$$
--- hint ---
$H$ and $I - H$ are symmetric idempotent matrices of ranks $p$ and $n - p$, and $e = (I - H)\varepsilon$.
--- hint ---
Jointly Gaussian vectors with zero cross-covariance are independent.
--- hint ---
If $w \sim N(0, \Sigma)$ in $\R^q$ with $\Sigma \succ 0$, then $w^T\Sigma^{-1}w \sim \chi^2_q$: write $w = \Sigma^{1/2} z$.
--- solution ---
**1.** $\hat\beta = \beta + (X^TX)^{-1}X^T\varepsilon$ is an affine function of a Gaussian vector, with mean $\beta$ and covariance $(X^TX)^{-1}X^T(\sigma^2 I)X(X^TX)^{-1} = \sigma^2(X^TX)^{-1}$.

**2.** $e = (I - H)y = (I - H)\varepsilon$ because $(I - H)X = 0$. The matrix $I - H$ is the orthogonal projection onto $C(X)^\perp$, which has dimension $n - p$, so $I - H = UU^T$ with $U \in \R^{n \times (n-p)}$ having orthonormal columns. Then $\mathrm{RSS} = \varepsilon^T(I - H)\varepsilon = \norm{U^T\varepsilon}^2$, and $U^T\varepsilon/\sigma \sim N(0, U^TU) = N(0, I_{n-p})$. So $\mathrm{RSS}/\sigma^2 \sim \chi^2_{n-p}$ and $\E[s^2] = \sigma^2$.

**3.** $(\hat\beta - \beta, e)$ is a linear function of $\varepsilon$, hence jointly Gaussian, and
$$
\Cov(\hat\beta, e) = (X^TX)^{-1}X^T(\sigma^2 I)(I - H)^T = \sigma^2(X^TX)^{-1}\left(X^T - X^T H\right) = 0,
$$
since $X^T H = X^T$. So $\hat\beta$ is independent of $e$, and hence of $\mathrm{RSS} = \norm{e}^2$.

**4.** $Z = \frac{\hat\beta_j - \beta_j}{\sigma\sqrt{[(X^TX)^{-1}]_{jj}}} \sim N(0,1)$ by part 1, and $V = \mathrm{RSS}/\sigma^2 \sim \chi^2_{n-p}$ is independent of $Z$ by part 3. The statistic equals $Z/\sqrt{V/(n-p)}$, which is $t_{n-p}$ by definition.

**5.** Under $H_0$, $w = R\hat\beta \sim N\left(0, \sigma^2 R(X^TX)^{-1}R^T\right)$, and $\Sigma = R(X^TX)^{-1}R^T$ is positive definite because $R$ has rank $q$ and $(X^TX)^{-1} \succ 0$. With $w = \sigma\Sigma^{1/2}z$, $z \sim N(0, I_q)$, the numerator divided by $\sigma^2$ is $w^T\Sigma^{-1}w/\sigma^2 = \norm{z}^2 \sim \chi^2_q$. It is a function of $\hat\beta$, so it is independent of $\mathrm{RSS}$. Hence
$$
F = \frac{\left(w^T\Sigma^{-1}w/\sigma^2\right)/q}{\left(\mathrm{RSS}/\sigma^2\right)/(n-p)} \sim F_{q,\,n-p}.
$$
--- notes ---
The quadratic form $(R\hat\beta)^T\left[R(X^TX)^{-1}R^T\right]^{-1}R\hat\beta$ in the numerator of $F$ equals $\mathrm{RSS}_0 - \mathrm{RSS}$, where $\mathrm{RSS}_0$ is the residual sum of squares of least squares fitted under the constraint $R\beta = 0$. So $F = \frac{(\mathrm{RSS}_0 - \mathrm{RSS})/q}{s^2}$. This gives the usual "extra sum of squares" form of the $F$ test.

=== PROBLEM ===
id: mc-18650-logistic-regression-separation
type: math
difficulty: 8
category: course
title: Logistic Regression: IRLS and When the MLE Exists
source: MIT 18.650 style · Albert and Anderson (1984), Biometrika
url: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
tags: statistics, glm, logistic regression, irls, newton method, convexity, separation, proof
time: 2 hr
--- statement ---
In logistic regression, $y_i \in \{0, 1\}$ and $P(y_i = 1) = \sigma(x_i^T\beta)$ with $\sigma(u) = 1/(1 + e^{-u})$, for $i = 1, \dots, n$. Let $X$ (rows $x_i^T$) have rank $p$ and let $\ell(\beta)$ be the log-likelihood.

1. Compute the gradient and Hessian of $\ell$ and show that $\ell$ is strictly concave.
2. Show that a Newton step for maximizing $\ell$ is a weighted least-squares fit, and identify the weights and the working response (this is IRLS).
3. Let $s_i = 2y_i - 1 \in \{-1, +1\}$. Prove that the MLE exists if and only if there is no nonzero $u \in \R^p$ with $s_i\, x_i^T u \ge 0$ for all $i$, and that it is unique when it exists.
4. What happens to IRLS on completely separated data?
--- hint ---
$\ell(\beta) = -\sum_i \ln\left(1 + e^{-s_i x_i^T\beta}\right)$.
--- hint ---
For the "if" direction of part 3, show that $\ell(\beta) \le -\delta\norm{\beta}$ for some $\delta > 0$, using compactness of the unit sphere.
--- hint ---
For the "only if" direction, show that $t \mapsto \ell(\beta + tu)$ is strictly increasing for every $\beta$.
--- solution ---
**1.** With $p_i = \sigma(x_i^T\beta)$, $\ell(\beta) = \sum_i \left[y_i x_i^T\beta - \ln(1 + e^{x_i^T\beta})\right]$, so
$$
\nabla\ell = X^T(y - p), \qquad \nabla^2\ell = -X^T W X, \quad W = \mathrm{diag}\big(p_i(1 - p_i)\big).
$$
Each $p_i(1-p_i) > 0$ and $X$ has rank $p$, so $v^T X^T W X v = \sum_i p_i(1-p_i)(x_i^Tv)^2 > 0$ for $v \ne 0$: $\ell$ is strictly concave.

**2.** Newton's step is $\beta^+ = \beta + (X^TWX)^{-1}X^T(y - p)$. Writing $X^T(y - p) = X^TW\,W^{-1}(y - p)$,
$$
\beta^+ = (X^TWX)^{-1}X^TW z, \qquad z = X\beta + W^{-1}(y - p),
$$
which is weighted least squares of the working response $z_i = x_i^T\beta + \frac{y_i - p_i}{p_i(1-p_i)}$ on $X$ with weights $p_i(1 - p_i)$, all recomputed at each iteration.

**3.** Note $\ell(\beta) = -\sum_i \ln(1 + e^{-s_i x_i^T\beta})$ and every term is negative.

*If.* Suppose every $u \ne 0$ has some $i$ with $s_i x_i^Tu < 0$. The function $m(u) = \min_i s_i x_i^T u$ is continuous and negative on the unit sphere, which is compact, so $m(u) \le -\delta$ for some $\delta > 0$. For $\beta = tu$ with $\norm{u} = 1$, $t > 0$, pick $i$ with $s_i x_i^Tu = m(u)$. Then $\ell(\beta) \le -\ln(1 + e^{-t m(u)}) \le t\, m(u) \le -\delta\norm{\beta}$. So the superlevel set $\{\beta : \ell(\beta) \ge \ell(0)\}$ is closed and bounded, and the continuous function $\ell$ attains its maximum on it. Strict concavity makes the maximizer unique.

*Only if.* Suppose $u \ne 0$ satisfies $s_i x_i^T u \ge 0$ for all $i$. Since $X$ has rank $p$, $Xu \ne 0$, so $s_i x_i^T u > 0$ for at least one $i$. For any $\beta$, each term $-\ln(1 + e^{-s_i x_i^T(\beta + tu)})$ is nondecreasing in $t$, and the term with $s_i x_i^Tu > 0$ is strictly increasing. So $\ell(\beta + tu) > \ell(\beta)$ for $t > 0$ and no $\beta$ is a maximizer.

**4.** Under complete separation ($s_i x_i^T u > 0$ for all $i$), $\ell(tu) \to 0 = \sup\ell$ as $t \to \infty$. IRLS increases $\norm{\beta}$ without bound: the fitted probabilities approach $0$ and $1$, the weights $p_i(1-p_i)$ go to $0$, and $X^TWX$ becomes ill-conditioned. Software reports huge coefficients and standard errors, or a convergence warning. Remedies include a ridge penalty, Firth's bias-reduced likelihood, or exact methods.

=== PROBLEM ===
id: mc-wright-fisher-neutral-drift
type: math
difficulty: 8
category: course
title: Neutral Wright–Fisher: Fixation, Heterozygosity and Absorption Time
source: Standard results · Durrett, Probability Models for DNA Sequence Evolution, Chapter 1
tags: population genetics, wright-fisher model, martingales, diffusion approximation, proof
time: 2 hr
answer: $\E[\tau] \approx -2M\left[p\ln p + (1-p)\ln(1-p)\right]$, about $277$ generations for $M = 200$, $p = \frac12$
accept: 277 | 277.3 | 277.26
--- statement ---
In the neutral Wright–Fisher model a population has $M$ gene copies. If $X_t$ copies carry allele $A$ in generation $t$, then $X_{t+1} \sim \mathrm{Binomial}(M, X_t/M)$. Let $\tau$ be the first time $X_t \in \{0, M\}$.

1. Prove that $\tau < \infty$ almost surely and that $P(X_\tau = M) = X_0/M$.
2. Prove that $\E[X_t(M - X_t)] = \left(1 - \frac1M\right)^t X_0(M - X_0)$. Interpret this in terms of the probability that two distinct copies, drawn at random, carry different alleles.
3. Deduce the bound $P(\tau > t) \le \left(1 - \frac1M\right)^t \dfrac{X_0(M - X_0)}{M - 1}$.
4. In the diffusion approximation, $p = X/M$ changes by mean $0$ and variance $p(1-p)/M$ per generation. Measuring time in units of $M$ generations, the expected absorption time $T(p)$ satisfies $\tfrac12 p(1-p)\,T''(p) = -1$ with $T(0) = T(1) = 0$. Solve this, and evaluate the approximation in generations for $M = 200$ and $X_0 = 100$.
--- hint ---
$X_t$ is a bounded martingale. For finiteness of $\tau$, find a lower bound on the probability of absorption in one generation from any state.
--- hint ---
For part 2, compute $\E[X_{t+1}(M - X_{t+1}) \mid X_t]$ using the binomial mean and variance.
--- hint ---
For part 3, if $1 \le x \le M - 1$ then $x(M - x) \ge M - 1$.
--- solution ---
**1.** $\E[X_{t+1} \mid X_t] = M \cdot X_t/M = X_t$, so $X_t$ is a martingale with values in $[0, M]$. From any state $x$ with $0 < x < M$, the next generation carries no copy of $A$ with probability $(1 - x/M)^M \ge M^{-M}$. So $P(\tau > t) \le (1 - M^{-M})^t \to 0$. By optional stopping for a bounded martingale, $\E[X_\tau] = X_0$, and since $X_\tau \in \{0, M\}$, $P(X_\tau = M) = X_0/M$.

**2.** Let $q = X_t/M$. Then $\E[X_{t+1} \mid X_t] = X_t$ and $\E[X_{t+1}^2 \mid X_t] = Mq(1-q) + X_t^2$, so
$$
\E[X_{t+1}(M - X_{t+1}) \mid X_t] = M X_t - Mq(1-q) - X_t^2 = X_t(M - X_t) - \frac{X_t(M - X_t)}{M} = \left(1 - \tfrac1M\right)X_t(M - X_t).
$$
Taking expectations and iterating gives the claim. Two distinct copies drawn without replacement carry different alleles with probability $H_t = \frac{2X_t(M - X_t)}{M(M-1)}$, so $\E[H_t] = (1 - 1/M)^t H_0$: heterozygosity decays geometrically at rate $1/M$ per generation.

**3.** On $\{\tau > t\}$ we have $1 \le X_t \le M - 1$, so $X_t(M - X_t) \ge M - 1$, while $X_t(M - X_t) = 0$ after absorption. By Markov's inequality and part 2,
$$
P(\tau > t) \le \frac{\E[X_t(M - X_t)]}{M - 1} = \left(1 - \tfrac1M\right)^t \frac{X_0(M - X_0)}{M - 1}.
$$

**4.** Try $T(p) = -2\left[p\ln p + (1-p)\ln(1-p)\right]$. Then $T'(p) = -2\left[\ln p - \ln(1-p)\right]$ and $T''(p) = -2\left[\frac1p + \frac{1}{1-p}\right] = -\frac{2}{p(1-p)}$, so $\tfrac12 p(1-p)T'' = -1$, and $T(0) = T(1) = 0$ (with $0\ln 0 = 0$). The solution is unique because the difference of two solutions is linear and vanishes at both ends. In generations, $\E[\tau] \approx -2M\left[p\ln p + (1-p)\ln(1-p)\right]$. For $M = 200$, $p = \tfrac12$: $2M\ln 2 = 400\ln 2 \approx 277$ generations. (Solving the exact Markov chain numerically gives about $275$.)

=== PROBLEM ===
id: mc-18600-markov-chain-convergence-coupling
type: math
difficulty: 8
category: course
title: Convergence of Finite Markov Chains by Coupling
source: MIT 18.600 style · Levin, Peres and Wilmer, Markov Chains and Mixing Times, Chapters 1–5
url: https://pages.uoregon.edu/dlevin/MARKOV/
tags: probability, markov chains, stationary distribution, coupling, total variation, proof
time: 2 hr
--- statement ---
Let $P$ be the transition matrix of an irreducible, aperiodic Markov chain on a finite set $S$ with at least two elements.

1. Prove that there is $r \ge 1$ with $P^r(x, y) > 0$ for all $x, y \in S$. You may use the fact that a set of positive integers that is closed under addition and has greatest common divisor $1$ contains all sufficiently large integers.
2. Prove that a stationary distribution $\pi$ exists.
3. Using a coupling, prove that there are constants $C$ and $\alpha < 1$ with
$$
\max_{x \in S}\ \norm{P^t(x, \cdot) - \pi}_{TV} \le C\alpha^t \quad \text{for all } t,
$$
and deduce that $\pi$ is unique.
4. Show by example that the conclusion of part 3 fails without aperiodicity.
--- hint ---
For part 2, average the distributions $P^t(x, \cdot)$ over $t = 0, \dots, n-1$ and take a limit point.
--- hint ---
For part 3, run one chain from $x$ and an independent one from $\pi$ until they first meet. Bound the probability that they fail to meet during each block of $r$ steps.
--- hint ---
The coupling inequality: if $(X, Y)$ is any pair with $X \sim \mu$ and $Y \sim \nu$, then $\norm{\mu - \nu}_{TV} \le P(X \ne Y)$.
--- solution ---
**1.** For each $x$, $T(x) = \{t \ge 1 : P^t(x,x) > 0\}$ is closed under addition (concatenate loops) and has gcd $1$ by aperiodicity, so it contains every $t \ge t_0(x)$. By irreducibility, for each $y$ there is $d(x,y)$ with $P^{d(x,y)}(x,y) > 0$, so $P^t(x,y) \ge P^{t - d(x,y)}(x,x)\,P^{d(x,y)}(x,y) > 0$ for $t \ge t_0(x) + d(x,y)$. Take $r = \max_{x,y}\left(t_0(x) + d(x,y)\right)$.

**2.** Fix $x$ and let $\mu_n = \frac1n\sum_{t=0}^{n-1} P^t(x, \cdot)$. Then $\mu_n P - \mu_n = \frac1n\left(P^n(x,\cdot) - \delta_x\right)$, whose entries are at most $1/n$ in absolute value. The probability simplex on $S$ is compact, so some subsequence $\mu_{n_k}$ converges to a distribution $\pi$, and passing to the limit gives $\pi P = \pi$.

**3.** Let $\delta = \min_{x,y} P^r(x,y) > 0$. Run $X'$ from $x$ and $Y'$ from $\pi$ as independent chains, and let $\tau$ be the first time with $X'_t = Y'_t$. Define $Y_t = Y'_t$ for $t < \tau$ and $Y_t = X'_t$ for $t \ge \tau$. By the strong Markov property at $\tau$, $Y$ is a Markov chain with transition matrix $P$ started from $\pi$, so $Y_t \sim \pi$ for all $t$. By the coupling inequality,
$$
\norm{P^t(x,\cdot) - \pi}_{TV} \le P(X'_t \ne Y_t) \le P(\tau > t).
$$
For each $j$, given the history up to time $jr$,
$$
P\left(X'_{(j+1)r} = Y'_{(j+1)r} \,\middle|\, \mathcal F_{jr}\right) = \sum_z P^r(X'_{jr}, z)\, P^r(Y'_{jr}, z) \ge \abs{S}\,\delta^2 =: \gamma > 0,
$$
and $\{\tau > (j+1)r\} \subseteq \{\tau > jr\} \cap \{X'_{(j+1)r} \ne Y'_{(j+1)r}\}$. So $P(\tau > (j+1)r) \le (1 - \gamma)P(\tau > jr)$ and $P(\tau > kr) \le (1 - \gamma)^k$. Hence $\norm{P^t(x,\cdot) - \pi}_{TV} \le (1 - \gamma)^{\floor{t/r}} \le C\alpha^t$ with $\alpha = (1 - \gamma)^{1/r}$ and $C = (1-\gamma)^{-1}$.

Uniqueness: if $\pi'$ is also stationary, then $\pi' = \pi' P^t = \sum_x \pi'(x) P^t(x, \cdot) \to \pi$, so $\pi' = \pi$.

**4.** The chain on $\{1, 2\}$ with $P(1,2) = P(2,1) = 1$ is irreducible with stationary distribution $(\tfrac12, \tfrac12)$, but $P^t(1, \cdot)$ alternates between $\delta_1$ and $\delta_2$, so its distance to $\pi$ is always $\tfrac12$.
