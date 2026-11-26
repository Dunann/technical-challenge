Math, difficulty 7: AIME #11–15, the hardest computational HMMT February problems, olympiad and Putnam proof problems (USAMO P1, IMO P1, Putnam A1/B1, EGMO), and hard puzzles. About an hour each for a strong solver.

=== PROBLEM ===
id: aime-2016-ii-p15
type: math
difficulty: 7
category: competition
title: Maximizing One Coordinate Under a Quadratic Constraint
source: AIME II 2016, Problem 15
url: https://artofproblemsolving.com/wiki/index.php/2016_AIME_II_Problems/Problem_15
tags: inequalities, cauchy-schwarz, equality case, algebra
time: 45 min
answer: $863$
accept: 863
--- statement ---
For $1 \leq i \leq 215$ let $a_i = \dfrac{1}{2^{i}}$ and $a_{216} = \dfrac{1}{2^{215}}$. Let $x_1, x_2, \ldots, x_{216}$ be positive real numbers such that $\sum_{i=1}^{216} x_i=1$ and
$$\sum_{1 \leq i < j \leq 216} x_ix_j = \dfrac{107}{215} + \sum_{i=1}^{216} \dfrac{a_i x_i^{2}}{2(1-a_i)}.$$
The maximum possible value of $x_2=\dfrac{m}{n}$, where $m$ and $n$ are relatively prime positive integers. Find $m+n$.
--- hint ---
Rewrite $\sum_{i<j} x_i x_j$ using $\sum x_i = 1$ and simplify the constraint to a single weighted sum of squares.
--- hint ---
The constraint becomes $\sum_i \frac{x_i^2}{1 - a_i} = \frac{1}{215}$. Compute $\sum_i (1 - a_i)$.
--- hint ---
Apply Cauchy-Schwarz to $\left(\sum x_i\right)^2$. What does the equality case say?
--- solution ---
Since $\sum x_i = 1$, we have $\sum_{i<j} x_i x_j = \frac{1 - \sum x_i^2}{2}$. The constraint becomes
$$1 - \sum x_i^2 - \sum \frac{a_i x_i^2}{1 - a_i} = \frac{214}{215}, \qquad\text{that is}\qquad \sum_{i=1}^{216} \frac{x_i^2}{1 - a_i} = \frac{1}{215}.$$
Also $\sum a_i = \left(1 - 2^{-215}\right) + 2^{-215} = 1$, so $\sum (1 - a_i) = 215$. By Cauchy-Schwarz,
$$1 = \Big(\sum x_i\Big)^2 \le \sum \frac{x_i^2}{1 - a_i} \cdot \sum (1 - a_i) = \frac{1}{215} \cdot 215 = 1.$$
Equality must hold, so $x_i = \lambda(1 - a_i)$ for a constant $\lambda$, and $\sum x_i = 1$ gives $\lambda = \frac{1}{215}$. Thus the constraint forces $x_2 = \frac{1 - 1/4}{215} = \frac{3}{860}$, which is therefore the maximum, and $m + n = 863$.

=== PROBLEM ===
id: aime-2021-ii-p11
type: math
difficulty: 7
category: competition
title: Four Logical Students and Four Consecutive Integers
source: AIME II 2021, Problem 11
url: https://artofproblemsolving.com/wiki/index.php/2021_AIME_II_Problems/Problem_11
tags: logic, common knowledge, number theory, casework
time: 45 min
answer: $258$
accept: 258
--- statement ---
A teacher was leading a class of four perfectly logical students. The teacher chose a set $S$ of four integers and gave a different number in $S$ to each student. Then the teacher announced to the class that the numbers in $S$ were four consecutive two-digit positive integers, that some number in $S$ was divisible by $6$, and a different number in $S$ was divisible by $7$. The teacher then asked if any of the students could deduce what $S$ is, but in unison, all of the students replied no. However, upon hearing that all four students replied no, each student was able to determine the elements of $S$. Find the sum of all possible values of the greatest element of $S$.
--- hint ---
List all candidate sets: windows of four consecutive two-digit integers containing a multiple of $6$ and a different multiple of $7$. They come in clusters around a nearby pair (multiple of $6$, multiple of $7$).
--- hint ---
"All replied no" means every element of $S$ lies in at least two candidate windows. In particular, the smallest and the largest element of $S$ must each be shared with another candidate.
--- hint ---
This only happens for the middle window of three consecutive candidate windows. When does a pair of a multiple of $6$ and a multiple of $7$ produce three windows?
--- solution ---
A candidate is a window $\{x, x+1, x+2, x+3\}$ of two-digit integers containing a multiple of $6$ and a different multiple of $7$. Listing them by their smallest element:
$$11, 12 \mid 18 \mid 21 \mid 27, 28 \mid 33, 34, 35 \mid 46, 47, 48 \mid 53, 54 \mid 60 \mid 63 \mid 69, 70 \mid 75, 76, 77 \mid 88, 89, 90 \mid 95, 96.$$
A pair at distance $3$ gives one window (for example $18$–$21$), at distance $2$ two windows ($12$–$14$ gives $11, 12$), and at distance $1$ three windows ($35$–$36$ gives $33, 34, 35$).

Every student said no, so each element of $S$ lies in at least two candidates. The smallest element of $S$ must lie in a candidate starting lower, and the largest in one starting higher. Checking the list, this holds only for the middle window of each triple: $\{34, \dots, 37\}$, $\{47, \dots, 50\}$, $\{76, \dots, 79\}$, $\{89, \dots, 92\}$ (for example, in $\{33, \dots, 36\}$ the number $33$ lies in no other candidate). After hearing that everyone said no, the students know $S$ is one of these four windows, which are pairwise disjoint, so each student can now determine $S$. All four windows are consistent with the story.

The sum of the greatest elements is $37 + 50 + 79 + 92 = 258$.

