Math, difficulty 6: AIME #6–10, middle HMMT February problems, harder PUMaC problems, an easy Balkan MO and Putnam problem, and Jane Street-style puzzles.

=== PROBLEM ===
id: aime-2019-i-p9
type: math
difficulty: 6
category: competition
title: Divisor Counts of Consecutive Integers
source: AIME I 2019, Problem 9
url: https://artofproblemsolving.com/wiki/index.php/2019_AIME_I_Problems/Problem_9
tags: number theory, divisor function, casework
time: 30 min
answer: $540$
accept: 540
--- statement ---
Let $\tau(n)$ denote the number of positive integer divisors of $n$. Find the sum of the six least positive integers $n$ that are solutions to $\tau (n) + \tau (n+1) = 7$.
--- hint ---
List the possible pairs $(\tau(n), \tau(n+1))$ and what each divisor count says about the shape of the number.
--- hint ---
$\tau = 2$: prime; $\tau = 3$: $p^2$; $\tau = 4$: $p^3$ or $pq$; $\tau = 5$: $p^4$. One of $n$, $n+1$ must be a prime power with an odd number of divisors, that is, a square.
--- solution ---
Since $\tau(1) + \tau(2) = 3$, both values are at least $2$, so $\{\tau(n), \tau(n+1)\}$ is $\{2, 5\}$ or $\{3, 4\}$.

Case $\{2, 5\}$: one number is $p^4$ and its neighbor is prime. If $p$ is odd, both neighbors of $p^4$ are even and larger than $2$, so $p = 2$: $16$ and $17$ work, giving $n = 16$.

Case $\{3, 4\}$: one number is $p^2$ and its neighbor is $q^3$ or a product of two distinct primes. Checking squares in order: $9$ with $8 = 2^3$ gives $n = 8$, and with $10 = 2 \cdot 5$ gives $n = 9$; $4$ fails ($3$ and $5$ are prime); $25$ with $26 = 2\cdot 13$ gives $n = 25$; $49$ fails ($48$, $50$); $121$ with $122 = 2 \cdot 61$ gives $n = 121$; $169$ fails ($168$, $170 = 2 \cdot 5 \cdot 17$); $289$ fails ($288$, $290$); $361$ with $362 = 2 \cdot 181$ gives $n = 361$.

The six least solutions are $8, 9, 16, 25, 121, 361$, with sum $540$.

=== PROBLEM ===
id: aime-2020-i-p10
type: math
difficulty: 6
category: competition
title: When m to the m Is a Multiple of n to the n
source: AIME I 2020, Problem 10
url: https://artofproblemsolving.com/wiki/index.php/2020_AIME_I_Problems/Problem_10
tags: number theory, prime factorization, gcd
time: 35 min
answer: $407$
accept: 407
--- statement ---
Let $m$ and $n$ be positive integers satisfying the conditions

- $\gcd(m+n,210)=1,$
- $m^m$ is a multiple of $n^n,$ and
- $m$ is not a multiple of $n.$

Find the least possible value of $m+n.$
--- hint ---
Every prime factor of $n$ divides $m$. Which primes can therefore not divide $n$?
--- hint ---
If $n$ were squarefree, $n^n \mid m^m$ would force $n \mid m$. So $n$ has a repeated prime factor of at least $11$.
--- hint ---
Try $n = 11^2$ and find the smallest suitable $m$.
--- solution ---
If a prime $p$ divides $n$, then $p \mid m^m$, so $p \mid m$ and $p \mid m + n$. Since $\gcd(m+n, 210) = 1$, no prime $p \le 7$ divides $n$. If $n$ were squarefree, every prime of $n$ would divide $m$, so $n \mid m$, which is excluded. Hence $n$ is divisible by $p^2$ for some prime $p \ge 11$, and $n \ge 121$.

Take $n = 121$. We need $11 \mid m$ and $v_{11}(m^m) = m\, v_{11}(m) \ge 2 \cdot 121 = 242$, with $121 \nmid m$ (otherwise $n \mid m$). So $v_{11}(m) = 1$ and $m \ge 242$. Write $m = 11k$ with $k \ge 22$, $11 \nmid k$, and we need $\gcd(11(k + 11), 210) = 1$, that is, $k + 11$ is coprime to $2, 3, 5, 7$. Trying $k = 22, 23, 24, 25$ gives $k + 11 = 33, 34, 35, 36$, all bad; $k = 26$ gives $37$. So $m = 286$, $m + n = 407$.

No other $n$ does better. All prime factors of $n$ are at least $11$, so a multiple of $121$ other than $121$ is at least $121 \cdot 11 > 407$. The remaining candidates below $407$ are $n = p^2 \in \{169, 289, 361\}$, and the same valuation argument gives $v_p(m) = 1$ and $m \ge 2p^2 \ge 338$, so $m + n \ge 507$. The minimum is $407$.

