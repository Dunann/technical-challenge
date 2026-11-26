# Course review problems, level 4

Standard problem-set computations from 18.06, 18.600, 18.650 and the mathematics of model families.

=== PROBLEM ===
id: mc-1806-least-squares-parabola
type: math
difficulty: 4
category: course
title: Least-Squares Parabola Through Four Points
source: MIT 18.06 style
url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
tags: linear algebra, least squares, normal equations
time: 12 min
answer: $\hat b(3) = \frac{17}{2}$
accept: 17/2 | 8.5
--- statement ---
Fit a parabola $b = C + Dt + Et^2$ by least squares to the four data points
$$
(t, b) = (-1, 1),\ (0, 1),\ (1, 3),\ (2, 5).
$$
Find $C$, $D$, $E$, verify that the error vector is orthogonal to the columns of the design matrix, and give the fitted value at $t = 3$.
--- hint ---
The design matrix $A$ has rows $(1, t_i, t_i^2)$. Solve $A^T A \hat{x} = A^T b$.
--- hint ---
You need $\sum t_i = 2$, $\sum t_i^2 = 6$, $\sum t_i^3 = 8$, $\sum t_i^4 = 18$, $\sum b_i = 10$, $\sum t_i b_i = 12$, $\sum t_i^2 b_i = 24$.
--- solution ---
The normal equations are
$$
\begin{pmatrix} 4 & 2 & 6 \\ 2 & 6 & 8 \\ 6 & 8 & 18 \end{pmatrix}
\begin{pmatrix} C \\ D \\ E \end{pmatrix} =
\begin{pmatrix} 10 \\ 12 \\ 24 \end{pmatrix},
$$
with solution $C = \tfrac{13}{10}$, $D = \tfrac{9}{10}$, $E = \tfrac12$. The fitted values at $t = -1, 0, 1, 2$ are $0.9, 1.3, 2.7, 5.1$, so the error is $e = b - A\hat{x} = (0.1, -0.3, 0.3, -0.1)$. It is orthogonal to the columns $(1,1,1,1)$, $(-1,0,1,2)$ and $(1,0,1,4)$, as it must be, and $\norm{e}^2 = 0.2$. At $t = 3$ the fit gives $1.3 + 2.7 + 4.5 = \tfrac{17}{2}$.

=== PROBLEM ===
id: mc-1806-gram-schmidt-qr
type: math
difficulty: 4
category: course
title: Gram–Schmidt and the $QR$ Factorization
source: MIT 18.06 style
url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
tags: linear algebra, gram-schmidt, qr factorization, determinants
time: 12 min
answer: $r_{33} = \frac{2}{\sqrt{3}} \approx 1.1547$
accept: 2/sqrt(3) | 1.1547 | 1.155
--- statement ---
Apply Gram–Schmidt to the columns of
$$
A = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{pmatrix}
$$
(in order) to obtain $A = QR$ with $Q$ orthogonal and $R$ upper triangular with positive diagonal. Find $Q$ and $R$, and report the entry $r_{33}$.
--- hint ---
$r_{ij} = q_i^T a_j$ for $i \le j$, and $r_{jj}$ is the length of $a_j$ after subtracting its projections onto $q_1, \dots, q_{j-1}$.
--- hint ---
Check your answer: $r_{11} r_{22} r_{33} = \abs{\det A}$.
--- solution ---
$q_1 = \tfrac{1}{\sqrt2}(1,1,0)$, $r_{11} = \sqrt2$.

$a_2 - (q_1^T a_2) q_1 = (1,0,1) - \tfrac12(1,1,0) = \tfrac12(1,-1,2)$, so $r_{12} = \tfrac{1}{\sqrt2}$, $r_{22} = \tfrac{\sqrt6}{2}$, $q_2 = \tfrac{1}{\sqrt6}(1,-1,2)$.

$a_3 - (q_1^T a_3) q_1 - (q_2^T a_3) q_2 = (0,1,1) - \tfrac12(1,1,0) - \tfrac16(1,-1,2) = \tfrac23(-1,1,1)$, so $r_{13} = \tfrac{1}{\sqrt2}$, $r_{23} = \tfrac{1}{\sqrt6}$, $r_{33} = \tfrac23\sqrt3 = \tfrac{2}{\sqrt3}$, $q_3 = \tfrac{1}{\sqrt3}(-1,1,1)$.

$$
R = \begin{pmatrix} \sqrt2 & \tfrac{1}{\sqrt2} & \tfrac{1}{\sqrt2} \\ 0 & \tfrac{\sqrt6}{2} & \tfrac{1}{\sqrt6} \\ 0 & 0 & \tfrac{2}{\sqrt3} \end{pmatrix}.
$$
Check: $r_{11} r_{22} r_{33} = \sqrt2 \cdot \tfrac{\sqrt6}{2} \cdot \tfrac{2}{\sqrt3} = 2 = \abs{\det A}$ (here $\det A = -2$). So $r_{33} = 2/\sqrt3 \approx 1.1547$.

