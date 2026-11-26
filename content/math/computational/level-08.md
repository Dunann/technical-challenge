# Computational math, level 8

Project Euler-style problems at roughly the 45–65% Project Euler difficulty rating: two or more ideas must be combined (a Dirichlet convolution identity and a sublinear sum, a combinatorial identity and fast power series, a spectral formula and a resultant). Project Euler problems above 100 are given as a link and summary only, without the answer.

=== PROBLEM ===
id: pe-625
type: math
difficulty: 8
category: computational
title: GCD Sum
source: Project Euler 625
url: https://projecteuler.net/problem=625
tags: gcd, euler totient, dirichlet convolution, sublinear algorithms
time: 1.5 hr
--- statement ---
Let
$$G(N) = \sum_{j=1}^{N} \sum_{i=1}^{j} \gcd(i, j).$$
You are given $G(10) = 122$.

Find $G(10^{11})$ modulo $998244353$.

This is Project Euler problem 625. Project Euler asks that answers to its problems beyond the first hundred not be published, so no answer is given here; submit yours on the linked page to check it.
--- hint ---
Group the inner sum by $d = \gcd(i, j)$: for fixed $j$, the number of $i \le j$ with $\gcd(i, j) = d$ is $\varphi(j/d)$.
--- hint ---
This turns $G(N)$ into $\sum_{dm \le N} d\, \varphi(m)$. Sum over $m$ first and group by $\lfloor N/m \rfloor$; you need $\Phi(x) = \sum_{k \le x} \varphi(k)$ at every $x = \lfloor N/k \rfloor$.
--- hint ---
Use $\sum_{k=1}^{x} \Phi(\lfloor x/k \rfloor) = \frac{x(x+1)}{2}$, which follows from $\sum_{d \mid n} \varphi(d) = n$.
--- solution ---
Approach: $\sum_{i \le j} \gcd(i, j) = \sum_{d \mid j} d\, \varphi(j/d)$, so
$$G(N) = \sum_{m=1}^{N} \varphi(m)\, T\big(\lfloor N/m \rfloor\big), \qquad T(x) = \frac{x(x+1)}{2}.$$
Split $m$ into $O(\sqrt N)$ blocks with the same $\lfloor N/m \rfloor$; each block needs a difference of $\Phi$. Compute $\Phi$ at all $\lfloor N/k \rfloor$ with the recursion $\Phi(x) = \frac{x(x+1)}{2} - \sum_{k=2}^{x} \Phi(\lfloor x/k \rfloor)$, itself grouped into blocks, after sieving $\varphi$ up to about $N^{2/3} \approx 2 \times 10^7$. The total cost is $O(N^{2/3})$. Work modulo $998244353$ throughout (the division by $2$ in $T$ becomes multiplication by the inverse of $2$). Check the program against $G(10) = 122$ and against a direct $O(N)$ sieve for $N$ around $10^7$.

=== PROBLEM ===
id: pc-divisors-of-squares
type: math
difficulty: 8
category: computational
title: Summing the Number of Divisors of $n^2$
source: Original
tags: divisor function, dirichlet convolution, squarefree numbers, hyperbola method
time: 1.5 hr
answer: $3065376975230230$
accept: 3065376975230230
--- statement ---
Let $d(m)$ be the number of positive divisors of $m$, and let
$$S(N) = \sum_{n=1}^{N} d(n^2).$$
For example $d(1) + d(4) + d(9) + d(16) = 1 + 3 + 3 + 5$, and $S(10) = 48$, $S(100) = 1194$, $S(10^8) = 12422233000$.

