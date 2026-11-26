# Course review problems, level 6

Harder problem-set problems from 18.06, 18.600, 18.650 and the mathematics of model families.

=== PROBLEM ===
id: mc-1806-second-difference-eigenvalues
type: math
difficulty: 6
category: course
title: Eigenvalues of the Second-Difference Matrix
source: MIT 18.06 style · the matrix $K$ of Strang's Computational Science and Engineering
url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
tags: linear algebra, eigenvalues, symmetric matrices, condition number
time: 35 min
answer: $\kappa(K_5) = 7 + 4\sqrt3 \approx 13.93$
accept: 7+4sqrt(3) | 13.93 | 13.928
--- statement ---
Let $K_n$ be the $n \times n$ tridiagonal matrix with $2$ on the diagonal and $-1$ on the sub- and superdiagonals.

1. Show that the vectors $y_k$ with components $(y_k)_j = \sin\frac{jk\pi}{n+1}$, $j = 1, \dots, n$, are eigenvectors of $K_n$ for $k = 1, \dots, n$, and find the eigenvalues.
2. Conclude that $K_n$ is positive definite and compute the condition number $\kappa(K_5) = \lambda_{\max}/\lambda_{\min}$ exactly.
--- hint ---
Use $\sin(a - b) + \sin(a + b) = 2\sin a \cos b$ on the row $-y_{j-1} + 2y_j - y_{j+1}$.
--- hint ---
The boundary rows work because $\sin 0 = 0$ and $\sin\frac{(n+1)k\pi}{n+1} = 0$, so you can pretend $y_0 = y_{n+1} = 0$.
--- solution ---
1. Set $\theta = \frac{k\pi}{n+1}$ and $y_j = \sin(j\theta)$ for $0 \le j \le n+1$, so $y_0 = y_{n+1} = 0$. Every row of $K_n y$ then has the form
$$
-y_{j-1} + 2y_j - y_{j+1} = 2\sin(j\theta) - 2\sin(j\theta)\cos\theta = (2 - 2\cos\theta)\, y_j .
$$
So $K_n y_k = \lambda_k y_k$ with $\lambda_k = 2 - 2\cos\frac{k\pi}{n+1} = 4\sin^2\frac{k\pi}{2(n+1)}$. These $n$ values are distinct, so they are all the eigenvalues.

2. Every $\lambda_k$ lies in $(0, 4)$, and $K_n$ is symmetric, so it is positive definite. For $n = 5$, $\theta = k\pi/6$ and the eigenvalues are $2 - \sqrt3,\ 1,\ 2,\ 3,\ 2 + \sqrt3$. Hence
$$
\kappa(K_5) = \frac{2 + \sqrt3}{2 - \sqrt3} = (2 + \sqrt3)^2 = 7 + 4\sqrt3 \approx 13.93 .
$$
--- notes ---
In general $\kappa(K_n) = \cot^2\frac{\pi}{2(n+1)} \approx \frac{4(n+1)^2}{\pi^2}$, which is why fine finite-difference grids give ill-conditioned systems.

=== PROBLEM ===
id: mc-18600-min-max-uniform-correlation
type: math
difficulty: 6
category: course
title: Correlation of the Minimum and Maximum of Uniforms
source: MIT 18.600 style
url: https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/
tags: probability, order statistics, covariance, dirichlet distribution
time: 30 min
answer: $\frac15$
accept: 1/5 | 0.2
--- statement ---
Let $U_1, \dots, U_n$ be i.i.d. uniform on $[0, 1]$, with minimum $U_{(1)}$ and maximum $U_{(n)}$. Find $\Cov(U_{(1)}, U_{(n)})$ and the correlation $\rho(U_{(1)}, U_{(n)})$ as functions of $n$, and evaluate the correlation for $n = 5$.
--- hint ---
One route: the joint density of $(U_{(1)}, U_{(n)})$ is $n(n-1)(y - x)^{n-2}$ on $0 < x < y < 1$.
--- hint ---
A cleaner route: the $n + 1$ spacings $D_1 = U_{(1)}, D_2 = U_{(2)} - U_{(1)}, \dots, D_{n+1} = 1 - U_{(n)}$ are exchangeable and sum to $1$.
--- solution ---
The spacings $D_1, \dots, D_{n+1}$ are exchangeable with $\sum_i D_i = 1$, and $U_{(1)} = D_1$, $U_{(n)} = 1 - D_{n+1}$. So $\Cov(U_{(1)}, U_{(n)}) = -\Cov(D_1, D_{n+1})$.

