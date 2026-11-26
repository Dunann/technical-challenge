Math, difficulty 5: AMC 10/12 #23–25, AIME #1–5, easier HMMT February and PUMaC problems, and harder quant-interview probability puzzles.

=== PROBLEM ===
id: amc10a-2020-p25
type: math
difficulty: 5
category: competition
title: Rerolling Dice to Hit a Sum of Seven
source: AMC 10A 2020, Problem 25 (also AMC 12A 2020, Problem 23)
url: https://artofproblemsolving.com/wiki/index.php/2020_AMC_10A_Problems/Problem_25
tags: probability, optimal strategy, casework
time: 20 min
answer: (A) $\frac{7}{36}$
accept: A | 7/36
--- statement ---
Jason rolls three fair standard six-sided dice. Then he looks at the rolls and chooses a subset of the dice (possibly empty, possibly all three dice) to reroll. After rerolling, he wins if and only if the sum of the numbers face up on the three dice is exactly $7.$ Jason always plays to optimize his chances of winning. What is the probability that he chooses to reroll exactly two of the dice?

$$\textbf{(A) }\ \frac{7}{36} \qquad\textbf{(B) }\ \frac{5}{24} \qquad\textbf{(C) }\ \frac{2}{9} \qquad\textbf{(D) }\ \frac{17}{72} \qquad\textbf{(E) }\ \frac{1}{4}$$
--- hint ---
Compute the winning probability of each option: keep everything, reroll one die, reroll two dice keeping a die showing $a$, reroll all three.
--- hint ---
Rerolling one die wins with probability $\tfrac16$ whenever the two kept dice sum to at most $6$. Rerolling two dice while keeping $a$ wins with probability $\tfrac{6-a}{36}$. Rerolling all three wins with probability $\tfrac{15}{216}$.
--- hint ---
Rerolling two dice is best only when no pair of dice sums to $6$ or less and the smallest die is small enough that $\tfrac{6-a}{36} > \tfrac{15}{216}$.
--- solution ---
The options and their winning probabilities:

- Keep all three: wins only if the sum is already $7$.
- Reroll one die, keeping two dice with sum $s$: wins with probability $\tfrac16$ if $s \le 6$, else $0$.
- Reroll two dice, keeping a die $a$: the two new dice must sum to $7-a$, which happens in $6-a$ of $36$ ways, so the probability is $\tfrac{6-a}{36} \le \tfrac{5}{36}$.
- Reroll all three: the number of ways to get sum $7$ is $\binom{6}{2} = 15$, so the probability is $\tfrac{15}{216} = \tfrac{5}{72}$.

Since $\tfrac{6-a}{36} < \tfrac16$, rerolling exactly two dice is optimal only if no two dice sum to $6$ or less, that is, the two smallest dice sum to at least $7$. It must also beat rerolling all three: $\tfrac{6-a}{36} > \tfrac{5}{72}$ means $a \le 3$, where $a$ is the smallest die. (All comparisons here are strict, so there are no ties.)

Count ordered rolls with smallest die $a \le 3$ and the other two dice each at least $7-a$:

- $a = 1$: the others are $6, 6$: $3$ orders.
- $a = 2$: the others come from $\{5,6\}$: $(2,5,5), (2,5,6), (2,6,6)$ give $3 + 6 + 3 = 12$.
- $a = 3$: the others come from $\{4,5,6\}$: $3+6+6+3+6+3 = 27$.

The total is $42$, so the probability is $\tfrac{42}{216} = \tfrac{7}{36}$, answer $\textbf{(A)}$.

=== PROBLEM ===
id: amc10a-2016-p25
type: math
difficulty: 5
category: competition
title: Three LCM Conditions
source: AMC 10A 2016, Problem 25
url: https://artofproblemsolving.com/wiki/index.php/2016_AMC_10A_Problems/Problem_25
tags: number theory, lcm, prime factorization, counting
time: 15 min
answer: (A) $15$
accept: A | 15
--- statement ---
How many ordered triples $(x,y,z)$ of positive integers satisfy $\text{lcm}(x,y) = 72, \text{lcm}(x,z) = 600,$ and $\text{lcm}(y,z)=900$?

