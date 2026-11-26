# Course review problems, level 3

Short computations from 18.06, 18.600, 18.650 and the mathematics of model families.

=== PROBLEM ===
id: mc-1806-distance-to-plane
type: math
difficulty: 3
category: course
title: Distance From a Point to a Plane by Projection
source: MIT 18.06 style
url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
tags: linear algebra, projections, orthogonality
time: 6 min
answer: $\frac{4}{3}$
accept: 4/3 | 1.333
--- statement ---
Let $S \subset \R^3$ be the plane spanned by $a_1 = (1, 1, 0)$ and $a_2 = (0, 1, 1)$, and let $b = (1, 2, 3)$. Find the projection $p$ of $b$ onto $S$ and the squared distance $\norm{b - p}^2$ from $b$ to $S$.
--- hint ---
Either solve the normal equations $A^T A \hat{x} = A^T b$ with $A = [a_1\ a_2]$, or find a normal vector to the plane.
--- hint ---
The vector $n = (1, -1, 1)$ is orthogonal to both $a_1$ and $a_2$. The error $b - p$ is the projection of $b$ onto the line through $n$.
--- solution ---
The vector $n = (1,-1,1)$ is orthogonal to $a_1$ and $a_2$, so $S^\perp$ is the line through $n$. The error $e = b - p$ is the projection of $b$ onto that line:
$$
e = \frac{b \cdot n}{n \cdot n}\, n = \frac{1 - 2 + 3}{3}\, n = \tfrac{2}{3}(1, -1, 1).
$$
So $p = b - e = \left(\tfrac{1}{3}, \tfrac{8}{3}, \tfrac{7}{3}\right)$, which equals $\tfrac13 a_1 + \tfrac73 a_2$ and so lies in $S$. The squared distance is $\norm{e}^2 = \tfrac{4}{9} \cdot 3 = \tfrac{4}{3}$.

=== PROBLEM ===
id: mc-1806-markov-matrix-powers
type: math
difficulty: 3
category: course
title: Powers of a Markov Matrix
source: Original
url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
tags: linear algebra, markov matrices, eigenvalues, diagonalization
time: 8 min
answer: $\frac{513}{2048}$
accept: 513/2048 | 0.25049
--- statement ---
Let
$$
A = \begin{pmatrix} \tfrac12 & \tfrac14 & 0 \\ \tfrac12 & \tfrac12 & \tfrac12 \\ 0 & \tfrac14 & \tfrac12 \end{pmatrix}, \qquad u_0 = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}, \qquad u_k = A^k u_0 .
$$
Each column of $A$ sums to $1$. Find the steady state $u_\infty = \lim_{k\to\infty} u_k$, and give the exact first component of $u_{10}$.
--- hint ---
The eigenvalues of $A$ are $1$, $\tfrac12$ and $0$. Find an eigenvector for each.
--- hint ---
Write $u_0$ as a combination of the three eigenvectors; then $u_k = c_1 x_1 + c_2 (\tfrac12)^k x_2 + c_3 0^k x_3$.
--- solution ---
Eigenvectors: $\lambda = 1$: $x_1 = (1, 2, 1)$; $\lambda = \tfrac12$: $x_2 = (-1, 0, 1)$; $\lambda = 0$: $x_3 = (1, -2, 1)$. Then
$$
u_0 = \tfrac14 x_1 - \tfrac12 x_2 + \tfrac14 x_3 ,
$$
so for $k \ge 1$
$$
u_k = \tfrac14 (1, 2, 1) - \tfrac12 \left(\tfrac12\right)^k (-1, 0, 1).
$$
The steady state is $u_\infty = \left(\tfrac14, \tfrac12, \tfrac14\right)$. The first component of $u_k$ is $\tfrac14 + 2^{-(k+1)}$, so for $k = 10$ it is $\tfrac14 + \tfrac{1}{2048} = \tfrac{513}{2048}$.

=== PROBLEM ===
id: mc-18600-bayes-two-positive-tests
type: math
difficulty: 3
category: course
title: A Rare Disease and Two Positive Tests
source: MIT 18.600 style
url: https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/
tags: probability, bayes rule, conditional probability
time: 6 min
answer: $\frac{99}{124} \approx 0.798$
accept: 99/124 | 0.798 | 0.7984
--- statement ---
A disease affects $1\%$ of a population. A test detects the disease in $99\%$ of people who have it and gives a false positive for $5\%$ of people who do not. A randomly chosen person tests positive twice; given their disease status, the two test results are independent. What is the probability that the person has the disease?
--- hint ---
Bayes' rule in odds form: posterior odds equal prior odds times the likelihood ratio of the evidence.
--- hint ---
One positive test has likelihood ratio $0.99 / 0.05 = 19.8$. What are the posterior odds after one positive test, and after two?
--- solution ---
The prior odds of disease are $1 : 99$. Each positive test multiplies the odds by $0.99/0.05 = 99/5$. After two positive tests the odds are
$$
\frac{1}{99} \cdot \left(\frac{99}{5}\right)^2 = \frac{99}{25},
$$
so the probability is $\frac{99}{99 + 25} = \frac{99}{124} \approx 0.798$. (After one positive test it is only $\tfrac{1}{6}$.)