$D_1 = U_{(1)}$ has density $n(1-x)^{n-1}$, so $\E[D_1] = \frac{1}{n+1}$ and $\E[D_1^2] = \frac{2}{(n+1)(n+2)}$, giving
$$
v := \Var(D_1) = \frac{2}{(n+1)(n+2)} - \frac{1}{(n+1)^2} = \frac{n}{(n+1)^2(n+2)} .
$$
Taking the variance of $\sum_i D_i = 1$ and using exchangeability, $0 = (n+1)v + (n+1)n\, c$ where $c = \Cov(D_i, D_j)$ for $i \ne j$. So $c = -v/n$ and
$$
\Cov(U_{(1)}, U_{(n)}) = \frac{v}{n} = \frac{1}{(n+1)^2(n+2)} .
$$
Since $\Var(U_{(1)}) = \Var(U_{(n)}) = v$, the correlation is $\frac{v/n}{v} = \frac1n$. For $n = 5$ it is $\tfrac15$, with covariance $\tfrac{1}{252}$.

=== PROBLEM ===
id: mc-18600-hypercube-hitting-time
type: math
difficulty: 6
category: course
title: Random Walk to the Opposite Corner of a 4-Cube
source: MIT 18.600 style
url: https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/
tags: probability, markov chains, hitting times, ehrenfest model
time: 35 min
answer: $\frac{64}{3} \approx 21.33$
accept: 64/3 | 21.33 | 21.333
--- statement ---
A walker moves on the $16$ vertices of the $4$-dimensional hypercube $\{0,1\}^4$. At each step it flips one of the four coordinates, chosen uniformly at random. Starting at $0000$, find the expected number of steps to first reach $1111$. Also find the expected return time to $0000$.
--- hint ---
Only the distance (number of coordinates that differ from $1111$) matters. Reduce to a birth–death chain on $\{0, 1, 2, 3, 4\}$.
--- hint ---
Let $a_j$ be the expected time to go from distance $j$ to distance $j - 1$. Condition on the first step to get a recursion for $a_j$ in terms of $a_{j+1}$, starting from $a_4 = 1$.
--- solution ---
Let $j$ be the number of coordinates that differ from $1111$. From distance $j$ the walk moves to $j - 1$ with probability $j/4$ and to $j + 1$ with probability $(4-j)/4$. Let $a_j$ be the expected time to go from $j$ to $j - 1$. Conditioning on the first step,
$$
a_j = 1 + \frac{4 - j}{4}\left(a_{j+1} + a_j\right) \quad\Longrightarrow\quad a_j = \frac{4 + (4 - j)\, a_{j+1}}{j}.
$$
Starting from $a_4 = 1$: $a_3 = \frac{5}{3}$, $a_2 = \frac{4 + 10/3}{2} = \frac{11}{3}$, $a_1 = 4 + 3 \cdot \frac{11}{3} = 15$. The hitting time from $0000$ (distance $4$) is
$$
a_4 + a_3 + a_2 + a_1 = 1 + \tfrac53 + \tfrac{11}{3} + 15 = \tfrac{64}{3} \approx 21.33 .
$$
The walk is a random walk on a regular graph, so the stationary distribution is uniform and the expected return time to any vertex is $1/\pi(v) = 16$. Consistency check: the return time to $1111$ is $1 + a_1 = 16$.

