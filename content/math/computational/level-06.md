# Computational math, level 6

Project Euler-style problems that need a real idea (a generating function, a sublinear counting method, a periodicity theorem) before the program is fast enough. Answers to Project Euler problems are given only for problems 1–100.

=== PROBLEM ===
id: pe-66
type: math
difficulty: 6
category: computational
title: Diophantine Equation
source: Project Euler 66
url: https://projecteuler.net/problem=66
tags: pell equation, continued fractions, big integers
time: 30 min
answer: $661$
accept: 661
--- statement ---
Consider equations of the form $x^2 - Dy^2 = 1$ in positive integers $x, y$. For example, when $D = 13$ the solution with the smallest $x$ is $649^2 - 13 \times 180^2 = 1$. There are no solutions in positive integers when $D$ is a perfect square.

The minimal solutions in $x$ for $D = 2, 3, 5, 6, 7$ are
$$3^2 - 2 \times 2^2 = 1, \quad 2^2 - 3 \times 1^2 = 1, \quad 9^2 - 5 \times 4^2 = 1, \quad 5^2 - 6 \times 2^2 = 1, \quad 8^2 - 7 \times 3^2 = 1,$$
so among $D \le 7$ the largest minimal $x$ occurs for $D = 5$.

Find the value of $D \le 1000$ whose minimal solution has the largest $x$.
--- hint ---
Searching over $y$ fails: for $D = 61$ the minimal solution already has $x = 1766319049$, and some $D \le 1000$ need $x$ with dozens of digits.
--- hint ---
The minimal solution of Pell's equation is a convergent $h/k$ of the continued fraction of $\sqrt D$.
--- hint ---
The continued fraction of $\sqrt D$ can be generated with integers only: $m_{i+1} = d_i a_i - m_i$, $d_{i+1} = (D - m_{i+1}^2)/d_i$, $a_{i+1} = \lfloor (a_0 + m_{i+1})/d_{i+1} \rfloor$.
--- solution ---
For non-square $D$, the fundamental solution of $x^2 - Dy^2 = 1$ is the first convergent $h_i/k_i$ of $\sqrt D = [a_0; a_1, a_2, \dots]$ with $h_i^2 - D k_i^2 = 1$. Generate the partial quotients with the integer recurrence in the last hint, update the convergents with $h_{i} = a_i h_{i-1} + h_{i-2}$ and $k_i = a_i k_{i-1} + k_{i-2}$, and stop when the Pell equation holds. The period of the continued fraction is $O(\sqrt D \log D)$, so this is instant for $D \le 1000$; Python's big integers handle the large values.

```python
from math import isqrt

def minimal_x(D):
    a0 = isqrt(D)
    if a0 * a0 == D:
        return None
    m, d, a = 0, 1, a0
    h_prev, h = 1, a0
    k_prev, k = 0, 1
    while h * h - D * k * k != 1:
        m = d * a - m
        d = (D - m * m) // d
        a = (a0 + m) // d
        h_prev, h = h, a * h + h_prev
        k_prev, k = k, a * k + k_prev
    return h

best = max((x, D) for D in range(2, 1001) if (x := minimal_x(D)) is not None)
print(best[1])  # 661
```

A direct search over $y$ confirms the continued-fraction results for every non-square $D \le 61$. The answer is $D = 661$, whose minimal $x$ has $38$ digits.

=== PROBLEM ===
id: pc-no-singleton-partitions
type: math
difficulty: 6
category: computational
title: Partitions With No Part Used Exactly Once
source: Original
tags: partitions, generating functions, pentagonal number theorem, modular arithmetic
time: 40 min
answer: $22151435$
accept: 22151435
--- statement ---
Let $r(n)$ be the number of partitions of $n$ in which no part appears exactly once. For example $r(6) = 4$, counted by
$$3+3, \quad 2+2+2, \quad 2+2+1+1, \quad 1+1+1+1+1+1,$$
and $r(0), r(1), \dots, r(12)$ are $1, 0, 1, 1, 2, 1, 4, 2, 6, 5, 9, 7, 16$. Also $r(100) = 1423936$.

