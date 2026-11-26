# Math: AMC 8 problems 1-15, brainteasers and clever arithmetic (level 2)

=== PROBLEM ===
id: amc8-2016-p9
type: math
difficulty: 2
category: competition
title: Prime Divisors of 2016
source: AMC 8 2016, Problem 9
url: https://artofproblemsolving.com/wiki/index.php/2016_AMC_8_Problems/Problem_9
tags: number theory, prime factorization
time: 1 min
answer: (B) $12$
accept: B | 12
--- statement ---
What is the sum of the distinct prime integer divisors of $2016$?

$$\textbf{(A) }\ 9 \qquad \textbf{(B) }\ 12 \qquad \textbf{(C) }\ 16 \qquad \textbf{(D) }\ 49 \qquad \textbf{(E) }\ 63$$
--- hint ---
Divide by $2$ as many times as you can, then by $3$.
--- solution ---
$2016 = 2^5 \cdot 63 = 2^5 \cdot 3^2 \cdot 7$. The distinct primes are $2$, $3$ and $7$, with sum $12$, answer $\textbf{(B) }\ 12$.

=== PROBLEM ===
id: amc8-2020-p7
type: math
difficulty: 2
category: competition
title: Increasing Digits Between 2020 and 2400
source: AMC 8 2020, Problem 7
url: https://artofproblemsolving.com/wiki/index.php/2020_AMC_8_Problems/Problem_7
tags: counting, digits
time: 2 min
answer: (C) $15$
accept: C | 15
--- statement ---
How many integers between $2020$ and $2400$ have four distinct digits arranged in increasing order? (For example, $2347$ is one integer.)

$$\textbf{(A) }\ 9 \qquad \textbf{(B) }\ 10 \qquad \textbf{(C) }\ 15 \qquad \textbf{(D) }\ 21 \qquad \textbf{(E) }\ 28$$
--- hint ---
The first digit is $2$. What can the second digit be?
--- hint ---
Once the second digit is fixed, an increasing number is determined by which digits it uses.
--- solution ---
The first digit is $2$, so the second digit is greater than $2$. It cannot be $4$ or more, since the number is below $2400$ and $2400$ itself does not have increasing digits. So the number is $23ab$ with $3 < a < b \le 9$. Each choice of $2$ digits from $\{4, \dots, 9\}$ gives exactly one such number, so there are $\binom{6}{2} = 15$, answer $\textbf{(C) }\ 15$.

=== PROBLEM ===
id: amc8-2017-p7
type: math
difficulty: 2
category: competition
title: Six-Digit Numbers That Repeat
source: AMC 8 2017, Problem 7
url: https://artofproblemsolving.com/wiki/index.php/2017_AMC_8_Problems/Problem_7
tags: number theory, divisibility
time: 1 min
answer: (A) $11$
accept: A | 11
--- statement ---
Let $Z$ be a 6-digit positive integer, such as 247247, whose first three digits are the same as its last three digits taken in the same order. Which of the following numbers must also be a factor of $Z$?

$$\textbf{(A) }\ 11 \qquad \textbf{(B) }\ 19 \qquad \textbf{(C) }\ 101 \qquad \textbf{(D) }\ 111 \qquad \textbf{(E) }\ 1111$$
--- hint ---
If the first three digits form the number $\overline{abc}$, write $Z$ in terms of $\overline{abc}$.
--- hint ---
Factor $1001$.
--- solution ---
If the first three digits form $\overline{abc}$, then $Z = 1000\cdot\overline{abc} + \overline{abc} = 1001 \cdot \overline{abc} = 7 \cdot 11 \cdot 13 \cdot \overline{abc}$. So $11$ always divides $Z$. None of the others must: $Z = 100100$ is not divisible by $19$, $111$ or $1111$, and $Z = 247247 = 7 \cdot 11 \cdot 13 \cdot 13 \cdot 19$ is not divisible by $101$. The answer is $\textbf{(A) }\ 11$.

=== PROBLEM ===
id: amc8-2017-p11
type: math
difficulty: 2
category: competition
title: Tiles on the Diagonals of a Square Floor
source: AMC 8 2017, Problem 11
url: https://artofproblemsolving.com/wiki/index.php/2017_AMC_8_Problems/Problem_11
tags: counting, parity
time: 2 min
answer: (C) $361$
accept: C | 361
--- statement ---
A square-shaped floor is covered with congruent square tiles. If the total number of tiles that lie on the two diagonals is 37, how many tiles cover the floor?