=== PROBLEM ===
id: mc-18650-cauchy-fisher-efficiency
type: math
difficulty: 6
category: course
title: Fisher Information of the Cauchy Location Family
source: MIT 18.650 style
url: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
tags: statistics, fisher information, asymptotic efficiency, median, cauchy distribution
time: 35 min
answer: $I(\theta) = \frac12$; $\mathrm{ARE} = \frac{8}{\pi^2} \approx 0.811$
accept: 8/pi^2 | 0.811 | 0.8106
--- statement ---
Let $X_1, \dots, X_n$ be i.i.d. with the Cauchy density $f(x; \theta) = \dfrac{1}{\pi\left(1 + (x - \theta)^2\right)}$.

1. Compute the Fisher information $I(\theta)$ of one observation.
2. The sample median $\tilde\theta_n$ satisfies $\sqrt{n}(\tilde\theta_n - \theta) \to N\!\left(0, \frac{1}{4 f(\theta;\theta)^2}\right)$. Compute the asymptotic relative efficiency of the median with respect to the MLE, that is, the ratio of the MLE's asymptotic variance to the median's.
3. Why is the sample mean not on the list?
--- hint ---
The score is $\frac{\partial}{\partial\theta}\ln f = \frac{2(x - \theta)}{1 + (x - \theta)^2}$. Substitute $x - \theta = \tan u$.
--- hint ---
$\int_{-\pi/2}^{\pi/2} \sin^2 u \cos^2 u \, du = \frac{\pi}{8}$.
--- solution ---
1. With $t = x - \theta$,
$$
I(\theta) = \int_{-\infty}^{\infty} \frac{4t^2}{(1+t^2)^2} \cdot \frac{1}{\pi(1+t^2)}\, dt = \frac{4}{\pi}\int_{-\infty}^{\infty} \frac{t^2}{(1+t^2)^3}\, dt .
$$
Substituting $t = \tan u$, $dt = \sec^2 u\, du$, the integrand becomes $\sin^2 u\cos^2 u$, so the integral is $\frac{\pi}{8}$ and $I(\theta) = \frac12$.

2. The MLE has asymptotic variance $1/I = 2$. The median has $\frac{1}{4 f(\theta;\theta)^2} = \frac{1}{4/\pi^2} = \frac{\pi^2}{4} \approx 2.47$. The ARE is $\frac{2}{\pi^2/4} = \frac{8}{\pi^2} \approx 0.811$.

3. The mean of $n$ i.i.d. Cauchy variables is again Cauchy with the same scale, so $\bar X_n$ does not concentrate at all; it is not consistent, and its efficiency is $0$.

=== PROBLEM ===
id: mc-18650-poisson-regression-two-groups
type: math
difficulty: 6
category: course
title: Poisson Regression With One Binary Covariate
source: Original
tags: statistics, glm, poisson regression, canonical link, fisher information, wald test
time: 35 min
answer: $\hat\beta_1 = \ln 2.25 \approx 0.811$, $\mathrm{SE} \approx 0.269$, $z \approx 3.02$
accept: 3.02 | 3.018
--- statement ---
Counts $Y_i$ follow a Poisson GLM with canonical (log) link, $\ln \E[Y_i] = \beta_0 + \beta_1 x_i$, where $x_i \in \{0, 1\}$. There are $10$ observations with $x = 0$, whose counts sum to $20$, and $10$ observations with $x = 1$, whose counts sum to $45$.

1. Write the score equations and solve them in closed form.
2. Compute the Fisher information matrix at the MLE and the standard error of $\hat\beta_1$.
3. Report the Wald statistic $z = \hat\beta_1/\mathrm{SE}(\hat\beta_1)$.
--- hint ---
For a canonical-link GLM the score equations are $X^T(y - \hat\mu) = 0$. With a binary covariate they say that fitted totals equal observed totals in each group.
--- hint ---
The Fisher information is $X^T W X$ with $W = \mathrm{diag}(\hat\mu_i)$ for the Poisson log link.
--- solution ---
1. The score equations $X^T(y - \hat\mu) = 0$ read $\sum_i (y_i - \hat\mu_i) = 0$ and $\sum_{i: x_i = 1} (y_i - \hat\mu_i) = 0$. So each group's fitted mean equals its sample mean: $\hat\mu_0 = 2$ and $\hat\mu_1 = 4.5$. Hence $\hat\beta_0 = \ln 2 \approx 0.693$ and $\hat\beta_1 = \ln\frac{4.5}{2} = \ln 2.25 \approx 0.811$, the log of the rate ratio.