=== PROBLEM ===
id: aime-2022-ii-p13
type: math
difficulty: 7
category: competition
title: A Coefficient of a Rational Generating Function
source: AIME II 2022, Problem 13
url: https://artofproblemsolving.com/wiki/index.php/2022_AIME_II_Problems/Problem_13
tags: generating functions, combinatorics, modular arithmetic, stars and bars
time: 45 min
answer: $220$
accept: 220
--- statement ---
There is a polynomial $P(x)$ with integer coefficients such that
$$P(x)=\frac{(x^{2310}-1)^6}{(x^{105}-1)(x^{70}-1)(x^{42}-1)(x^{30}-1)}$$
holds for every $0<x<1.$ Find the coefficient of $x^{2022}$ in $P(x)$.
--- hint ---
Rewrite every factor as $1 - x^k$ and expand the denominators as geometric series. Which terms of the numerator matter below degree $2310$?
--- hint ---
The coefficient is the number of nonnegative solutions of $105a + 70b + 42c + 30d = 2022$.
--- hint ---
Reduce this equation modulo $2$, $3$, $5$ and $7$ to pin down each variable's residue.
--- solution ---
For $0 < x < 1$,
$$P(x) = \frac{(1 - x^{2310})^6}{(1 - x^{105})(1-x^{70})(1-x^{42})(1-x^{30})},$$
since the four sign changes in the denominator cancel. Below degree $2310$ the numerator contributes only $1$, so the coefficient of $x^{2022}$ is the number of nonnegative integer solutions of
$$105a + 70b + 42c + 30d = 2022.$$
Modulo $2$: $a$ is even. Modulo $3$: $70 b \equiv b \equiv 0$. Modulo $5$: $42c \equiv 2c \equiv 2$, so $c \equiv 1$. Modulo $7$: $30 d \equiv 2d \equiv 2022 \equiv 6$, so $d \equiv 3$. Write $a = 2a'$, $b = 3b'$, $c = 5c' + 1$, $d = 7d' + 3$:
$$210(a' + b' + c' + d') + 42 + 90 = 2022 \implies a' + b' + c' + d' = 9.$$
The number of nonnegative solutions is $\binom{12}{3} = 220$.

=== PROBLEM ===
id: aime-2025-i-p15
type: math
difficulty: 7
category: competition
title: Sums of Three Cubes Modulo 3 to the 7
source: AIME I 2025, Problem 15
url: https://artofproblemsolving.com/wiki/index.php/2025_AIME_I_Problems/Problem_15
tags: number theory, p-adic valuation, cubes, counting
time: 60 min
answer: $735$
accept: 735
--- statement ---
Let $N$ denote the number of ordered triples of positive integers $(a, b, c)$ such that $a, b, c \leq 3^6$ and $a^3 + b^3 + c^3$ is a multiple of $3^7$. Find the remainder when $N$ is divided by $1000$.
--- hint ---
Split by the $3$-adic valuations of $a, b, c$. Cubes of numbers prime to $3$ are $\equiv \pm 1 \pmod 9$; what does that say about how many of $a, b, c$ can be prime to $3$?
--- hint ---
For $3 \nmid a$, the cube $a^3 \bmod 3^7$ depends only on $a \bmod 3^6$, and $a \mapsto a^3$ is a bijection from the units mod $3^6$ onto the cubes of units mod $3^7$ (count both sides).
--- hint ---
If exactly two of the numbers are prime to $3$, the third value and one of the two determine the last one uniquely. If none is prime to $3$, divide everything by $3$ and repeat the argument one level down.
--- solution ---
Units modulo $3^7$ form a cyclic group of order $2 \cdot 3^6$; the cube map has kernel of size $3$, so its image has $2\cdot 3^5 = 486$ elements, namely the units $\equiv \pm 1 \pmod 9$. Since $(a + 3^6 t)^3 \equiv a^3 \pmod{3^7}$, the cube of a unit depends only on $a \bmod 3^6$, and the $486$ numbers $a \le 3^6$ with $3 \nmid a$ map bijectively onto the $486$ unit cubes.

Case 1: some of $a, b, c$ are prime to $3$. Their cubes are $\pm 1 \pmod 9$ and the others' cubes are $0 \pmod{27}$. One unit gives a sum $\equiv \pm 1 \pmod 3$; three units give $\pm 1$ or $\pm 3 \pmod 9$. So exactly two are units, and then $x^3 \equiv -(y^3 + z^3) \pmod{3^7}$, where $y$ is the other unit and $z$ the non-unit: the right side is a unit $\equiv \mp 1 \pmod 9$, so exactly one $x \le 3^6$ works. Count: $3$ positions for the non-unit, $486$ choices of $y$, $3^6 - 486 = 243$ choices of $z$: $3 \cdot 486 \cdot 243 = 354294$.

Case 2: all three are divisible by $3$. Write $a = 3a'$ etc. with $a', b', c' \le 3^5$; we need $a'^3 + b'^3 + c'^3 \equiv 0 \pmod{3^4}$. The same argument modulo $81$: unit cubes mod $81$ are the $18$ units $\equiv \pm1 \pmod 9$, each hit by $\frac{162}{18} = 9$ units $a' \le 243$. Exactly two of $a', b', c'$ must be units, giving $3 \cdot 162 \cdot 81 \cdot 9 = 354294$.

Case 3: all of $a', b', c'$ divisible by $3$: $a' = 3a''$ with $a'' \le 81$, and we need $a''^3 + b''^3 + c''^3 \equiv 0 \pmod 3$, that is $a'' + b'' + c'' \equiv 0 \pmod 3$: $81^3/3 = 177147$ triples.

Total: $N = 354294 + 354294 + 177147 = 885735 = 5 \cdot 3^{11}$, and $N \bmod 1000 = 735$.