Find $r(10^6) \bmod (10^9 + 7)$.
--- hint ---
The direct dynamic program over part sizes costs $O(n^2) = 10^{12}$ operations. Look for a better generating function.
--- hint ---
For each part size $k$, the allowed multiplicities contribute $\frac{1}{1 - x^k} - x^k = \frac{1 - x^k + x^{2k}}{1 - x^k}$. Use $1 - y + y^2 = \frac{1 + y^3}{1 + y}$.
--- hint ---
The product simplifies to $\prod_k \frac{1 - x^{6k}}{(1 - x^{2k})(1 - x^{3k})}$. Now use the pentagonal number theorem twice: once for the numerator and once to compute the partition numbers $p(m)$.
--- solution ---
The generating function is
$$\sum_n r(n) x^n = \prod_{k \ge 1} \frac{1 - x^k + x^{2k}}{1 - x^k} = \prod_{k \ge 1} \frac{1 + x^{3k}}{(1 + x^k)(1 - x^k)} = \prod_{k \ge 1} \frac{1 - x^{6k}}{(1 - x^{2k})(1 - x^{3k})}.$$
So $r = E(x^6) \cdot P(x^2) \cdot P(x^3)$ with $P(x) = \sum p(m) x^m$ and $E(y) = \prod (1 - y^k) = \sum_{j \in \Z} (-1)^j y^{j(3j-1)/2}$.

1. Compute $p(0), \dots, p(n/2) \bmod 10^9+7$ by Euler's pentagonal recurrence, in $O(n^{3/2})$.
2. For a single $m$, the coefficient of $x^m$ in $P(x^2)P(x^3)$ is $\sum_{3b \le m,\ 2 \mid m - 3b} p\big(\tfrac{m-3b}{2}\big) p(b)$, which costs $O(m)$.
3. $E(x^6)$ has only $O(\sqrt n)$ nonzero terms, so $r(n) = \sum_j (-1)^j [x^{n - 6g_j}] P(x^2)P(x^3)$ costs $O(n^{3/2})$.

Checks: the $O(n^2)$ dynamic program (multiply by $1 - x^k + x^{2k}$, then divide by $1 - x^k$, for each $k$) agrees with this method at $201$ values of $n$ up to $10^5$, direct enumeration agrees for $n \le 30$, and a second fast formula, $\prod \frac{1 + x^{3k}}{1 - x^{2k}}$ written as distinct partitions in $x^3$ times ordinary partitions in $x^2$, gives the same value at $n = 10^6$.

```python
import numpy as np
from numba import njit

MOD = 10**9 + 7

@njit
def partitions_mod(n):
    # p(0), ..., p(n) mod MOD by Euler's pentagonal recurrence
    p = np.zeros(n + 1, np.int64)
    p[0] = 1
    for m in range(1, n + 1):
        s, k = 0, 1
        while k * (3 * k - 1) // 2 <= m:
            sign = 1 if k % 2 == 1 else MOD - 1
            s += sign * p[m - k * (3 * k - 1) // 2]
            if k * (3 * k + 1) // 2 <= m:
                s += sign * p[m - k * (3 * k + 1) // 2]
            s %= MOD
            k += 1
        p[m] = s
    return p

@njit
def coeff_p2_p3(m, p):
    # coefficient of x^m in P(x^2) * P(x^3)
    q = 0
    for b in range(m // 3 + 1):
        r = m - 3 * b
        if r % 2 == 0:
            q = (q + p[r // 2] * p[b]) % MOD
    return q

def no_singletons(n):
    p = partitions_mod(n // 2)
    total, j = 0, 0
    while True:
        terms = [0] if j == 0 else [j, -j]
        exps = [6 * (t * (3 * t - 1) // 2) for t in terms]
        if min(exps) > n:
            break
        for e in exps:
            if e <= n:
                total += (-1) ** j * coeff_p2_p3(n - e, p)
        j += 1
    return total % MOD

print([no_singletons(n) for n in range(13)])  # 1, 0, 1, 1, 2, 1, 4, 2, 6, 5, 9, 7, 16
print(no_singletons(10**6))                   # 22151435
```

The answer is $22151435$.

=== PROBLEM ===
id: pc-four-divisors
type: math
difficulty: 6
category: computational
title: Numbers With Exactly Four Divisors Up to a Trillion
source: Original
tags: prime counting, lucy dp, divisor function, number theory
time: 40 min
answer: $131125939909$
accept: 131125939909
--- statement ---
A positive integer has exactly four divisors when it has the form $p^3$ or $pq$ for primes $p < q$. There are $32$ such numbers up to $100$ (the first are $6, 8, 10, 14, 15, 21$), $292$ up to $1000$ and $209892$ up to $10^6$.

