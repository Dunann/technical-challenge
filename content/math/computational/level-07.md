# Computational math, level 7

Project Euler-style problems at roughly the 30–45% Project Euler difficulty rating: a sublinear algorithm, a digit dynamic program over many moduli, or an exact identity for an irrational sequence. Project Euler problems above 100 are given as a link and summary only, without the answer.

=== PROBLEM ===
id: pe-193
type: math
difficulty: 7
category: computational
title: Squarefree Numbers
source: Project Euler 193
url: https://projecteuler.net/problem=193
tags: squarefree numbers, mobius function, sieve
time: 1 hr
--- statement ---
A positive integer $n$ is *squarefree* if no square of a prime divides $n$. So $1, 2, 3, 5, 6, 7, 10, 11$ are squarefree, but $4, 8, 9, 12$ are not.

How many squarefree numbers are there below $2^{50}$?

This is Project Euler problem 193. Project Euler asks that answers to its problems beyond the first hundred not be published, so no answer is given here; submit yours on the linked page to check it.
--- hint ---
Count the complement with inclusion–exclusion over the primes whose squares divide $n$. The Möbius function organizes the signs.
--- hint ---
The number of squarefree $n \le x$ is $\sum_{d \le \sqrt x} \mu(d) \lfloor x/d^2 \rfloor$. How far do you need to sieve $\mu$?
--- solution ---
Approach: a number is squarefree exactly when $\sum_{d^2 \mid n} \mu(d) = 1$ (the sum is $0$ otherwise), so the count of squarefree $n \le x$ is
$$Q(x) = \sum_{d=1}^{\lfloor \sqrt x \rfloor} \mu(d) \left\lfloor \frac{x}{d^2} \right\rfloor.$$
Here $x = 2^{50} - 1$, so $d$ runs up to $2^{25} \approx 3.4 \times 10^7$. Sieve $\mu$ up to $2^{25}$ (a linear sieve or a segmented Eratosthenes sieve), then evaluate the sum. The cost is $O(\sqrt x)$ time and memory, which is a few seconds in compiled code or with NumPy. As a check, $Q(x)/x$ should be very close to $6/\pi^2$, and $Q(10^6) = 607926$.

A faster $O(x^{2/5})$ method groups the terms with equal $\lfloor x/d^2 \rfloor$ and uses values of the Mertens function, but it is not needed at this size.

=== PROBLEM ===
id: pc-harshad-count
type: math
difficulty: 7
category: computational
title: Counting Harshad Numbers Up to $10^{16}$
source: Original
tags: digit dynamic programming, harshad numbers, counting
time: 1 hr
answer: $335270244411437$
accept: 335270244411437
--- statement ---
A *Harshad number* is a positive integer that is divisible by the sum of its decimal digits; for example $18$ is one, since $18$ is divisible by $1 + 8 = 9$, but $19$ is not. There are $33$ Harshad numbers up to $100$, $95428$ up to $10^6$, and $61574510$ up to $10^9$.

How many Harshad numbers are there up to $10^{16}$ (inclusive)?
--- hint ---
The digit sum of a number below $10^{16}$ is at most $9 \cdot 16 = 144$. Fix the digit sum $s$ in advance.
--- hint ---
For a fixed $s$, count the 16-digit strings (leading zeros allowed) with digit sum exactly $s$ whose value is $\equiv 0 \pmod s$. A dynamic program over the digits only needs the digit sum so far and the value so far modulo $s$.
--- hint ---
The state space for one $s$ is about $16 \cdot s \cdot s$, and there are $144$ choices of $s$, so the whole computation is about $10^8$ cheap steps.
--- solution ---
For each $s = 1, \dots, 144$, run a digit dynamic program over the decimal digits of $N$ from the most significant, with state (digit sum so far $\le s$, value so far mod $s$). Prefixes that are already smaller than the prefix of $N$ can take any next digit; the single prefix equal to $N$'s prefix is tracked separately, so the program counts $0 \le n \le N$ for any $N$. At the end, add the count of states with digit sum exactly $s$ and remainder $0$. The number $0$ has digit sum $0$ and is never counted. The total work is $\sum_s 16 \cdot 10 \cdot s(s+1) \approx 1.6 \times 10^8$ steps, much less in practice because many states are empty.