=== PROBLEM ===
id: hmmt-feb-2025-algnt-p9
type: math
difficulty: 7
category: competition
title: Interpolating the Squares Modulo a Prime
source: HMMT February 2025, Algebra and Number Theory Round, Problem 9
url: https://hmmt-archive.s3.amazonaws.com/tournaments/2025/feb/algnt/problems.pdf
tags: polynomials, finite fields, lagrange interpolation, power sums
time: 50 min
answer: $1037$
accept: 1037
--- statement ---
Let $f$ be the unique polynomial of degree at most $2026$ such that for all $n \in\{1,2,3, \ldots, 2027\}$,
$$f(n)= \begin{cases}1 & \text { if } n \text { is a perfect square } \\ 0 & \text { otherwise }\end{cases}$$
Suppose that $\frac{a}{b}$ is the coefficient of $x^{2025}$ in $f$, where $a$ and $b$ are integers such that $\operatorname{gcd}(a, b)=1$. Compute the unique integer $r$ between $0$ and $2026$ (inclusive) such that $a-r b$ is divisible by $2027$. (Note that $2027$ is prime.)
--- hint ---
Work in $\mathbb{F}_p$ with $p = 2027$. The interpolation nodes $1, \dots, 2027$ are all of $\mathbb{F}_p$, and the denominators in Lagrange interpolation are not divisible by $p$.
--- hint ---
For $g \in \mathbb{F}_p[x]$, $\sum_{x \in \mathbb{F}_p} x^k$ is $-1$ if $k > 0$ and $(p-1) \mid k$, and $0$ otherwise (with $0^0 = 1$). Apply this to $g(x) = x f(x)$.
--- solution ---
Let $p = 2027$ and reduce modulo $p$. The Lagrange denominators are products of differences of distinct elements of $\{1, \dots, p\}$, which are not divisible by $p$, so the coefficient $\frac ab$ reduces to a well-defined element of $\mathbb{F}_p$, namely $r$.

Recall $\sum_{x \in \mathbb{F}_p} x^k = -1$ if $k > 0$ and $(p-1) \mid k$, and $0$ otherwise. So for $g(x) = \sum b_k x^k$ of degree at most $p$, $-\sum_{x \in \mathbb{F}_p} g(x) = b_{p-1}$. Take $g(x) = x f(x)$, whose coefficient of $x^{p-1} = x^{2026}$ is the coefficient of $x^{2025}$ in $f$. Since $f(x) = 1$ exactly at the squares $1^2, \dots, 45^2$ among $1, \dots, 2027$ (note $45^2 = 2025$ and $46^2 > 2027$),
$$r \equiv -\sum_{x} x f(x) = -(1^2 + 2^2 + \cdots + 45^2) = -\frac{45 \cdot 46 \cdot 91}{6} = -31395 \pmod{2027}.$$
Since $16 \cdot 2027 = 32432$, we get $-31395 \equiv 1037$. So $r = 1037$.

=== PROBLEM ===
id: hmmt-feb-2025-combo-p8
type: math
difficulty: 7
category: competition
title: Distinct Values After Repeated Local Maxima
source: HMMT February 2025, Combinatorics Round, Problem 8
url: https://hmmt-archive.s3.amazonaws.com/tournaments/2025/feb/comb/problems.pdf
tags: probability, expected value, linearity of expectation, order statistics
time: 45 min
answer: $\frac{2025}{101}$
accept: 2025/101
--- statement ---
Albert writes $2025$ numbers $a_{1}, \ldots, a_{2025}$ in a circle on a blackboard. Initially, each of the numbers is uniformly and independently sampled at random from the interval $[0,1]$. Then, each second, he *simultaneously* replaces $a_{i}$ with $\max \left(a_{i-1}, a_{i}, a_{i+1}\right)$ for all $i=1,2, \ldots, 2025$ (where $a_{0}=a_{2025}$ and $a_{2026}=a_{1}$). Compute the expected value of the number of distinct values remaining after $100$ seconds.
--- hint ---
After $k$ seconds, $a_i$ equals the maximum of the $2k+1$ original values centered at $i$.
--- hint ---
Each surviving value occupies a contiguous arc. So the number of distinct values equals the number of indices $i$ with $a_i \ne a_{i+1}$ after $k$ seconds.
--- hint ---
$a_i$ and $a_{i+1}$ are maxima of windows that differ only in their two end positions. When are these maxima different?
--- solution ---
Values are distinct with probability $1$. After $k$ seconds, $a_{i,k} = \max(a_{i-k}, \dots, a_{i+k})$ (original values). A given original value $a_c$ appears at $i$ iff the window around $i$ contains $c$ but none of the nearest larger values on either side of $c$; these $i$ form a contiguous arc. Hence, for $k = 100$ (where windows of length $2k + 2 = 202$ are much shorter than the circle), the number of distinct values equals the number of indices $i$ with $a_{i,k} \ne a_{i+1,k}$.

The two windows $[i - k, i + k]$ and $[i + 1 - k, i + 1 + k]$ have the same maximum unless the maximum of the $2k + 2$ values $a_{i-k}, \dots, a_{i+k+1}$ is at one of the two ends. By symmetry each position is the maximum with probability $\frac{1}{2k+2}$, so
$$P(a_{i,k} \ne a_{i+1,k}) = \frac{2}{2k+2} = \frac{1}{k+1}.$$
By linearity, the expected number of distinct values is $\frac{2025}{k+1} = \frac{2025}{101}$.