How many positive integers $n \le 10^{12}$ have exactly four divisors?
--- hint ---
The $p^3$ case is tiny. For $n = pq$ with $p < q$, sum over the smaller prime: the count is $\sum_{p \le \sqrt N} \big(\pi(N/p) - \pi(p)\big)$.
--- hint ---
You need $\pi(x)$ at the values $x = \lfloor N/p \rfloor$, which can be as large as $5 \times 10^{11}$. Sieving that far is too slow, but all of them are of the form $\lfloor N/k \rfloor$.
--- hint ---
Compute $\pi(v)$ for every $v$ in $\{\lfloor N/k \rfloor\}$ at once with the Legendre-style dynamic program known as Lucy_Hedgehog's method: start with $S(v) = v - 1$ and, for each prime $p \le \sqrt N$, update $S(v) \mathrel{-}= S(\lfloor v/p \rfloor) - S(p - 1)$ for all $v \ge p^2$.
--- solution ---
Let $V = \{\lfloor N/k \rfloor : k \ge 1\}$, a set of about $2\sqrt N = 2 \times 10^6$ values. Let $S_p(v)$ be the number of integers in $[2, v]$ that are prime or have no prime factor $\le p$. Then $S_1(v) = v - 1$, and sieving by a prime $p$ removes the numbers whose smallest prime factor is $p$:
$$S_p(v) = S_{p-1}(v) - \big(S_{p-1}(\lfloor v/p \rfloor) - \pi(p - 1)\big) \quad \text{for } v \ge p^2.$$
After all primes $p \le \sqrt N$, $S(v) = \pi(v)$ for every $v \in V$. Store values $v \le \sqrt N$ by $v$ and larger values by $k = N/v$. The cost is $O(N^{3/4}/\log N)$, and with NumPy slices it runs in a few seconds for $N = 10^{12}$; it also gives $\pi(10^{12}) = 37607912018$, the known value.

Then the answer is $\#\{p : p^3 \le N\} + \sum_{p \le \sqrt N} \big(\pi(\lfloor N/p \rfloor) - \pi(p)\big)$.

Checks: a divisor-count sieve agrees for several $N \le 10^7$, and at $N = 10^9$ a prime sieve up to $5 \times 10^8$ with binary search gives the same count, $160785303$.

```python
import numpy as np
from math import isqrt

def prime_pi_table(N):
    # small[v] = pi(v) for v <= r; large[k] = pi(N // k) for k <= r
    r = isqrt(N)
    small = np.arange(-1, r, dtype=np.int64)
    small[0] = 0
    k = np.arange(1, r + 1, dtype=np.int64)
    large = np.zeros(r + 1, dtype=np.int64)
    large[1:] = N // k - 1
    for p in range(2, r + 1):
        if small[p] == small[p - 1]:
            continue                                  # p is not prime
        pc, p2 = small[p - 1], p * p
        kmax = min(r, N // p2)                        # entries with N // k >= p^2
        b = min(kmax, r // p)                         # here N // (k p) is a large entry
        if b >= 1:
            large[1:b + 1] -= large[p:b * p + 1:p] - pc
        if kmax > b:
            kk = np.arange(b + 1, kmax + 1, dtype=np.int64)
            large[b + 1:kmax + 1] -= small[N // (kk * p)] - pc
        if r >= p2:
            v = np.arange(r, p2 - 1, -1)
            small[r:p2 - 1:-1] -= small[v // p] - pc
    return r, small, large

def four_divisors(N):
    r, small, large = prime_pi_table(N)
    pi = lambda v: int(small[v]) if v <= r else int(large[N // v])
    sieve = np.ones(r + 1, dtype=bool)
    sieve[:2] = False
    for i in range(2, isqrt(r) + 1):
        if sieve[i]:
            sieve[i*i::i] = False
    primes = [int(p) for p in np.nonzero(sieve)[0]]
    total = sum(1 for p in primes if p**3 <= N)
    for i, p in enumerate(primes):
        if p * p >= N:
            break
        total += pi(N // p) - (i + 1)
    return total

print(four_divisors(100), four_divisors(10**6))  # 32 209892
print(four_divisors(10**12))                     # 131125939909
```

The answer is $131125939909$.

