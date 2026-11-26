# Course review problems, level 5

Standard problem-set problems from 18.06, 18.600, 18.650 and the mathematics of model families.

=== PROBLEM ===
id: mc-1806-matrix-exponential-diffusion
type: math
difficulty: 5
category: course
title: Diffusion Between Three Compartments
source: MIT 18.06 style
url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
tags: linear algebra, matrix exponential, differential equations, symmetric matrices
time: 20 min
answer: $t = \frac{2\ln 2}{3} \approx 0.462$
accept: 0.462 | 0.4621
--- statement ---
Three compartments exchange a substance according to $\frac{du}{dt} = Au$ with
$$
A = \begin{pmatrix} -2 & 1 & 1 \\ 1 & -2 & 1 \\ 1 & 1 & -2 \end{pmatrix}, \qquad u(0) = \begin{pmatrix} 6 \\ 0 \\ 0 \end{pmatrix}.
$$
Find $e^{At}$ and $u(t)$, the limit of $u(t)$ as $t \to \infty$, and the time $t > 0$ at which $u_1(t) = 2u_2(t)$.
--- hint ---
$A = J - 3I$, where $J$ is the all-ones matrix. What are the eigenvalues of $J$?
--- hint ---
$J$ and $I$ commute, so $e^{At} = e^{-3t} e^{Jt}$. Use $J^2 = 3J$ to sum the series for $e^{Jt}$.
--- solution ---
Write $A = J - 3I$. Since $J^2 = 3J$, the series gives $e^{Jt} = I + \frac{e^{3t} - 1}{3} J$, and because $J$ commutes with $I$,
$$
e^{At} = e^{-3t} e^{Jt} = \tfrac13 J + e^{-3t}\left(I - \tfrac13 J\right).
$$
This is the spectral decomposition: eigenvalue $0$ on the line through $(1,1,1)$ and eigenvalue $-3$ (twice) on the orthogonal plane. Applying it to $u(0)$:
$$
u(t) = \begin{pmatrix} 2 + 4e^{-3t} \\ 2 - 2e^{-3t} \\ 2 - 2e^{-3t} \end{pmatrix} \longrightarrow \begin{pmatrix} 2 \\ 2 \\ 2 \end{pmatrix}.
$$
The total $u_1 + u_2 + u_3 = 6$ is conserved because the columns of $A$ sum to zero. Setting $2 + 4e^{-3t} = 2(2 - 2e^{-3t})$ gives $e^{-3t} = \tfrac14$, so $t = \frac{\ln 4}{3} = \frac{2\ln 2}{3} \approx 0.462$.

=== PROBLEM ===
id: mc-1806-eckart-young-nearest-rank-one
type: math
difficulty: 5
category: course
title: Nearest Rank-One Matrix via the SVD
source: MIT 18.06 style · the matrix is a standard SVD example in Strang, Introduction to Linear Algebra
url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
tags: linear algebra, svd, low-rank approximation, eckart-young
time: 20 min
answer: $\sqrt5 \approx 2.236$
accept: sqrt(5) | 2.236 | 2.2361
--- statement ---
Let
$$
A = \begin{pmatrix} 3 & 0 \\ 4 & 5 \end{pmatrix}.
$$
Compute the singular value decomposition of $A$. Then find the rank-one matrix $A_1$ closest to $A$ in the Frobenius norm and the distance $\norm{A - A_1}_F$.
--- hint ---
The singular values are the square roots of the eigenvalues of $A^T A$.
--- hint ---
By the Eckart–Young theorem, $A_1 = \sigma_1 u_1 v_1^T$ and $\norm{A - A_1}_F = \sigma_2$.
--- solution ---
$A^T A = \begin{pmatrix} 25 & 20 \\ 20 & 25 \end{pmatrix}$ has eigenvalues $45$ and $5$ with eigenvectors $v_1 = \tfrac{1}{\sqrt2}(1,1)$ and $v_2 = \tfrac{1}{\sqrt2}(-1,1)$. So $\sigma_1 = 3\sqrt5$, $\sigma_2 = \sqrt5$, and
$$
u_1 = \frac{A v_1}{\sigma_1} = \frac{1}{\sqrt{10}}(1, 3), \qquad u_2 = \frac{A v_2}{\sigma_2} = \frac{1}{\sqrt{10}}(-3, 1).
$$
By Eckart–Young,
$$
A_1 = \sigma_1 u_1 v_1^T = \frac{3\sqrt5}{\sqrt{20}} \begin{pmatrix} 1 & 1 \\ 3 & 3 \end{pmatrix} = \frac32 \begin{pmatrix} 1 & 1 \\ 3 & 3 \end{pmatrix},
$$
and $A - A_1 = \begin{pmatrix} 3/2 & -3/2 \\ -1/2 & 1/2 \end{pmatrix}$, whose Frobenius norm is $\sqrt{9/4 + 9/4 + 1/4 + 1/4} = \sqrt5 = \sigma_2$. (The spectral-norm distance is also $\sigma_2 = \sqrt5$.)