=== PROBLEM ===
id: usamo-2014-p1
type: math
difficulty: 7
category: competition
title: Product of Shifted Squares of Real Roots
source: USAMO 2014, Problem 1
url: https://artofproblemsolving.com/wiki/index.php/2014_USAMO_Problems/Problem_1
tags: polynomials, complex numbers, inequalities, proof
time: 40 min
answer: $16$
accept: 16
--- statement ---
Let $a,b,c,d$ be real numbers such that $b-d \ge 5$ and all zeros $x_1, x_2, x_3,$ and $x_4$ of the polynomial $P(x)=x^4+ax^3+bx^2+cx+d$ are real. Find the smallest value the product $(x_1^2+1)(x_2^2+1)(x_3^2+1)(x_4^2+1)$ can take.
--- hint ---
Factor $x_j^2 + 1 = (x_j - i)(x_j + i)$.
--- hint ---
The product equals $P(i)P(-i) = |P(i)|^2$. Compute $P(i)$ in terms of $a, b, c, d$.
--- hint ---
For the equality case, try a polynomial with a single repeated root.
--- solution ---
Since $P(x) = \prod (x - x_j)$,
$$\prod_{j=1}^4 (x_j^2 + 1) = \prod_j (x_j - i)(x_j + i) = P(i) P(-i).$$
Now $P(i) = 1 - ai - b + ci + d = (1 - b + d) + (c - a)i$, and $P(-i) = \overline{P(i)}$ because the coefficients are real. So
$$\prod_j (x_j^2 + 1) = (b - d - 1)^2 + (c - a)^2 \ge (5 - 1)^2 = 16,$$
using $b - d - 1 \ge 4 > 0$.

Equality: take all roots equal to $1$, so $P(x) = (x-1)^4 = x^4 - 4x^3 + 6x^2 - 4x + 1$. Then $b - d = 5$, $c - a = 0$, and the product is $2^4 = 16$. The smallest value is $16$.

=== PROBLEM ===
id: usamo-2017-p1
type: math
difficulty: 7
category: competition
title: Coprime Pairs With a Plus b Dividing a to the b Plus b to the a
source: USAMO 2017, Problem 1
url: https://artofproblemsolving.com/wiki/index.php/2017_USAMO_Problems/Problem_1
tags: number theory, construction, modular arithmetic, proof
time: 60 min
--- statement ---
Prove that there are infinitely many distinct pairs $(a,b)$ of relatively prime positive integers $a>1$ and $b>1$ such that $a^b+b^a$ is divisible by $a+b$.
--- hint ---
Look for a family with $a + b$ of a simple shape, for example $a$ and $b$ symmetric around a number $m$: $a = m - 1$, $b = m + 1$.
--- hint ---
With $a = 2n - 1$ and $b = 2n + 1$ we have $a + b = 4n$. Check divisibility by $n$ and by $4$ separately.
--- hint ---
Modulo $n$, $a \equiv -1$ and $b \equiv 1$. Modulo $4$, one of $a, b$ is $1$ and the other $3$. When are $4$ and $n$ coprime?
--- solution ---
Let $n \ge 3$ be odd and set $a = 2n - 1$, $b = 2n + 1$. Both exceed $1$, they are odd and differ by $2$, so $\gcd(a, b) = 1$, and $a + b = 4n$.

Modulo $n$: $a \equiv -1$ and $b \equiv 1$, so $a^b + b^a \equiv (-1)^b + 1 = 0$ because $b$ is odd.

Modulo $4$: since $n$ is odd, $2n \equiv 2 \pmod 4$, so $a \equiv 1$ and $b \equiv 3 \pmod 4$. Then $a^b \equiv 1$ and $b^a \equiv 3^a \equiv 3 \pmod 4$ (as $a$ is odd), so $a^b + b^a \equiv 0 \pmod 4$.

Since $n$ is odd, $\gcd(4, n) = 1$, so $4n = a + b$ divides $a^b + b^a$. Different odd $n \ge 3$ give different pairs, so there are infinitely many. (Example: $n = 3$ gives $(5, 7)$ with $5^7 + 7^5 = 94932 = 12 \cdot 7911$.)

=== PROBLEM ===
id: usamo-2025-p1
type: math
difficulty: 7
category: competition
title: Large Digits of n to the k in Base 2n
source: USAMO 2025, Problem 1 (also USAJMO 2025, Problem 2)
url: https://artofproblemsolving.com/wiki/index.php/2025_USAMO_Problems/Problem_1
tags: number theory, base representation, floor function, proof
time: 60 min
--- statement ---
Let $k$ and $d$ be positive integers. Prove that there exists a positive integer $N$ such that for every odd integer $n>N$, the digits in the base-$2n$ representation of $n^k$ are all greater than $d$.
--- hint ---
Since $n^k < (2n)^k$, there are at most $k$ digits. Write the $i$-th digit (from the right, starting at $i = 0$) as $\floor{n^k / (2n)^i} \bmod 2n$ and simplify.
--- hint ---
$\floor{n^k/(2n)^i} = \floor{n^{k-i}/2^i}$. Show that $\floor{x / 2^i} \bmod 2n = \floor{(x \bmod 2^{i+1} n)/2^i}$.
--- hint ---
For $x = n^{k-i}$ with $i \le k - 1$ and $n$ odd, the remainder $x \bmod 2^{i+1}n$ is a positive multiple of $n$.
--- solution ---
We show $N = 2^{k-1}(d+1)$ works. Let $n > N$ be odd and let $a_i$ be the $i$-th base-$2n$ digit of $n^k$ ($i = 0$ is the units digit). As $n^k < (2n)^k$, only $i = 0, \dots, k-1$ matter, and
$$a_i = \floor{\frac{n^k}{(2n)^i}} \bmod 2n = \floor{\frac{n^{k-i}}{2^i}} \bmod 2n.$$
Write $n^{k-i} = Q \cdot 2^{i+1} n + R$ with $0 \le R < 2^{i+1}n$. Then $\floor{n^{k-i}/2^i} = 2nQ + \floor{R/2^i}$ and $0 \le \floor{R/2^i} < 2n$, so $a_i = \floor{R / 2^i}$.