$$\textbf{(A) }\ 15 \qquad\textbf{(B) }\ 16 \qquad\textbf{(C) }\ 24 \qquad\textbf{(D) }\ 27 \qquad\textbf{(E) }\ 64$$
--- hint ---
Factor $72 = 2^3 3^2$, $600 = 2^3 \cdot 3 \cdot 5^2$, $900 = 2^2 3^2 5^2$. The exponents of different primes can be chosen independently.
--- hint ---
Since $5 \nmid 72$, neither $x$ nor $y$ is divisible by $5$. What does that force for $z$?
--- hint ---
For the prime $2$: $x$ must carry $2^3$. For the prime $3$: $y$ must carry $3^2$. Count the remaining freedom.
--- solution ---
Write the exponents of $2, 3, 5$ in $x, y, z$ as $(x_2, x_3, x_5)$ and so on; no other prime can appear.

- Prime $5$: $\max(x_5, y_5) = 0$, so $x_5 = y_5 = 0$, and then $z_5 = 2$. One choice.
- Prime $2$: $\max(y_2, z_2) = 2$, so $y_2, z_2 \le 2$; then $\max(x_2, y_2) = 3$ forces $x_2 = 3$, and $\max(x_2, z_2) = 3$ holds. The pair $(y_2, z_2)$ has both entries at most $2$ and maximum exactly $2$: $9 - 4 = 5$ choices.
- Prime $3$: $\max(x_3, z_3) = 1$, so $x_3, z_3 \le 1$; then $\max(x_3, y_3) = 2$ forces $y_3 = 2$, and $\max(y_3,z_3) = 2$ holds. The pair $(x_3, z_3)$ has maximum exactly $1$: $4 - 1 = 3$ choices.

The total is $1 \cdot 5 \cdot 3 = 15$, answer $\textbf{(A)}$.

=== PROBLEM ===
id: amc12b-2021-p23
type: math
difficulty: 5
category: competition
title: Evenly Spaced Balls in Geometric Bins
source: AMC 12B 2021, Problem 23
url: https://artofproblemsolving.com/wiki/index.php/2021_AMC_12B_Problems/Problem_23
tags: probability, geometric series
time: 15 min
answer: (A) $55$
accept: A | 55
--- statement ---
Three balls are randomly and independently tossed into bins numbered with the positive integers so that for each ball, the probability that it is tossed into bin $i$ is $2^{-i}$ for $i=1,2,3,....$ More than one ball is allowed in each bin. The probability that the balls end up evenly spaced in distinct bins is $\frac pq,$ where $p$ and $q$ are relatively prime positive integers. (For example, the balls are evenly spaced if they are tossed into bins $3,17,$ and $10.$) What is $p+q?$

$$\textbf{(A) }\ 55 \qquad\textbf{(B) }\ 56 \qquad\textbf{(C) }\ 57 \qquad\textbf{(D) }\ 58 \qquad\textbf{(E) }\ 59$$
--- hint ---
An evenly spaced set of distinct bins is $\{a, a+d, a+2d\}$ with $a, d \ge 1$. How many ways can three labeled balls fill it?
--- hint ---
The probability of one particular assignment is $2^{-a} \cdot 2^{-(a+d)} \cdot 2^{-(a+2d)}$. Sum a double geometric series.
--- solution ---
The bins form $\{a, a+d, a+2d\}$ with $a \ge 1$ and $d \ge 1$, and the three balls can be assigned to these bins in $3! = 6$ orders. Hence
$$P = 6 \sum_{a \ge 1} \sum_{d \ge 1} 2^{-a} 2^{-(a+d)} 2^{-(a+2d)} = 6 \sum_{a \ge 1} 8^{-a} \sum_{d \ge 1} 8^{-d} = 6 \cdot \frac17 \cdot \frac17 = \frac{6}{49}.$$
So $p + q = 55$, answer $\textbf{(A)}$.

=== PROBLEM ===
id: amc12a-2016-p24
type: math
difficulty: 5
category: competition
title: Smallest Coefficient for a Cubic With Real Roots
source: AMC 12A 2016, Problem 24
url: https://artofproblemsolving.com/wiki/index.php/2016_AMC_12A_Problems/Problem_24
tags: inequalities, am-gm, vieta, polynomials
time: 15 min
answer: (B) $9$
accept: B | 9
--- statement ---
There is a smallest positive real number $a$ such that there exists a positive real number $b$ such that all the roots of the polynomial $x^3-ax^2+bx-a$ are real. In fact, for this value of $a$ the value of $b$ is unique. What is this value of $b$?