=== PROBLEM ===
id: mc-18600-coupon-collector-variance
type: math
difficulty: 5
category: course
title: Variance of the Coupon Collector Time for a Die
source: MIT 18.600 style
url: https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/
tags: probability, coupon collector, geometric distribution, variance
time: 15 min
answer: $\Var(T) = \frac{3899}{100} = 38.99$
accept: 3899/100 | 38.99
--- statement ---
A fair die is rolled until every face has appeared at least once. Let $T$ be the number of rolls. Find $\E[T]$ and $\Var(T)$.
--- hint ---
Split $T$ into stages: $T = G_1 + \dots + G_6$, where $G_k$ is the number of rolls needed to see a new face once $k - 1$ distinct faces have appeared.
--- hint ---
$G_k$ is geometric with success probability $p_k = \frac{6 - k + 1}{6}$, the stages are independent, and a geometric variable with success probability $p$ has variance $\frac{1-p}{p^2}$.
--- solution ---
With $G_k \sim \mathrm{Geom}(p_k)$, $p_k = \frac{7-k}{6}$, independent:
$$
\E[T] = \sum_{j=1}^{6} \frac{6}{j} = 6 \cdot \frac{49}{20} = 14.7,
$$
$$
\Var(T) = \sum_{j=1}^{6} \frac{1 - j/6}{(j/6)^2} = \sum_{j=1}^{6} \frac{6(6-j)}{j^2} = 6\left(5 + 1 + \tfrac13 + \tfrac18 + \tfrac1{25} + 0\right) = 38.99 .
$$
Here $j$ is the number of faces not yet seen. So $\Var(T) = \tfrac{3899}{100}$ and the standard deviation is about $6.24$.
--- notes ---
For $n$ coupons, $\Var(T) = n^2 \sum_{j=1}^{n} j^{-2} - n \sum_{j=1}^{n} j^{-1} \sim \frac{\pi^2}{6} n^2$, so the standard deviation is of order $n$ while the mean is $n \ln n$.

=== PROBLEM ===
id: mc-18650-wald-score-lrt-poisson
type: math
difficulty: 5
category: course
title: Wald, Score and Likelihood-Ratio Tests Disagree
source: Original
tags: statistics, hypothesis testing, wald test, score test, likelihood ratio test, poisson
time: 20 min
answer: $\Lambda = 60\ln 1.5 - 20 \approx 4.33$; score ($5$) and LR reject, Wald ($10/3$) does not
accept: 4.33 | 4.328
--- statement ---
You observe counts $X_1, \dots, X_{20}$ i.i.d. $\mathrm{Poisson}(\lambda)$ with $\sum_i X_i = 30$. Test $H_0: \lambda = 1$ against $H_1: \lambda \ne 1$ at level $0.05$ (the $\chi^2_1$ critical value is $3.841$) using

1. the Wald statistic $W = n I(\hat\lambda)(\hat\lambda - 1)^2$,
2. the score statistic $S = \dfrac{U(1)^2}{n I(1)}$, where $U$ is the derivative of the log-likelihood and $I$ is the Fisher information of one observation,
3. the likelihood-ratio statistic $\Lambda = 2\left(\ell(\hat\lambda) - \ell(1)\right)$.

Which tests reject? Report $\Lambda$.
--- hint ---
For the Poisson model, $\hat\lambda = \bar X$ and $I(\lambda) = 1/\lambda$.
--- hint ---
$\ell(\lambda) = \left(\sum X_i\right)\ln\lambda - n\lambda + \text{const}$.
--- solution ---
$\hat\lambda = 1.5$ and $I(\lambda) = 1/\lambda$.

1. $W = 20 \cdot \tfrac{1}{1.5} \cdot 0.25 = \tfrac{10}{3} \approx 3.33$.
2. $U(1) = \sum X_i - n = 10$ and $n I(1) = 20$, so $S = \tfrac{100}{20} = 5$.
3. $\Lambda = 2\left[30 \ln 1.5 - 20(1.5 - 1)\right] = 60 \ln 1.5 - 20 \approx 4.33$.