Since $k - i \ge 1$, $n$ divides both $n^{k-i}$ and $2^{i+1}n$, so $n \mid R$. Also $R \ne 0$: otherwise $2^{i+1} \mid n^{k-i}$, impossible for odd $n$. Hence $R \ge n$ and
$$a_i \ge \floor{\frac{n}{2^i}} \ge \floor{\frac{n}{2^{k-1}}} \ge d + 1,$$
because $n > 2^{k-1}(d+1)$. So every digit of $n^k$ in base $2n$ exceeds $d$ (and the leading digit $a_{k-1}$ is nonzero, so there are exactly $k$ digits).

=== PROBLEM ===
id: imo-2019-p1
type: math
difficulty: 7
category: competition
title: A Functional Equation on the Integers
source: IMO 2019, Problem 1
url: https://artofproblemsolving.com/wiki/index.php/2019_IMO_Problems/Problem_1
tags: functional equations, integers, linear functions, proof
time: 40 min
answer: $f(x) = 0$ for all $x$, or $f(x) = 2x + c$ for an integer constant $c$
--- statement ---
Let $\mathbb{Z}$ be the set of integers. Determine all functions $f : \mathbb{Z} \to \mathbb{Z}$ such that, for all integers $a$ and $b$,
$$f(2a) + 2f(b) = f(f(a + b)).$$
--- hint ---
Compare the equation for $(a, b)$ with the equation for $(0, a + b)$: both contain $f(f(a+b))$.
--- hint ---
You should get $f(2a) + 2f(b) = f(0) + 2f(a + b)$. Set $a = 1$.
--- solution ---
Write $Q(a, b)$ for the equation. $Q(0, a+b)$ gives $f(0) + 2f(a + b) = f(f(a+b))$, so comparing with $Q(a, b)$:
$$f(2a) + 2f(b) = f(0) + 2f(a + b) \quad \text{for all } a, b.$$
With $a = 1$: $f(b + 1) - f(b) = \frac{f(2) - f(0)}{2}$ for all $b$. So $f$ has constant differences: $f(x) = mx + c$ for integers $m, c$.

Substituting into the original equation: the left side is $2ma + c + 2mb + 2c = 2m(a + b) + 3c$, and the right side is $m\big(m(a+b) + c\big) + c = m^2(a + b) + mc + c$. Matching for all $a, b$: $2m = m^2$ and $3c = mc + c$. If $m = 0$ then $c = 0$; if $m = 2$ then any $c$ works.

So the solutions are $f(x) = 0$ and $f(x) = 2x + c$ for any integer $c$, and both satisfy the equation by the computation above.

=== PROBLEM ===
id: imo-2014-p1
type: math
difficulty: 7
category: competition
title: A Unique Index Between an Average and the Next Term
source: IMO 2014, Problem 1
url: https://artofproblemsolving.com/wiki/index.php/2014_IMO_Problems/Problem_1
tags: sequences, inequalities, monotonicity, proof
time: 45 min
--- statement ---
Let $a_0<a_1<a_2<\cdots$ be an infinite sequence of positive integers. Prove that there exists a unique integer $n\ge1$ such that
$$a_n<\frac{a_0+a_1+\cdots + a_n}{n}\le a_{n+1}.$$
--- hint ---
Clear denominators. Both inequalities compare $a_0 + \cdots + a_n$ with $n$ times a term.
--- hint ---
Define $d_n = (a_0 + a_1 + \cdots + a_n) - n a_n$. Rewrite both inequalities in terms of $d_n$ and $d_{n+1}$.
--- hint ---
Show $(d_n)$ is a strictly decreasing sequence of integers with $d_1 > 0$.
--- solution ---
Let $S_n = a_0 + \cdots + a_n$ and $d_n = S_n - n a_n$ for $n \ge 1$. The left inequality $a_n < S_n / n$ is $d_n > 0$. The right inequality $S_n \le n a_{n+1}$ is equivalent to $S_{n+1} - (n+1)a_{n+1} \le 0$, that is, $d_{n+1} \le 0$. So we need a unique $n \ge 1$ with
$$d_n > 0 \ge d_{n+1}.$$
Now $d_1 = a_0 > 0$, and
$$d_{n+1} - d_n = a_{n+1} - (n+1)a_{n+1} + n a_n = n(a_n - a_{n+1}) \le -n < 0.$$
So $(d_n)$ is a strictly decreasing sequence of integers, decreasing by at least $n$ at step $n$; hence it is eventually negative. Since it starts positive, there is exactly one index $n \ge 1$ where it passes from positive to nonpositive, that is, with $d_n > 0 \ge d_{n+1}$. This $n$ satisfies the required inequalities and is unique.

=== PROBLEM ===
id: putnam-2019-a1
type: math
difficulty: 7
category: competition
title: Values of A Cubed Plus B Cubed Plus C Cubed Minus 3ABC
source: Putnam 2019, Problem A1
url: https://kskedlaya.org/putnam-archive/2019.pdf
tags: number theory, factorization, modular arithmetic, proof
time: 45 min
answer: All nonnegative integers not congruent to $3$ or $6 \pmod 9$
--- statement ---
Determine all possible values of the expression
$$A^3+B^3+C^3-3ABC$$
where $A, B$, and $C$ are nonnegative integers.
--- hint ---
Use $A^3 + B^3 + C^3 - 3ABC = (A + B + C)(A^2 + B^2 + C^2 - AB - BC - CA)$. Assume $A$ is the smallest and write $B = A + b$, $C = A + c$.
--- hint ---
You get $X = (b^2 - bc + c^2)(3A + b + c)$. Small choices of $(b, c)$ give all values $3A + 1$, $3A + 2$, $9A + 9$.
--- hint ---
For the converse, show that if $3 \mid X$ then $9 \mid X$: compare both factors with $b + c$ modulo $3$.
--- solution ---
The answer is all nonnegative integers not congruent to $3$ or $6 \pmod 9$. Let $X = A^3 + B^3 + C^3 - 3ABC$ and assume $A = \min(A,B,C)$, $B = A + b$, $C = A + c$ with $b, c \ge 0$. Then
$$X = (A + B + C)\big(A^2 + B^2 + C^2 - AB - BC - CA\big) = (3A + b + c)(b^2 - bc + c^2).$$