$$\textbf{(A) }\ 8 \qquad\textbf{(B) }\ 9 \qquad\textbf{(C) }\ 10 \qquad\textbf{(D) }\ 11 \qquad\textbf{(E) }\ 12$$
--- hint ---
Show that all three roots are positive when $a, b > 0$.
--- hint ---
By Vieta, the sum and the product of the roots are both equal to $a$. Apply AM-GM.
--- solution ---
For $x \le 0$ every term of $x^3 - ax^2 + bx - a$ is at most $0$ and $-a < 0$, so there are no nonpositive roots. Let the roots be $r, s, t > 0$. By Vieta, $r + s + t = a$ and $rst = a$. AM-GM gives
$$a = rst \le \left(\frac{r+s+t}{3}\right)^3 = \frac{a^3}{27},$$
so $a^2 \ge 27$ and $a \ge 3\sqrt3$. Equality holds exactly when $r = s = t = \sqrt3$, which gives the polynomial $(x - \sqrt3)^3$, so $a = 3\sqrt3$ is attained and $b = rs + st + tr = 3 \cdot 3 = 9$. Answer $\textbf{(B)}$.

=== PROBLEM ===
id: aime-1996-p5
type: math
difficulty: 5
category: competition
title: A Cubic Whose Roots Are Pairwise Sums
source: AIME 1996, Problem 5
url: https://artofproblemsolving.com/wiki/index.php/1996_AIME_Problems/Problem_5
tags: algebra, polynomials, vieta
time: 15 min
answer: $23$
accept: 23
--- statement ---
Suppose that the roots of $x^3+3x^2+4x-11=0$ are $a$, $b$, and $c$, and that the roots of $x^3+rx^2+sx+t=0$ are $a+b$, $b+c$, and $c+a$. Find $t$.
--- hint ---
$t = -(a+b)(b+c)(c+a)$. Rewrite each factor using $a + b + c = -3$.
--- hint ---
$a + b = -3 - c$. A product of the form $(-3-a)(-3-b)(-3-c)$ is a value of the first polynomial.
--- solution ---
Let $P(x) = x^3 + 3x^2 + 4x - 11 = (x-a)(x-b)(x-c)$. Since $a+b+c = -3$, we have $a + b = -3 - c$ and similarly for the others, so
$$t = -(a+b)(b+c)(c+a) = -(-3-c)(-3-a)(-3-b) = -P(-3).$$
Now $P(-3) = -27 + 27 - 12 - 11 = -23$, so $t = 23$.

=== PROBLEM ===
id: aime-2020-i-p5
type: math
difficulty: 5
category: competition
title: Remove One Card to Leave a Sorted Row
source: AIME I 2020, Problem 5
url: https://artofproblemsolving.com/wiki/index.php/2020_AIME_I_Problems/Problem_5
tags: combinatorics, permutations, counting
time: 20 min
answer: $52$
accept: 52
--- statement ---
Six cards numbered $1$ through $6$ are to be lined up in a row. Find the number of arrangements of these six cards where one of the cards can be removed leaving the remaining five cards in either ascending or descending order.
--- hint ---
Count the ascending case and double it; check that no arrangement is counted in both cases.
--- hint ---
An arrangement that becomes ascending after removing one card is the sorted row $123456$ with one card moved to another position. When do two different moves give the same arrangement?
--- solution ---
Ascending case. Such an arrangement is obtained from $123456$ by taking one card out and reinserting it somewhere. There are $6 \cdot 5 = 30$ (card, new position) moves that change the row. Moving card $k$ one step right gives the same row as moving card $k+1$ one step left (both swap the adjacent pair), and these are the only coincidences, so there are $5$ duplicates. That gives $30 - 5 = 25$ non-sorted arrangements, plus the sorted row itself: $26$.

Descending case: also $26$ by symmetry. No arrangement is in both cases: an ascending 5-card subsequence and a descending 5-card subsequence of 6 cards share at least $4$ cards, which cannot be both ascending and descending.

