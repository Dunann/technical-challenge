# Computational math, level 4

Project Euler-style problems where the direct approach is too slow and one standard idea fixes it. Answers to Project Euler problems are given only for problems 1–100.

=== PROBLEM ===
id: pe-78
type: math
difficulty: 4
category: computational
title: Coin Partitions
source: Project Euler 78
url: https://projecteuler.net/problem=78
tags: partitions, pentagonal number theorem, modular arithmetic
time: 15 min
answer: $55374$
accept: 55374
--- statement ---
Let $p(n)$ be the number of ways $n$ identical coins can be separated into piles, where the order of the piles does not matter. For example, five coins can be separated into piles in exactly seven ways, so $p(5) = 7$:
$$5,\quad 4+1,\quad 3+2,\quad 3+1+1,\quad 2+2+1,\quad 2+1+1+1,\quad 1+1+1+1+1.$$

Find the least value of $n$ for which $p(n)$ is divisible by one million.
--- hint ---
$p(n)$ is the partition function. The answer turns out to be in the tens of thousands, so an $O(n^2)$ table is slow; you need a faster recurrence.
--- hint ---
Only $p(n) \bmod 10^6$ matters, so you never need the huge exact values.
--- hint ---
Euler's pentagonal number theorem gives $p(n) = \sum_{k \ge 1} (-1)^{k+1} \big( p(n - g_k) + p(n - g_{-k}) \big)$ with generalized pentagonal numbers $g_{\pm k} = k(3k \mp 1)/2$.
--- solution ---
From $\prod_{k \ge 1} (1 - x^k) = \sum_{k \in \Z} (-1)^k x^{k(3k-1)/2}$ and $\sum p(n) x^n = \prod_k (1 - x^k)^{-1}$ we get
$$p(n) = p(n-1) + p(n-2) - p(n-5) - p(n-7) + p(n-12) + p(n-15) - \cdots,$$
where the offsets are the generalized pentagonal numbers $1, 2, 5, 7, 12, 15, \dots$ and the signs follow the pattern $+, +, -, -$. Each new value costs $O(\sqrt n)$ terms. Compute $p(n) \bmod 10^6$ for $n = 1, 2, \dots$ until it is $0$. The total cost is $O(n^{3/2})$ for the answer $n$.

```python
def first_divisible(mod=10**6):
    p = [1]
    n = 0
    while True:
        n += 1
        s, k = 0, 1
        while True:
            g1 = k * (3 * k - 1) // 2
            if g1 > n:
                break
            sign = 1 if k % 2 else -1
            s += sign * p[n - g1]
            g2 = k * (3 * k + 1) // 2
            if g2 <= n:
                s += sign * p[n - g2]
            k += 1
        p.append(s % mod)
        if p[n] == 0:
            return n

print(first_divisible())  # 55374
```

The least such $n$ is $55374$.

=== PROBLEM ===
id: pe-100
type: math
difficulty: 4
category: computational
title: Arranged Probability
source: Project Euler 100
url: https://projecteuler.net/problem=100
tags: pell equation, diophantine equations, recurrences
time: 15 min
answer: $756872327473$
accept: 756872327473
--- statement ---
A box holds $21$ coloured discs: $15$ blue and $6$ red. If two discs are taken at random without replacement, the probability that both are blue is
$$\frac{15}{21} \times \frac{14}{20} = \frac{1}{2}.$$
The next such arrangement, for which the probability of taking two blue discs is exactly $\frac{1}{2}$, has $85$ blue discs and $35$ red discs.

Find the first arrangement with more than $10^{12}$ discs in total for which this probability is exactly $\frac{1}{2}$, and give the number of blue discs it contains.
--- hint ---
With $b$ blue discs out of $t$ in total, the condition is $2b(b-1) = t(t-1)$. Searching over $t$ up to $10^{12}$ is too slow.
--- hint ---
Complete the square: with $x = 2t - 1$ and $y = 2b - 1$ the condition becomes $x^2 - 2y^2 = -1$, a negative Pell equation.
--- solution ---
Multiply $2b(b-1) = t(t-1)$ by $4$ and complete squares: $2(2b-1)^2 - 2 = (2t-1)^2 - 1$, so $x = 2t - 1$, $y = 2b - 1$ satisfy $x^2 - 2y^2 = -1$. Its positive solutions are $x + y\sqrt 2 = (1 + \sqrt 2)^{2j+1}$, so consecutive solutions are related by multiplication by $(1 + \sqrt 2)^2 = 3 + 2\sqrt 2$. In terms of $(b, t)$ this gives the recurrence
$$b' = 3b + 2t - 2, \qquad t' = 4b + 3t - 3,$$
which maps $(3, 4) \to (15, 21) \to (85, 120) \to \cdots$. Iterate until $t > 10^{12}$; starting from $(15, 21)$ this takes $14$ steps.