=== PROBLEM ===
id: pc-primitive-triples-count
type: math
difficulty: 6
category: computational
title: Primitive Pythagorean Triples Below $10^{14}$
source: Original
tags: pythagorean triples, mobius inversion, lattice points
time: 40 min
answer: $15915494309496$
accept: 15915494309496
--- statement ---
A primitive Pythagorean triple is a triple of positive integers $a < b < c$ with $a^2 + b^2 = c^2$ and $\gcd(a, b, c) = 1$. There are $16$ primitive triples with hypotenuse $c \le 100$, from $(3, 4, 5)$ to $(65, 72, 97)$, and $158$ with $c \le 1000$.

How many primitive Pythagorean triples have hypotenuse $c \le 10^{14}$?
--- hint ---
Every primitive triple arises exactly once from Euclid's formula $c = m^2 + n^2$ with $m > n \ge 1$, $\gcd(m, n) = 1$ and $m - n$ odd.
--- hint ---
There are about $4 \times 10^{13}$ pairs $(m, n)$ with $m^2 + n^2 \le 10^{14}$, far too many to test one by one. For a fixed $m$, count the valid $n$ in a range with inclusion–exclusion over the prime factors of $m$.
--- hint ---
Alternatively, remove the coprimality condition with Möbius inversion over odd $d$, and count pairs with $m^2 + n^2 \le X$, $m > n$, $m - n$ odd, in $O(\sqrt X)$ time.
--- solution ---
By Euclid's parametrization the answer is the number of pairs $m > n \ge 1$ with $\gcd(m, n) = 1$, $m \not\equiv n \pmod 2$ and $m^2 + n^2 \le N$.

For each $m \le \sqrt N$, the allowed $n$ lie in $[1, L]$ with $L = \min(m - 1, \lfloor \sqrt{N - m^2} \rfloor)$, must have parity opposite to $m$, and must be coprime to $m$. Let $q_1, \dots, q_t$ be the odd prime factors of $m$ (the factor $2$ is handled by the parity condition). Inclusion–exclusion over squarefree products $e$ of the $q_i$ counts the multiples of $e$ in $[1, L]$ of the right parity: $\lceil \lfloor L/e \rfloor / 2 \rceil$ odd multiples when $m$ is even, and $\lfloor \lfloor L/e \rfloor / 2 \rfloor$ even multiples when $m$ is odd. With a smallest-prime-factor sieve up to $10^7$, the total cost is $O(\sqrt N \cdot 2^{\omega})$, about $10^8$ simple steps.

An independent method uses Möbius inversion: the answer equals $\sum_{d \text{ odd}} \mu(d)\, g(\lfloor N/d^2 \rfloor)$, where $g(X)$ counts pairs $m > n \ge 1$ with $m - n$ odd and $m^2 + n^2 \le X$ (computed in $O(\sqrt X)$ with NumPy). Both methods give the same value, both agree with a brute-force gcd count for $N \le 10^7$, and the answer is within $2 \times 10^{-11}$ relative error of the asymptotic $N/(2\pi)$.

```python
import numpy as np
from numba import njit

@njit
def isqrt_int(x):
    r = np.int64(np.sqrt(np.float64(x)))
    while r * r > x:
        r -= 1
    while (r + 1) * (r + 1) <= x:
        r += 1
    return r

@njit
def count_primitive(N):
    top = isqrt_int(N)
    spf = np.zeros(top + 1, np.int64)
    for i in range(2, top + 1):
        if spf[i] == 0:
            for j in range(i, top + 1, i):
                if spf[j] == 0:
                    spf[j] = i
    primes = np.zeros(20, np.int64)
    total = 0
    m = 2
    while m * m + 1 <= N:
        L = min(m - 1, isqrt_int(N - m * m))
        t, x = 0, m
        while x > 1:                      # odd prime factors of m
            p = spf[x]
            if p != 2:
                primes[t] = p
                t += 1
            while x % p == 0:
                x //= p
        for mask in range(1 << t):        # inclusion-exclusion
            e, bits = 1, 0
            for i in range(t):
                if (mask >> i) & 1:
                    e *= primes[i]
                    bits += 1
            q = L // e
            c = (q + 1) // 2 if m % 2 == 0 else q // 2
            total += -c if bits % 2 else c
        m += 1
    return total

print(count_primitive(100), count_primitive(1000))  # 16 158
print(count_primitive(10**14))                      # 15915494309496
```

The answer is $15915494309496$.