The answer is $26 + 26 = 52$.

=== PROBLEM ===
id: aime-2022-i-p4
type: math
difficulty: 5
category: competition
title: Matching Powers of Two Roots of Unity
source: AIME I 2022, Problem 4
url: https://artofproblemsolving.com/wiki/index.php/2022_AIME_I_Problems/Problem_4
tags: complex numbers, roots of unity, modular arithmetic
time: 20 min
answer: $834$
accept: 834
--- statement ---
Let $w = \dfrac{\sqrt{3} + i}{2}$ and $z = \dfrac{-1 + i\sqrt{3}}{2},$ where $i = \sqrt{-1}.$ Find the number of ordered pairs $(r,s)$ of positive integers not exceeding $100$ that satisfy the equation $i \cdot w^r = z^s.$
--- hint ---
Write $i$, $w$ and $z$ in polar form. All three are roots of unity of order dividing $12$.
--- hint ---
The equation becomes a congruence between angles: $\tfrac{\pi}{2} + \tfrac{\pi r}{6} \equiv \tfrac{2\pi s}{3} \pmod{2\pi}$.
--- solution ---
We have $i = e^{i\pi/2}$, $w = e^{i\pi/6}$ and $z = e^{2\pi i/3}$. Multiplying the angle condition by $\tfrac{6}{\pi}$ gives
$$3 + r \equiv 4s \pmod{12}, \qquad r \equiv 4s - 3 \pmod{12}.$$
If $s \equiv 1 \pmod 3$ then $r \equiv 1 \pmod{12}$; if $s \equiv 2$ then $r \equiv 5$; if $s \equiv 0$ then $r \equiv 9$.

Among $1, \dots, 100$: there are $34, 33, 33$ values of $s$ in the three classes, and $9$ values of $r \equiv 1$, $8$ of $r \equiv 5$, $8$ of $r \equiv 9 \pmod{12}$. The count is $34 \cdot 9 + 33 \cdot 8 + 33 \cdot 8 = 834$.

=== PROBLEM ===
id: aime-2024-i-p4
type: math
difficulty: 5
category: competition
title: Grand Prize Given a Prize
source: AIME I 2024, Problem 4
url: https://artofproblemsolving.com/wiki/index.php/2024_AIME_I_Problems/Problem_4
tags: probability, conditional probability, counting
time: 15 min
answer: $116$
accept: 116
--- statement ---
Jen enters a lottery by picking $4$ distinct numbers from $S=\{1,2,3,\cdots,9,10\}.$ $4$ distinct numbers are randomly chosen from $S.$ She wins a prize if at least two of her numbers were $2$ of the randomly chosen numbers, and wins the grand prize if all four of her numbers were the randomly chosen numbers. The probability of her winning the grand prize given that she won a prize is $\tfrac{m}{n}$ where $m$ and $n$ are relatively prime positive integers. Find $m+n$.
--- hint ---
Fix Jen's numbers and count the $\binom{10}{4}$ possible draws by how many of her numbers they contain.
--- hint ---
It is easier to count the draws that match at most one of her numbers.
--- solution ---
There are $\binom{10}{4} = 210$ equally likely draws. Draws that share no number with Jen: $\binom{6}{4} = 15$. Draws that share exactly one: $4 \binom{6}{3} = 80$. So $210 - 15 - 80 = 115$ draws give a prize, and exactly one of them gives the grand prize. The conditional probability is $\tfrac{1}{115}$ and $m + n = 116$.

=== PROBLEM ===
id: aime-2025-ii-p2
type: math
difficulty: 5
category: competition
title: Divisibility by n Plus Two
source: AIME II 2025, Problem 2
url: https://artofproblemsolving.com/wiki/index.php/2025_AIME_II_Problems/Problem_2
tags: number theory, divisibility
time: 10 min
answer: $49$
accept: 49
--- statement ---
Find the sum of all positive integers $n$ such that $n + 2$ divides the product $3(n + 3)(n^2 + 9)$.
--- hint ---
Reduce the product modulo $n+2$ by replacing $n$ with $-2$.
--- solution ---
Modulo $n + 2$ we have $n \equiv -2$, so $3(n+3)(n^2+9) \equiv 3 \cdot 1 \cdot 13 = 39$. Hence $n + 2 \mid 39$, and since $n + 2 \ge 3$, we get $n + 2 \in \{3, 13, 39\}$, that is $n \in \{1, 11, 37\}$. Each works, and the sum is $49$.