=== PROBLEM ===
id: mc-1806-pseudoinverse-rank-one
type: math
difficulty: 4
category: course
title: Pseudoinverse of a Rank-One Matrix
source: MIT 18.06 style
url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
tags: linear algebra, pseudoinverse, least squares, svd
time: 12 min
answer: $x^+ = \left(\frac{3}{35}, \frac{6}{35}\right)$
accept: (3/35, 6/35) | 3/35, 6/35
--- statement ---
Let
$$
A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \\ 3 & 6 \end{pmatrix}, \qquad b = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}.
$$
The system $Ax = b$ has no solution, and the least-squares problem has infinitely many minimizers. Find the pseudoinverse $A^+$ and the minimum-norm least-squares solution $x^+ = A^+ b$.
--- hint ---
Write $A = u v^T$. What is the SVD of a rank-one matrix?
--- hint ---
For $A = u v^T$, $A^+ = \dfrac{v u^T}{\norm{u}^2 \norm{v}^2}$. The minimum-norm solution lies in the row space of $A$.
--- solution ---
$A = u v^T$ with $u = (1,2,3)$ and $v = (1,2)$. Its SVD is $A = \sigma\, \hat u \hat v^T$ with $\sigma = \norm{u}\norm{v} = \sqrt{14}\sqrt5$, $\hat u = u/\norm{u}$, $\hat v = v/\norm{v}$, so
$$
A^+ = \frac{1}{\sigma} \hat v \hat u^T = \frac{v u^T}{\norm{u}^2 \norm{v}^2} = \frac{1}{70}\begin{pmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \end{pmatrix}.
$$
Then $x^+ = A^+ b = \frac{1}{70}(6, 12) = \left(\tfrac{3}{35}, \tfrac{6}{35}\right)$.

Check: every least-squares solution satisfies $A^T A x = A^T b$, that is $x_1 + 2x_2 = \tfrac{u \cdot b}{\norm{u}^2} = \tfrac{6}{14} = \tfrac37$. The shortest vector on this line is the multiple of the row-space vector $(1,2)$, namely $\tfrac{3}{35}(1,2)$.

=== PROBLEM ===
id: mc-18600-variance-hh-count
type: math
difficulty: 4
category: course
title: Variance of the Number of $HH$ Pairs
source: Original
url: https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/
tags: probability, indicators, variance, covariance
time: 12 min
answer: $\frac{43}{16}$
accept: 43/16 | 2.6875
--- statement ---
A fair coin is tossed $10$ times. Let $X$ be the number of indices $i \in \{1, \dots, 9\}$ such that tosses $i$ and $i+1$ are both heads (overlapping pairs count, so $HHH$ contains two). Find $\E[X]$ and $\Var(X)$.
--- hint ---
Write $X = \sum_{i=1}^{9} I_i$ and use $\Var(X) = \sum_i \Var(I_i) + 2\sum_{i<j} \Cov(I_i, I_j)$.
--- hint ---
$I_i$ and $I_j$ are independent when $\abs{i - j} \ge 2$. For $j = i+1$, both are $1$ exactly when tosses $i, i+1, i+2$ are all heads.
--- solution ---
Each $I_i$ is Bernoulli$(\tfrac14)$, so $\E[X] = \tfrac94$ and $\Var(I_i) = \tfrac{3}{16}$.

For adjacent indices, $\Cov(I_i, I_{i+1}) = P(HHH) - \tfrac{1}{16} = \tfrac18 - \tfrac1{16} = \tfrac1{16}$. Indicators two or more apart involve disjoint tosses and are independent. There are $8$ adjacent pairs, so
$$
\Var(X) = 9 \cdot \tfrac{3}{16} + 2 \cdot 8 \cdot \tfrac{1}{16} = \tfrac{27}{16} + \tfrac{16}{16} = \tfrac{43}{16}.
$$

=== PROBLEM ===
id: mc-18650-delta-method-log-odds
type: math
difficulty: 4
category: course
title: Delta Method for the Log-Odds
source: MIT 18.650 style · Rigollet, 18.650 lecture notes (delta method)
url: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
tags: statistics, delta method, confidence intervals, asymptotics
time: 12 min
answer: $\mathrm{SE} \approx \frac18 = 0.125$
accept: 1/8 | 0.125
--- statement ---
In $n = 400$ independent Bernoulli$(p)$ trials you observe $80$ successes. Let $\hat p = 80/400$ and $\hat\theta = \ln\frac{\hat p}{1 - \hat p}$, the estimated log-odds.

1. Use the delta method to find the asymptotic variance of $\sqrt{n}(\hat\theta - \theta)$ as a function of $p$.
2. Give the estimated standard error of $\hat\theta$ and an approximate $95\%$ confidence interval for $\theta$, then transform it into an interval for $p$.

Report the standard error.
--- hint ---
$\sqrt{n}(\hat p - p) \to N(0, p(1-p))$. If $g$ is differentiable at $p$, then $\sqrt{n}(g(\hat p) - g(p)) \to N(0, g'(p)^2 p(1-p))$.
--- hint ---
$g(p) = \ln p - \ln(1-p)$ has $g'(p) = \frac{1}{p(1-p)}$.
--- solution ---
With $g(p) = \ln\frac{p}{1-p}$ and $g'(p) = \frac{1}{p(1-p)}$, the delta method gives
$$
\sqrt{n}(\hat\theta - \theta) \to N\!\left(0, \frac{1}{p(1-p)}\right).
$$
Plugging in $\hat p = 0.2$: $\mathrm{SE}(\hat\theta) \approx \sqrt{\frac{1}{400 \cdot 0.2 \cdot 0.8}} = \sqrt{\tfrac{1}{64}} = 0.125$.

The estimate is $\hat\theta = \ln(0.25) \approx -1.386$, so the $95\%$ interval is $-1.386 \pm 1.96 \cdot 0.125 = (-1.631, -1.141)$. Applying the increasing map $\theta \mapsto e^\theta/(1+e^\theta)$ gives approximately $(0.164, 0.242)$ for $p$. Unlike the Wald interval $0.2 \pm 0.039$ for $p$, this interval is not symmetric about $\hat p$ and always stays inside $(0, 1)$.

=== PROBLEM ===
id: mc-18650-hardy-weinberg-chi-squared
type: math
difficulty: 4
category: course
title: Chi-Squared Test of Hardy–Weinberg Proportions
source: Original
tags: statistics, chi-squared test, goodness of fit, population genetics
time: 15 min
answer: $\chi^2 \approx 11.60$ with $1$ degree of freedom
accept: 11.6 | 11.60 | 11.605
--- statement ---
A sample of $100$ individuals has genotype counts $AA = 50$, $Aa = 30$, $aa = 20$. Under Hardy–Weinberg equilibrium with allele frequency $p$ of $A$, the genotype probabilities are $p^2$, $2p(1-p)$, $(1-p)^2$.

Estimate $p$ by maximum likelihood, compute Pearson's chi-squared statistic for the Hardy–Weinberg model, and state its degrees of freedom and whether the model is rejected at level $0.05$.
--- hint ---
Under the model, the likelihood depends on the allele counts only. Count the $A$ alleles among the $200$ sampled alleles.
--- hint ---
There are $3$ cells and $1$ estimated parameter, so the degrees of freedom are $3 - 1 - 1$.
--- solution ---
The likelihood is proportional to $p^{2 \cdot 50 + 30}(1-p)^{30 + 2 \cdot 20}$, so $\hat p = \tfrac{130}{200} = 0.65$. Expected counts:
$$
100 \cdot 0.65^2 = 42.25, \qquad 100 \cdot 2 \cdot 0.65 \cdot 0.35 = 45.5, \qquad 100 \cdot 0.35^2 = 12.25.
$$
Pearson's statistic is
$$
\chi^2 = \frac{7.75^2}{42.25} + \frac{15.5^2}{45.5} + \frac{7.75^2}{12.25} \approx 1.422 + 5.280 + 4.903 = 11.60.
$$
With $3 - 1 - 1 = 1$ degree of freedom, the critical value at level $0.05$ is $3.84$ and the p-value is about $0.0007$, so Hardy–Weinberg proportions are rejected. The sample has too few heterozygotes.

=== PROBLEM ===
id: mc-galton-watson-binomial-extinction
type: math
difficulty: 4
category: course
title: Extinction Probability of a Branching Process
source: Standard Galton–Watson exercise
tags: branching processes, galton-watson, generating functions
time: 10 min
answer: $q = \sqrt5 - 2 \approx 0.236$
accept: sqrt(5)-2 | 0.236 | 0.2361
--- statement ---
In a Galton–Watson process each individual independently has $\mathrm{Binomial}(3, \tfrac12)$ children. Starting from one individual, find the probability $q$ that the population eventually dies out.
--- hint ---
The extinction probability is the smallest root in $[0,1]$ of $s = f(s)$, where $f$ is the offspring generating function.
--- hint ---
$f(s) = \left(\frac{1+s}{2}\right)^3$, and $s = 1$ is always a root, so you can factor out $s - 1$.
--- solution ---
The offspring generating function is $f(s) = \left(\frac{1+s}{2}\right)^3$, and the mean is $\tfrac32 > 1$, so $q < 1$ and $q$ is the smallest root of $f(s) = s$ in $[0, 1]$. The equation $(1+s)^3 = 8s$ becomes
$$
s^3 + 3s^2 - 5s + 1 = (s - 1)(s^2 + 4s - 1) = 0,
$$
with roots $1$ and $-2 \pm \sqrt5$. The root in $[0,1)$ is $q = \sqrt5 - 2 \approx 0.236$.
