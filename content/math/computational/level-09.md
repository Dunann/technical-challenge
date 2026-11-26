# Computational math, level 9

Project Euler-style problems at roughly the 60–80% Project Euler difficulty rating: several sublinear techniques must be combined and implemented carefully, often with exact 64-bit or modular arithmetic. Project Euler problems above 100 are given as a link and summary only, without the answer.

=== PROBLEM ===
id: pe-448
type: math
difficulty: 9
category: computational
title: Average Least Common Multiple
source: Project Euler 448
url: https://projecteuler.net/problem=448
tags: lcm, euler totient, dirichlet convolution, sublinear algorithms
time: 3 hr
--- statement ---
Let $A(n)$ be the average of $\operatorname{lcm}(n, i)$ over $1 \le i \le n$. For example
$$A(2) = \frac{2 + 2}{2} = 2, \qquad A(10) = \frac{10 + 10 + 30 + 20 + 10 + 30 + 70 + 40 + 90 + 10}{10} = 32.$$
Let $S(n) = \sum_{k=1}^{n} A(k)$. You are given $S(100) = 122726$.

Find $S(99999999019) \bmod 999999017$.

This is Project Euler problem 448. Project Euler asks that answers to its problems beyond the first hundred not be published, so no answer is given here; submit yours on the linked page to check it.
--- hint ---
Write $\operatorname{lcm}(n, i) = ni/\gcd(n, i)$ and group the $i$ by $d = n/\gcd(n, i)$. The numbers $i/\gcd(n,i)$ with $n/\gcd(n,i) = d$ are the integers in $[1, d]$ coprime to $d$.
--- hint ---
The sum of the integers in $[1, d]$ coprime to $d$ is $d\varphi(d)/2$ for $d > 1$. This gives $A(n) = \frac{1}{2}\big(1 + \sum_{d \mid n} d\,\varphi(d)\big)$.
--- hint ---
So you need $\sum_{m \le N} \Phi_1(\lfloor N/m \rfloor)$ with $\Phi_1(x) = \sum_{d \le x} d\varphi(d)$. Find a Dirichlet convolution that turns $d\varphi(d)$ into something with an easy prefix sum.
--- solution ---
Approach: from the hints, $A(n) = \frac{1}{2}\big(1 + \sum_{d \mid n} d\varphi(d)\big)$, so
$$S(N) = \frac{1}{2}\Big(N + \sum_{m=1}^{N} \Phi_1\big(\lfloor N/m \rfloor\big)\Big).$$
Since $\sum_{d \mid n} d\varphi(d) \cdot \frac{n}{d} = n \sum_{d \mid n} \varphi(d) = n^2$, the functions satisfy $(\mathrm{id} \cdot \varphi) * \mathrm{id} = \mathrm{id}^2$, so
$$\sum_{j=1}^{x} j\, \Phi_1\big(\lfloor x/j \rfloor\big) = \frac{x(x+1)(2x+1)}{6}.$$
Sieve $d\varphi(d)$ up to about $N^{2/3}$, use this identity (grouped by blocks of equal $\lfloor x/j \rfloor$) to get $\Phi_1$ at every $\lfloor N/k \rfloor$ above the sieve limit, then evaluate the outer sum in $O(\sqrt N)$ blocks. All arithmetic is modulo the prime $999999017$, with divisions by $2$ and $6$ done by modular inverses. The total cost is $O(N^{2/3})$. Check the program against $S(100) = 122726$.

=== PROBLEM ===
id: pc-lattice-triangles
type: math
difficulty: 9
category: computational
title: Triangles With Vertices in a Huge Grid
source: Original
tags: lattice points, collinearity, gcd, euler totient, sublinear algorithms, modular arithmetic
time: 3 hr
answer: $330720864$
accept: 330720864
--- statement ---
Let $T(N)$ be the number of triangles with positive area whose three vertices are distinct points of the grid $\{0, 1, \dots, N\}^2$. For example $T(1) = 4$, $T(2) = 76$, $T(3) = 516$, $T(10) = 280988$ and $T(100) = 176748480276$.