All three are asymptotically $\chi^2_1$ under $H_0$, but here they disagree: the score and likelihood-ratio tests reject at level $0.05$, and the Wald test does not. The Wald statistic estimates the variance at $\hat\lambda = 1.5$, where the Poisson variance is larger, so it is the smallest of the three.
--- notes ---
The three statistics are asymptotically equivalent under $H_0$ (their differences tend to $0$ in probability), so disagreements like this one happen in moderate samples near the critical value. If the data had given $\hat\lambda = 0.5$ instead, the order would reverse: $S = 5 < \Lambda \approx 6.14 < W = 10$. In the normal linear model with linear restrictions, $W \ge \Lambda \ge S$ always holds (Berndt and Savin, 1977).

=== PROBLEM ===
id: mc-moran-fixation-selection
type: math
difficulty: 5
category: course
title: Fixation Probability in the Moran Model With Selection
source: Standard result · Moran process
url: https://en.wikipedia.org/wiki/Moran_process
tags: population genetics, moran model, markov chains, fixation probability
time: 25 min
answer: $\frac{512}{1023} \approx 0.5005$
accept: 512/1023 | 0.5005
--- statement ---
A population of $N$ individuals evolves by the Moran process. At each step one individual is chosen to reproduce with probability proportional to its fitness, and its offspring replaces an individual chosen uniformly at random from the whole population (possibly the parent). Mutants have fitness $r$ and residents have fitness $1$.

Show that the probability that a single mutant eventually takes over the population is
$$
\rho = \frac{1 - 1/r}{1 - 1/r^{N}} \qquad (r \ne 1),
$$
and evaluate it for $N = 10$, $r = 2$. What is $\rho$ when $r = 1$?
--- hint ---
The number of mutants $i$ is a birth–death chain on $\{0, \dots, N\}$. Compute the ratio of the probabilities of moving down and moving up from state $i$.
--- hint ---
For a birth–death chain with $\frac{P(i \to i-1)}{P(i \to i+1)} = \gamma$ for every interior $i$, the probability of hitting $N$ before $0$ from $i$ is $\frac{1 + \gamma + \dots + \gamma^{i-1}}{1 + \gamma + \dots + \gamma^{N-1}}$.
--- solution ---
With $i$ mutants, the total fitness is $ri + N - i$. The count goes up when a mutant reproduces and a resident dies, and down when a resident reproduces and a mutant dies:
$$
P(i \to i+1) = \frac{ri}{ri + N - i}\cdot\frac{N-i}{N}, \qquad P(i \to i-1) = \frac{N-i}{ri + N - i}\cdot\frac{i}{N}.
$$
Their ratio is $\gamma = 1/r$, independent of $i$. Let $x_i$ be the probability of reaching $N$ before $0$ from $i$. Steps that do not change $i$ can be ignored, so $x_i = \frac{1}{1+\gamma} x_{i+1} + \frac{\gamma}{1+\gamma} x_{i-1}$, that is $x_{i+1} - x_i = \gamma (x_i - x_{i-1})$. With $x_0 = 0$ and $x_N = 1$, the differences are $x_1 \gamma^k$, so $x_1 \sum_{k=0}^{N-1} \gamma^k = 1$ and
$$
\rho = x_1 = \frac{1 - \gamma}{1 - \gamma^N} = \frac{1 - 1/r}{1 - 1/r^N}.
$$
For $N = 10$, $r = 2$: $\rho = \frac{1/2}{1 - 2^{-10}} = \frac{512}{1023} \approx 0.5005$. For $r = 1$ the differences are all equal and $\rho = 1/N$, which also follows from the fact that each of the $N$ current individuals is equally likely to be the ancestor of the final population.

=== PROBLEM ===
id: mc-18650-gamma-poisson-predictive
type: math
difficulty: 5
category: course
title: Gamma–Poisson Posterior and Predictive Distribution
source: MIT 18.650 style · Rigollet, 18.650 lecture notes (Bayesian statistics)
url: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
tags: statistics, bayesian inference, conjugate priors, poisson, negative binomial
time: 20 min
answer: $\left(\frac56\right)^{12} \approx 0.112$
accept: 0.112 | 0.1122
--- statement ---
Counts $X_1, \dots, X_n$ are i.i.d. $\mathrm{Poisson}(\lambda)$ given $\lambda$, and the prior is $\lambda \sim \mathrm{Gamma}(\alpha, \beta)$ with density proportional to $\lambda^{\alpha-1} e^{-\beta\lambda}$. Take $\alpha = 2$, $\beta = 1$ and observed counts $3, 1, 4, 2$.