2. With $W = \mathrm{diag}(\hat\mu_i)$,
$$
X^T W X = \begin{pmatrix} 10 \cdot 2 + 10 \cdot 4.5 & 10 \cdot 4.5 \\ 10 \cdot 4.5 & 10 \cdot 4.5 \end{pmatrix} = \begin{pmatrix} 65 & 45 \\ 45 & 45 \end{pmatrix}.
$$
The $(2,2)$ entry of its inverse is $\frac{65}{65 \cdot 45 - 45^2} = \frac{65}{900} = \frac{13}{180}$, which equals $\frac{1}{20} + \frac{1}{45}$: one over each group's total count. So $\mathrm{SE}(\hat\beta_1) = \sqrt{13/180} \approx 0.269$.

3. $z = 0.811 / 0.269 \approx 3.02$, so the rate ratio differs from $1$ at any conventional level (two-sided p-value about $0.0025$).

=== PROBLEM ===
id: mc-hmm-forward-backward
type: math
difficulty: 6
category: course
title: Forward–Backward in a Two-State Hidden Markov Model
source: Original
tags: hidden markov models, forward algorithm, backward algorithm, bayes rule
time: 30 min
answer: $P(X_2 = R \mid \text{obs}) = \frac{6603}{7955} \approx 0.830$
accept: 6603/7955 | 0.830 | 0.83
--- statement ---
The weather $X_t \in \{R, S\}$ (rain, sun) is a Markov chain with $P(X_1 = R) = P(X_1 = S) = \tfrac12$ and transition probabilities
$$
P(R \to R) = 0.7, \quad P(R \to S) = 0.3, \quad P(S \to R) = 0.4, \quad P(S \to S) = 0.6 .
$$
Each day you see whether your colleague carries an umbrella: $P(\text{umbrella} \mid R) = 0.9$ and $P(\text{umbrella} \mid S) = 0.2$, independently across days given the weather. Over three days you observe umbrella, umbrella, no umbrella.

1. Use the forward algorithm to compute the probability of this observation sequence.
2. Use the backward algorithm to compute $P(X_2 = R \mid \text{observations})$.
3. What is the most likely weather sequence (Viterbi path)?
--- hint ---
Forward: $\alpha_1(i) = \pi_i e_i(o_1)$ and $\alpha_{t+1}(j) = \left(\sum_i \alpha_t(i) P_{ij}\right) e_j(o_{t+1})$. The answer to part 1 is $\sum_i \alpha_3(i)$.
--- hint ---
Backward: $\beta_3 = (1, 1)$ and $\beta_t(i) = \sum_j P_{ij} e_j(o_{t+1}) \beta_{t+1}(j)$. Then $P(X_t = i \mid \text{obs}) = \alpha_t(i)\beta_t(i) / P(\text{obs})$.
--- solution ---
Order the states $(R, S)$.

Forward: $\alpha_1 = (0.45,\ 0.10)$.
$\alpha_2 = \big((0.45 \cdot 0.7 + 0.1 \cdot 0.4)\, 0.9,\ (0.45 \cdot 0.3 + 0.1 \cdot 0.6)\, 0.2\big) = (0.3195,\ 0.039)$.
$\alpha_3 = \big((0.3195 \cdot 0.7 + 0.039 \cdot 0.4)\, 0.1,\ (0.3195 \cdot 0.3 + 0.039 \cdot 0.6)\, 0.8\big) = (0.023925,\ 0.0954)$.