Find $T(10^{11}) \bmod (10^9 + 7)$.
--- hint ---
Count all triples of grid points and subtract the collinear ones. A collinear triple is determined by its two outer points and one lattice point strictly between them.
--- hint ---
The segment between two lattice points whose difference is $(a, b)$ contains $\gcd(a, b) - 1$ lattice points in its interior. So the collinear triples involve $\sum_{a, b \ge 1} (\gcd(a,b) - 1)(N + 1 - a)(N + 1 - b)$, plus easy horizontal and vertical terms.
--- hint ---
Use $\gcd(a, b) = \sum_{d \mid a,\, d \mid b} \varphi(d)$. The resulting sum over $d$ needs prefix sums of $\varphi(d)$, $d\varphi(d)$ and $d^2\varphi(d)$ at every $\lfloor N/k \rfloor$; each has a Dirichlet convolution identity with an easy right side.
--- solution ---
Let $M = N + 1$ and $P = M^2$. A collinear triple is counted once by its pair of outer points, and the pair with difference $(a, b)$ has $\gcd(|a|, |b|) - 1$ interior lattice points. Pairs along rows and columns give $2M\binom{M}{3}$ collinear triples. Pairs with both $a, b \ne 0$ come in two mirror classes ($b > 0$ and $b < 0$), and a difference $(a, b)$ with $a, b \ge 1$ can be placed in $(M - a)(M - b)$ ways. Hence
$$T(N) = \binom{P}{3} - 2M\binom{M}{3} - 2\sum_{a=1}^{N}\sum_{b=1}^{N} \big(\gcd(a,b) - 1\big)(M - a)(M - b).$$
The part with $-1$ is $\big(N(N+1)/2\big)^2$. For the gcd part, $\gcd(a,b) = \sum_{d \mid a, d \mid b}\varphi(d)$ gives
$$\sum_{a,b} \gcd(a,b)(M-a)(M-b) = \sum_{d=1}^{N} \varphi(d)\, s_d^2, \qquad s_d = \sum_{k=1}^{q}(M - kd) = qM - d\,\frac{q(q+1)}{2}, \quad q = \lfloor N/d \rfloor.$$
Expanding $s_d^2 = q^2M^2 - 2qM\,t\,d + t^2 d^2$ with $t = q(q+1)/2$, each block of $d$ with equal $q$ needs block sums of $\varphi(d)$, $d\varphi(d)$ and $d^2\varphi(d)$.

For $\Phi_k(x) = \sum_{d \le x} d^k \varphi(d)$, the identity $\sum_{d \mid n} d^k \varphi(d) (n/d)^k = n^{k+1}$ gives
$$\sum_{j=1}^{x} j^k\, \Phi_k\big(\lfloor x/j \rfloor\big) = \sum_{m=1}^{x} m^{k+1}.$$
Sieve $\varphi$ up to $L \approx N^{2/3} \approx 2 \times 10^7$, compute $\Phi_0, \Phi_1, \Phi_2$ at the values $\lfloor N/k \rfloor > L$ from the largest $k$ down with this recursion, then evaluate the block sum. Everything is computed modulo $10^9 + 7$ (divisions by $2$ and $6$ by inverses). The cost is $O(N^{2/3})$, a few seconds with Numba.

Checks: brute force over all triples for $N \le 8$ (the values $0, 4, 76, 516, 2148, 6768, \dots$ are OEIS A045996); the $O(N^2)$ gcd formula for $N \le 300$; an $O(N)$ evaluation of $\sum_d \varphi(d) s_d^2$ with a sieved $\varphi$ for $N$ up to $10^8$ agrees with the sublinear code; and the sublinear code gives the same value of $T(10^{11})$ with sieve limits $2.2 \times 10^7$ and $5 \times 10^7$.

```python
import numpy as np
from numba import njit

MOD = 10**9 + 7
INV2 = pow(2, MOD - 2, MOD)
INV6 = pow(6, MOD - 2, MOD)

@njit
def power_sum(k, x):                  # sum_{m=1}^{x} m^k mod p, k = 0..3
    a, b = x % MOD, (x + 1) % MOD
    t = a * b % MOD * INV2 % MOD
    if k == 0:
        return a
    if k == 1:
        return t
    if k == 2:
        return a * b % MOD * ((2 * x + 1) % MOD) % MOD * INV6 % MOD
    return t * t % MOD

@njit
def sieve_prefix(L):                  # P[k, x] = sum_{d <= x} d^k phi(d) mod p
    phi = np.arange(L + 1, dtype=np.int64)
    for p in range(2, L + 1):
        if phi[p] == p:
            for j in range(p, L + 1, p):
                phi[j] -= phi[j] // p
    P = np.zeros((3, L + 1), np.int64)
    for d in range(1, L + 1):
        f, dm = phi[d] % MOD, d % MOD
        P[0, d] = (P[0, d - 1] + f) % MOD
        P[1, d] = (P[1, d - 1] + f * dm) % MOD
        P[2, d] = (P[2, d - 1] + f * dm % MOD * dm) % MOD
    return P

@njit
def large_prefix(N, L, P):            # B[k, j] = Phi_k(N // j) for N // j > L
    J = N // L
    B = np.zeros((3, J + 2), np.int64)
    for j0 in range(J, 0, -1):
        v = N // j0
        for k in range(3):
            s = power_sum(k + 1, v)
            j = 2
            while j <= v:
                q = v // j
                j2 = v // q
                w = (power_sum(k, j2) - power_sum(k, j - 1)) % MOD
                s = (s - w * (P[k, q] if q <= L else B[k, j0 * j])) % MOD
                j = j2 + 1
            B[k, j0] = s
    return B

@njit
def gcd_part(N, L, P, B):             # sum_d phi(d) s_d^2 mod p
    M = (N + 1) % MOD
    G, l = 0, 1
    prev = np.zeros(3, np.int64)
    cur = np.zeros(3, np.int64)
    while l <= N:
        q = N // l
        r = N // q
        for k in range(3):
            cur[k] = P[k, r] if r <= L else B[k, N // r]
        qm = q % MOD
        t = qm * ((q + 1) % MOD) % MOD * INV2 % MOD
        c0 = qm * qm % MOD * M % MOD * M % MOD
        c1 = 2 * qm % MOD * M % MOD * t % MOD
        c2 = t * t % MOD
        G = (G + c0 * ((cur[0] - prev[0]) % MOD)
               - c1 * ((cur[1] - prev[1]) % MOD)
               + c2 * ((cur[2] - prev[2]) % MOD)) % MOD
        prev[:] = cur
        l = r + 1
    return G

def triangles(N):
    L = min(N, max(10, int(N ** (2 / 3))))
    P = sieve_prefix(L)
    G = gcd_part(N, L, P, large_prefix(N, L, P))
    M = (N + 1) % MOD
    choose3 = lambda x: x * (x - 1) % MOD * (x - 2) % MOD * INV6 % MOD
    pairs = (N % MOD) * M % MOD * INV2 % MOD
    collinear = (2 * (G - pairs * pairs) + 2 * M * choose3(M)) % MOD
    return (choose3(M * M % MOD) - collinear) % MOD

print(triangles(2), triangles(10))  # 76 280988
print(triangles(10**11))            # 330720864
```