=== PROBLEM ===
id: pc-coin-row-game
type: math
difficulty: 6
category: computational
title: Two Rows of Coins and an Eventually Periodic Game
source: Original
tags: combinatorial game theory, sprague-grundy, octal games, periodicity, modular arithmetic
time: 45 min
answer: $375000516$
accept: 375000516
--- statement ---
Coins are laid out in rows. A move consists of choosing one row and removing exactly two or exactly three adjacent coins from it. If the removed coins are in the middle of the row, the row splits into two separate rows. Players alternate, and the player who cannot move loses.

Consider starting positions with exactly two rows, of lengths $a$ and $b$, where $a, b \ge 1$ and the ordered pair $(a, b)$ matters. A position is a *second-player win* if the player to move loses with best play. For example, with $1 \le a, b \le 5$ there are $9$ such ordered pairs, including $(1, 1)$, $(2, 3)$ and $(4, 5)$.

Let $W(N)$ be the number of ordered pairs $(a, b)$ with $1 \le a, b \le N$ that are second-player wins. Find $W(10^{18}) \bmod (10^9 + 7)$.
--- hint ---
By the Sprague–Grundy theorem, a two-row position is a second-player win exactly when the two rows have the same Grundy value.
--- hint ---
Compute the Grundy values $g(n)$ of a single row for $n$ up to a few thousand. Look for a period, and prove it with the periodicity theorem for octal games: if $g(n + p) = g(n)$ for all $n_0 \le n < 2n_0 + p + t$, where $t$ is the most coins a move removes, then $g$ is periodic with period $p$ from $n_0$ on.
--- hint ---
Then $W(N) = \sum_v c_v(N)^2$, where $c_v(N)$ is the number of $n \in [1, N]$ with $g(n) = v$. Count $c_v(N)$ exactly from the preperiod and the number of full periods, and reduce at the end.
--- solution ---
This is the octal game $\mathbf{0.077}$. Removing $k \in \{2, 3\}$ coins from a row of $n$ leaves rows of lengths $\ell$ and $n - k - \ell$ (either may be $0$), so
$$g(n) = \operatorname{mex}\{\, g(\ell) \oplus g(n - k - \ell) : k \in \{2, 3\},\ 0 \le \ell \le n - k \,\}.$$
Computing $g$ up to $2000$ takes $O(n^2)$ time. The last $n$ with $g(n) \ne g(n + 24)$ is $n = 141$, so take $p = 24$, $n_0 = 142$, $t = 3$; the theorem only needs agreement for $142 \le n < 311$, which the table confirms, so $g$ has period $24$ from $n = 142$ on.

The two-row position $(a, b)$ has Grundy value $g(a) \oplus g(b)$, which is $0$ exactly when $g(a) = g(b)$. So $W(N) = \sum_v c_v(N)^2$. For $N = 10^{18}$, count $n < 142$ directly and split $[142, N]$ into full periods plus a remainder; the counts are exact integers, and the sum of squares is reduced modulo $10^9 + 7$.

A memoized game-tree search over two-row positions gives $W(5), W(10), W(20), W(40) = 9, 26, 94, 330$, matching the formula.

```python
from collections import Counter

MOD = 10**9 + 7
LIMIT = 2000
T = 3                                    # most coins removed in one move

g = [0] * (LIMIT + 1)
for n in range(1, LIMIT + 1):
    options = set()
    for k in (2, 3):                     # remove k adjacent coins
        for left in range(n - k + 1):    # coins left of the gap
            options.add(g[left] ^ g[n - k - left])
    m = 0
    while m in options:
        m += 1
    g[n] = m

def find_period():
    for p in range(1, LIMIT // 3):
        n0 = max([n + 1 for n in range(LIMIT - p + 1) if g[n] != g[n + p]], default=0)
        if 2 * n0 + p + T <= LIMIT - p:  # Guy-Smith condition is checked
            return p, n0

p, n0 = find_period()
print(p, n0)                             # 24 142

def counts(N):
    c = Counter(g[n] for n in range(1, min(N, n0 - 1) + 1))
    if N >= n0:
        full, rem = divmod(N - n0 + 1, p)
        for i in range(p):
            c[g[n0 + i]] += full + (i < rem)
    return c

print(sum(v * v for v in counts(5).values()))              # 9
print(sum(v * v for v in counts(10**18).values()) % MOD)   # 375000516
```