Attained values: $(b, c) = (0, 0)$ gives $0$; $(0, 1)$ gives $3A + 1$; $(1, 1)$ gives $3A + 2$; $(1, 2)$ gives $3(3A + 3) = 9A + 9$. As $A \ge 0$ varies, these cover $0$, all positive integers not divisible by $3$, and all positive multiples of $9$.

Restrictions: $X \ge 0$ since $b^2 - bc + c^2 = (b - c/2)^2 + 3c^2/4 \ge 0$. If $3 \mid X$: we have $3A + b + c \equiv b + c$ and $b^2 - bc + c^2 = (b + c)^2 - 3bc \equiv (b+c)^2 \pmod 3$. So $3 \mid X$ forces $3 \mid b + c$, and then both factors are divisible by $3$, so $9 \mid X$. Hence no value is $\equiv 3$ or $6 \pmod 9$.
--- notes ---
$X$ is the determinant of the circulant matrix with first row $(A, B, C)$, and the norm form of $\Z[T]/(T^3 - 1)$, which explains why its set of values is closed under multiplication.

=== PROBLEM ===
id: putnam-2025-a1
type: math
difficulty: 7
category: competition
title: Coprimality After Repeatedly Applying 2x Plus 1
source: Putnam 2025, Problem A1
url: https://kskedlaya.org/putnam-archive/2025.pdf
tags: number theory, gcd, monovariants, proof
time: 50 min
--- statement ---
Let $m_0$ and $n_0$ be distinct positive integers. For every positive integer $k$, define $m_k$ and $n_k$ to be the relatively prime positive integers such that
$$\frac{m_k}{n_k} = \frac{2m_{k-1} + 1}{2n_{k-1}+1}.$$
Prove that $2m_k+1$ and $2n_k+1$ are relatively prime for all but finitely many positive integers $k$.
--- hint ---
Let $d_k = \gcd(2m_k + 1, 2n_k + 1)$, which is odd. Express $m_{k+1} - n_{k+1}$ in terms of $m_k - n_k$ and $d_k$.
--- hint ---
$m_{k+1} - n_{k+1} = \frac{2(m_k - n_k)}{d_k}$. Look at the largest odd divisor of $m_k - n_k$.
--- solution ---
Let $d_k = \gcd(2m_k + 1, 2n_k + 1)$; it is odd. Then $m_{k+1} = \frac{2m_k + 1}{d_k}$, $n_{k+1} = \frac{2n_k+1}{d_k}$, and
$$m_{k+1} - n_{k+1} = \frac{2(m_k - n_k)}{d_k}.$$
In particular $m_k \ne n_k$ for all $k$, and $d_k \mid 2(m_k - n_k)$ with $d_k$ odd, so $d_k$ divides the odd part of $m_k - n_k$. Let $\mathrm{Odd}(r)$ be the largest odd divisor of a nonzero integer $r$, taken positive. Then
$$\mathrm{Odd}(m_{k+1} - n_{k+1}) = \frac{\mathrm{Odd}(m_k - n_k)}{d_k} \le \mathrm{Odd}(m_k - n_k),$$
with equality if and only if $d_k = 1$. So $\mathrm{Odd}(m_k - n_k)$ is a nonincreasing sequence of positive integers, and it drops (by a factor of at least $3$) at every $k$ with $d_k > 1$. A positive integer can drop only finitely many times, so $d_k = 1$ for all but finitely many $k$, which is the claim.

=== PROBLEM ===
id: egmo-2019-p1
type: math
difficulty: 7
category: competition
title: A Cyclic System With ab Plus bc Plus ca Equal to One
source: EGMO 2019, Problem 1
url: https://www.egmo.org/egmos/egmo8/paper-day1-English.pdf
tags: algebra, systems of equations, symmetric expressions, proof
time: 40 min
answer: $(0,1,1), (0,-1,-1), (1,0,1), (-1,0,-1), (1,1,0), (-1,-1,0), \pm\left(\tfrac{1}{\sqrt3}, \tfrac{1}{\sqrt3}, \tfrac{1}{\sqrt3}\right)$
--- statement ---
Find all triples $(a, b, c)$ of real numbers such that $ab + bc + ca = 1$ and
$$a^2b + c = b^2c + a = c^2a + b.$$
--- hint ---
Use $ab = 1 - bc - ca$ to rewrite $a^2 b$ inside the first equality $a^2b + c = b^2c + a$.
--- hint ---
You should get $c(a^2 + ab + b^2 - 1) = 0$, and two analogous equations. Treat the case where one variable is $0$ separately.
--- hint ---
If $abc \ne 0$, add the three quadratic equations and use $ab + bc + ca = 1$.
--- solution ---
From $ab = 1 - bc - ca$: $a^2 b = a - abc - a^2 c$. Substituting into $a^2 b + c = b^2 c + a$ gives $c - abc - a^2c = b^2 c$, that is,
$$c\,(a^2 + ab + b^2 - 1) = 0.$$
Similarly $a(b^2 + bc + c^2 - 1) = 0$ and $b(c^2 + ca + a^2 - 1) = 0$.

If $c = 0$: then $ab = 1$ and the equations read $a^2 b = a = b$. So $a = b$ and $a^2 = ab = 1$, giving $a = b = \pm 1$ (and then $a^2 b = a$ holds). So $(1,1,0)$ and $(-1,-1,0)$; by the cyclic symmetry, $a = 0$ gives $(0, 1, 1), (0,-1,-1)$ and $b = 0$ gives $(1, 0, 1), (-1, 0, -1)$. All six satisfy the system.