The answer is $330720864$.

=== PROBLEM ===
id: pc-sum-two-squares-count
type: math
difficulty: 9
category: computational
title: How Many Numbers Up to $10^{13}$ Are Sums of Two Squares
source: Original
tags: sums of two squares, prime counting, dirichlet characters, min-25 sieve, multiplicative functions
time: 3 hr
answer: $1426306930865$
accept: 1426306930865
--- statement ---
Let $B(N)$ be the number of integers $1 \le n \le N$ that can be written as $n = a^2 + b^2$ with integers $a, b \ge 0$. For example, the numbers up to $10$ of this form are $1, 2, 4, 5, 8, 9, 10$, so $B(10) = 7$. Also $B(100) = 43$, $B(10^6) = 216341$ and $B(10^9) = 173229058$.

Find $B(10^{13})$.
--- hint ---
By Fermat's two squares theorem, $n$ is a sum of two squares exactly when every prime $p \equiv 3 \pmod 4$ divides $n$ to an even power. So $B(N)$ is the summatory function of a multiplicative indicator $b(n)$.
--- hint ---
Marking all $a^2 + b^2 \le 10^{13}$ means about $4 \times 10^{12}$ operations. Sublinear methods for summing a multiplicative function need its values on primes summed up to every $\lfloor N/k \rfloor$, so you need $\pi(v; 4, 1)$ at all those $v$.
--- hint ---
Run the Lucy_Hedgehog prime-counting recursion twice at once: for the constant function $1$ and for the character $\chi_4(n)$ ($0$ for even $n$, $\pm 1$ for $n \equiv \pm 1 \pmod 4$). Since $\chi_4$ is completely multiplicative, the same update rule works with a factor $\chi_4(p)$. Then finish with a min_25-style recursion over smallest prime factors.
--- solution ---
**Prime sums.** Let $V = \{\lfloor N/k \rfloor\}$. Lucy's recursion computes $\pi(v)$ for all $v \in V$ starting from $v - 1$ and applying, for each prime $p \le \sqrt N$ and each $v \ge p^2$, the update $g(v) \mathrel{-}= f(p)\big(g(\lfloor v/p \rfloor) - g(p - 1)\big)$. With $f = \chi_4$ and the starting values $\sum_{2 \le n \le v} \chi_4(n)$, the same recursion yields $\sum_{p \le v} \chi_4(p) = \pi(v;4,1) - \pi(v;4,3)$. Hence $\pi(v; 4, 1) = \frac{1}{2}\big(\pi(v) - 1 + \sum_{p \le v}\chi_4(p)\big)$.