$$\textbf{(A) }\ 148 \qquad \textbf{(B) }\ 324 \qquad \textbf{(C) }\ 361 \qquad \textbf{(D) }\ 1296 \qquad \textbf{(E) }\ 1369$$
--- hint ---
For an $n \times n$ floor, how many tiles lie on the two diagonals? Treat $n$ odd and $n$ even separately.
--- solution ---
On an $n \times n$ floor each diagonal has $n$ tiles. If $n$ is even the diagonals do not share a tile, giving $2n$ tiles, an even number. If $n$ is odd they share the center tile, giving $2n - 1$. So $2n - 1 = 37$, $n = 19$, and the floor has $19^2 = 361$ tiles, answer $\textbf{(C) }\ 361$.

=== PROBLEM ===
id: amc8-2016-p11
type: math
difficulty: 2
category: competition
title: A Number Plus Its Reversal
source: AMC 8 2016, Problem 11
url: https://artofproblemsolving.com/wiki/index.php/2016_AMC_8_Problems/Problem_11
tags: number theory, digits
time: 2 min
answer: (B) $7$
accept: B | 7
--- statement ---
Determine how many two-digit numbers satisfy the following property: when the number is added to the number obtained by reversing its digits, the sum is $132.$

$$\textbf{(A) }\ 5 \qquad \textbf{(B) }\ 7 \qquad \textbf{(C) }\ 9 \qquad \textbf{(D) }\ 11 \qquad \textbf{(E) }\ 12$$
--- hint ---
Write the number as $10a + b$ and its reversal as $10b + a$.
--- solution ---
$(10a + b) + (10b + a) = 11(a + b) = 132$, so $a + b = 12$ with $a$ and $b$ digits. The possibilities are $39, 48, 57, 66, 75, 84, 93$: seven numbers, answer $\textbf{(B) }\ 7$.

=== PROBLEM ===
id: amc8-2018-p10
type: math
difficulty: 2
category: competition
title: The Harmonic Mean of 1, 2 and 4
source: AMC 8 2018, Problem 10
url: https://artofproblemsolving.com/wiki/index.php/2018_AMC_8_Problems/Problem_10
tags: algebra, means, fractions
time: 1 min
answer: (C) $\frac{12}{7}$
accept: C | 12/7
--- statement ---
The harmonic mean of a set of non-zero numbers is the reciprocal of the average of the reciprocals of the numbers. What is the harmonic mean of 1, 2, and 4?

$$\textbf{(A) }\ \frac{3}{7} \qquad \textbf{(B) }\ \frac{7}{12} \qquad \textbf{(C) }\ \frac{12}{7} \qquad \textbf{(D) }\ \frac{7}{4} \qquad \textbf{(E) }\ \frac{7}{3}$$
--- hint ---
Follow the definition step by step: reciprocals, then their average, then the reciprocal of that.
--- solution ---
The reciprocals are $1$, $\tfrac12$ and $\tfrac14$, with sum $\tfrac74$ and average $\tfrac{7}{12}$. The reciprocal of that is $\tfrac{12}{7}$, answer $\textbf{(C) }\ \tfrac{12}{7}$.

=== PROBLEM ===
id: amc8-2019-p11
type: math
difficulty: 2
category: competition
title: Math Class or Foreign Language
source: AMC 8 2019, Problem 11
url: https://artofproblemsolving.com/wiki/index.php/2019_AMC_8_Problems/Problem_11
tags: counting, inclusion-exclusion, sets
time: 1 min
answer: (D) $39$
accept: D | 39
--- statement ---
The eighth grade class at Lincoln Middle School has $93$ students. Each student takes a math class or a foreign language class or both. There are $70$ eighth graders taking a math class, and there are $54$ eighth graders taking a foreign language class. How many eighth graders take only a math class and not a foreign language class?