=== PROBLEM ===
id: aime-2024-i-p7
type: math
difficulty: 6
category: competition
title: Maximizing a Real Part on a Circle
source: AIME I 2024, Problem 7
url: https://artofproblemsolving.com/wiki/index.php/2024_AIME_I_Problems/Problem_7
tags: complex numbers, trigonometry, cauchy-schwarz
time: 20 min
answer: $540$
accept: 540
--- statement ---
Find the largest possible real part of
$$(75+117i)z+\frac{96+144i}{z}$$
where $z$ is a complex number with $|z|=4$. Here $i = \sqrt{-1}$.
--- hint ---
Write $z = 4e^{i\theta}$; then $\frac1z = \frac{1}{4}e^{-i\theta}$.
--- hint ---
The real part becomes $A\cos\theta + B\sin\theta$ for constants $A$ and $B$. Its maximum is $\sqrt{A^2 + B^2}$.
--- solution ---
Let $z = 4(\cos\theta + i\sin\theta)$. Then
$$(75 + 117i)z = 4(75\cos\theta - 117\sin\theta) + i(\cdots), \qquad \frac{96 + 144i}{z} = (24 + 36i)(\cos\theta - i\sin\theta),$$
whose real part is $24\cos\theta + 36\sin\theta$. The total real part is
$$324\cos\theta - 432\sin\theta = 108(3\cos\theta - 4\sin\theta),$$
with maximum $108 \cdot 5 = 540$.

=== PROBLEM ===
id: aime-1994-p9
type: math
difficulty: 6
category: competition
title: Solitaire With Matching Tiles
source: AIME 1994, Problem 9
url: https://artofproblemsolving.com/wiki/index.php/1994_AIME_Problems/Problem_9
tags: probability, recursion, states
time: 30 min
answer: $394$
accept: 394
--- statement ---
A solitaire game is played as follows. Six distinct pairs of matched tiles are placed in a bag. The player randomly draws tiles one at a time from the bag and retains them, except that matching tiles are put aside as soon as they appear in the player's hand. The game ends if the player ever holds three tiles, no two of which match; otherwise the drawing continues until the bag is empty. The probability that the bag will be emptied is $p/q,$ where $p$ and $q$ are relatively prime positive integers. Find $p+q.$
--- hint ---
The hand always contains unmatched tiles whose partners are still in the bag. Describe the state by the number of tiles in hand and the number of complete pairs left in the bag.
--- hint ---
Let $A_k$ be the probability of success with one tile in hand and $k$ complete pairs in the bag, and $B_k$ the same with two tiles in hand. Write recurrences and compute up to $k = 5$.
--- solution ---
With $h$ tiles in hand ($h \le 2$) and $k$ full pairs in the bag, the bag holds $2k + h$ tiles, $h$ of which match the hand.

- One tile in hand: the partner comes with probability $\tfrac{1}{2k+1}$, leaving an empty hand, after which the next draw leads to one tile in hand with $k-1$ pairs. Otherwise we move to two tiles in hand with $k - 1$ pairs. So $A_k = \frac{1}{2k+1} A_{k-1} + \frac{2k}{2k+1} B_{k-1}$.
- Two tiles in hand: we survive only by drawing one of the $2$ partners among $2k+2$ tiles, so $B_k = \frac{2}{2k+2} A_k = \frac{A_k}{k+1}$.

Start: $A_0 = B_0 = 1$. Then
$A_1 = 1,\ B_1 = \tfrac12;\quad A_2 = \tfrac15 + \tfrac45\cdot\tfrac12 = \tfrac35,\ B_2 = \tfrac15;\quad A_3 = \tfrac{3}{35} + \tfrac{6}{35} = \tfrac{9}{35},\ B_3 = \tfrac{9}{140};$
$A_4 = \tfrac{1}{35} + \tfrac{2}{35} = \tfrac{3}{35},\ B_4 = \tfrac{3}{175};\quad A_5 = \tfrac{3}{385} + \tfrac{30}{1925} = \tfrac{9}{385}.$

The game starts with an empty hand and $6$ pairs; the first draw leads to $A_5$. So the probability is $\tfrac{9}{385}$ and $p + q = 394$.

=== PROBLEM ===
id: aime-2025-ii-p8
type: math
difficulty: 6
category: competition
title: When the Greedy Algorithm Makes Change Optimally
source: AIME II 2025, Problem 8
url: https://artofproblemsolving.com/wiki/index.php/2025_AIME_II_Problems/Problem_8
tags: number theory, greedy algorithms, counting
time: 30 min
answer: $610$
accept: 610
--- statement ---
From an unlimited supply of $1$-cent coins, $10$-cent coins, and $25$-cent coins, Silas wants to find a collection of coins that has a total value of $N$ cents, where $N$ is a positive integer. He uses the so-called *greedy algorithm*, successively choosing the coin of greatest value that does not cause the value of his collection to exceed $N$. For example, to get $42$ cents, Silas will choose a $25$-cent coin, then a $10$-cent coin, then $7$ $1$-cent coins. However, this collection of $9$ coins uses more coins than necessary to get a total of $42$ cents; indeed, choosing $4$ $10$-cent coins and $2$ $1$-cent coins achieves the same total value with only $6$ coins.

In general, the greedy algorithm succeeds for a given $N$ if no other collection of $1$-cent, $10$-cent, and $25$-cent coins gives a total value of $N$ cents using strictly fewer coins than the collection given by the greedy algorithm. Find the number of values of $N$ between $1$ and $1000$ inclusive for which the greedy algorithm succeeds.
--- hint ---
Fix the number $k$ of quarters. The rest, $N - 25k$, is best made with dimes and pennies greedily. How does the coin count change when you use one quarter fewer?
--- hint ---
Adding $25$ to an amount $M$ changes $\floor{M/10} + (M \bmod 10)$ by $+7$ or by $-2$, depending on the last digit of $M$.
--- solution ---
With $k$ quarters, the best completion uses $c(M) = \floor{M/10} + (M \bmod 10)$ coins for $M = N - 25k$, so the total is $k + c(N - 25k)$. Going from $k$ to $k - 1$ quarters adds $25$ to $M$:

- if $M \bmod 10 \le 4$, the dimes go up by $2$ and the pennies by $5$: total change $-1 + 7 = +6$;
- if $M \bmod 10 \ge 5$, the dimes go up by $3$ and the pennies down by $5$: total change $-1 - 2 = -3$.

Adding $25$ toggles the last digit between the two cases. Write $N = 25q + r$ with $0 \le r \le 24$; greedy uses $k = q$. If $r \bmod 10 \ge 5$ and $q \ge 1$, then $k = q - 1$ is cheaper by $3$, so greedy fails. Otherwise the changes go $+6, -3, +6, -3, \dots$, so every $k < q$ costs at least as much as $k = q$, and greedy succeeds.

So greedy fails exactly when $N \ge 25$ and $N \bmod 25 \in \{5,\dots,9\} \cup \{15, \dots, 19\}$. For $q = 1, \dots, 39$ this gives $10$ failures each, $390$ in total ($N = 1000$ has $r = 0$). The answer is $1000 - 390 = 610$.

=== PROBLEM ===
id: hmmt-feb-2025-algnt-p6
type: math
difficulty: 6
category: competition
title: A Remainder Modulo 2025 Factorial
source: HMMT February 2025, Algebra and Number Theory Round, Problem 6
url: https://hmmt-archive.s3.amazonaws.com/tournaments/2025/feb/algnt/problems.pdf
tags: number theory, euler theorem, wilson theorem, chinese remainder theorem
time: 30 min
answer: $\frac{1311}{2017}$
accept: 1311/2017
--- statement ---
Let $r$ be the remainder when $2017^{2025!}-1$ is divided by $2025!$. Compute $\frac{r}{2025!}$. (Note that $2017$ is prime.)
--- hint ---
For every prime power $p^k \| 2025!$ with $p \ne 2017$, Euler's theorem gives $2017^{2025!} \equiv 1 \pmod{p^k}$. What does that say about $r$?
--- hint ---
So $r$ is a multiple of $\frac{2025!}{2017}$: write $r = \frac{2025!}{2017} s$ with $0 \le s < 2017$. Determine $s$ by working modulo $2017$, using Wilson's theorem.
--- solution ---
Let $N = 2017^{2025!}$. For a prime $p \ne 2017$ with $p^k \| 2025!$, we have $\varphi(p^k) \mid 2025!$ and $\gcd(2017, p) = 1$, so $N \equiv 1 \pmod{p^k}$. Hence $N \equiv 1 \pmod{M}$ where $M = 2025!/2017$ (note $2017 \| 2025!$). So $r \equiv N - 1 \equiv 0 \pmod M$ and $r = Ms$ with $0 \le s < 2017$.

Modulo $2017$: $N \equiv 0$, so $r \equiv -1 \pmod{2017}$. By Wilson's theorem,
$$M = 2016! \cdot 2018 \cdot 2019 \cdots 2025 \equiv -1 \cdot 8! \equiv -40320 \equiv 20 \pmod{2017}.$$
So $20 s \equiv -1 \pmod{2017}$. Since $20 \cdot 1311 = 26220 = 13 \cdot 2017 - 1$, we get $s = 1311$. Therefore
$$\frac{r}{2025!} = \frac{Ms}{2017 M} = \frac{1311}{2017}.$$

=== PROBLEM ===
id: hmmt-feb-2025-algnt-p8
type: math
difficulty: 6
category: competition
title: Signs of Sine at Powers of Two
source: HMMT February 2025, Algebra and Number Theory Round, Problem 8
url: https://hmmt-archive.s3.amazonaws.com/tournaments/2025/feb/algnt/problems.pdf
tags: binary expansions, trigonometry, series
time: 30 min
answer: $1-\frac{2}{\pi}$
accept: 1-2/pi | 1-2/π | 0.3633802276 | 0.36338 | 0.3634
--- statement ---
Define $\operatorname{sgn}(x)$ to be $1$ when $x$ is positive, $-1$ when $x$ is negative, and $0$ when $x$ is $0$. Compute
$$\sum_{n=1}^{\infty} \frac{\operatorname{sgn}\left(\sin \left(2^{n}\right)\right)}{2^{n}}$$
(The arguments to sin are in radians.)
--- hint ---
$\sin(2^n) > 0$ exactly when $2^n \bmod 2\pi$ lies in $(0, \pi)$. Divide by $2\pi$.
--- hint ---
$\frac{2^n}{2\pi} \bmod 1 < \tfrac12$ is a statement about one binary digit of $\frac{1}{\pi}$.
--- solution ---
$\sin(2^n) > 0$ iff $2^n \bmod 2\pi \in (0, \pi)$ iff the fractional part of $\frac{2^{n-1}}{\pi}$ is less than $\tfrac12$, iff the $n$-th binary digit $a_n$ of $\frac1\pi$ after the point is $0$. (Since $\pi$ is irrational, $\sin(2^n) \ne 0$ and these digits are well defined.) So $\operatorname{sgn}(\sin 2^n) = 1 - 2a_n$, and
$$\sum_{n\ge1} \frac{1 - 2a_n}{2^n} = 1 - 2\sum_{n \ge 1}\frac{a_n}{2^n} = 1 - 2\cdot\frac{1}{\pi} = 1 - \frac{2}{\pi},$$
using $0 < \tfrac1\pi < 1$.

