# Course review problems, level 2

Definitions and short computations from 18.06, 18.600, 18.650 and the mathematics of model families.

=== PROBLEM ===
id: mc-1806-determinant-product-rules
type: math
difficulty: 2
category: course
title: Determinant of a Product of Transposes and Inverses
source: MIT 18.06 style
url: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/
tags: linear algebra, determinants
time: 3 min
answer: $-72$
accept: -72
--- statement ---
Let $A$ be a $3 \times 3$ real matrix with $\det A = 3$. Compute
$$
\det\left(-2\, A^{T} A^{-1} A^{2}\right).
$$
--- hint ---
Use $\det(BC) = \det B \det C$, $\det A^T = \det A$ and $\det A^{-1} = 1/\det A$.
--- hint ---
For an $n \times n$ matrix, $\det(cM) = c^n \det M$.
--- solution ---
The matrix is $3 \times 3$, so the scalar contributes $(-2)^3 = -8$. The rest is
$$
\det A^T \cdot \det A^{-1} \cdot (\det A)^2 = 3 \cdot \tfrac{1}{3} \cdot 9 = 9.
$$
So the determinant is $-8 \cdot 9 = -72$.

=== PROBLEM ===
id: mc-18600-de-mere-one-six
type: math
difficulty: 2
category: course
title: At Least One Six in Four Rolls
source: MIT 18.600 style · the Chevalier de Méré problem
url: https://ocw.mit.edu/courses/18-600-probability-and-random-variables-fall-2019/
tags: probability, complements, independence
time: 2 min
answer: $\frac{671}{1296} \approx 0.5177$
accept: 671/1296 | 0.5177 | 0.518
--- statement ---
A fair die is rolled four times. What is the probability that at least one roll shows a six?
--- hint ---
Compute the probability of the complement: no six in any of the four rolls.
--- solution ---
The rolls are independent and each misses six with probability $\tfrac{5}{6}$, so
$$
P(\text{at least one six}) = 1 - \left(\tfrac{5}{6}\right)^4 = 1 - \tfrac{625}{1296} = \tfrac{671}{1296} \approx 0.5177.
$$
--- notes ---
De Méré bet on this event and won slightly more often than he lost. He also bet on at least one double six in 24 rolls of two dice, which has probability $1 - (35/36)^{24} \approx 0.4914$, and lost money. His question to Pascal started the Pascal–Fermat correspondence.

=== PROBLEM ===
id: mc-poisson-superposition-race
type: math
difficulty: 2
category: course
title: Which Poisson Process Arrives First
source: Original
tags: poisson process, superposition, exponential distribution
time: 4 min
answer: $\frac{4}{25}$
accept: 4/25 | 0.16
--- statement ---
Red cars pass a point as a Poisson process of rate $2$ per minute, and blue cars pass independently as a Poisson process of rate $3$ per minute. What is the probability that at least two red cars pass before the first blue car?
--- hint ---
The merged stream of cars is a Poisson process of rate $5$. What is the probability that a given car in the merged stream is red?
--- hint ---
In the merged process, the colors of successive cars are independent.
--- solution ---
The superposition of the two processes is a Poisson process of rate $5$, and each arrival is independently red with probability $\tfrac{2}{5}$ and blue with probability $\tfrac{3}{5}$ (this is the thinning theorem run in reverse). At least two red cars come before the first blue car exactly when the first two cars of the merged stream are both red, which has probability
$$
\left(\tfrac{2}{5}\right)^2 = \tfrac{4}{25}.
$$

=== PROBLEM ===
id: mc-18650-beta-binomial-predictive
type: math
difficulty: 2
category: course
title: Two More Heads Under a Beta Posterior
source: MIT 18.650 style · Rigollet, 18.650 lecture notes (Bayesian statistics)
url: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
tags: statistics, bayesian inference, conjugate priors, beta distribution
time: 5 min
answer: $\frac{3}{7}$
accept: 3/7 | 0.4286 | 0.429
--- statement ---
A coin has unknown heads probability $p$ with prior $p \sim \mathrm{Beta}(2, 2)$. In $10$ independent flips you observe $7$ heads. Given this data, what is the probability that the next two flips are both heads?
--- hint ---
The Beta prior is conjugate to the binomial likelihood: find the posterior distribution of $p$.
--- hint ---
Given $p$, the next two flips are both heads with probability $p^2$, so you need $\E[p^2]$ under the posterior. For $\mathrm{Beta}(a,b)$, $\E[p^2] = \frac{a(a+1)}{(a+b)(a+b+1)}$.
--- solution ---
The posterior is $\mathrm{Beta}(2 + 7,\ 2 + 3) = \mathrm{Beta}(9, 5)$. The predictive probability is the posterior mean of $p^2$:
$$
\E[p^2 \mid \text{data}] = \frac{9 \cdot 10}{14 \cdot 15} = \frac{90}{210} = \frac{3}{7}.
$$
Note that this is larger than $(\E[p \mid \text{data}])^2 = (9/14)^2 \approx 0.413$, because the two future flips are positively correlated through the unknown $p$.