=== PROBLEM ===
id: hmmt-feb-2025-algnt-p4
type: math
difficulty: 5
category: competition
title: A Symmetric Floor Sum
source: HMMT February 2025, Algebra and Number Theory Round, Problem 4
url: https://hmmt-archive.s3.amazonaws.com/tournaments/2025/feb/algnt/problems.pdf
tags: floor function, pairing, divisors
time: 20 min
answer: $-984$
accept: -984
--- statement ---
Let $\lfloor z\rfloor$ denote the greatest integer less than or equal to $z$. Compute
$$\sum_{j=-1000}^{1000}\left\lfloor\frac{2025}{j+0.5}\right\rfloor$$
--- hint ---
The denominators are $\pm 0.5, \pm 1.5, \dots, \pm 999.5$ and one extra value $1000.5$. Pair $x$ with $-x$.
--- hint ---
$\lfloor y \rfloor + \lfloor -y \rfloor$ is $0$ if $y$ is an integer and $-1$ otherwise. When is $\tfrac{2025}{x}$ an integer for $x$ a half-integer?
--- solution ---
The terms $j$ and $-1-j$ for $0 \le j \le 999$ have denominators $x = j + \tfrac12$ and $-x$. The leftover term $j = 1000$ is $\lfloor 2025/1000.5 \rfloor = 2$.

For each pair, $\lfloor 2025/x \rfloor + \lfloor -2025/x \rfloor$ equals $0$ if $2025/x = \tfrac{4050}{2j+1}$ is an integer and $-1$ otherwise. Since $2j+1$ is odd, this happens exactly when $2j + 1$ divides $2025 = 3^4 5^2$. That number has $15$ divisors, all odd, and all except $2025$ itself are at most $1999$, so $14$ pairs contribute $0$ and the other $986$ pairs contribute $-1$.

The sum is $2 - 986 = -984$.

=== PROBLEM ===
id: hmmt-feb-2025-combo-p1
type: math
difficulty: 5
category: competition
title: Circular Arrangements With Small Adjacent Products
source: HMMT February 2025, Combinatorics Round, Problem 1
url: https://hmmt-archive.s3.amazonaws.com/tournaments/2025/feb/comb/problems.pdf
tags: combinatorics, counting, casework
time: 15 min
answer: $56$
accept: 56
--- statement ---
Compute the number of ways to arrange the numbers $1,2,3,4,5,6$, and $7$ around a circle such that the product of every pair of adjacent numbers on the circle is at most 20. (Rotations and reflections count as different arrangements.)
--- hint ---
Which numbers may sit next to $7$? Next to $6$?
--- hint ---
$7$ can only touch $1$ and $2$, and $6$ can only touch $1$, $2$ and $3$. After placing $7$, where can $6$ go?
--- solution ---
Fix the position of $7$ ($7$ choices). Only $1$ and $2$ may be adjacent to $7$, so they fill its two neighboring seats ($2$ orders). The number $6$ may only touch $1$, $2$, $3$; since $1$ and $2$ each have one free neighbor left, $6$ must sit next to one of them and next to $3$ ($2$ choices of side, and then $3$ is forced). The two remaining seats take $4$ and $5$ in either order ($2$ ways), and all products are at most $20$ ($4 \cdot 5 = 20$, and $3$, $1$, $2$ are fine next to $4$ or $5$).

The total is $7 \cdot 2 \cdot 2 \cdot 2 = 56$.