A brute-force loop over all $n \le 10^9$ agrees with the dynamic program for $N = 10^9$, and also for several other $N$ such as $98765432$.

```python
import numpy as np
from numba import njit

@njit
def count_for_sum(digits, s):
    # n in [0, N] with digit sum s and n % s == 0; digits = digits of N
    dp = np.zeros((s + 1, s), np.int64)   # prefixes already below N's prefix
    tight_sum, tight_rem = 0, 0           # the prefix equal to N's prefix
    for pos in range(len(digits)):
        new = np.zeros((s + 1, s), np.int64)
        for a in range(s + 1):
            for r in range(s):
                c = dp[a, r]
                if c:
                    for d in range(min(9, s - a) + 1):
                        new[a + d, (10 * r + d) % s] += c
        for d in range(digits[pos]):      # leave the tight path with a smaller digit
            if tight_sum + d <= s:
                new[tight_sum + d, (10 * tight_rem + d) % s] += 1
        tight_sum += digits[pos]
        tight_rem = (10 * tight_rem + digits[pos]) % s
        dp = new
    return dp[s, 0] + (1 if tight_sum == s and tight_rem == 0 else 0)

def harshad_count(N):
    digits = np.array([int(c) for c in str(N)], np.int64)
    return sum(count_for_sum(digits, s) for s in range(1, 9 * len(digits) + 1))

print(harshad_count(100), harshad_count(10**6))  # 33 95428
print(harshad_count(10**16))                     # 335270244411437
```

The answer is $335270244411437$.

=== PROBLEM ===
id: pc-visible-cube-points
type: math
difficulty: 7
category: computational
title: Lattice Points Visible From a Corner of a Cube
source: Original
tags: mobius function, mertens function, sublinear algorithms, gcd
time: 1 hr
answer: $328830032$
accept: 328830032
--- statement ---
A lattice point $(x, y, z)$ with positive integer coordinates is *visible* from the origin if no other lattice point lies on the segment joining it to the origin, that is, if $\gcd(x, y, z) = 1$. Let $V(N)$ be the number of visible points in the cube $[1, N]^3$. For example $V(1) = 1$, $V(2) = 7$, $V(3) = 25$ and $V(10) = 841$.

Find $V(10^{11}) \bmod (10^9 + 7)$.
--- hint ---
Möbius inversion gives $V(N) = \sum_{d=1}^{N} \mu(d) \lfloor N/d \rfloor^3$. That sum has $10^{11}$ terms, and you cannot sieve $\mu$ that far.
--- hint ---
$\lfloor N/d \rfloor$ takes only about $2\sqrt N$ distinct values. On each block of $d$ with the same value you need $\sum \mu(d)$ over the block, that is, differences of the Mertens function $M(x) = \sum_{n \le x} \mu(n)$.
--- hint ---
Since $\sum_{k=1}^{x} M(\lfloor x/k \rfloor) = 1$, you can compute $M(x)$ at all values $x = \lfloor N/k \rfloor$ recursively. Sieve $M$ directly up to about $N^{2/3}$ and use the recursion only above that.
--- solution ---
Counting points with $d \mid \gcd(x, y, z)$ and inverting gives $V(N) = \sum_{d \ge 1} \mu(d) \lfloor N/d \rfloor^3$. Group the $d$ with equal $q = \lfloor N/d \rfloor$ into blocks $[l, r]$; then
$$V(N) = \sum_{\text{blocks}} \big(M(r) - M(l - 1)\big)\, q^3.$$
All block endpoints are of the form $\lfloor N/k \rfloor$. The identity $\sum_{k=1}^{x} M(\lfloor x/k \rfloor) = 1$ (it is $\sum_{n \le x} \sum_{d \mid n} \mu(d)$) gives
$$M(x) = 1 - \sum_{k=2}^{x} M(\lfloor x/k \rfloor),$$
where the right side is again grouped into $O(\sqrt x)$ blocks. Sieve $\mu$ and $M$ up to $L \approx N^{2/3} \approx 2 \times 10^7$, and compute $M(N/k)$ for $k < N/L$ from the largest $k$ down, since $\lfloor \lfloor N/k \rfloor / j \rfloor = \lfloor N/(kj) \rfloor$ is either below $L$ or already computed. The total cost is $O(N^{2/3})$, about a second with Numba.

