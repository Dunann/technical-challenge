# Computational math, level 3

Project Euler-style problems that need a short program and one simple idea. Answers to Project Euler problems are given only for problems 1–100.

=== PROBLEM ===
id: pe-31
type: math
difficulty: 3
category: computational
title: Coin Sums
source: Project Euler 31
url: https://projecteuler.net/problem=31
tags: dynamic programming, counting, partitions
time: 10 min
answer: $73682$
accept: 73682
--- statement ---
In the UK there are eight coins in general circulation: 1p, 2p, 5p, 10p, 20p, 50p, £1 (100p) and £2 (200p). One way to make £2 is one £1 coin, one 50p coin, two 20p coins, one 5p coin, one 2p coin and three 1p coins.

In how many different ways can £2 be made using any number of coins? (Two ways are the same if they use the same number of each coin.)
--- hint ---
Order does not matter, so count multisets of coins. Process the coin types one at a time.
--- hint ---
Let $w[v]$ be the number of ways to make $v$ pence using the coin types processed so far. Adding a coin of value $c$ updates $w[v] \mathrel{+}= w[v - c]$ for increasing $v$.
--- solution ---
This is the coefficient of $x^{200}$ in $\prod_{c} \frac{1}{1 - x^c}$ over the eight coin values. The standard dynamic program multiplies in one factor at a time: for each coin $c$, for $v$ from $c$ to $200$, add $w[v - c]$ to $w[v]$. Looping over coins in the outer loop makes each multiset counted once. The cost is $8 \times 200$ additions.

```python
coins = [1, 2, 5, 10, 20, 50, 100, 200]
w = [1] + [0] * 200
for c in coins:
    for v in range(c, 201):
        w[v] += w[v - c]
print(w[200])  # 73682
```

A direct recursion over the number of coins of each type gives the same count, $73682$.

=== PROBLEM ===
id: pe-87
type: math
difficulty: 3
category: computational
title: Prime Power Triples
source: Project Euler 87
url: https://projecteuler.net/problem=87
tags: primes, sieve, enumeration
time: 10 min
answer: $1097343$
accept: 1097343
--- statement ---
The smallest number that can be written as the sum of a prime square, a prime cube and a prime fourth power is $28 = 2^2 + 2^3 + 2^4$. Exactly four numbers below fifty can be written this way:
$$28 = 2^2 + 2^3 + 2^4, \quad 33 = 3^2 + 2^3 + 2^4, \quad 49 = 5^2 + 2^3 + 2^4, \quad 47 = 2^2 + 3^3 + 2^4.$$

How many numbers below fifty million can be written as the sum of a prime square, a prime cube and a prime fourth power?
--- hint ---
The primes involved are small: $p^2 < 5 \times 10^7$ needs $p < 7072$, and the cube and fourth-power primes are smaller still.
--- hint ---
Enumerate all triples with nested loops that stop as soon as the sum is too large, and collect the sums in a set, because some numbers have more than one representation.
--- solution ---
Sieve the primes below $7072$ (there are $908$). Loop over the square prime, then the cube prime (below $369$), then the fourth-power prime (below $85$), breaking out of each loop when the partial sum reaches $5 \times 10^7$. Insert each sum into a set; the answer is the size of the set. There are about $1.1 \times 10^6$ triples, so this runs in a second.

```python
from math import isqrt

LIM = 50 * 10**6
n = isqrt(LIM) + 1
sieve = bytearray([1]) * (n + 1)
sieve[0] = sieve[1] = 0
for i in range(2, isqrt(n) + 1):
    if sieve[i]:
        sieve[i*i::i] = bytearray(len(range(i*i, n + 1, i)))
P = [i for i in range(n + 1) if sieve[i]]

seen = set()
for a in P:
    if a**2 >= LIM: break
    for b in P:
        if a**2 + b**3 >= LIM: break
        for c in P:
            v = a**2 + b**3 + c**4
            if v >= LIM: break
            seen.add(v)
print(len(seen))  # 1097343
```