=== PROBLEM ===
id: mc-18600-expected-distinct-faces
type: math
difficulty: 3
category: course
title: Expected Number of Distinct Faces in Six Rolls
source: MIT 18.600 style
url: https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/
tags: probability, indicators, linearity of expectation
time: 5 min
answer: $6 - 6\left(\frac56\right)^6 = \frac{31031}{7776} \approx 3.991$
accept: 31031/7776 | 3.991 | 3.9906
--- statement ---
A fair die is rolled six times. Find the expected number of distinct faces that appear.
--- hint ---
Write the count as a sum of six indicator variables, one for each face.
--- solution ---
Let $I_j$ be the indicator that face $j$ appears at least once. Then $P(I_j = 1) = 1 - (5/6)^6$, and by linearity
$$
\E\Big[\sum_{j=1}^{6} I_j\Big] = 6\left(1 - \left(\tfrac{5}{6}\right)^6\right) = 6 - \tfrac{15625}{1296} = \tfrac{31031}{7776} \approx 3.991.
$$
The indicators are dependent, but linearity of expectation does not need independence.

=== PROBLEM ===
id: mc-18650-mle-power-density
type: math
difficulty: 3
category: course
title: Maximum Likelihood for the Density $\theta x^{\theta - 1}$
source: MIT 18.650 style
url: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
tags: statistics, maximum likelihood, beta distribution
time: 7 min
answer: $\hat\theta = \frac{4}{7 \ln 2} \approx 0.824$
accept: 0.824 | 0.8244
--- statement ---
Let $X_1, \dots, X_n$ be i.i.d. with density $f(x; \theta) = \theta x^{\theta - 1}$ on $(0, 1)$, where $\theta > 0$. Find the maximum likelihood estimator $\hat\theta$ in general, then evaluate it for the sample
$$
0.5, \quad 0.25, \quad 0.125, \quad 0.5 .
$$
--- hint ---
Maximize the log-likelihood $\ell(\theta) = n \ln\theta + (\theta - 1)\sum_i \ln X_i$.
--- hint ---
Every observation in the sample is a power of $\tfrac12$.
--- solution ---
The log-likelihood is $\ell(\theta) = n\ln\theta + (\theta-1)\sum_i \ln X_i$, with $\ell'(\theta) = n/\theta + \sum_i \ln X_i$ and $\ell''(\theta) = -n/\theta^2 < 0$. Setting $\ell'(\theta) = 0$ gives
$$
\hat\theta = -\frac{n}{\sum_{i=1}^n \ln X_i}.
$$
Here $\sum \ln X_i = -(1 + 2 + 3 + 1)\ln 2 = -7\ln 2$ and $n = 4$, so $\hat\theta = \frac{4}{7\ln 2} \approx 0.824$.
--- notes ---
This is the $\mathrm{Beta}(\theta, 1)$ family. Since $-\ln X_i \sim \mathrm{Exp}(\theta)$, the MLE is the reciprocal of a sample mean of exponentials, and $\E[\hat\theta] = \frac{n}{n-1}\theta$, so it is biased upward for small $n$.

=== PROBLEM ===
id: mc-poisson-thinning-given-buyers
type: math
difficulty: 3
category: course
title: Customers Given the Number of Buyers
source: Original
tags: poisson process, thinning, independence
time: 5 min
answer: $11$
accept: 11
--- statement ---
Customers enter a shop as a Poisson process with rate $10$ per hour. Each customer, independently of everything else, buys something with probability $0.3$. Given that exactly $4$ customers bought something during the first hour, what is the expected total number of customers who entered during that hour?
--- hint ---
Split the arrivals into buyers and non-buyers. What does the thinning theorem say about the two resulting processes?
--- solution ---
By the thinning theorem, buyers and non-buyers form independent Poisson processes with rates $10 \cdot 0.3 = 3$ and $10 \cdot 0.7 = 7$. The number of non-buyers in the first hour is $\mathrm{Poisson}(7)$ and independent of the number of buyers, so conditioning on $4$ buyers does not change it. The expected total is $4 + 7 = 11$.
--- notes ---
A common wrong answer is $4/0.3 \approx 13.3$, which treats the total as fixed and the buyers as a binomial fraction of it.