=== PROBLEM ===
id: pumac-2025-combo-a-p4
type: math
difficulty: 5
category: competition
title: Buying Sock Packs Until Everything Pairs Up
source: PUMaC 2025, Combinatorics A, Problem 4
url: https://pumac.princeton.edu/s/PUMaC_2025_Combinatorics_A.pdf
tags: probability, markov chains, parity, expected value
time: 20 min
answer: $8$
accept: 8
--- statement ---
Zongshu is selling socks in packs of $2025$. Each sock in each pack is equally likely to be red, green, or yellow. You buy (a positive number of) packs of socks until you can split all of the socks into pairs of the same color. Find the expected number of packs you buy.
--- hint ---
Only the parities of the three color counts matter. Track a state in $(\mathbb{Z}/2)^3$.
--- hint ---
Each pack adds an independent random vector to the state, so the state performs a random walk on the group $(\mathbb{Z}/2)^3$. You want the expected return time to $0$.
--- hint ---
For an irreducible finite Markov chain, the expected return time to a state $x$ is $1/\pi(x)$, where $\pi$ is the stationary distribution.
--- solution ---
Let $S_k \in (\mathbb{Z}/2)^3$ record the parities of the red, green and yellow counts after $k$ packs; the socks can be paired exactly when $S_k = 0$. Each pack contributes an independent random vector $X$ with a fixed distribution, so $S_k = X_1 + \dots + X_k$ is a random walk on the group $G = (\mathbb{Z}/2)^3$, started at $0$.

The walk is irreducible: a pack can have all $2025$ socks red, which contributes $(1,0,0)$, and similarly $(0,1,0)$ and $(0,0,1)$ occur with positive probability, and these generate $G$. For a random walk on a finite group the uniform distribution is stationary, so $\pi(0) = \tfrac18$. By Kac's formula, the expected return time to $0$ is $1/\pi(0) = 8$.

So the expected number of packs is $8$.

=== PROBLEM ===
id: mm-polya-free-throws
type: math
difficulty: 5
category: brainteaser
title: Free Throws That Feed on Themselves
source: Classic quant-interview puzzle (Pólya urn)
tags: probability, polya urn, induction
time: 15 min
answer: $\frac{1}{99}$
accept: 1/99
--- statement ---
A basketball player takes $100$ free throws. She makes the first and misses the second. For every later shot, the probability that she makes it equals the fraction of her earlier shots that she made. For example, if she made $5$ of her first $8$ shots, she makes the ninth with probability $\tfrac58$. What is the probability that she makes exactly $50$ of the $100$ shots?
--- hint ---
Work out the distribution of the number of makes after $3$ shots and after $4$ shots.
--- hint ---
Conjecture a simple form for the distribution after $n$ shots and prove it by induction on $n$.
--- solution ---
Claim: for $n \ge 2$, after $n$ shots the number of makes is uniform on $\{1, 2, \dots, n-1\}$.

This holds for $n = 2$ (exactly one make). Suppose it holds for $n$. To have $k$ makes after $n+1$ shots, either she had $k$ makes and missed (probability $\tfrac{n-k}{n}$) or $k-1$ makes and made the shot (probability $\tfrac{k-1}{n}$):
$$\frac{1}{n-1} \cdot \frac{n-k}{n} + \frac{1}{n-1} \cdot \frac{k-1}{n} = \frac{1}{n-1} \cdot \frac{n-1}{n} = \frac1n$$
for $1 \le k \le n$ (at the ends one term is absent but the other term is $\tfrac{1}{n-1}\cdot\tfrac{n-1}{n}$). This proves the claim.

With $n = 100$, every count from $1$ to $99$ has probability $\tfrac{1}{99}$, so the answer is $\tfrac{1}{99}$.
--- notes ---
This is the Pólya urn: start with one red and one blue ball, and after each draw return the ball together with another of the same color. The fraction of red balls converges to a uniform random variable.

=== PROBLEM ===
id: mm-coin-race-hh-vs-ht
type: math
difficulty: 5
category: brainteaser
title: A Coin Race Between HH and HT
source: Original
tags: probability, patterns, generating functions, fibonacci
time: 25 min
answer: $\frac{39}{121}$
accept: 39/121
--- statement ---
Alice and Bob each have a fair coin. Every second, both flip their coins at the same time. Alice stops as soon as her last two flips are heads, heads (HH). Bob stops as soon as his last two flips are heads, tails (HT). What is the probability that Alice stops strictly before Bob?
--- hint ---
The two coins are independent, so $P(\text{Alice first}) = \sum_n P(T_A = n)\, P(T_B > n)$, where $T_A$ and $T_B$ are the stopping times.
--- hint ---
Bob has not finished after $n$ flips exactly when his flips so far look like $T\cdots T H \cdots H$. For Alice, the number of length-$n$ sequences that first end in HH at flip $n$ is a Fibonacci number.
--- hint ---
You need $\sum_n F_{n-1} (n+1) x^n$ at $x = \tfrac14$. Differentiate a rational generating function.
--- solution ---
Bob's flips avoid HT through time $n$ exactly when they have the form $T^j H^{n-j}$, so $P(T_B > n) = \tfrac{n+1}{2^n}$.