Find $S(10^{13})$.
--- hint ---
If $n = \prod p^{e}$ then $d(n^2) = \prod (2e + 1)$. Write the multiplicative function $n \mapsto d(n^2)$ as a Dirichlet convolution of simpler functions.
--- hint ---
Check on prime powers that $d(n^2) = \sum_{k \mid n} \mu^2(k)\, d(n/k)$, that is, $d(n^2) = (\mu^2 * d)(n)$.
--- hint ---
Then $S(N) = \sum_{k \le N} \mu^2(k)\, D(\lfloor N/k \rfloor)$ with $D(x) = \sum_{m \le x} d(m)$. Group $k$ by the value of $\lfloor N/k \rfloor$; on each block you need the number of squarefree integers in a range, $Q(y) = \sum_{d \le \sqrt y} \mu(d) \lfloor y/d^2 \rfloor$.
--- solution ---
On a prime power, $(\mu^2 * d)(p^e) = d(p^e) + d(p^{e-1}) = (e + 1) + e = 2e + 1 = d(p^{2e})$, and both sides are multiplicative, so $d(n^2) = \sum_{k \mid n} \mu^2(k)\, d(n/k)$. Summing over $n \le N$,
$$S(N) = \sum_{k \le N} \mu^2(k)\, D\big(\lfloor N/k \rfloor\big).$$
The values $v = \lfloor N/k \rfloor$ take about $2\sqrt N \approx 6.3 \times 10^6$ distinct values. For each block $[k_1, k_2]$ with the same $v$, the weight is $Q(k_2) - Q(k_1 - 1)$, where $Q$ counts squarefree numbers, and
$$D(v) = 2\sum_{i \le \sqrt v} \lfloor v/i \rfloor - \lfloor \sqrt v \rfloor^2, \qquad Q(y) = \sum_{d \le \sqrt y} \mu(d) \left\lfloor \frac{y}{d^2} \right\rfloor.$$
Both cost $O(\sqrt{\cdot})$, so the total is $O(N^{3/4})$, about $40$ seconds with Numba for $N = 10^{13}$ (sieve $\mu$ up to $\sqrt N$).

A faster $O(N^{2/3})$ variant writes $S(N) = \sum_{a \le N} F(\lfloor N/a \rfloor)$ with $F(x) = \sum_{m \le x} 2^{\omega(m)}$, applies the hyperbola method twice, and sieves $2^{\omega}$ and $\mu^2$ up to $10^8$. Both methods give the same value for $N = 10^{10}, 10^{11}, 10^{12}, 10^{13}$, and both agree with a direct factorization sieve for $N = 10^7$ and $10^8$.

```python
import numpy as np
from math import isqrt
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
def mobius(n):
    mu = np.ones(n + 1, np.int64)
    mu[0] = 0
    is_prime = np.ones(n + 1, np.bool_)
    for p in range(2, n + 1):
        if is_prime[p]:
            for j in range(2 * p, n + 1, p):
                is_prime[j] = False
            for j in range(p, n + 1, p):
                mu[j] = -mu[j]
            for j in range(p * p, n + 1, p * p):
                mu[j] = 0
    return mu

@njit
def squarefree_count(y, mu):          # Q(y) = sum_d mu(d) floor(y / d^2)
    s = 0
    for d in range(1, isqrt_int(y) + 1):
        if mu[d] != 0:
            s += mu[d] * (y // (d * d))
    return s

@njit
def divisor_summatory(v):             # D(v) = sum_{n <= v} d(n)
    w = isqrt_int(v)
    s = 0
    for i in range(1, w + 1):
        s += v // i
    return 2 * s - w * w

@njit
def sum_d_of_squares(N, mu):          # sum_k mu^2(k) D(N // k), grouped by N // k
    total, prev_q, k = 0, 0, 1
    while k <= N:
        v = N // k
        k2 = N // v
        q = squarefree_count(k2, mu)
        total += (q - prev_q) * divisor_summatory(v)
        prev_q = q
        k = k2 + 1
    return total

N = 10**13
mu = mobius(isqrt(N) + 1)
print(sum_d_of_squares(10, mu), sum_d_of_squares(100, mu))  # 48 1194
print(sum_d_of_squares(N, mu))                              # 3065376975230230
```

The answer is $3065376975230230$.

=== PROBLEM ===
id: pc-connected-eulerian
type: math
difficulty: 8
category: computational
title: Connected Labeled Graphs With All Degrees Even
source: Original
tags: graph enumeration, exponential generating functions, power series, ntt, modular arithmetic
time: 2 hr
answer: $343857120$
accept: 343857120
--- statement ---
Let $c(n)$ be the number of simple graphs on the labeled vertex set $\{1, 2, \dots, n\}$ that are connected and in which every vertex has even degree. For example $c(3) = 1$ (the triangle), $c(4) = 3$ (the three $4$-cycles), and
$$c(1), c(2), \dots, c(8) = 1, 0, 1, 3, 38, 720, 26614, 1858122.$$

