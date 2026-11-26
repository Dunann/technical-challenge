# Computational math, level 10

Project Euler-style problems at roughly the 80–100% Project Euler difficulty rating: the right algorithm is a research-level technique, and the implementation must be exact. Project Euler problems above 100 are given as a link and summary only, without the answer.

=== PROBLEM ===
id: pe-245
type: math
difficulty: 10
category: computational
title: Coresilience
source: Project Euler 245
url: https://projecteuler.net/problem=245
tags: euler totient, diophantine equations, search, factorization
time: 8 hr
--- statement ---
Call a fraction that cannot be cancelled down a *resilient fraction*. The *resilience* of a denominator $d > 1$ is the proportion of its proper fractions $\frac{1}{d}, \dots, \frac{d-1}{d}$ that are resilient, which equals $R(d) = \frac{\varphi(d)}{d - 1}$; for example $R(12) = \frac{4}{11}$.

The *coresilience* of $n > 1$ is $C(n) = \frac{n - \varphi(n)}{n - 1}$. For a prime $p$, $C(p) = \frac{1}{p - 1}$, a unit fraction (a fraction with numerator $1$).

Find the sum of all **composite** integers $1 < n \le 2 \times 10^{11}$ for which $C(n)$ is a unit fraction.

This is Project Euler problem 245. Project Euler asks that answers to its problems beyond the first hundred not be published, so no answer is given here; submit yours on the linked page to check it.
--- hint ---
$C(n)$ is a unit fraction exactly when $n - \varphi(n)$ divides $n - 1$. Show first that such an $n$ must be odd and squarefree.
--- hint ---
For $n = pq$ with primes $p < q$, the condition is $(p + q - 1) \mid (pq - 1)$. Writing $pq - 1 = k(p + q - 1)$ gives $(p - k)(q - k) = k^2 - k + 1$.
--- hint ---
For more prime factors, fix all primes but the largest, $n = mq$, and turn the condition into a similar factorization in which $q$ is determined by a divisor of an explicit number. Bound the search using $n \le 2 \times 10^{11}$.
--- solution ---
Approach: if $p^2 \mid n$ then $p \mid n - \varphi(n)$ but $p \nmid n - 1$, so $n$ is squarefree; if $n$ is even and composite then $n - \varphi(n)$ is even while $n - 1$ is odd. So $n$ is an odd squarefree number with at least two prime factors.

**Two primes.** For $n = pq$, the identity $(p - k)(q - k) = k^2 - k + 1$ means every solution comes from a value $k$ and a factorization $k^2 - k + 1 = d_1 d_2$ with $d_1 < d_2$, giving $p = k + d_1$ and $q = k + d_2$. Since $p \ge k + 1$ and $pq \le 2 \times 10^{11}$, $k$ is at most about $\sqrt{2 \times 10^{11}}$. For each $k$, factor $k^2 - k + 1$ (all its prime factors are $3$ or $\equiv 1 \pmod 6$, and a sieve over $k$ can find them), run through its divisors $d_1 \le \sqrt{k^2 - k + 1}$, and keep the pairs where $p$ and $q$ are both prime and $pq$ is within range.

**Three or more primes.** Write $n = mq$ with $q$ the largest prime factor and $m$ odd, squarefree, with all prime factors below $q$. With $a = m - \varphi(m)$ and $b = \varphi(m)$ we have $n - \varphi(n) = aq + b$, so the condition is $mq - 1 = k(aq + b)$ for an integer $k \ge 1$, that is
$$q = \frac{kb + 1}{m - ka}.$$
So $k < m/a$, and $q$ is determined by $k$ and increases with it; the constraints $q > $ (largest prime of $m$) and $q \le 2 \times 10^{11}/m$ restrict $k$ to an interval. Enumerate $m$ by depth-first search over odd primes in increasing order, and for each $m$ test the $k$ in its interval for integrality and primality of $q$. Keeping this enumeration small for the many $m$ with long $k$-intervals is the hard part of the problem; for $m = p$ prime it is exactly the two-prime case above, which is why that case uses the factorization instead.

Check the program by brute force for bounds up to about $10^7$, where a direct computation of $\varphi$ is easy.

=== PROBLEM ===
id: pc-circle-lattice-points
type: math
difficulty: 10
category: computational
title: Lattice Points in a Circle of Radius $10^{12}$
source: Original
tags: gauss circle problem, lattice points, convex hull, stern-brocot tree, exact arithmetic
time: 6 hr
answer: $813490109$
accept: 813490109
--- statement ---
Let $N(r)$ be the number of points $(x, y) \in \Z^2$ with $x^2 + y^2 \le r^2$. For example $N(1) = 5$, $N(10) = 317$, $N(100) = 31417$, and
$$N(10^6) = 3141592649625, \qquad N(10^9) = 3141592653589764829.$$