1. $P(\text{obs}) = 0.023925 + 0.0954 = 0.119325$.

2. Backward: $\beta_3 = (1, 1)$ and $\beta_2 = (0.7 \cdot 0.1 + 0.3 \cdot 0.8,\ 0.4 \cdot 0.1 + 0.6 \cdot 0.8) = (0.31,\ 0.52)$. Then
$$
P(X_2 = R \mid \text{obs}) = \frac{0.3195 \cdot 0.31}{0.119325} = \frac{0.099045}{0.119325} = \frac{6603}{7955} \approx 0.830 .
$$
(Check: $\alpha_2 \cdot \beta_2 = 0.099045 + 0.02028 = 0.119325$.)

3. Comparing the joint probabilities of all $8$ paths (or running Viterbi), the most likely sequence is $R, R, S$, with joint probability $0.45 \cdot 0.7 \cdot 0.9 \cdot 0.3 \cdot 0.8 = 0.06804$.

=== PROBLEM ===
id: mc-gaussian-process-extrapolation
type: math
difficulty: 6
category: course
title: Gaussian Process Posterior Away From the Data
source: Original · Rasmussen and Williams, Gaussian Processes for Machine Learning, Chapter 2
url: https://gaussianprocess.org/gpml/
tags: gaussian processes, bayesian inference, conditioning, kernels
time: 30 min
answer: $\mu(2) = \frac{e^{-2} - 2e^{-5/2} + 2e^{-1/2} - e^{-1}}{1 - e^{-1}} \approx 1.291$
accept: 1.291 | 1.2914
--- statement ---
Let $f \sim \mathcal{GP}(0, k)$ with the squared-exponential kernel $k(x, x') = \exp\!\left(-\tfrac12 (x - x')^2\right)$. You observe, without noise, $f(0) = 1$ and $f(1) = 2$.

Derive the posterior mean $\mu(x_*)$ and variance $\sigma^2(x_*)$ of $f(x_*)$, and evaluate both at $x_* = 2$. Explain why the posterior mean at $x_* = 2$ is smaller than $2$.
--- hint ---
$(f(x_*), f(0), f(1))$ is jointly Gaussian. Condition a Gaussian vector on some of its coordinates: $\mu = k_*^T K^{-1} y$ and $\sigma^2 = k(x_*, x_*) - k_*^T K^{-1} k_*$.
--- hint ---
$K = \begin{pmatrix} 1 & a \\ a & 1 \end{pmatrix}$ with $a = e^{-1/2}$, and $k_* = (e^{-2}, e^{-1/2})$ at $x_* = 2$.
--- solution ---
Write $a = e^{-1/2}$. Then $K^{-1} = \frac{1}{1 - a^2}\begin{pmatrix} 1 & -a \\ -a & 1 \end{pmatrix}$ and $K^{-1} y = \frac{1}{1 - a^2}(1 - 2a,\ 2 - a)$. With $k_* = (e^{-2}, a)$,
$$
\mu(2) = \frac{e^{-2}(1 - 2a) + a(2 - a)}{1 - a^2} = \frac{e^{-2} - 2e^{-5/2} + 2e^{-1/2} - e^{-1}}{1 - e^{-1}} \approx \frac{0.8163}{0.6321} \approx 1.291 .
$$
For the variance, $k_*^T K^{-1} k_* = \frac{e^{-4} - 2a \cdot e^{-2} \cdot a + a^2}{1 - a^2} = \frac{e^{-4} - 2e^{-3} + e^{-1}}{1 - e^{-1}} \approx 0.4534$, so $\sigma^2(2) \approx 0.547$.

The prior mean is $0$ and the correlation between $f(2)$ and the data decays like $e^{-(\Delta x)^2/2}$. One unit beyond the last data point, the posterior mean has already moved about a third of the way back toward the prior mean, and the posterior variance has risen to more than half the prior variance. A GP with this kernel does not extrapolate the upward trend.