$$\textbf{(A) }\ 16 \qquad \textbf{(B) }\ 53 \qquad \textbf{(C) }\ 31 \qquad \textbf{(D) }\ 39 \qquad \textbf{(E) }\ 70$$
--- hint ---
Every student who does not take a foreign language takes math only.
--- solution ---
Every student takes at least one of the two classes, so the students who take math only are exactly those who do not take a foreign language: $93 - 54 = 39$. (Equivalently, $70 + 54 - 93 = 31$ take both, and $70 - 31 = 39$.) The answer is $\textbf{(D) }\ 39$.

=== PROBLEM ===
id: ajhsme-1993-p20
type: math
difficulty: 2
category: competition
title: Digit Sum of a Power of Ten Minus 93
source: AJHSME 1993, Problem 20
url: https://artofproblemsolving.com/wiki/index.php/1993_AJHSME_Problems/Problem_20
tags: digits, arithmetic
time: 2 min
answer: (D) $826$
accept: D | 826
--- statement ---
When $10^{93}-93$ is expressed as a single whole number, the sum of the digits is

$$\textbf{(A) }\ 10 \qquad \textbf{(B) }\ 93 \qquad \textbf{(C) }\ 819 \qquad \textbf{(D) }\ 826 \qquad \textbf{(E) }\ 833$$
--- hint ---
Try small cases: $10^3 - 93$ and $10^4 - 93$.
--- hint ---
$10^{93} - 93 = (10^{93} - 100) + 7$.
--- solution ---
$10^{93} - 100$ is written as $91$ nines followed by two zeros, so $10^{93} - 93$ is $91$ nines followed by $07$. Its digit sum is $91 \cdot 9 + 7 = 819 + 7 = 826$, answer $\textbf{(D) }\ 826$.

=== PROBLEM ===
id: ajhsme-1996-p16
type: math
difficulty: 2
category: competition
title: A Sum With a Repeating Sign Pattern
source: AJHSME 1996, Problem 16
url: https://artofproblemsolving.com/wiki/index.php/1996_AJHSME_Problems/Problem_16
tags: arithmetic, grouping
time: 2 min
answer: (C) $0$
accept: C | 0
--- statement ---
$$1-2-3+4+5-6-7+8+9-10-11+\cdots + 1992+1993-1994-1995+1996=$$

$$\textbf{(A) }\ -998 \qquad \textbf{(B) }\ -1 \qquad \textbf{(C) }\ 0 \qquad \textbf{(D) }\ 1 \qquad \textbf{(E) }\ 998$$
--- hint ---
The signs repeat with period $4$: $+, -, -, +$.
--- hint ---
Compute $1 - 2 - 3 + 4$ and $5 - 6 - 7 + 8$.
--- solution ---
Group the terms in fours: $(4k+1) - (4k+2) - (4k+3) + (4k+4) = 0$ for every $k$. Since $1996 = 4 \cdot 499$, the sum splits into $499$ such groups, each equal to $0$. The answer is $\textbf{(C) }\ 0$.

=== PROBLEM ===
id: ml-knights-knaves-three
type: math
difficulty: 2
category: brainteaser
title: Three Islanders, Three Accusations
source: Original
tags: logic, knights and knaves
time: 3 min
answer: Only $B$ is a knight.
accept: B | only B | B only
--- statement ---
On an island, every inhabitant is either a knight, who always tells the truth, or a knave, who always lies. You meet three inhabitants, $A$, $B$ and $C$.

- $A$ says: "$B$ is a knave."
- $B$ says: "$C$ is a knave."
- $C$ says: "$A$ and $B$ are both knaves."

Which of the three are knights?
--- hint ---
Start with $C$. What happens if $C$ is telling the truth?
--- hint ---
If $C$ were a knight, $A$ would be a knave, so $A$'s statement would have to be false.
--- solution ---
Suppose $C$ is a knight. Then $A$ and $B$ are both knaves. But then $A$'s statement "$B$ is a knave" is true, which a knave cannot say. So $C$ is a knave.

Then $B$'s statement "$C$ is a knave" is true, so $B$ is a knight. Then $A$'s statement "$B$ is a knave" is false, so $A$ is a knave. Finally, $C$'s statement is false because $B$ is a knight, which is consistent with $C$ being a knave. So only $B$ is a knight, and this is the only consistent assignment.