Alice first finishes at flip $n \ge 2$ exactly when flips $n-1, n$ are HH, flip $n-2$ is T (if $n \ge 3$), and flips $1, \dots, n-3$ contain no HH. The number of such sequences is the Fibonacci number $F_{n-1}$ (with $F_1 = F_2 = 1$), so $P(T_A = n) = \tfrac{F_{n-1}}{2^n}$.

By independence,
$$P(T_A < T_B) = \sum_{n \ge 2} \frac{F_{n-1}}{2^n} \cdot \frac{n+1}{2^n} = \sum_{n\ge 2} (n+1) F_{n-1} x^n \Big|_{x = 1/4} = G'(x)\Big|_{x=1/4},$$
where $G(x) = \sum_{n \ge 2} F_{n-1} x^{n+1} = \dfrac{x^3}{1 - x - x^2}$. Then
$$G'(x) = \frac{3x^2(1 - x - x^2) + x^3(1 + 2x)}{(1 - x - x^2)^2}.$$
At $x = \tfrac14$: $1 - x - x^2 = \tfrac{11}{16}$, the numerator is $\tfrac{3}{16}\cdot\tfrac{11}{16} + \tfrac{1}{64}\cdot\tfrac32 = \tfrac{39}{256}$, and the denominator is $\tfrac{121}{256}$. So the probability is $\tfrac{39}{121}$.
--- notes ---
The same method gives $P(\text{tie}) = \sum_n \frac{F_{n-1}(n-1)}{4^n} = \frac{17}{121}$ and $P(\text{Bob first}) = \frac{65}{121}$. One can also solve a 4-state Markov chain on (Alice's last flip, Bob's last flip). Note that $E[T_A] = 6$ and $E[T_B] = 4$.

=== PROBLEM ===
id: mm-icosahedron-antipode-walk
type: math
difficulty: 5
category: brainteaser
title: A Random Walk Across the Icosahedron
source: Original
tags: probability, random walks, markov chains, expected value
time: 20 min
answer: $15$
accept: 15
--- statement ---
A bug starts at a vertex of a regular icosahedron. Every second it moves along one of the $5$ edges at its current vertex, chosen uniformly at random and independently of earlier moves. What is the expected number of seconds until the bug first reaches the vertex opposite its starting vertex?
--- hint ---
Group the $12$ vertices by their distance from the start: $1$, $5$, $5$, $1$ vertices at distances $0, 1, 2, 3$.
--- hint ---
Describe the five neighbors of a vertex at distance $1$ and of a vertex at distance $2$ by their distances from the start, then write one equation per class.
--- solution ---
The $5$ neighbors of the start form a pentagon, and so do the $5$ neighbors of the opposite vertex. A vertex at distance $1$ is adjacent to the start, to $2$ vertices of its own pentagon and to $2$ vertices at distance $2$. A vertex at distance $2$ is adjacent to $2$ vertices at distance $1$, $2$ of its own pentagon and the target.

Let $E_d$ be the expected remaining time from distance $d$. Then
$$E_0 = 1 + E_1, \qquad E_1 = 1 + \tfrac15 E_0 + \tfrac25 E_1 + \tfrac25 E_2, \qquad E_2 = 1 + \tfrac25 E_1 + \tfrac25 E_2.$$
The last equation gives $E_2 = \tfrac53 + \tfrac23 E_1$. Substituting into the second along with $E_0 = 1 + E_1$:
$$\tfrac35 E_1 = 1 + \tfrac15(1 + E_1) + \tfrac25\left(\tfrac53 + \tfrac23 E_1\right) \implies \tfrac{2}{15} E_1 = \tfrac{28}{15},$$
so $E_1 = 14$ and $E_0 = 15$.
--- notes ---
The same method gives $10$ for the cube (a classic interview question) and $35$ for the dodecahedron.