```python
b, t = 15, 21
while t <= 10**12:
    b, t = 3 * b + 2 * t - 2, 4 * b + 3 * t - 3
print(b, t)  # 756872327473 1070379110497
```

A brute-force search over $t < 10^6$ finds exactly the pairs $(3,4), (15,21), (85,120), (493,697), \dots, (568345, 803761)$ produced by the recurrence. The first arrangement with more than $10^{12}$ discs has $1070379110497$ discs, of which $756872327473$ are blue.

=== PROBLEM ===
id: pc-penney-best-response
type: math
difficulty: 4
category: computational
title: Penney's Game With Six-Toss Patterns
source: Original
tags: probability, penney's game, markov chains, exact fractions
time: 20 min
answer: $\frac{673816217}{964454400}$
accept: 673816217/964454400
--- statement ---
In Penney's game, player 1 chooses a pattern $A$ of $k$ coin tosses, such as $HHT$. Player 2 sees $A$ and chooses a different pattern $B$ of the same length. A fair coin is then tossed repeatedly, and the player whose pattern first appears as $k$ consecutive tosses wins.

Player 2 always has a good reply. For $k = 3$: if $A = HHH$, the reply $B = THH$ wins with probability $\frac{7}{8}$, and against $A = HTH$ the best reply $B = HHT$ wins with probability $\frac{2}{3}$. If player 1 chooses $A$ uniformly at random among the $8$ patterns of length $3$ and player 2 replies optimally, player 2 wins with probability $\frac{71}{96}$.

Now let $k = 6$. Player 1 chooses $A$ uniformly at random among the $64$ patterns of length $6$, and player 2, seeing $A$, chooses $B \ne A$ of length $6$ to maximize the probability that $B$ appears before $A$. What is the probability that player 2 wins? Give a reduced fraction.
--- hint ---
For a fixed pair $(A, B)$, the probability that $B$ comes first can be found from a small Markov chain whose state is the longest suffix of the tosses so far that is a prefix of $A$ or of $B$.
--- hint ---
There are $64 \cdot 63$ pairs, so you need an exact method for each pair, either solving the linear system with fractions or using a closed formula.
--- hint ---
Conway's formula: define the correlation $XY = \sum 2^{j-1}$ over all $j$ such that the last $j$ symbols of $X$ equal the first $j$ symbols of $Y$. Then the odds that $B$ beats $A$ are $(AA - AB) : (BB - BA)$.
--- solution ---
For each pair of distinct patterns, Conway's formula gives
$$P(B \text{ before } A) = \frac{AA - AB}{(AA - AB) + (BB - BA)},$$
where $XY$ is the correlation number defined in the last hint. For each $A$, take the maximum over the $63$ choices of $B$, sum these maxima, and divide by $64$. This is $64 \cdot 63$ evaluations of an $O(k)$ formula.

As an independent check, solve the absorbing Markov chain exactly for every pair, with states equal to the proper prefixes of $A$ and $B$ and the transition from state $s$ on toss $c$ going to the longest suffix of $sc$ that is a prefix of $A$ or $B$ (or to absorption). Both methods give the same $64$ best-reply probabilities.

```python
from fractions import Fraction
from itertools import product

def corr(X, Y):
    n = len(X)
    return sum(2**(j - 1) for j in range(1, n + 1) if X[n - j:] == Y[:j])

def p_b_first(A, B):
    num = corr(A, A) - corr(A, B)
    return Fraction(num, num + corr(B, B) - corr(B, A))

k = 6
patterns = [''.join(t) for t in product('HT', repeat=k)]
total = sum(max(p_b_first(A, B) for B in patterns if B != A) for A in patterns)
print(total / len(patterns))  # 673816217/964454400
```

The answer is $\frac{673816217}{964454400} \approx 0.69865$. The hardest pattern for player 2 is $A = HTTTHH$ (or its complement), against which the best reply $THTTTH$ wins with probability $\frac{33}{50}$.