=== PROBLEM ===
id: hmmt-feb-2024-combo-p8
type: math
difficulty: 6
category: competition
title: Drawing Socks Until a Match
source: HMMT February 2024, Combinatorics Round, Problem 8
url: https://hmmt-archive.s3.amazonaws.com/tournaments/2024/feb/comb/problems.pdf
tags: probability, expected value, recursion, binomial coefficients
time: 35 min
answer: $\dfrac{4^{2024}}{\binom{4048}{2024}} - 2$
accept: 4^2024/binom(4048,2024)-2 | 4^2024/C(4048,2024)-2 | 4^{2024}/\binom{4048}{2024}-2
--- statement ---
Rishabh has $2024$ pairs of socks in a drawer. He draws socks from the drawer uniformly at random, without replacement, until he has drawn a pair of identical socks. Compute the expected number of unpaired socks he has drawn when he stops.
--- hint ---
Compute $E_n$, the expected total number of socks drawn with $n$ pairs, and subtract $2$ at the end. Try small $n$.
--- hint ---
Imagine drawing the whole drawer. Remove one pair (say the red pair) from consideration: the remaining draws behave like the problem with $n - 1$ pairs. Where does the first red sock fall relative to the stopping point?
--- hint ---
You should get $E_n = \frac{2n}{2n-1} E_{n-1}$.
--- solution ---
Let $E_n$ be the expected number of socks drawn with $n$ pairs, so $E_1 = 2$. For $n \ge 2$, imagine drawing all $2n$ socks in a uniformly random order, and call the pair of the very last sock "red". The second red sock is last, so it never causes the stop. Ignore both red socks: the other $2n - 2$ socks are in uniformly random order, and the process among them stops after $k$ socks, where $E[k] = E_{n-1}$.

The first red sock cannot cause a stop either, so the real stopping point is after the same $k$ non-red socks, plus one if the first red sock comes before the $k$-th non-red sock. The position of the first red sock among the $2n - 1$ gaps of the other $2n - 2$ socks is uniform and independent of their order, so this happens with probability $\frac{k}{2n-1}$. Hence
$$E_n = E\left[k + \frac{k}{2n-1}\right] = \frac{2n}{2n-1} E_{n-1}.$$
So
$$E_n = \prod_{j=1}^{n} \frac{2j}{2j-1} = \frac{(2n)!!}{(2n-1)!!} = \frac{4^n (n!)^2}{(2n)!} = \frac{4^n}{\binom{2n}{n}}.$$
The expected number of unpaired socks is $E_{2024} - 2 = \dfrac{4^{2024}}{\binom{4048}{2024}} - 2$.
--- notes ---
Small cases as a check: $n = 2$ gives $\tfrac{16}{6} - 2 = \tfrac23$, and $n = 3$ gives $\tfrac{64}{20} - 2 = \tfrac65$. The official solutions also give a counting proof via the identity $\sum_{k=0}^{n} 2^k \binom{2n-k}{n} = 4^n$ (Putnam 2020 A2).

=== PROBLEM ===
id: pumac-2025-combo-a-p6
type: math
difficulty: 6
category: competition
title: Fraction Fixer
source: PUMaC 2025, Combinatorics A, Problem 6
url: https://pumac.princeton.edu/s/PUMaC_2025_Combinatorics_A.pdf
tags: probability, lattice points, gcd, optimization
time: 35 min
answer: $\frac{337}{675}$
accept: 337/675
--- statement ---
Charles challenges David to a game of Fraction Fixer. In this game, David first picks two positive integers $m \le n$ that sum to $2025$. Next, Charles picks integers $a$ and $b$ at random, so that $0 \le a < m$ and $0 \le b < n$, and computes $\frac{a}{m} + \frac{b}{n}$. If the sum is at least $1$, David wins. Otherwise, Charles wins. If David chooses $m$ and $n$ optimally, what is the probability that David wins?
--- hint ---
Count the pairs $(a, b)$ with $na + mb \ge mn$. Use the symmetry $(a, b) \mapsto (m - a, n - b)$ on the pairs with $a, b \ge 1$, and count the pairs on the line $na + mb = mn$ separately.
--- hint ---
You should find $P(\text{David wins}) = \frac12 - \frac{m + n - \gcd(m,n)}{2mn}$. Now write $g = \gcd(m, n)$, $m = gm'$, $n = gn'$.
--- solution ---
Pairs with $a = 0$ or $b = 0$ never reach $1$. On the $(m-1)(n-1)$ pairs with $a, b \ge 1$, the map $(a,b) \mapsto (m-a, n-b)$ swaps $na + mb > mn$ with $na + mb < mn$. Equality $na + mb = mn$ holds for $g - 1$ pairs, where $g = \gcd(m,n)$ (namely $a$ a positive multiple of $m/g$ below $m$). So the number of winning pairs is $\frac{(m-1)(n-1) - (g-1)}{2} + (g - 1) = \frac{(m-1)(n-1) + g - 1}{2}$, and
$$P = \frac{(m-1)(n-1) + g - 1}{2mn} = \frac12 - \frac{m + n - g}{2mn}.$$
David minimizes $\frac{2025 - g}{2mn}$. Write $m = gm'$, $n = gn'$ with $\gcd(m', n') = 1$ and $s = m' + n' = 2025/g$, which is odd, so $m' < n'$ and $s \ge 3$. The quantity is $\frac{g(s-1)}{2g^2 m'n'} = \frac{s - 1}{2g\,m'n'}$. For fixed $s$ it is smallest when $m'n'$ is largest, at $m' = \frac{s-1}{2}$, $n' = \frac{s+1}{2}$ (consecutive, hence coprime), giving
$$\frac{s-1}{2g \cdot \frac{s^2-1}{4}} = \frac{2}{g(s+1)} = \frac{2s}{2025(s+1)}.$$
This increases with $s$, so the best choice is $s = 3$: $g = 675$, $m = 675$, $n = 1350$, and the quantity is $\frac{6}{4 \cdot 2025} = \frac{1}{1350}$.