=== PROBLEM ===
id: mm-factorial-zeros-base-12
type: math
difficulty: 5
category: competition
title: Trailing Zeros of a Factorial in Base 12
source: Original
tags: number theory, legendre formula, digit sums
time: 20 min
answer: $4060$
accept: 4060
--- statement ---
Find the smallest positive integer $n$ such that $n!$, written in base $12$, ends in at least $2025$ zeros.
--- hint ---
Since $12 = 2^2 \cdot 3$, the number of trailing zeros of $n!$ in base $12$ is $\min\left(\floor{v_2(n!)/2},\ v_3(n!)\right)$.
--- hint ---
Legendre's formula in digit-sum form: $v_p(n!) = \dfrac{n - s_p(n)}{p-1}$, where $s_p(n)$ is the sum of the base-$p$ digits of $n$. Both conditions become $n - s_p(n) \ge 4050$.
--- hint ---
$v_p(n!)$ is nondecreasing in $n$, so find the smallest $n$ for each prime separately. Write numbers near $4050$ in base $2$ and base $3$.
--- solution ---
The base-12 trailing zeros of $n!$ number $\min(\floor{v_2(n!)/2}, v_3(n!))$. By Legendre, $v_2(n!) = n - s_2(n)$ and $v_3(n!) = \tfrac{n - s_3(n)}{2}$. So we need
$$v_2(n!) \ge 4050 \quad\text{and}\quad v_3(n!) \ge 2025.$$
Both sides are nondecreasing in $n$, so the answer is the larger of the two individual thresholds.

Prime $2$: $v_2(n!)$ only changes at even $n$. In binary, $4058 = 111111011010_2$ has $9$ ones, so $v_2(4058!) = 4049$; and $4060 = 111111011100_2$ has $9$ ones, so $v_2(4060!) = 4051$. The threshold for $2$ is $n = 4060$.

Prime $3$: $v_3(n!)$ only changes at multiples of $3$. In base $3$, $4056 = 12120020_3$ has digit sum $8$, so $v_3(4056!) = 2024$; then $4059 = 3^2 \cdot 451$ adds $2$, so $v_3(4059!) = 2026$. The threshold for $3$ is $n = 4059$.

The answer is $\max(4060, 4059) = 4060$.
--- notes ---
The two primes compete almost evenly because $v_2(n!)/2 \approx v_3(n!) \approx n/2$; which one is binding depends on the digit sums $s_2(n)$ and $s_3(n)$. As a stretch question, find how many $k \le 2025$ are never attained as the exact number of trailing zeros.

=== PROBLEM ===
id: mm-fe-x-fy-plus-x
type: math
difficulty: 5
category: competition
title: A Functional Equation With a Hidden Linear Solution
source: Original
tags: functional equations, surjectivity, algebra
time: 20 min
answer: $f(x) = x$ and $f(x) = -x$
--- statement ---
Find all functions $f : \R \to \R$ such that
$$f\big(x f(y) + x\big) = xy + f(x)$$
for all real numbers $x$ and $y$.
--- hint ---
Substitute $x = 1$. What does this say about the image of $f$?
--- hint ---
$f$ is surjective, so some $y_0$ satisfies $f(y_0) = -1$. Substitute $y = y_0$.
--- hint ---
You will find that $f$ is linear. Substitute $f(x) = px + q$ into the equation and compare coefficients.
--- solution ---
With $x = 1$: $f(f(y) + 1) = y + f(1)$. The right side takes every real value as $y$ varies, so $f$ is surjective. Pick $y_0$ with $f(y_0) = -1$. Substituting $y = y_0$:
$$f(0) = f(-x + x) = x y_0 + f(x) \quad\text{for all } x,$$
so $f(x) = f(0) - y_0 x$ is linear. Write $f(x) = px + q$. Then
$$f(xf(y) + x) = p\big(x(py + q) + x\big) + q = p^2 xy + p(q+1)x + q,$$
while the right side is $xy + px + q$. Comparing coefficients: $p^2 = 1$ and $p(q+1) = p$, so $q = 0$ and $p = \pm 1$.

Check: for $f(x) = x$, both sides equal $xy + x$; for $f(x) = -x$, the left side is $-(-xy + x) = xy - x$ and the right side is $xy - x$. So the solutions are $f(x) = x$ and $f(x) = -x$.