The answer is $1097343$.

=== PROBLEM ===
id: pc-out-shuffle-order
type: math
difficulty: 3
category: computational
title: How Many Perfect Shuffles Restore a Deck
source: Original
tags: multiplicative order, permutations, number theory
time: 10 min
answer: $1992442288$
accept: 1992442288
--- statement ---
A *perfect out-shuffle* of a deck of $2n$ cards cuts it into a top half and a bottom half of $n$ cards each and interleaves them perfectly, so that the original top card stays on top: if the deck was $c_0, c_1, \dots, c_{2n-1}$ from the top, it becomes
$$c_0, c_n, c_1, c_{n+1}, c_2, c_{n+2}, \dots, c_{n-1}, c_{2n-1}.$$
Let $s(2n)$ be the least number of perfect out-shuffles that return a deck of $2n$ cards to its original order. For example $s(2) = 1$, $s(4) = 2$, $s(6) = 4$, $s(8) = 3$, and a standard deck has $s(52) = 8$.

Find $\displaystyle\sum_{n=1}^{100000} s(2n)$.
--- hint ---
Follow a single card. Where does the card at position $i$ (counting from $0$ at the top) go after one shuffle?
--- hint ---
The card at position $i < 2n - 1$ moves to position $2i \bmod (2n - 1)$, and the bottom card stays at the bottom.
--- hint ---
So $s(2n)$ is the multiplicative order of $2$ modulo $2n - 1$. Compute it by factoring $\varphi(2n - 1)$ and removing prime factors from the exponent while $2^e \equiv 1$ still holds.
--- solution ---
The card at position $i$, for $0 \le i \le n - 1$, moves to $2i$, and the card at position $n + i$ moves to $2i + 1 = 2(n + i) - (2n - 1)$. So every position except the last is multiplied by $2$ modulo $m = 2n - 1$, and the deck returns to its original order after $k$ shuffles exactly when $2^k \equiv 1 \pmod m$ (the card at position $1$ already forces this). Hence $s(2n) = \operatorname{ord}_{2n-1}(2)$, with $s(2) = 1$.

To compute the order, factor $m$ with a smallest-prime-factor sieve, compute $\varphi(m)$, factor $\varphi(m)$, and start from $e = \varphi(m)$: for each prime $q \mid \varphi(m)$, divide $e$ by $q$ while $2^{e/q} \equiv 1 \pmod m$. Simulating the shuffles directly costs $O(n)$ per deck and about $10^{10}$ steps in total; the order computation costs a few modular exponentiations per deck.

```python
N = 10**5
M = 2 * N
spf = list(range(M + 1))
for i in range(2, int(M**0.5) + 1):
    if spf[i] == i:
        for j in range(i * i, M + 1, i):
            if spf[j] == j:
                spf[j] = i

def prime_factors(x):
    ps, d = set(), 2
    while d * d <= x:
        while x % d == 0:
            ps.add(d); x //= d
        d += 1
    if x > 1:
        ps.add(x)
    return ps

def order2(m):
    if m == 1:
        return 1
    phi, x = 1, m
    while x > 1:
        p, e = spf[x], 0
        while x % p == 0:
            x //= p; e += 1
        phi *= (p - 1) * p**(e - 1)
    o = phi
    for q in prime_factors(phi):
        while o % q == 0 and pow(2, o // q, m) == 1:
            o //= q
    return o

print(sum(order2(2 * n - 1) for n in range(1, N + 1)))  # 1992442288
```

A direct simulation (cycle decomposition of each shuffle permutation, written in C++) gives the same total, $1992442288$.

=== PROBLEM ===
id: pc-dice-product-square
type: math
difficulty: 3
category: computational
title: When Is a Product of Dice a Square
source: Original
tags: probability, dynamic programming, exact fractions
time: 10 min
answer: $\frac{10284607}{241864704}$
accept: 10284607/241864704
--- statement ---
Ten fair 12-sided dice, with faces $1, 2, \dots, 12$, are rolled. What is the probability that the product of the ten numbers rolled is a perfect square? Give the answer as a reduced fraction.