1. Find the posterior distribution of $\lambda$ and the posterior mean.
2. Derive the posterior predictive distribution of a new count $Y$ and compute $P(Y = 0 \mid X_1, \dots, X_4)$.
--- hint ---
Multiply the likelihood $\lambda^{\sum x_i} e^{-n\lambda}$ by the prior and read off the Gamma parameters.
--- hint ---
$P(Y = y \mid \text{data}) = \int_0^\infty e^{-\lambda}\frac{\lambda^y}{y!}\, \pi(\lambda \mid \text{data})\, d\lambda$. For $y = 0$ this is the moment generating function of the posterior evaluated at $-1$.
--- solution ---
1. The posterior is proportional to $\lambda^{\alpha + \sum x_i - 1} e^{-(\beta + n)\lambda}$, so it is $\mathrm{Gamma}(\alpha + \sum x_i,\ \beta + n) = \mathrm{Gamma}(12, 5)$, with mean $\tfrac{12}{5}$.

2. With posterior $\mathrm{Gamma}(a, b)$,
$$
P(Y = y) = \int_0^\infty e^{-\lambda}\frac{\lambda^y}{y!}\cdot\frac{b^a \lambda^{a-1} e^{-b\lambda}}{\Gamma(a)}\, d\lambda = \frac{\Gamma(a + y)}{y!\,\Gamma(a)} \left(\frac{b}{b+1}\right)^{a} \left(\frac{1}{b+1}\right)^{y},
$$
a negative binomial distribution. For $a = 12$, $b = 5$, $y = 0$: $P(Y = 0) = \left(\tfrac56\right)^{12} \approx 0.112$.

The plug-in answer $e^{-12/5} \approx 0.091$ is smaller because it ignores the uncertainty in $\lambda$; the predictive distribution is overdispersed relative to a Poisson.

=== PROBLEM ===
id: mc-kingman-coalescent-segregating-sites
type: math
difficulty: 5
category: course
title: Expected Segregating Sites Under the Coalescent
source: Standard result · Kingman coalescent and Watterson's estimator
url: https://en.wikipedia.org/wiki/Watterson_estimator
tags: population genetics, coalescent, exponential distribution, poisson process
time: 20 min
answer: $\E[S] = \frac{25}{6} \approx 4.17$
accept: 25/6 | 4.167 | 4.17
--- statement ---
Under the Kingman coalescent, a sample of $n$ gene copies has ancestral lineages that merge as follows: while there are $k$ lineages, each pair merges at rate $1$, independently, so the next merger happens after an $\mathrm{Exp}\binom{k}{2}$ time. Mutations fall on every branch of the genealogy as a Poisson process with rate $\theta/2$ per unit length, and every mutation creates a new segregating site.

For $n = 5$ and $\theta = 2$, find the expected time to the most recent common ancestor $\E[T_{\mathrm{MRCA}}]$ and the expected number of segregating sites $\E[S]$.
--- hint ---
Let $T_k$ be the time during which there are exactly $k$ lineages. Then $T_{\mathrm{MRCA}} = \sum_{k=2}^{n} T_k$ and the total branch length is $L = \sum_{k=2}^{n} k T_k$.
--- hint ---
Given the genealogy, $S$ is Poisson with mean $\frac{\theta}{2} L$.
--- solution ---
$\E[T_k] = \frac{2}{k(k-1)}$, so
$$
\E[T_{\mathrm{MRCA}}] = \sum_{k=2}^{n} \frac{2}{k(k-1)} = 2\left(1 - \frac1n\right) = \frac85 .
$$
The total branch length has $\E[L] = \sum_{k=2}^{n} k \cdot \frac{2}{k(k-1)} = 2\sum_{j=1}^{n-1} \frac1j$. Given the genealogy, $S \sim \mathrm{Poisson}(\theta L/2)$, so
$$
\E[S] = \theta \sum_{j=1}^{n-1} \frac1j = 2\left(1 + \tfrac12 + \tfrac13 + \tfrac14\right) = \frac{25}{6} \approx 4.17 .
$$
--- notes ---
This identity gives Watterson's unbiased estimator $\hat\theta_W = S / \sum_{j=1}^{n-1} j^{-1}$. Note that $\E[T_{\mathrm{MRCA}}]$ is less than $2$ for every $n$, while $\E[L]$ grows like $2\ln n$. More than half of the expected tree height is the time $T_2$ during which only two lineages remain.