Checks: brute force over all triples for $N \le 37$; the direct sum with a sieved $\mu$ for $N = 10^5$, $999983$ and $10^7$; and the Mertens values computed along the way match the known values $M(10^9) = -222$, $M(10^{10}) = -33722$, $M(10^{11}) = -87856$. The exact value $V(10^{11}) = 831907372581823023465031521920149$ is close to $10^{33}/\zeta(3)$, as expected.

```python
import numpy as np
from numba import njit

MOD = 10**9 + 7

@njit
def mertens_small(L):
    mu = np.zeros(L + 1, np.int64)
    mu[1] = 1
    composite = np.zeros(L + 1, np.bool_)
    primes = []
    for i in range(2, L + 1):                 # linear sieve
        if not composite[i]:
            primes.append(i)
            mu[i] = -1
        for p in primes:
            if i * p > L:
                break
            composite[i * p] = True
            if i % p == 0:
                mu[i * p] = 0
                break
            mu[i * p] = -mu[i]
    return np.cumsum(mu)

@njit
def mertens_large(N, L, Ms):
    # big[k] = M(N // k) for every k with N // k > L
    K = N // L
    big = np.zeros(K + 2, np.int64)
    for k in range(K, 0, -1):
        v = N // k
        s, j = 1, 2
        while j <= v:
            q = v // j
            j2 = v // q
            s -= (j2 - j + 1) * (Ms[q] if q <= L else big[k * j])
            j = j2 + 1
        big[k] = s
    return big

def visible(N):
    L = int(N ** (2 / 3))
    Ms = mertens_small(L)
    big = mertens_large(N, L, Ms)
    M = lambda v: int(Ms[v]) if v <= L else int(big[N // v])
    total, d = 0, 1
    while d <= N:
        q = N // d
        r = N // q
        total += (M(r) - M(d - 1)) * q**3
        d = r + 1
    return total

print(visible(10))            # 841
print(visible(10**11) % MOD)  # 328830032
```

The answer is $328830032$.

=== PROBLEM ===
id: pc-wythoff-sum
type: math
difficulty: 7
category: computational
title: Summing the Losing Positions of Wythoff's Game
source: Original
tags: combinatorial game theory, beatty sequences, golden ratio, floor sums
time: 1 hr
answer: $318994366$
accept: 318994366
--- statement ---
In Wythoff's game there are two piles of stones. A move either removes any positive number of stones from one pile, or removes the same positive number of stones from both piles. The player who takes the last stone wins. The losing positions $(a, b)$ with $1 \le a < b$, for the player about to move, begin
$$(1, 2),\ (3, 5),\ (4, 7),\ (6, 10),\ (8, 13),\ (9, 15),\ \dots$$

Let $S(N)$ be the sum of $a + b$ over all losing positions $(a, b)$ with $1 \le a < b \le N$. For example $S(13) = 3 + 8 + 11 + 16 + 21 = 59$ and $S(100) = 3101$.