If $abc \ne 0$: then $a^2 + ab + b^2 = b^2 + bc + c^2 = c^2 + ca + a^2 = 1$. Adding and using $ab + bc + ca = 1$: $2(a^2 + b^2 + c^2) + 1 = 3$, so $a^2 + b^2 + c^2 = 1 = ab + bc + ca$. Then $(a - b)^2 + (b - c)^2 + (c - a)^2 = 2(a^2+b^2+c^2) - 2(ab+bc+ca) = 0$, so $a = b = c$ and $3a^2 = 1$: $a = b = c = \pm\frac{1}{\sqrt3}$. These satisfy the system (all three expressions equal $a^3 + a$).

So there are eight solutions: the six with a zero coordinate listed above and $\pm\left(\frac{1}{\sqrt3}, \frac{1}{\sqrt3}, \frac{1}{\sqrt3}\right)$.

=== PROBLEM ===
id: janestreet-2024-11-beside-the-point
type: math
difficulty: 7
category: brainteaser
title: An Equidistant Point on the Nearest Side
source: Jane Street puzzle, November 2024 (Beside the Point)
url: https://www.janestreet.com/puzzles/beside-the-point-index/
tags: geometric probability, integration, perpendicular bisector, polar coordinates
time: 60 min
answer: $\frac{1 + 2\pi - \ln 4}{12} \approx 0.4914075788$
accept: 0.4914075788 | 0.491407579 | 0.49140758 | 0.4914076 | 0.491408 | (1+2pi-ln4)/12 | (1+2π-ln4)/12
--- statement ---
A red point and a blue point are chosen independently and uniformly at random from the interior of a square. What is the probability that some point on the side of the square nearest to the blue point is equally far from the blue point and from the red point? Give the exact value, or a decimal to $10$ places.

(Puzzle by Jane Street, summarized in our own words; see the link for the original.)
--- hint ---
Put the square at $[0,1]^2$ and, by symmetry, assume the blue point $B = (x, y)$ is nearest to the bottom side, with endpoints $V_0 = (0,0)$ and $V_1 = (1,0)$. For a point $P$ moving along that side, $|PB|^2 - |PR|^2$ is a linear function of its position.
--- hint ---
So the condition holds exactly when the red point $R$ lies in exactly one of the two disks centered at $V_0$ and $V_1$ that pass through $B$. Both circles pass through $B$, so the lens between them has a simple shape.
--- hint ---
The area of the symmetric difference inside the square is $\frac{\pi}{4}(r_0^2 + r_1^2) - (r_0^2\alpha_0 + r_1^2\alpha_1 - y)$, where $r_j = |BV_j|$ and $\alpha_j$ is the angle of $B$ seen from $V_j$. Integrate over $B$ using polar coordinates around $V_0$.
--- solution ---
Setup. By symmetry, take $B = (x, y)$ in the triangle $T = \{0 \le y \le x,\ x + y \le 1\}$ (blue nearest to the bottom side); the answer is $4\int_T A(B)\,dB$, where $A(B)$ is the area of the set of good red points. For $P = (t, 0)$, $|PB|^2 - |PR|^2$ is linear in $t$, so it vanishes somewhere on $[0,1]$ iff its values at $V_0$ and $V_1$ have opposite signs (or one is $0$): $R$ must lie in exactly one of the disks $D_j$ centered at $V_j$ with radius $r_j = |BV_j|$.

Area for fixed $B$. For $B \in T$ we have $r_0, r_1 \le 1$, so $D_j$ meets the square in a quarter disk of area $\frac{\pi r_j^2}{4}$. The two circles meet exactly at $B$ (above the side), so $D_0 \cap D_1$ inside the square is bounded by the arc of circle $1$ left of $x$ and the arc of circle $0$ right of $x$. Each piece is a circular sector minus a triangle: with $\alpha_0 = \arctan\frac yx$ and $\alpha_1 = \arctan\frac{y}{1-x}$,
$$|D_0 \cap D_1 \cap [0,1]^2| = \frac{r_0^2\alpha_0 - xy}{2} + \frac{r_1^2\alpha_1 - (1-x)y}{2} = \frac{r_0^2\alpha_0 + r_1^2\alpha_1 - y}{2}.$$
So $A(B) = \frac{\pi}{4}(r_0^2 + r_1^2) - (r_0^2\alpha_0 + r_1^2\alpha_1 - y)$.

Integration. The reflection $x \mapsto 1 - x$ preserves $T$ and swaps the indices, so
$$P = 4\left[\frac{\pi}{2}\int_T r_0^2 - 2\int_T r_0^2\alpha_0 + \int_T y\right].$$
Direct computation gives $\int_T y = \frac{1}{24}$ and $\int_T (x^2 + y^2) = \frac{1}{12}$. In polar coordinates around $V_0$, $T = \{0 \le \alpha \le \frac\pi4,\ 0 \le r \le \frac{1}{\cos\alpha + \sin\alpha}\}$, so
$$\int_T r_0^2\alpha_0 = \int_0^{\pi/4} \frac{\alpha\,d\alpha}{4(1 + \sin 2\alpha)^2} = \frac{1}{16}\int_0^{\pi/2}\frac{\beta\,d\beta}{(1+\sin\beta)^2}.$$
With $\beta = \frac\pi2 - 2\varphi$ we get $1 + \sin\beta = 2\cos^2\varphi$, and the last integral becomes $\int_0^{\pi/4}\left(\frac\pi4 - \varphi\right)\sec^4\varphi\,d\varphi$. Integrating by parts with $\int\sec^4 = \tan\varphi + \frac{\tan^3\varphi}{3}$:
$$\int_0^{\pi/4}\left(\tan\varphi + \frac{\tan^3\varphi}{3}\right)d\varphi = \frac{\ln 2}{2} + \frac13\left(\frac12 - \frac{\ln 2}{2}\right) = \frac16 + \frac{\ln 2}{3}.$$
So $\int_T r_0^2\alpha_0 = \frac{1}{96} + \frac{\ln 2}{48}$, and
$$P = 4\left[\frac{\pi}{24} - \frac{1}{48} - \frac{\ln 2}{24} + \frac1{24}\right] = \frac{1 + 2\pi - 2\ln 2}{12} = \frac{1 + 2\pi - \ln 4}{12} \approx 0.4914075788.$$
--- notes ---
A direct numerical double integral of $A(B)$ and a Monte Carlo simulation both agree with this value.