Find $c(10^6) \bmod 998244353$.
--- hint ---
First count all even-degree graphs on $n$ labeled vertices, connected or not. Think of the graph on vertices $1, \dots, n-1$ as arbitrary; how many ways are there to attach vertex $n$?
--- hint ---
Labeled structures that split into connected components are related by the exponential formula: if $E(x) = \sum_n e(n) x^n/n!$ counts all even graphs, then $\log E(x) = \sum_n c(n) x^n/n!$.
--- hint ---
The quadratic recurrence $e(n) = \sum_{k=1}^{n} \binom{n-1}{k-1} c(k)\, e(n-k)$ needs $5 \times 10^{11}$ steps for $n = 10^6$. Compute the power series logarithm in $O(n \log n)$ with the number theoretic transform; $998244353 = 119 \cdot 2^{23} + 1$ is chosen for this.
--- solution ---
**Counting even graphs.** Choose any graph $H$ on vertices $1, \dots, n-1$. Exactly one way of joining vertex $n$ makes every degree even: join $n$ to the vertices of odd degree in $H$. The degree of $n$ is then the number of odd-degree vertices of $H$, which is even. So $e(n) = 2^{\binom{n-1}{2}}$ for $n \ge 1$, and $e(0) = 1$.

**Exponential formula.** An even graph is a disjoint union of connected even graphs on a set partition of the vertices, so $E(x) = \exp\big(C(x)\big)$ with $C(x) = \sum c(n) x^n/n!$, hence $C = \log E$.

**Fast logarithm.** $\log E = \int E'/E$. Compute $1/E \bmod x^{n+1}$ by Newton's iteration $B \leftarrow B(2 - EB)$, doubling the precision each step, with NTT multiplication modulo $998244353$. Multiply by $E'$, integrate, and multiply coefficient $n$ by $n!$. The cost is $O(n \log n)$; with Numba it takes a few seconds for $n = 10^6$.

Checks: brute-force enumeration of all graphs for $n \le 6$; exact big-integer values from the quadratic recurrence for $n \le 12$; the quadratic recurrence modulo $998244353$ agrees with the NTT logarithm for every $n \le 5000$. Independently, solving the recurrence $c(n)/(n-1)! = e(n)/(n-1)! - \sum_{k<n} \frac{c(k)}{(k-1)!} \cdot \frac{e(n-k)}{(n-k)!}$ with divide-and-conquer (online) convolution, which does not use series inversion, gives the same $c(10^6)$.

