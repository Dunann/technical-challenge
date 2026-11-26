# Computational math, level 2

Project Euler-style problems that need a short program. Answers to Project Euler problems are given only for problems 1–100.

=== PROBLEM ===
id: pe-4
type: math
difficulty: 2
category: computational
title: Largest Palindrome Product
source: Project Euler 4
url: https://projecteuler.net/problem=4
tags: palindromes, brute force
time: 5 min
answer: $906609$
accept: 906609
--- statement ---
A palindromic number reads the same from left to right and from right to left. The largest palindrome that is a product of two 2-digit numbers is $9009 = 91 \times 99$.

Find the largest palindrome that is a product of two 3-digit numbers.
--- hint ---
There are only about $4 \times 10^5$ unordered pairs of 3-digit numbers. Checking all of them is fast.
--- hint ---
To check whether $n$ is a palindrome, compare the decimal string of $n$ with its reverse.
--- solution ---
Try every pair $100 \le a \le b \le 999$, keep the products that are palindromes, and take the largest. This is about $4 \times 10^5$ checks.

A faster search notes that a 6-digit palindrome $abccba = 100001a + 10010b + 1100c$ is divisible by $11$, so one factor must be a multiple of $11$; this is not needed at this size.

```python
best = max(a * b for a in range(100, 1000) for b in range(a, 1000)
           if str(a * b) == str(a * b)[::-1])
print(best)  # 906609 = 913 * 993
```

The answer is $906609 = 913 \times 993$.

=== PROBLEM ===
id: pe-14
type: math
difficulty: 2
category: computational
title: Longest Collatz Sequence
source: Project Euler 14
url: https://projecteuler.net/problem=14
tags: collatz, memoization
time: 5 min
answer: $837799$
accept: 837799
--- statement ---
Starting from a positive integer $n$, repeatedly replace $n$ by $n/2$ if $n$ is even and by $3n + 1$ if $n$ is odd, stopping when you reach $1$. Starting from $13$ gives the chain
$$13 \to 40 \to 20 \to 10 \to 5 \to 16 \to 8 \to 4 \to 2 \to 1,$$
which has $10$ terms.

Which starting number below one million produces the longest chain? (Terms after the first may exceed one million.)
--- hint ---
Simulating every start directly works, but many chains share tails. Store the chain length of every number you have already finished.
--- hint ---
When you follow a chain, record the numbers you pass through until you reach one whose length is known, then fill in their lengths backwards.
--- solution ---
Memoize chain lengths. For each start, walk until you reach a number whose length is cached, then assign lengths to the numbers on the path in reverse order. The total work is a few million steps.

```python
cache = {1: 1}

def length(n):
    path = []
    while n not in cache:
        path.append(n)
        n = n // 2 if n % 2 == 0 else 3 * n + 1
    c = cache[n]
    for m in reversed(path):
        c += 1
        cache[m] = c
    return cache[path[0]] if path else c

best = max(range(1, 10**6), key=length)
print(best, length(best))  # 837799 525
```

The start $837799$ gives the longest chain, with $525$ terms.

=== PROBLEM ===
id: pc-happy-primes
type: math
difficulty: 2
category: computational
title: Happy Primes Below Ten Million
source: Original
tags: primes, sieve, digit functions
time: 5 min
answer: $91323$
accept: 91323
--- statement ---
Replace a positive integer by the sum of the squares of its decimal digits, and repeat. A number is *happy* if this process eventually reaches $1$. For example, $7 \to 49 \to 97 \to 130 \to 10 \to 1$, so $7$ is happy, while $4 \to 16 \to 37 \to 58 \to 89 \to 145 \to 42 \to 20 \to 4$ is a cycle that never reaches $1$, so $4$ is not happy.

The happy primes below $100$ are $7, 13, 19, 23, 31, 79, 97$.

How many happy primes are there below $10^7$?
--- hint ---
After one step, any number below $10^7$ becomes at most $7 \cdot 81 = 567$.
--- hint ---
Precompute which numbers up to $567$ are happy. Then a number is happy exactly when its first digit-square sum is happy.
--- solution ---
Sieve the primes below $10^7$. Every number below $10^7$ has at most $7$ digits, so one step sends it to a value at most $567$. Decide happiness for $0, \dots, 567$ once (follow the process until it hits $1$ or repeats), and then each prime needs a single digit-square sum and a table lookup. The cost is dominated by the sieve, $O(N \log \log N)$.

```python
from math import isqrt

N = 10**7
sieve = bytearray([1]) * N
sieve[0] = sieve[1] = 0
for i in range(2, isqrt(N - 1) + 1):
    if sieve[i]:
        sieve[i*i::i] = bytearray(len(range(i*i, N, i)))

def step(n):
    t = 0
    while n:
        n, d = divmod(n, 10)
        t += d * d
    return t

def happy(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = step(n)
    return n == 1

small = [happy(i) for i in range(600)]
print(sum(1 for p in range(N) if sieve[p] and small[step(p)]))  # 91323
```

There are $91323$ happy primes below $10^7$.

=== PROBLEM ===
id: pc-reverse-add-square
type: math
difficulty: 2
category: computational
title: Reverse and Add to a Square
source: Original
tags: digits, perfect squares, brute force
time: 5 min
answer: $2590$
accept: 2590
--- statement ---
Let $\operatorname{rev}(n)$ be the number formed by writing the decimal digits of $n$ in reverse order, dropping any leading zeros, so $\operatorname{rev}(120) = 21$. For example, $29 + \operatorname{rev}(29) = 29 + 92 = 121 = 11^2$.

There are $10$ positive integers $n < 100$ for which $n + \operatorname{rev}(n)$ is a perfect square: $2, 8, 29, 38, 47, 56, 65, 74, 83, 92$.

How many positive integers $n \le 10^7$ have the property that $n + \operatorname{rev}(n)$ is a perfect square?
--- hint ---
Ten million candidates is small enough to test one by one.
--- hint ---
Test squares exactly with an integer square root: $r = \lfloor \sqrt{v} \rfloor$, then check $r^2 = v$. Floating-point square roots can be wrong for large $v$.
--- solution ---
Loop over $n = 1, \dots, 10^7$, compute $v = n + \operatorname{rev}(n)$, and test whether $v$ is a square with `math.isqrt`. This is $10^7$ cheap steps.

```python
from math import isqrt

count = 0
for n in range(1, 10**7 + 1):
    v = n + int(str(n)[::-1])
    r = isqrt(v)
    count += r * r == v
print(count)  # 2590
```

There are $2590$ such numbers.
--- notes ---
For a 2-digit $n = 10a + b$, $n + \operatorname{rev}(n) = 11(a + b)$, which is a square only when $a + b = 11$. More generally, if $n$ has an even number of digits, then $n + \operatorname{rev}(n)$ is divisible by $11$, because reversing an even-length digit string negates its alternating digit sum.