=== PROBLEM ===
id: ml-monty-hall
type: math
difficulty: 2
category: brainteaser
title: The Monty Hall Problem
source: Classic (S. Selvin, The American Statistician, 1975; popularized by M. vos Savant, 1990)
tags: probability, conditional probability
time: 3 min
answer: $\frac{2}{3}$
accept: 2/3
--- statement ---
A prize is behind one of three closed doors, each door equally likely; the other two doors hide goats. You pick a door. The host, who knows where the prize is, then opens one of the two doors you did not pick, always choosing a door with a goat behind it (if both of those doors hide goats, he picks one of them at random). He then lets you switch to the other closed door. If you always switch, what is your probability of winning the prize?
--- hint ---
What is the probability that your first pick is the prize?
--- hint ---
When does switching win? Think about what the host is forced to do when your first pick is wrong.
--- solution ---
With probability $\tfrac13$ your first pick hides the prize, and switching loses. With probability $\tfrac23$ your first pick hides a goat; then the host must open the other goat door, so the remaining closed door hides the prize, and switching wins. The probability of winning by switching is $\tfrac23$.
--- notes ---
The host's rule matters. If the host opened a random unpicked door and it happened to show a goat, switching would win with probability only $\tfrac12$.

=== PROBLEM ===
id: ml-ants-on-a-stick
type: math
difficulty: 2
category: brainteaser
title: Ants on a Stick
source: Classic puzzle
tags: symmetry, invariants
time: 3 min
answer: $100$ seconds
accept: 100
--- statement ---
Twenty-five ants are placed at distinct points of a stick $100$ cm long (the ends included), each facing left or right; you may choose the positions and directions. Every ant walks at $1$ cm per second in the direction it faces. When two ants meet, both instantly turn around. When an ant walks off an end of the stick, it falls off. Over all choices of positions and directions, what is the longest possible time, in seconds, until every ant has fallen off?
--- hint ---
When two ants meet and both turn around, does the picture look any different from two ants walking straight past each other?
--- hint ---
In the "walking past" picture, how long can a single ant stay on the stick?
--- solution ---
The ants are identical, so a collision in which both ants reverse looks exactly like two ants passing through each other: at every moment the set of occupied points is the same. In the pass-through picture each ant walks straight to the end it faces and falls off within $100$ seconds. So all ants are off the stick within $100$ seconds. The bound is reached: put one ant at the left end facing right; in the pass-through picture it walks the whole stick, so some ant is on the stick until time $100$. The answer is $100$ seconds.

=== PROBLEM ===
id: ml-four-consecutive-plus-one
type: math
difficulty: 2
category: arithmetic
title: Square Root of a Product of Four Consecutive Integers
source: Original
tags: arithmetic, algebraic identities
time: 3 min
answer: $4066271$
accept: 4066271
--- statement ---
Compute
$$\sqrt{2015 \cdot 2016 \cdot 2017 \cdot 2018 + 1}$$
without multiplying out the product.
--- hint ---
Try smaller cases: $1\cdot 2\cdot 3\cdot 4 + 1$ and $2\cdot 3\cdot 4\cdot 5 + 1$.
--- hint ---
Pair the outer and the inner factors: $n(n+3)$ and $(n+1)(n+2) = n(n+3) + 2$.
--- solution ---
Let $m = n(n+3)$. Then $(n+1)(n+2) = m + 2$, so
$$n(n+1)(n+2)(n+3) + 1 = m(m+2) + 1 = (m+1)^2.$$
With $n = 2015$, the square root is $m + 1 = 2015 \cdot 2018 + 1 = 4{,}066{,}270 + 1 = 4{,}066{,}271$.

=== PROBLEM ===
id: ml-alternating-squares
type: math
difficulty: 2
category: arithmetic
title: Alternating Sum of Squares
source: Original
tags: arithmetic, difference of squares
time: 2 min
answer: $5050$
accept: 5050
--- statement ---
Compute
$$100^2 - 99^2 + 98^2 - 97^2 + \cdots + 2^2 - 1^2.$$
--- hint ---
Group the terms in pairs.
--- hint ---
$a^2 - b^2 = (a-b)(a+b)$, and in each pair $a - b = 1$.
--- solution ---
Each pair is $(k+1)^2 - k^2 = (k+1) + k$. So the sum is
$$(100 + 99) + (98 + 97) + \cdots + (2 + 1) = 1 + 2 + \cdots + 100 = 5050.$$