```python
import numpy as np
from numba import njit

MOD = 998244353                       # = 119 * 2^23 + 1, primitive root 3

@njit
def power(a, e):
    r, a = 1, a % MOD
    while e:
        if e & 1:
            r = r * a % MOD
        a = a * a % MOD
        e >>= 1
    return r

@njit
def ntt(a, invert):
    n = a.shape[0]
    j = 0
    for i in range(1, n):             # bit-reversal permutation
        bit = n >> 1
        while j & bit:
            j ^= bit
            bit >>= 1
        j ^= bit
        if i < j:
            a[i], a[j] = a[j], a[i]
    length = 2
    while length <= n:
        w = power(3, (MOD - 1) // length)
        if invert:
            w = power(w, MOD - 2)
        half = length // 2
        ws = np.ones(half, np.int64)
        for k in range(1, half):
            ws[k] = ws[k - 1] * w % MOD
        for i in range(0, n, length):
            for k in range(half):
                u, v = a[i + k], a[i + k + half] * ws[k] % MOD
                a[i + k] = (u + v) % MOD
                a[i + k + half] = (u - v) % MOD
        length <<= 1
    if invert:
        n_inv = power(n, MOD - 2)
        for i in range(n):
            a[i] = a[i] * n_inv % MOD

@njit
def multiply(a, b, limit):            # first `limit` coefficients of a * b
    size = 1
    while size < a.shape[0] + b.shape[0] - 1:
        size <<= 1
    fa = np.zeros(size, np.int64)
    fb = np.zeros(size, np.int64)
    fa[:a.shape[0]] = a
    fb[:b.shape[0]] = b
    ntt(fa, False)
    ntt(fb, False)
    for i in range(size):
        fa[i] = fa[i] * fb[i] % MOD
    ntt(fa, True)
    out = np.zeros(limit, np.int64)
    m = min(limit, size)
    out[:m] = fa[:m]
    return out

@njit
def inverse(a, n):                    # 1 / a mod x^n by Newton's iteration
    b = np.zeros(1, np.int64)
    b[0] = power(a[0], MOD - 2)
    k = 1
    while k < n:
        k = min(2 * k, n)
        t = multiply(a[:k], b, k)
        for i in range(k):
            t[i] = (-t[i]) % MOD
        t[0] = (t[0] + 2) % MOD       # 2 - a b
        b = multiply(b, t, k)
    return b

@njit
def log_series(a, n):                 # log a mod x^n, with a[0] = 1
    da = np.zeros(n, np.int64)
    for i in range(1, n):
        da[i - 1] = a[i] * i % MOD
    q = multiply(da, inverse(a, n), n)
    out = np.zeros(n, np.int64)
    for i in range(1, n):
        out[i] = q[i - 1] * power(i, MOD - 2) % MOD
    return out

def connected_eulerian(n):
    fact = [1] * (n + 1)
    for i in range(1, n + 1):
        fact[i] = fact[i - 1] * i % MOD
    inv_fact = [1] * (n + 1)
    inv_fact[n] = pow(fact[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        inv_fact[i - 1] = inv_fact[i] * i % MOD
    # EGF of all even graphs: sum_m 2^C(m-1, 2) x^m / m!
    g = np.zeros(n + 1, np.int64)
    g[0] = 1
    for m in range(1, n + 1):
        g[m] = pow(2, (m - 1) * (m - 2) // 2 % (MOD - 1), MOD) * inv_fact[m] % MOD
    c = log_series(g, n + 1)
    return [int(c[m]) * fact[m] % MOD for m in range(n + 1)]

print(connected_eulerian(8)[1:])          # [1, 0, 1, 3, 38, 720, 26614, 1858122]
print(connected_eulerian(10**6)[10**6])   # 343857120
```

The answer is $343857120$.

=== PROBLEM ===
id: pc-grid-spanning-trees
type: math
difficulty: 8
category: computational
title: Spanning Trees of a $2000 \times 2000$ Grid
source: Original
tags: spanning trees, matrix-tree theorem, chebyshev polynomials, resultants, modular arithmetic
time: 2 hr
answer: $833211629$
accept: 833211629
--- statement ---
Let $G_n$ be the $n \times n$ grid graph: its vertices are the $n^2$ points $(i, j)$ with $1 \le i, j \le n$, and two points are adjacent when they differ by $1$ in exactly one coordinate. Let $\tau(n)$ be the number of spanning trees of $G_n$. Then
$$\tau(1), \tau(2), \dots, \tau(6) = 1, 4, 192, 100352, 557568000, 32565539635200.$$

Find $\tau(2000) \bmod (10^9 + 7)$.
--- hint ---
By the matrix-tree theorem, $\tau(n)$ is a determinant of size $n^2 - 1 = 3999999$. Even a banded elimination costs about $n^4 \approx 1.6 \times 10^{13}$ operations. Use the structure of the grid instead.
--- hint ---
$G_n$ is the Cartesian product of two paths, so its Laplacian eigenvalues are $\lambda_j + \lambda_k$, where $\lambda_j = 2 - 2\cos(j\pi/n)$, $0 \le j < n$, are the Laplacian eigenvalues of the path. This gives $\tau(n) = \prod_{j=1}^{n-1} \prod_{k=1}^{n-1} (\lambda_j + \lambda_k)$.
--- hint ---
The numbers $\lambda_j$ are irrational, but they are the roots of an integer polynomial $A(x)$ of degree $n - 1$ related to Chebyshev polynomials. A double product over the roots of two polynomials is a resultant, which can be computed modulo a prime with the Euclidean algorithm.
--- solution ---
**Spectral formula.** The Laplacian of the path $P_n$ has eigenvalues $\lambda_j = 2 - 2\cos(j\pi/n)$ for $j = 0, \dots, n-1$, and the Laplacian of $G_n = P_n \times P_n$ has eigenvalues $\lambda_j + \lambda_k$. The matrix-tree theorem says $\tau = \frac{1}{n^2} \prod_{(j,k) \ne (0,0)} (\lambda_j + \lambda_k)$. The factors with $j = 0$ or $k = 0$ give $\prod_{k \ge 1} \lambda_k = n \cdot \tau(P_n) = n$ twice, so
$$\tau(n) = \prod_{j=1}^{n-1} \prod_{k=1}^{n-1} (\lambda_j + \lambda_k).$$