Find $S(10^{18}) \bmod (10^9 + 7)$.
--- hint ---
The $k$-th losing position is $(\lfloor k\varphi \rfloor, \lfloor k\varphi^2 \rfloor)$ with $\varphi = \frac{1 + \sqrt 5}{2}$, and $\lfloor k\varphi^2 \rfloor = \lfloor k\varphi \rfloor + k$. So you need $\sum_{k \le K} \lfloor k\varphi \rfloor$ for $K \approx 3.8 \times 10^{17}$.
--- hint ---
Floating point is useless at this size. Compute $\lfloor k\varphi \rfloor = \lfloor (k + \lfloor \sqrt{5k^2} \rfloor)/2 \rfloor$ with integer square roots.
--- hint ---
The sequences $\lfloor k\varphi \rfloor$ and $\lfloor k\varphi^2 \rfloor$ partition the positive integers (Beatty's theorem). Use this to write $\sum_{k \le n} \lfloor k\varphi \rfloor$ in terms of the same sum at a smaller argument, about $n/\varphi$.
--- solution ---
Let $B(n) = \sum_{k=1}^{n} \lfloor k\varphi \rfloor$ and $X = \lfloor n\varphi \rfloor$. By Beatty's theorem, the numbers $1, \dots, X$ are exactly the values $\lfloor k\varphi \rfloor$ for $k \le n$ together with the values $\lfloor j\varphi^2 \rfloor = \lfloor j\varphi \rfloor + j$ that are at most $X$; these are the $j \le m$ with $m = \lfloor (X + 1)/\varphi^2 \rfloor$. Hence
$$B(n) = \frac{X(X+1)}{2} - B(m) - \frac{m(m+1)}{2},$$
and $m \approx n/\varphi$, so the recursion has $O(\log n)$ levels. Everything is exact with integer square roots: $\lfloor x\varphi \rfloor = \lfloor (x + \lfloor\sqrt{5x^2}\rfloor)/2 \rfloor$ and $\lfloor x/\varphi^2 \rfloor = \lfloor (3x - \lfloor \sqrt{5x^2} \rfloor - 1)/2 \rfloor$, both valid because $\sqrt{5x^2}$ is irrational for $x \ge 1$.

The $k$-th losing position has $b_k = \lfloor k\varphi \rfloor + k$, which increases with $k$; find the largest $K$ with $b_K \le N$ by binary search ($K = 381966011250105152$ for $N = 10^{18}$). Then
$$S(N) = \sum_{k=1}^{K} \big(2\lfloor k\varphi \rfloor + k\big) = 2B(K) + \frac{K(K+1)}{2}.$$

Checks: a direct game search for $N \le 60$ and the greedy construction of losing positions ($a_k$ is the smallest unused number, $b_k = a_k + k$) for $N \le 1234567$ agree with the formula. Independently, replacing $\varphi$ by a Fibonacci ratio $F_{t+1}/F_t$ with $F_t > 10^4 K^2$ (so that $\lfloor kF_{t+1}/F_t \rfloor = \lfloor k\varphi \rfloor$ for all $k \le K$) and using the standard rational floor-sum algorithm gives the same exact value of $S(10^{18})$.

```python
from math import isqrt

MOD = 10**9 + 7

def floor_phi(x):          # floor(x * phi)
    return (x + isqrt(5 * x * x)) // 2

def floor_div_phi2(x):     # floor(x / phi^2), x >= 1
    return (3 * x - isqrt(5 * x * x) - 1) // 2

def beatty_sum(n):         # sum of floor(k * phi) for k = 1..n
    if n == 0:
        return 0
    X = floor_phi(n)
    m = floor_div_phi2(X + 1)
    return X * (X + 1) // 2 - beatty_sum(m) - m * (m + 1) // 2

def S(N):
    lo, hi = 0, N          # largest K with floor(K phi) + K <= N
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if floor_phi(mid) + mid <= N:
            lo = mid
        else:
            hi = mid - 1
    K = lo
    return 2 * beatty_sum(K) + K * (K + 1) // 2

print(S(13), S(100))       # 59 3101
print(S(10**18) % MOD)     # 318994366
```

The answer is $318994366$.