So David wins with probability $\frac12 - \frac{1}{1350} = \frac{337}{675}$.

=== PROBLEM ===
id: balkan-2017-p1
type: math
difficulty: 6
category: competition
title: A Cubic Diophantine Equation With 42
source: Balkan MO 2017, Problem 1
url: https://artofproblemsolving.com/community/c6h1441692_balkan_mo_2017q1
tags: number theory, diophantine equations, gcd
time: 35 min
answer: $(x, y) = (1, 7), (7, 1), (22, 22)$
--- statement ---
Find all ordered pairs $(x, y)$ of positive integers such that
$$x^3 + y^3 = x^2 + 42xy + y^2.$$
--- hint ---
Factor the left side and use $42 = 43 - 1$: rewrite the equation as $(x + y - 1)(x^2 - xy + y^2) = 43xy$.
--- hint ---
Let $d = \gcd(x, y)$, $x = da$, $y = db$. Show that $a^2 - ab + b^2$ is coprime to $ab$.
--- hint ---
So $a^2 - ab + b^2$ divides $43$. Handle the cases $1$ and $43$.
--- solution ---
Write $x = da$, $y = db$ with $\gcd(a, b) = 1$. Dividing by $d^2$:
$$d(a + b)(a^2 - ab + b^2) = a^2 + 42ab + b^2 = (a^2 - ab + b^2) + 43ab.$$
So $a^2 - ab + b^2 \mid 43ab$. Any prime dividing both $a^2 - ab + b^2$ and $a$ divides $b^2$, impossible since $\gcd(a,b) = 1$; similarly for $b$. Hence $a^2 - ab + b^2 \mid 43$, so it equals $1$ or $43$ ($43$ is prime).

Case $a^2 - ab + b^2 = 1$: since $(a-b)^2 + ab = 1$ with $ab \ge 1$, we get $a = b = 1$. Then $2d = 1 + 43$, so $d = 22$ and $(x, y) = (22, 22)$.

Case $a^2 - ab + b^2 = 43$: the equation becomes $d(a + b) = 1 + ab$. Assume $a \ge b$. From $43 = (a - \tfrac b2)^2 + \tfrac34 b^2$ we get $b \le 7$. Checking $b = 1, \dots, 7$ for an integer $a \ge b$: $b = 1$ gives $a^2 - a - 42 = 0$, $a = 7$; $b = 6$ gives $a^2 - 6a - 7 = 0$, $a = 7$; $b = 2, 3, 4, 5$ give discriminants $160, 145, 124, 97$, not squares; $b = 7$ gives $a \in \{1, 6\}$, both less than $b$. For $\{a, b\} = \{7, 1\}$: $d = \frac{1 + 7}{8} = 1$, giving $(7, 1)$ and $(1, 7)$. For $\{7, 6\}$: $d = \frac{43}{13}$, not an integer.

The solutions are $(1, 7)$, $(7, 1)$ and $(22, 22)$.

=== PROBLEM ===
id: putnam-2016-b1
type: math
difficulty: 6
category: competition
title: A Telescoping Logarithmic Recurrence
source: Putnam 2016, Problem B1
url: https://kskedlaya.org/putnam-archive/2016.pdf
tags: analysis, series, recurrences, telescoping
time: 25 min
answer: $e - 1$
accept: e-1 | 1.71828 | 1.7183 | 1.718
--- statement ---
Let $x_0,x_1,x_2,\dots$ be the sequence such that $x_0=1$ and for $n \geq 0$,
$$x_{n+1} = \ln(e^{x_n} - x_n)$$
(as usual, the function $\ln$ is the natural logarithm). Show that the infinite series
$$x_0 + x_1 + x_2 + \cdots$$
converges and find its sum.
--- hint ---
Exponentiate the recurrence and solve for $x_n$.
--- hint ---
$x_n = e^{x_n} - e^{x_{n+1}}$, so the partial sums telescope. What is $\lim x_n$?
--- solution ---
Since $e^x - x$ is increasing for $x > 0$ and equals $1$ at $x = 0$, induction gives $x_n > 0$ for all $n$. Exponentiating, $x_n = e^{x_n} - e^{x_{n+1}}$. As $x_n > 0$, this gives $e^{x_{n+1}} < e^{x_n}$, so $(x_n)$ is decreasing and bounded below by $0$, hence converges to some $L \ge 0$. Taking limits, $L = e^L - e^L = 0$.

The partial sums telescope:
$$x_0 + \cdots + x_n = (e^{x_0} - e^{x_1}) + \cdots + (e^{x_n} - e^{x_{n+1}}) = e - e^{x_{n+1}} \to e - 1.$$
So the series converges and its sum is $e - 1$.

=== PROBLEM ===
id: janestreet-2025-04-sum-one-somewhere
type: math
difficulty: 6
category: brainteaser
title: An Infinite Path Summing to at Most One
source: Jane Street puzzle, April 2025 (Sum One, Somewhere)
url: https://www.janestreet.com/puzzles/sum-one-somewhere-index/
tags: probability, branching processes, fixed points, trees
time: 40 min
answer: $p \approx 0.5306035754$
accept: 0.5306035754 | 0.530603575 | 0.53060358 | 0.5306036 | 0.530604
--- statement ---
Fix $p \in [0, 1]$. Label every node of an infinite complete binary tree independently: $0$ with probability $p$ and $1$ with probability $1 - p$. Find the value of $p$ for which the probability that there is an infinite path down the tree, starting at the root, whose labels sum to at most $1$ (that is, every node on the path is labeled $0$ except possibly one) is exactly $\tfrac12$. Give $p$ to $10$ decimal places.