**Integer polynomial.** The $\cos(j\pi/n)$, $1 \le j \le n - 1$, are the roots of the Chebyshev polynomial $U_{n-1}$. Substituting $y = 1 - x/2$, the monic polynomial $A(x) = \prod_{j=1}^{n-1}(x - \lambda_j)$ equals $(-1)^{n-1} V_{n-1}(x)$, where $V_0 = 1$, $V_1 = 2 - x$ and $V_{k+1} = (2 - x)V_k - V_{k-1}$. Its coefficients are integers.

**Resultant.** With $B(x) = (-1)^{n-1} A(-x) = \prod_k (x + \lambda_k)$,
$$\tau(n) = \prod_{j} B(\lambda_j) = \operatorname{Res}(A, B).$$
Compute $A$ modulo $p = 10^9 + 7$ and evaluate the resultant over $\mathbb{F}_p$ with the Euclidean algorithm, using $\operatorname{Res}(a, b) = (-1)^{\deg a \deg b}\, \mathrm{lc}(b)^{\deg a - \deg r} \operatorname{Res}(b, r)$ for $r = a \bmod b$. This is $O(n^2)$, under a second in Python for $n = 2000$.

Checks: exact big-integer resultants give the values in the statement; the resultant agrees with a direct determinant of the reduced Laplacian modulo $p$ for every $n \le 30$; and the determinant of the $3998 \times 3998$ Sylvester matrix of $A$ and $B$ modulo $p$ gives the same value for $n = 2000$.

```python
MOD = 10**9 + 7

def path_poly(n):
    # A(x) = prod_{j=1}^{n-1} (x - (2 - 2 cos(j pi / n))) mod p, low degree first.
    # A = (-1)^(n-1) V_{n-1}, where V_0 = 1, V_1 = 2 - x, V_{k+1} = (2 - x) V_k - V_{k-1}.
    V0, V1 = [1], [2, MOD - 1]
    for _ in range(n - 2):
        nxt = [0] * (len(V1) + 1)
        for i, c in enumerate(V1):
            nxt[i] += 2 * c
            nxt[i + 1] -= c
        for i, c in enumerate(V0):
            nxt[i] -= c
        V0, V1 = V1, [x % MOD for x in nxt]
    V = V0 if n == 1 else V1
    return [(-c if (n - 1) % 2 else c) % MOD for c in V]

def poly_rem(a, b):
    a = a[:]
    db = len(b) - 1
    inv_lead = pow(b[-1], MOD - 2, MOD)
    for i in range(len(a) - 1, db - 1, -1):
        c = a[i] * inv_lead % MOD
        if c:
            for j in range(db + 1):
                a[i - db + j] = (a[i - db + j] - c * b[j]) % MOD
    r = a[:db]
    while r and r[-1] == 0:
        r.pop()
    return r

def resultant(a, b):
    # Res(a, b) over GF(p) by the Euclidean algorithm
    res = 1
    while True:
        da, db = len(a) - 1, len(b) - 1
        if db == 0:
            return res * pow(b[0], da, MOD) % MOD
        r = poly_rem(a, b)
        if not r:
            return 0
        if da % 2 == 1 and db % 2 == 1:
            res = -res % MOD
        res = res * pow(b[-1], da - (len(r) - 1), MOD) % MOD
        a, b = b, r

def spanning_trees(n):
    if n == 1:
        return 1
    A = path_poly(n)
    s = 1 if (n - 1) % 2 == 0 else -1
    B = [(c if i % 2 == 0 else -c) * s % MOD for i, c in enumerate(A)]  # (-1)^(n-1) A(-x)
    return resultant(A, B)

print([spanning_trees(n) for n in range(1, 6)])  # [1, 4, 192, 100352, 557568000]
print(spanning_trees(2000))                      # 833211629
```

The answer is $833211629$.