**Multiplicative sum.** The function $b$ has $b(2^e) = 1$, $b(p^e) = 1$ for $p \equiv 1 \pmod 4$, and $b(p^e) = [e \text{ even}]$ for $p \equiv 3 \pmod 4$. Let $S(x, j)$ be the sum of $b(n)$ over $2 \le n \le x$ whose smallest prime factor is at least $p_j$. Then
$$S(x, j) = \sum_{p_j \le p \le x} b(p) + \sum_{\substack{i \ge j \\ p_i^2 \le x}} \sum_{\substack{e \ge 1 \\ p_i^{e+1} \le x}} \Big( b(p_i^e)\, S\big(\lfloor x/p_i^e \rfloor, i + 1\big) + b(p_i^{e+1}) \Big),$$
where the prime part is $[x \ge 2] + \pi(x;4,1)$ minus the same count below $p_j$. Finally $B(N) = 1 + S(N, 1)$. Both phases cost roughly $O(N^{3/4}/\log N)$; with Numba, $N = 10^{13}$ takes about half a minute.

**Watch the overflow.** In the inner loop, test $p^e \le \lfloor x/p \rfloor$, not $p^{e+1} \le x$: for $p$ near $\sqrt{10^{13}}$, $p^3$ exceeds $2^{63}$, and the wrapped product silently corrupts the count.

Checks: a direct marking of all $a^2 + b^2$ agrees with the sieve for ten values of $N$ up to $10^8$ and for $N = 10^9$, and a parallel segmented marking gives $B(10^{11}) = 15570512744$, equal to the sieve. The Lucy tables give the known values $\pi(10^{12}) = 37607912018$ and $\pi(10^{13}) = 346065536839$. Independently, $B(N) = \sum_{m} C(\lfloor N/m^2 \rfloor)$, where $m$ runs over the integers built only from primes $\equiv 3 \pmod 4$ and $C(x)$ counts the $n \le x$ with no prime factor $\equiv 3 \pmod 4$ (a different multiplicative function, summed with the same tables); this gives the same $B(10^{13})$.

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
def lucy(N):
    r = isqrt_int(N)
    w = np.zeros(2 * r + 3, np.int64)            # distinct values N // k, decreasing
    id_small = np.zeros(r + 2, np.int64)
    id_large = np.zeros(r + 2, np.int64)
    m, k = 0, 1
    while k <= N:
        v = N // k
        w[m] = v
        if v <= r:
            id_small[v] = m
        else:
            id_large[N // v] = m
        m += 1
        k = N // v + 1
    w = w[:m]
    g0 = w - 1                                   # counts of 2..v
    g1 = np.zeros(m, np.int64)                   # sums of chi_4 over 2..v
    for i in range(m):
        g1[i] = (1 if w[i] % 4 == 1 or w[i] % 4 == 2 else 0) - 1
    is_prime = np.ones(r + 1, np.bool_)
    is_prime[:2] = False
    for i in range(2, isqrt_int(r) + 1):
        if is_prime[i]:
            is_prime[i * i::i] = False
    primes = np.nonzero(is_prime)[0]
    for p in primes:
        chi = 0 if p == 2 else (1 if p % 4 == 1 else -1)
        c0, c1 = g0[id_small[p - 1]], g1[id_small[p - 1]]
        for i in range(m):
            if w[i] < p * p:
                break
            u = w[i] // p
            j = id_small[u] if u <= r else id_large[N // u]
            g0[i] -= g0[j] - c0
            g1[i] -= chi * (g1[j] - c1)
    return w, id_small, id_large, g0, g1, primes, r

@njit
def good_primes_upto(i, w, g0, g1):              # number of primes p <= w[i] with p = 2 or p = 1 mod 4
    if w[i] < 2:
        return 0
    return 1 + (g0[i] - 1 + g1[i]) // 2

@njit
def S(x, j, N, w, id_small, id_large, g0, g1, primes, r, before):
    if j < primes.shape[0] and primes[j] > x:
        return 0
    i = id_small[x] if x <= r else id_large[N // x]
    res = max(0, good_primes_upto(i, w, g0, g1) - before[j])
    t = j
    while t < primes.shape[0] and primes[t] * primes[t] <= x:
        p = primes[t]
        pe, e = p, 1
        while pe <= x // p:                      # p^(e+1) <= x without overflow
            if p == 2 or p % 4 == 1 or e % 2 == 0:
                res += S(x // pe, t + 1, N, w, id_small, id_large, g0, g1, primes, r, before)
            if p == 2 or p % 4 == 1 or (e + 1) % 2 == 0:
                res += 1                         # the number p^(e+1) itself
            pe *= p
            e += 1
        t += 1
    return res

def B(N):
    if N < 2:
        return N
    w, id_small, id_large, g0, g1, primes, r = lucy(N)
    before = np.zeros(len(primes) + 1, np.int64)  # good primes below primes[j]
    for j, p in enumerate(primes):
        before[j + 1] = before[j] + (1 if p == 2 or p % 4 == 1 else 0)
    return 1 + S(N, 0, N, w, id_small, id_large, g0, g1, primes, r, before)

print(B(10), B(100), B(10**6))  # 7 43 216341
print(B(10**13))                # 1426306930865
```

The answer is $1426306930865$.