(Puzzle by Jane Street, summarized in our own words; see the link for the original.)
--- hint ---
First find $f(p)$, the probability that there is an infinite all-zero path from the root. Split on the root's label and the two subtrees.
--- hint ---
$f = p\big(1 - (1 - f)^2\big)$. The correct solution is the largest fixed point in $[0,1]$, because $f$ is the limit of the probabilities of all-zero paths of length $k$, which decrease from $1$.
--- hint ---
Now let $g$ be the probability of a path with sum at most $1$. Condition on the root: if it is $0$, a subtree needs a sum-at-most-$1$ path; if it is $1$, a subtree needs an all-zero path.
--- solution ---
Let $f$ be the probability of an infinite all-zero path. The root must be $0$ and at least one of the two independent subtrees must have such a path: $f = p(2f - f^2)$. The probability of an all-zero path of depth $k$ satisfies the same recursion starting from $1$ and decreases to the largest fixed point, so for $p > \tfrac12$ we get $f = 2 - \tfrac1p$ (and $f = 0$ for $p \le \tfrac12$).

Let $g$ be the probability of an infinite path with sum at most $1$. If the root is $0$, some subtree needs such a path; if the root is $1$, some subtree needs an all-zero path:
$$g = p(2g - g^2) + (1-p)(2f - f^2).$$
(For $p \le \tfrac12$ this forces $g = 0$, so we need $p > \tfrac12$.) Setting $g = \tfrac12$ and $2f - f^2 = f(2 - f) = \frac{2p - 1}{p^2}$:
$$\frac12 = \frac{3p}{4} + \frac{(1-p)(2p-1)}{p^2}.$$
Multiplying by $4p^2$ gives $2p^2 = 3p^3 + 4(1-p)(2p-1)$, that is,
$$3p^3 - 10p^2 + 12p - 4 = 0.$$
This cubic has one real root, $p \approx 0.5306035754$. (For this $p$, the quadratic in $g$ has exactly one root in $[0,1]$, so $g = \tfrac12$ is indeed the survival probability.)
--- notes ---
The threshold $p = \tfrac12$ is the critical point of the branching process of zero-labeled nodes (mean offspring $2p$). Variation: what $p$ makes the probability of a path with sum at most $2$ equal to $\tfrac12$?

=== PROBLEM ===
id: janestreet-2025-10-robot-baseball
type: math
difficulty: 6
category: brainteaser
title: Tuning the Strike Zone for Full Counts
source: Jane Street puzzle, October 2025 (Robot Baseball)
url: https://www.janestreet.com/puzzles/robot-baseball-index/
tags: game theory, mixed strategies, backward induction, optimization
time: 45 min
answer: $q \approx 0.2959679934$
accept: 0.2959679934 | 0.295967993 | 0.29596799 | 0.2959680 | 0.295968
--- statement ---
A robot at-bat is a sequence of pitches with a running count of balls and strikes, both starting at $0$. On each pitch the pitcher secretly chooses to throw a ball or a strike and the batter secretly chooses to wait or swing, simultaneously:

- ball and wait: the ball count goes up by $1$;
- strike and wait: the strike count goes up by $1$;
- ball and swing: the strike count goes up by $1$;
- strike and swing: with probability $p$ the batter hits a home run, and otherwise the strike count goes up by $1$.

The at-bat ends when the ball count reaches $4$ (the batter scores $1$ point), when the strike count reaches $3$ (the batter scores $0$), or at a home run (the batter scores $4$). The batter maximizes his expected score and the pitcher minimizes it, and both use optimal (equilibrium) mixed strategies at every count.

Let $q(p)$ be the probability that an at-bat reaches a full count, that is, $3$ balls and $2$ strikes. The league chooses $p$ to maximize $q$. Find this maximum value of $q$ to $10$ decimal places.

(Puzzle by Jane Street, summarized in our own words; see the link for the original.)
--- hint ---
Work backward from the terminal counts. At each count the pitch is a $2 \times 2$ zero-sum game whose entries are the values of the next counts.
--- hint ---
With $A$ = value after a ball is added, $C$ = value after a strike is added and $D = 4p + (1-p)C$, the payoff matrix (rows: ball, strike; columns: wait, swing) is $\begin{pmatrix} A & C \\ C & D\end{pmatrix}$. Find the equilibrium. Note the symmetry between the players' mixed strategies.
--- hint ---
Once the strategies are known for a given $p$, propagate the probability of each count forward from $0$–$0$, and maximize $q(p)$ numerically.
--- solution ---
Let $V(b, s)$ be the value (expected batter score) at count $b$–$s$, with $V(4, s) = 1$ and $V(b, 3) = 0$. At a non-terminal count let $A = V(b+1, s)$, $C = V(b, s+1)$, $D = 4p + (1-p)C$. The game $\begin{pmatrix} A & C \\ C & D \end{pmatrix}$ has $A > C$ and $D > C$, so it has no saddle point. The indifference conditions give the same probability for "pitcher throws a strike" and "batter swings":
$$x = \frac{A - C}{A + D - 2C}, \qquad V(b, s) = \frac{AD - C^2}{A + D - 2C}.$$
From count $b$–$s$ a ball is added with probability $(1-x)^2$, a home run happens with probability $x^2 p$, and otherwise a strike is added. Propagating these transition probabilities from $0$–$0$ gives $q(p)$, the probability of ever being at $3$–$2$. Maximizing numerically:

```python
from mpmath import mp, mpf, findroot, diff
mp.dps = 30

def q(p):
    V = {}
    for b in range(4, -1, -1):
        for s in range(3, -1, -1):
            if b == 4: V[b, s] = mpf(1)
            elif s == 3: V[b, s] = mpf(0)
            else:
                A, C = V[b+1, s], V[b, s+1]; D = 4*p + (1-p)*C
                V[b, s] = (A*D - C*C) / (A + D - 2*C)
    reach = {(0, 0): mpf(1)}
    for total in range(5):
        for b in range(4):
            s = total - b
            if not 0 <= s <= 2 or (b, s) == (3, 2): continue
            r = reach.get((b, s), 0)
            A, C = V[b+1, s], V[b, s+1]; D = 4*p + (1-p)*C
            x = (A - C) / (A + D - 2*C)
            if b < 3: reach[b+1, s] = reach.get((b+1, s), 0) + r*(1-x)**2
            if s < 2: reach[b, s+1] = reach.get((b, s+1), 0) + r*(1 - (1-x)**2 - x*x*p)
    return reach[3, 2]

p_star = findroot(lambda p: diff(q, p), 0.227)
print(p_star, q(p_star))
```

The maximum is at $p \approx 0.2269732$, where $q \approx 0.2959679934$.
--- notes ---
Jane Street's write-up adds statistics at the optimum: about $68\%$ strikeouts, $21\%$ walks and $11\%$ home runs.

=== PROBLEM ===
id: mm-fe-integer-shift
type: math
difficulty: 6
category: competition
title: A Shift Functional Equation on the Integers
source: Original
tags: functional equations, cauchy equation, integers
time: 30 min
answer: $f(n) = n + 1$ and $f(n) = -n - 1$
--- statement ---
Find all functions $f : \Z \to \Z$ such that
$$f\big(m + f(n)\big) = f(m) + n + 1$$
for all integers $m$ and $n$.
--- hint ---
Let $c = f(0)$. Put $m = 0$ to compute $f(f(n))$, then replace $n$ by $f(n)$ in the original equation.
--- hint ---
You should reach $f(m + n + c + 1) = f(m) + f(n) + 1$. Shift $f$ by a constant to turn this into a Cauchy-type equation.
--- solution ---
Let $c = f(0)$. With $m = 0$: $f(f(n)) = c + n + 1$. Replacing $n$ by $f(n)$ in the equation:
$$f(m + c + n + 1) = f(m) + f(n) + 1.$$
Let $g(x) = f(x) + 1$ and $d = g(0) = c + 1$. Then $g(m + n + d) = g(m) + g(n)$. With $n = 0$: $g(m + d) = g(m) + d$. Hence
$$g(m + n) + d = g(m + n + d) = g(m) + g(n),$$
so $h(x) = g(x) - d$ satisfies $h(m + n) = h(m) + h(n)$ on $\Z$, which forces $h(x) = kx$ with $k = h(1)$. Therefore $f(x) = kx + c$.

Substituting: $f(m + kn + c) = km + k^2 n + kc + c$ must equal $km + c + n + 1$ for all $m, n$, so $k^2 = 1$ and $kc = 1$. This gives $(k, c) = (1, 1)$ or $(-1, -1)$.

Check: $f(n) = n + 1$ gives $m + n + 2$ on both sides; $f(n) = -n - 1$ gives $f(m - n - 1) = n - m$ on the left and $-m - 1 + n + 1 = n - m$ on the right. So the solutions are $f(n) = n + 1$ and $f(n) = -n - 1$.