=== PROBLEM ===
id: mm-bust-duel-three-players
type: math
difficulty: 7
category: brainteaser
title: Bust Duel With Three Players
source: Original
tags: probability, optimal stopping, renewal theory, game theory
time: 60 min
answer: $\approx 0.2859156712$
accept: 0.2859156712 | 0.285915671 | 0.28591567 | 0.2859157 | 0.285916
--- statement ---
Alice, Bob and Carol play in that order. On a turn, the player draws numbers independently and uniformly at random from $[0, 1]$, one at a time, adding each to a running total that starts at $0$. The player must draw at least once, and after each draw may stop or draw again. A player whose total exceeds $1$ busts. Each player knows the final totals (or busts) of the players before them.

Among the players who did not bust, the one with the largest total wins (ties have probability $0$, and Carol cannot bust on her first draw, so someone always wins). Each player plays to maximize their own probability of winning. What is the probability that Alice wins? Give the answer to $10$ decimal places.
--- hint ---
Work backward. Carol simply draws until she beats the best surviving total $m$. Show that she fails with probability $g(m) = 1 - (1 - m)e^m$, using the fact that the expected number of partial sums of uniforms in $[t, t+dt]$ is $e^t\,dt$ for $t \le 1$.
--- hint ---
Bob, facing Alice's total $a$, wants to stop at a total $s > a$ that maximizes $g(s)$ in expectation. Solve the two-player version first: stopping at $s$ is optimal iff $g(s) \ge \int_s^1 g(x)\,dx$, iff $s \ge \tau$ where $(3 - 2\tau)e^\tau = \tau + e$.
--- hint ---
So Bob draws until his total is at least $\max(a, \tau)$ and above $a$. Alice wins with probability $h(a) = P(\text{Bob busts}) \cdot g(a)$ if she stops at $a$. Check where $h(a) - \int_a^1 h(x)\,dx$ changes sign.
--- solution ---
Renewal fact. For partial sums of i.i.d. uniforms, the expected number landing in $[t, t + dt]$ is $\sum_{k\ge1} \frac{t^{k-1}}{(k-1)!}dt = e^t dt$ for $0 < t \le 1$. The first partial sum above $m$ has density $1 + \int_0^m e^t\,dt = e^m$ on $(m, 1]$, so it is at most $1$ with probability $(1 - m)e^m$.

Carol. She draws until her total exceeds $m$, the largest surviving earlier total (if both earlier players busted she wins on her first draw). She fails with probability $g(m) = 1 - (1-m)e^m$.

Bob. Facing Alice's total $a$, stopping at $s$ is worth $g(s)$ if $s > a$ and $0$ if $s \le a$. Compare stopping with drawing once more and stopping: $D(s) = g(s) - \int_s^1 g$ has $D' = g' + g = se^s + g \ge 0$, so $D \ge 0$ exactly on $[\tau, 1]$ with $(3 - 2\tau)e^\tau = \tau + e$, $\tau \approx 0.5705565283$. The stopping region (totals above $a$ and at least $\tau$) cannot be left by drawing, so by the monotone case of optimal stopping Bob stops at the first total that is above $a$ and at least $\tau$. Hence Bob finishes above $a$ without busting with probability
$$q(a) = \begin{cases} (1 - \tau)e^\tau & a < \tau, \\ (1 - a)e^a & a \ge \tau. \end{cases}$$

Alice. Stopping at $a$ she wins iff Bob busts and Carol fails to beat $a$: $h(a) = (1 - q(a))\,g(a)$, so $h(a) = g(a)^2$ for $a \ge \tau$. The function $h(a) - \int_a^1 h$ changes sign once, at $\sigma \approx 0.6879155420 > \tau$, so Alice stops at the first total at least $\sigma$, where
$$g(\sigma)^2 = \int_\sigma^1 g(x)^2\,dx.$$
As in the two-player game, for $a < \sigma$ her value $W$ satisfies $W(a) = \int_a^\sigma W + \int_\sigma^1 h$, so $W' = -W$ and
$$P(\text{Alice wins}) = W(0) = e^{\sigma}\,g(\sigma)^2 \approx 0.2859156712.$$
The integral has the closed form $\int_\sigma^1 g^2 = (1 - \sigma) - 2\big(e - (2-\sigma)e^\sigma\big) + \frac{e^2}{4} - \frac{2\sigma^2 - 6\sigma + 5}{4}e^{2\sigma}$, and a root finder gives the digits:

```python
from mpmath import mp, exp, e, findroot
mp.dps = 30
g = lambda x: 1 - (1 - x) * exp(x)
I = lambda s: (1 - s) - 2 * (e - (2 - s) * exp(s)) + e**2 / 4 - (2*s*s - 6*s + 5) / 4 * exp(2*s)
sigma = findroot(lambda s: g(s)**2 - I(s), 0.69)
print(sigma, exp(sigma) * g(sigma)**2)   # 0.68791554..., 0.28591567...
```
--- notes ---
In the two-player version (Alice then Bob) Alice wins with probability $e^\tau - (1-\tau)e^{2\tau} \approx 0.4250$. With three players the last player has a large advantage. A Monte Carlo simulation of a few million games with these strategies agrees to about three decimal places.