Find $N(10^{12}) \bmod (10^9 + 7)$.
--- hint ---
By symmetry it is enough to compute $\sum_{x=0}^{a} \lfloor \sqrt{r^2 - x^2} \rfloor$ for $a = \lfloor r/\sqrt 2 \rfloor$. That is still $7 \times 10^{11}$ exact integer square roots of numbers near $10^{24}$, so you need a method that does not visit every column.
--- hint ---
The lattice points in the disk form a convex set, and the top lattice point of each column lies on or just below the upper boundary of their convex hull. A disk of radius $r$ has only $O(r^{2/3})$ hull vertices, and the lattice points under one hull edge can be counted in $O(1)$.
--- hint ---
Walk along the hull. From the current vertex, the next edge direction is a primitive vector $(dx, dy)$; keep a stack of candidate directions from the Stern–Brocot tree, and find the next one by taking mediants of a direction that stays in the disk and one that leaves it. Stop refining once the candidate is steeper than the tangent of the circle at the point you would reach.
--- solution ---
**Reduction.** Let $f(x) = \lfloor \sqrt{n - x^2} \rfloor$ with $n = r^2$, and $a = \lfloor \sqrt{n/2} \rfloor$. The points with $x, y \ge 1$ split into those with $x \le a$ or $y \le a$; no point has both coordinates above $a$, and all $a^2$ points with both at most $a$ are inside. So the count in the open quadrant is $Q = 2\sum_{x=1}^{a} f(x) - a^2$, and $N = 4Q + 4r + 1$ (the axes contribute $4r + 1$). On $0 \le x \le a$ the arc has slope between $-1$ and $0$.

**Hull walk.** The top point of column $c$ is $\lfloor h(c) \rfloor$, where $h$ is the upper boundary of the convex hull of the lattice points in the disk: every lattice point of the disk is on or below the hull, and the hull is inside the disk. Walk the hull from column $a$ to column $0$ (leftwards and upwards). Each edge is $k$ copies of a primitive vector, and an edge with left endpoint $(x', y')$ and direction $(dx, -dy)$ covers the columns $x', \dots, x' + dx - 1$ with
$$\sum_{i=0}^{dx-1} \Big\lfloor y' - \frac{i\,dy}{dx} \Big\rfloor = dx \cdot y' - \frac{(dx - 1)(dy + 1)}{2}.$$
To find the next edge direction, keep a stack of Stern–Brocot vectors, initially $(1, 0)$ and $(1, 1)$, with the steepest on top. Pop the top direction and step along it while the next point is inside the disk. Then pop the directions that no longer fit until one does, and search between the last direction that failed and the first that fits by taking mediants: a mediant that fits is pushed, and the search stops when the fitting direction is at least as steep as the tangent of the circle at the column the mediant would reach, $dy_1^2 (n - c^2) \ge dx_1^2 c^2$. Near column $0$ the remaining columns (at most a few times $\sqrt r$) are summed directly.

The number of stack operations is $O(r^{2/3})$. All arithmetic is on exact integers; in Python the walk for $r = 10^{12}$ takes a few minutes, and in C++ it needs 128-bit integers.

**Checks.** The walk agrees with the direct column sum for every $n < 3000$, for $100$ random $n \le 10^8$ and for $20$ random $n \le 10^{10}$. It reproduces the known values of $N(10^k)$ for $k \le 9$. An independent brute force sums $f(x)$ over all $x \le a$ in parallel with Numba, computing each $\lfloor\sqrt{(r - x)(r + x)}\rfloor$ from a floating-point estimate corrected with exact wrapped 64-bit arithmetic (the error $ab - y^2$ is small, so it is computed exactly modulo $2^{64}$); it agrees with the walk for $r = 10^{10}$, $10^{11}$ and $10^{12}$. The exact value is $N(10^{12}) = 3141592653589793234680617$.

```python
from math import isqrt

def octant_sum(n, a):
    # sum of isqrt(n - c^2) for c = 0..a, where a <= sqrt(n / 2)
    inside = lambda X, Y: X * X + Y * Y <= n
    x, y = a, isqrt(n - a * a)              # top lattice point of column a
    total = y
    stack = [(1, 0), (1, 1)]                # (dx, dy): move left dx, up dy; top = steepest
    while True:
        dx1, dy1 = stack.pop()
        while x - dx1 >= 0 and inside(x - dx1, y + dy1):
            x, y = x - dx1, y + dy1
            total += dx1 * y - (dx1 - 1) * (dy1 + 1) // 2   # columns x .. x + dx1 - 1
        if x - dx1 < 0:
            break
        dx2, dy2 = dx1, dy1
        while True:                         # drop directions that no longer fit
            dx1, dy1 = stack[-1]
            if inside(x - dx1, y + dy1):
                break
            dx2, dy2 = dx1, dy1
            stack.pop()
        while True:                         # Stern-Brocot search between them
            dx, dy = dx1 + dx2, dy1 + dy2
            if inside(x - dx, y + dy):
                stack.append((dx, dy))
                dx1, dy1 = dx, dy
            else:
                c = x - dx
                if c <= 0 or dy1 * dy1 * (n - c * c) >= dx1 * dx1 * c * c:
                    break
                dx2, dy2 = dx, dy
    for c in range(x):                      # the few columns left near the top
        total += isqrt(n - c * c)
    return total

def lattice_points(r):
    n = r * r
    a = isqrt(n // 2)
    Q = 2 * (octant_sum(n, a) - r) - a * a
    return 4 * Q + 4 * r + 1

print(lattice_points(10), lattice_points(10**6))  # 317 3141592649625
print(lattice_points(10**12) % (10**9 + 7))       # 813490109
```

The answer is $813490109$.
--- notes ---
The same walk counts lattice points under any convex or concave curve given an exact membership test and a tangent-slope test, for example $\sum_{k \le n} \lfloor n/k \rfloor$ in $O(n^{1/3})$ steps (the hyperbola $xy = n$).