The answer is $375000516$.
--- notes ---
The values satisfy $g(n) = K(\lfloor n/2 \rfloor)$, where $K$ is the Grundy sequence of Kayles (remove one or two adjacent pins), which has period $12$ from $n = 71$ on. Proving this doubling relation gives a second route to the same answer, and a direct computation confirms it for all $n < 3000$.

=== PROBLEM ===
id: pc-domino-square-tilings
type: math
difficulty: 6
category: computational
title: Tiling an $8 \times n$ Strip With Dominoes and Squares
source: Original
tags: tilings, transfer matrix, matrix exponentiation, linear recurrences
time: 40 min
answer: $259183189$
accept: 259183189
--- statement ---
Let $f(n)$ be the number of ways to tile an $8 \times n$ rectangle (8 rows, $n$ columns) with $1 \times 2$ dominoes, placed in either orientation, and $2 \times 2$ squares. The first values are
$$f(1) = 1, \quad f(2) = 171, \quad f(3) = 1037, \quad f(4) = 48605, \quad f(8) = 5811552169.$$

Find $f(10^{18}) \bmod (10^9 + 7)$.
--- hint ---
Fill the board column by column. When you finish a column, all that matters about the past is which cells of the next column are already covered by tiles that stick out.
--- hint ---
That is an $8$-bit mask, so there are $256$ states. Build the $256 \times 256$ transfer matrix $T$ with a recursive fill of one column; then $f(n) = (T^n)_{0,0}$.
--- hint ---
$T^{10^{18}}$ needs about $60$ squarings. Alternatively, find the linear recurrence satisfied by $f(n) \bmod p$ with the Berlekamp–Massey algorithm and evaluate it at $10^{18}$.
--- solution ---
State: the set $a$ of cells in the current column that are already covered by tiles from the previous column. To process a column, go down its rows; at an uncovered cell, either place a horizontal domino (covering this cell and the same row of the next column), a vertical domino (this cell and the one below), or a $2 \times 2$ square (this cell, the one below, and the same two rows of the next column). When the column is full, the cells of the next column that are covered form the new state $b$. Let $T_{b,a}$ count the ways to go from $a$ to $b$. A tiling of $8 \times n$ starts and ends with the empty state, so $f(n) = (T^n)_{0,0}$.

Repeated squaring of the $256 \times 256$ matrix modulo $p$ costs about $120 \cdot 256^3 \approx 2 \times 10^9$ multiply-adds, under a second in compiled code; skipping zero entries helps.

Checks: an exact-cover search agrees with the transfer matrix for all boards with height at most $4$ and width at most $6$, and for $8 \times 3$ and $8 \times 4$. Independently, Berlekamp–Massey on the first $600$ values of $f(n) \bmod p$ finds a recurrence of order $43$, and evaluating it at $10^{18}$ with Kitamasa's method gives the same residue as the matrix power.

```python
import numpy as np
from numba import njit

MOD = 10**9 + 7
H = 8
S = 1 << H

def transfer_matrix():
    T = np.zeros((S, S), np.int64)
    def fill(row, cur, nxt, start):
        if row == H:
            T[nxt, start] += 1
            return
        if cur >> row & 1:                                   # already covered
            fill(row + 1, cur, nxt, start)
            return
        fill(row + 1, cur | 1 << row, nxt | 1 << row, start)  # horizontal domino
        if row + 1 < H and not cur >> (row + 1) & 1:
            fill(row + 2, cur | 3 << row, nxt, start)          # vertical domino
            fill(row + 2, cur | 3 << row, nxt | 3 << row, start)  # 2x2 square
    for a in range(S):
        fill(0, a, 0, a)
    return T

@njit
def matmul(A, B):
    n = A.shape[0]
    C = np.zeros((n, n), np.int64)
    for i in range(n):
        for k in range(n):
            a = A[i, k]
            if a != 0:
                for j in range(n):
                    C[i, j] = (C[i, j] + a * B[k, j]) % MOD
    return C

def f(n):
    R, A = np.eye(S, dtype=np.int64), transfer_matrix()
    while n:
        if n & 1:
            R = matmul(R, A)
        A = matmul(A, A)
        n >>= 1
    return int(R[0, 0])

print([f(n) for n in (1, 2, 3, 4)])  # [1, 171, 1037, 48605]
print(f(10**18))                     # 259183189
```

The answer is $259183189$.
--- notes ---
With dominoes only, the same method gives the classical counts $1, 34, 153, 2245, \dots$, with $12988816$ tilings of the $8 \times 8$ board.