=== PROBLEM ===
id: pc-rectangles-under-hyperbola
type: math
difficulty: 4
category: computational
title: Rectangles With Area at Most a Trillion
source: Original
tags: divisor function, dirichlet hyperbola method, counting
time: 15 min
answer: $13892726724543$
accept: 13892726724543
--- statement ---
Count the rectangles with positive integer side lengths $a \le b$ and area $ab \le N$, where rectangles with the same pair $(a, b)$ are counted once. For $N = 10$ there are $15$ of them: $1 \times 1, 1 \times 2, \dots, 1 \times 10$, then $2 \times 2, 2 \times 3, 2 \times 4, 2 \times 5$, and $3 \times 3$. For $N = 100$ there are $246$.

Find the count for $N = 10^{12}$.
--- hint ---
Counting ordered pairs $(a, b)$ with $ab \le N$ is the same as computing $D(N) = \sum_{n \le N} d(n)$, where $d$ is the number of divisors. Then account for $a \le b$.
--- hint ---
$D(N) = \sum_{a \le N} \lfloor N/a \rfloor$ has $10^{12}$ terms. Use the symmetry of the hyperbola $ab = N$ about the line $a = b$.
--- solution ---
The number of ordered pairs is $D(N) = \sum_{a=1}^{N} \lfloor N/a \rfloor$. By the Dirichlet hyperbola method, with $r = \lfloor \sqrt N \rfloor$, the lattice points under $ab = N$ split into those with $a \le r$, those with $b \le r$, and their overlap $a, b \le r$:
$$D(N) = 2 \sum_{a=1}^{r} \left\lfloor \frac{N}{a} \right\rfloor - r^2.$$
Ordered pairs with $a \ne b$ come in mirror pairs, and there are $r$ pairs with $a = b$, so the number of rectangles with $a \le b$ is $\big(D(N) + r\big)/2$. This costs $O(\sqrt N) = 10^6$ steps.

```python
from math import isqrt

def rectangles(N):
    r = isqrt(N)
    D = 2 * sum(N // a for a in range(1, r + 1)) - r * r
    return (D + r) // 2

print(rectangles(10), rectangles(100))  # 15 246
print(rectangles(10**12))               # 13892726724543
```

A direct count over all $a \le b$ agrees for every $N < 1000$. Here $D(10^{12}) = 27785452449086$, and the answer is $13892726724543$.

=== PROBLEM ===
id: pc-gcd-grid-sum
type: math
difficulty: 4
category: computational
title: Sum of GCDs Over a Ten-Million Grid
source: Original
tags: gcd, euler totient, sieve, number theory
time: 15 min
answer: $1004297420038032$
accept: 1004297420038032
--- statement ---
Let
$$G(N) = \sum_{i=1}^{N} \sum_{j=1}^{N} \gcd(i, j).$$
For example $G(2) = 1 + 1 + 1 + 2 = 5$ and $G(10) = 189$.

Find $G(10^7)$.
--- hint ---
There are $10^{14}$ pairs, so you cannot visit them. Group the pairs by the value of the gcd, or write $\gcd$ itself as a divisor sum.
--- hint ---
Use the identity $n = \sum_{d \mid n} \varphi(d)$ with $n = \gcd(i, j)$.
--- solution ---
Since $\gcd(i, j) = \sum_{d \mid \gcd(i,j)} \varphi(d) = \sum_{d \mid i,\ d \mid j} \varphi(d)$,
$$G(N) = \sum_{d=1}^{N} \varphi(d) \left\lfloor \frac{N}{d} \right\rfloor^2.$$
Sieve $\varphi$ up to $N$ and evaluate the sum. The cost is $O(N \log \log N)$ for the sieve and $O(N)$ for the sum.

An independent check groups pairs by $g = \gcd(i, j)$: the number of pairs with gcd exactly $g$ is $C(\lfloor N/g \rfloor)$, where $C(m) = 2\sum_{k \le m} \varphi(k) - 1$ counts coprime pairs in $[1, m]^2$, so $G(N) = \sum_g g \cdot C(\lfloor N/g \rfloor)$. Both formulas give the same value, and both match brute force for $N \le 300$.

```python
import numpy as np

N = 10**7
phi = np.arange(N + 1, dtype=np.int64)
for p in range(2, N + 1):
    if phi[p] == p:              # p is prime
        phi[p::p] -= phi[p::p] // p
d = np.arange(1, N + 1, dtype=np.int64)
q = N // d
print(int((phi[1:] * q * q).sum()))  # 1004297420038032
```

The answer is $G(10^7) = 1004297420038032$.