=== PROBLEM ===
id: mm-vieta-jumping-pairs
type: math
difficulty: 6
category: competition
title: Counting Pairs Where mn Plus One Divides m Squared Plus n Squared
source: Original (built on IMO 1988, Problem 6)
url: https://artofproblemsolving.com/wiki/index.php/1988_IMO_Problems/Problem_6
tags: number theory, vieta jumping, recurrences
time: 40 min
answer: $27$
accept: 27
--- statement ---
Find the number of ordered pairs $(m, n)$ of positive integers with $m \le 1000$ and $n \le 1000$ such that $mn + 1$ divides $m^2 + n^2$.
--- hint ---
Fix $k = \frac{m^2 + n^2}{mn + 1}$. If $(a, b)$ is a solution with $a \ge b$, the quadratic $X^2 - kbX + (b^2 - k) = 0$ has $a$ as a root. Look at the other root.
--- hint ---
Vieta jumping shows that $k$ must be a perfect square $t^2$ and that every solution comes from $(0, t)$ by repeatedly applying $(x, y) \mapsto (y, t^2 y - x)$.
--- hint ---
List the resulting sequences $0, t, t^3, t^5 - t, \dots$ for each $t$ and count consecutive pairs with both terms at most $1000$.
--- solution ---
Fix a solution with quotient $k$, and let $a \ge b \ge 1$. The other root of $X^2 - kbX + (b^2 - k) = 0$ is $a' = kb - a = \frac{b^2 - k}{a}$, an integer. If $a' < 0$ then $a'^2 - kba' + b^2 - k \ge 1 + kb + b^2 - k > 0$, a contradiction, so $a' \ge 0$. Also $a' = \frac{b^2 - k}{a} < \frac{b^2}{a} \le b$. So $(b, a')$ is again a solution (of $x^2 + y^2 = k(xy + 1)$) with a smaller larger entry. Descending, we must reach a pair with second entry $0$, that is $(t, 0)$ with $t^2 = k$. So $k = t^2$ is a perfect square.

Reversing the descent, every positive solution is a pair of consecutive terms of
$$x_0 = 0,\quad x_1 = t,\quad x_{i+1} = t^2 x_i - x_{i-1},$$
and conversely each consecutive pair satisfies $x_i^2 + x_{i+1}^2 = t^2(x_i x_{i+1} + 1)$, since this quantity is invariant under the step. For $t = 1$ the sequence is $0, 1, 1, 0, \dots$, giving only $(1,1)$. For $t \ge 2$ it is strictly increasing: $0, t, t^3, t^5 - t, \dots$

Counting pairs of consecutive positive terms up to $1000$ (each gives $2$ ordered pairs except $(1,1)$):

- $t = 1$: $(1,1)$: $1$.
- $t = 2$: $0, 2, 8, 30, 112, 418, 1560$: four pairs: $8$.
- $t = 3$: $0, 3, 27, 240, 2133$: two pairs: $4$.
- $t = 4$: $0, 4, 64, 1020$: one pair: $2$.
- $5 \le t \le 10$: only $(t, t^3)$, since $t^5 - t > 1000$: $6$ pairs: $12$.
- $t \ge 11$: $t^3 > 1000$: none.

The total is $1 + 8 + 4 + 2 + 12 = 27$.
--- notes ---
IMO 1988 Problem 6 asks to prove that the quotient is always a perfect square; this problem asks for the full description of the solutions.

=== PROBLEM ===
id: mm-bust-duel
type: math
difficulty: 6
category: brainteaser
title: Bust Duel With Uniform Draws
source: Original
tags: probability, optimal stopping, renewal theory, game theory
time: 45 min
answer: $\approx 0.4249857426$
accept: 0.4249857426 | 0.424985743 | 0.42498574 | 0.4249857 | 0.424986
--- statement ---
Alice and Bob play a game. Alice goes first: she draws numbers independently and uniformly at random from $[0, 1]$, one at a time, adding each to her running total, which starts at $0$. After each draw she either stops or draws again. If her total ever exceeds $1$, she busts and loses immediately.

If Alice stops with total $a \le 1$, then Bob, who knows $a$, plays the same way with his own running total: he draws uniform numbers from $[0,1]$, stops whenever he likes, and busts if his total exceeds $1$. Bob wins if he stops with a total in $(a, 1]$; if he busts, Alice wins.

Both players play optimally. What is the probability that Alice wins? Give the answer to $10$ decimal places.
--- hint ---
Bob's strategy is simple: he keeps drawing until his total exceeds $a$. So you need the probability that the first partial sum above $a$ is at most $1$.
--- hint ---
For $0 < t \le 1$, the probability that some partial sum lands in $[t, t + dt]$ is $\sum_{k \ge 1} \frac{t^{k-1}}{(k-1)!}\,dt = e^t\,dt$. Use this to show that Bob succeeds with probability $(1 - a)e^a$.
--- hint ---
If Alice stops at $a$ she wins with probability $g(a) = 1 - (1-a)e^a$. Her best rule is a threshold: stop once $g(a) \ge \int_a^1 g(x)\,dx$ (stopping now beats drawing exactly once more and then stopping).
--- solution ---
Bob draws until his total first exceeds $a$, since stopping at or below $a$ loses and stopping above $a$ wins. Let $Z$ be his first total above $a$. The expected number of partial sums in $[t, t+dt]$ is $e^t\,dt$ for $0 < t \le 1$ (plus the starting point $0$). The first passage lands at $z \in (a, 1]$ if some partial sum $t \in \{0\} \cup (0, a]$ is followed by a draw of $z - t \in [0,1]$, so $Z$ has density $1 + \int_0^a e^t\,dt = e^a$ on $(a, 1]$, and
$$P(\text{Bob wins} \mid a) = (1 - a)e^a, \qquad g(a) := P(\text{Alice wins} \mid a) = 1 - (1 - a)e^a.$$

Alice's problem is to stop the random walk to maximize $E[g(\text{total})]$, with $0$ for a bust. Let $D(a) = g(a) - \int_a^1 g(x)\,dx$ compare stopping now with drawing once more and stopping. Since $D'(a) = g'(a) + g(a) = ae^a + g(a) \ge 0$, the set $\{D \ge 0\} = [\tau, 1]$ is an interval that the total cannot leave by drawing, so the one-step look-ahead rule is optimal (monotone case of optimal stopping): stop as soon as the total is at least $\tau$. Using $\int_\tau^1 (1-x)e^x\,dx = e - (2 - \tau)e^\tau$, the equation $D(\tau) = 0$ becomes
$$(3 - 2\tau)e^\tau = \tau + e, \qquad \tau \approx 0.5705565283.$$

Let $W(a)$ be Alice's winning probability from total $a < \tau$. Then $W(a) = \int_a^\tau W(x)\,dx + \int_\tau^1 g(x)\,dx$, so $W' = -W$ and $W(a) = e^{\tau - a} \int_\tau^1 g = e^{\tau - a} g(\tau)$. Hence
$$P(\text{Alice wins}) = W(0) = e^\tau g(\tau) = e^\tau - (1 - \tau)e^{2\tau} \approx 0.4249857426.$$
--- notes ---
Going second is an advantage: Bob wins about $57.5\%$ of the time. A Monte Carlo simulation with a few million games confirms the value to about three decimal places.