For one die the probability is $\frac{3}{12} = \frac{1}{4}$ (faces $1, 4, 9$), and for two dice it is $\frac{11}{72}$.
--- hint ---
A product is a square exactly when every prime appears to an even power. Only the primes $2, 3, 5, 7, 11$ can appear.
--- hint ---
Record, for each of the five primes, whether its exponent so far is odd. That is a $5$-bit state, and each die flips some bits.
--- solution ---
Map each face to a 5-bit vector giving the parity of the exponents of $2, 3, 5, 7, 11$; for instance $12 = 2^2 \cdot 3$ maps to the bit for $3$. Rolling a die XORs the state with that vector. Run a dynamic program over the $32$ states for ten rolls with exact fractions, and read off the probability of state $0$.

Equivalently, averaging over the $32$ characters $\chi$ of $(\Z/2)^5$,
$$P = \frac{1}{32} \sum_{\chi} \Big( \frac{1}{12} \sum_{f=1}^{12} \chi(v_f) \Big)^{10},$$
which gives the same value and is a useful check.

```python
from fractions import Fraction

PRIMES = [2, 3, 5, 7, 11]

def parity_vector(f):
    v = 0
    for i, p in enumerate(PRIMES):
        e = 0
        while f % p == 0:
            f //= p; e += 1
        if e % 2:
            v |= 1 << i
    return v

V = [parity_vector(f) for f in range(1, 13)]
dist = [Fraction(0)] * 32
dist[0] = Fraction(1)
for _ in range(10):
    new = [Fraction(0)] * 32
    for s in range(32):
        if dist[s]:
            for v in V:
                new[s ^ v] += dist[s] / 12
    dist = new
print(dist[0])  # 10284607/241864704
```

Brute force over all $12^k$ outcomes for $k \le 4$ agrees with the dynamic program. The answer is $\frac{10284607}{241864704} \approx 0.04252$.

=== PROBLEM ===
id: pc-taxicab-sum
type: math
difficulty: 3
category: computational
title: Sums of Two Cubes in Two Ways
source: Original
tags: cubes, hashing, enumeration
time: 10 min
answer: $15374113221461$
accept: 15374113221461
--- statement ---
Some positive integers can be written as $a^3 + b^3$ with $1 \le a \le b$ in more than one way. The smallest is
$$1729 = 1^3 + 12^3 = 9^3 + 10^3,$$
and the next are $4104 = 2^3 + 16^3 = 9^3 + 15^3$ and $13832 = 2^3 + 24^3 = 18^3 + 20^3$.

Find the sum of all $n \le 10^{10}$ that can be written as $a^3 + b^3$ with $1 \le a \le b$ in at least two different ways.
--- hint ---
Both $a$ and $b$ are at most $\lfloor 10^{10/3} \rfloor = 2154$.
--- hint ---
Generate all sums $a^3 + b^3 \le 10^{10}$ with $a \le b$ (about $2$ million of them) and count how often each value occurs.
--- solution ---
Loop over $1 \le a \le b \le 2154$ with $a^3 + b^3 \le 10^{10}$, and count occurrences of each sum in a dictionary. Sum the values that occur at least twice. There are $4724$ such numbers; $26$ of them have three representations (the smallest is $87539319$) and none has four. The cost is about $2 \times 10^6$ dictionary updates. Sorting the list of sums and scanning for repeats is an independent check and gives the same total.

```python
from collections import Counter

N = 10**10
c = 1
while (c + 1)**3 <= N:
    c += 1
count = Counter()
for a in range(1, c + 1):
    for b in range(a, c + 1):
        v = a**3 + b**3
        if v > N:
            break
        count[v] += 1
print(sum(v for v, k in count.items() if k >= 2))  # 15374113221461
```

The answer is $15374113221461$.
