# Math: middle AMC 10 and AMC 12 problems and harder brainteasers (level 4)

=== PROBLEM ===
id: amc10a-2017-p20
type: math
difficulty: 4
category: competition
title: Digit Sum of the Next Integer
source: AMC 10A 2017, Problem 20 (also AMC 12A 2017, Problem 18)
url: https://artofproblemsolving.com/wiki/index.php/2017_AMC_10A_Problems/Problem_20
tags: number theory, digit sums, modular arithmetic
time: 6 min
answer: (D) $1239$
accept: D | 1239
--- statement ---
Let $S(n)$ equal the sum of the digits of positive integer $n$. For example, $S(1507) = 13$. For a particular positive integer $n$, $S(n) = 1274$. Which of the following could be the value of $S(n+1)$?

$$\textbf{(A) }\ 1 \qquad \textbf{(B) }\ 3 \qquad \textbf{(C) }\ 12 \qquad \textbf{(D) }\ 1239 \qquad \textbf{(E) }\ 1265$$
--- hint ---
What happens to the digit sum when you add $1$ to a number ending in $k$ nines?
--- hint ---
A number and its digit sum are congruent modulo $9$.
--- solution ---
If $n$ ends in exactly $k$ nines, adding $1$ turns those nines into zeros and raises the next digit by $1$, so $S(n+1) = S(n) + 1 - 9k$. Hence $S(n+1) \equiv 1275 \equiv 6 \pmod 9$. Among the choices, only $1239$ ($1 + 2 + 3 + 9 = 15$) is $\equiv 6 \pmod 9$. It is achievable with $k = 4$: take $n$ to be $1238$ ones followed by $9999$. Then $S(n) = 1238 + 36 = 1274$, and $n + 1$ is $1237$ ones, a $2$, and four zeros, so $S(n+1) = 1239$. The answer is $\textbf{(D) }\ 1239$.

=== PROBLEM ===
id: amc10a-2016-p22
type: math
difficulty: 4
category: competition
title: Divisors of 110 n Cubed
source: AMC 10A 2016, Problem 22 (also AMC 12A 2016, Problem 18)
url: https://artofproblemsolving.com/wiki/index.php/2016_AMC_10A_Problems/Problem_22
tags: number theory, divisor counting
time: 8 min
answer: (D) $325$
accept: D | 325
--- statement ---
For some positive integer $n$, the number $110n^3$ has $110$ positive integer divisors, including $1$ and the number $110n^3$. How many positive integer divisors does the number $81n^4$ have?

$$\textbf{(A) }\ 110 \qquad \textbf{(B) }\ 191 \qquad \textbf{(C) }\ 261 \qquad \textbf{(D) }\ 325 \qquad \textbf{(E) }\ 425$$
--- hint ---
$110 = 2 \cdot 5 \cdot 11$. Write $n = 2^a 5^b 11^c m$ with $m$ coprime to $110$ and count the divisors of $110n^3$.
--- hint ---
The divisor count is $(3a+2)(3b+2)(3c+2)$ times a factor contributed by $m$. Each of the first three factors is at least $2$.
--- solution ---
With $n = 2^a 5^b 11^c m$, $\gcd(m, 110) = 1$, the number $110n^3 = 2^{3a+1} 5^{3b+1} 11^{3c+1} m^3$ has $(3a+2)(3b+2)(3c+2)\,d(m^3)$ divisors. This equals $110 = 2 \cdot 5 \cdot 11$. Three factors that are each at least $2$ and whose product divides $2 \cdot 5 \cdot 11$ must be $2, 5, 11$ in some order, so $d(m^3) = 1$, $m = 1$, and $\{a, b, c\} = \{0, 1, 3\}$. (For example $n = 2^3 \cdot 5 = 40$.)

Then $81n^4 = 3^4 \cdot n^4$, where the three primes of $n$ have exponents $0, 4, 12$ in $n^4$. The number of divisors is $(4+1)(0+1)(4+1)(12+1) = 5 \cdot 5 \cdot 13 = 325$, answer $\textbf{(D) }\ 325$.

=== PROBLEM ===
id: amc12a-2018-p13
type: math
difficulty: 4
category: competition
title: Nonnegative Values With Digits -1, 0, 1
source: AMC 12A 2018, Problem 13 (also AMC 10A 2018, Problem 18)
url: https://artofproblemsolving.com/wiki/index.php/2018_AMC_12A_Problems/Problem_13
tags: number theory, balanced ternary, counting
time: 6 min
answer: (D) $3281$
accept: D | 3281
--- statement ---
How many nonnegative integers can be written in the form
$$a_7\cdot3^7+a_6\cdot3^6+a_5\cdot3^5+a_4\cdot3^4+a_3\cdot3^3+a_2\cdot3^2+a_1\cdot3^1+a_0\cdot3^0,$$
where $a_i\in \{-1,0,1\}$ for $0\le i \le 7$?

$$\textbf{(A) }\ 512 \qquad \textbf{(B) }\ 729 \qquad \textbf{(C) }\ 1094 \qquad \textbf{(D) }\ 3281 \qquad \textbf{(E) }\ 59{,}048$$
--- hint ---
Add $3^7 + 3^6 + \cdots + 3^0$ to the expression. What do the new coefficients look like?
--- hint ---
After the shift, the coefficients are ordinary base-$3$ digits.
--- solution ---
Let $M = 3^7 + \cdots + 3^0 = \frac{3^8 - 1}{2} = 3280$. Adding $M$ gives $\sum (a_i + 1) 3^i$ with digits $a_i + 1 \in \{0, 1, 2\}$, which are exactly the base-$3$ representations of $0, 1, \dots, 3^8 - 1 = 6560$, each once. So the original expression takes exactly the values $-3280, \dots, 3280$. The nonnegative ones are $0, \dots, 3280$, which is $3281$ values, answer $\textbf{(D) }\ 3281$.

=== PROBLEM ===
id: amc10a-2014-p21
type: math
difficulty: 4
category: competition
title: Two Lines With a Common x-Intercept
source: AMC 10A 2014, Problem 21
url: https://artofproblemsolving.com/wiki/index.php/2014_AMC_10A_Problems/Problem_21
tags: algebra, lines, divisors
time: 4 min
answer: (E) $-8$
accept: E | -8
--- statement ---
Positive integers $a$ and $b$ are such that the graphs of $y=ax+5$ and $y=3x+b$ intersect the $x$-axis at the same point. What is the sum of all possible $x$-coordinates of these points of intersection?

$$\textbf{(A) }\ {-20} \qquad \textbf{(B) }\ {-18} \qquad \textbf{(C) }\ {-15} \qquad \textbf{(D) }\ {-12} \qquad \textbf{(E) }\ {-8}$$
--- hint ---
Compute the $x$-intercept of each line and set them equal.
--- solution ---
The $x$-intercepts are $-\frac{5}{a}$ and $-\frac{b}{3}$. Setting them equal gives $ab = 15$, so $(a, b) \in \{(1, 15), (3, 5), (5, 3), (15, 1)\}$, with intercepts $-5$, $-\frac53$, $-1$, $-\frac13$. Their sum is $-8$, answer $\textbf{(E) }\ {-8}$.

=== PROBLEM ===
id: amc12b-2016-p16
type: math
difficulty: 4
category: competition
title: Writing 345 as a Sum of Consecutive Integers
source: AMC 12B 2016, Problem 16 (also AMC 10B 2016, Problem 18)
url: https://artofproblemsolving.com/wiki/index.php/2016_AMC_12B_Problems/Problem_16
tags: number theory, sums, divisors
time: 6 min
answer: (E) $7$
accept: E | 7
--- statement ---
In how many ways can $345$ be written as the sum of an increasing sequence of two or more consecutive positive integers?

$$\textbf{(A) }\ 1 \qquad \textbf{(B) }\ 3 \qquad \textbf{(C) }\ 5 \qquad \textbf{(D) }\ 6 \qquad \textbf{(E) }\ 7$$
--- hint ---
$k$ consecutive integers starting at $a$ sum to $\frac{k(2a + k - 1)}{2}$.
--- hint ---
Factor $690$ as $k \cdot m$ with $2 \le k < m$, where $m = 2a + k - 1$.
--- solution ---
We need $k(2a + k - 1) = 690$ with $k \ge 2$ and $a \ge 1$. Put $m = 2a + k - 1$. Then $km = 690$, $m > k$, and $m - k = 2a - 1$ is odd, so $k$ and $m$ have opposite parity. Since $690 = 2 \cdot 3 \cdot 5 \cdot 23$ has exactly one factor of $2$, every factorization $690 = km$ has opposite parities. So we count divisors $k$ of $690$ with $2 \le k < \sqrt{690} \approx 26.3$: they are $2, 3, 5, 6, 10, 15, 23$. That is $7$ ways, answer $\textbf{(E) }\ 7$.

=== PROBLEM ===
id: amc12a-2015-p15
type: math
difficulty: 4
category: competition
title: Decimal Length of a Fraction
source: AMC 12A 2015, Problem 15
url: https://artofproblemsolving.com/wiki/index.php/2015_AMC_12A_Problems/Problem_15
tags: number theory, decimals, powers of ten
time: 3 min
answer: (C) $26$
accept: C | 26
--- statement ---
What is the minimum number of digits to the right of the decimal point needed to express the fraction $\frac{123456789}{2^{26}\cdot 5^4}$ as a decimal?

$$\textbf{(A) }\ 4 \qquad \textbf{(B) }\ 22 \qquad \textbf{(C) }\ 26 \qquad \textbf{(D) }\ 30 \qquad \textbf{(E) }\ 104$$
--- hint ---
Make the denominator a power of $10$.
--- solution ---
$$\frac{123456789}{2^{26} \cdot 5^4} = \frac{123456789 \cdot 5^{22}}{10^{26}}.$$
The numerator is odd, so it is not divisible by $10$, and the fraction cannot be written with a smaller power of $10$ in the denominator. Exactly $26$ digits are needed after the decimal point, answer $\textbf{(C) }\ 26$.

=== PROBLEM ===
id: amc12b-2012-p18
type: math
difficulty: 4
category: competition
title: Lists Where Each New Entry Has a Neighbor
source: AMC 12B 2012, Problem 18 (also AMC 10B 2012, Problem 22)
url: https://artofproblemsolving.com/wiki/index.php/2012_AMC_12B_Problems/Problem_18
tags: counting, bijections, permutations
time: 8 min
answer: (B) $512$
accept: B | 512
--- statement ---
Let $(a_1,a_2, \dots ,a_{10})$ be a list of the first 10 positive integers such that for each $2 \le i \le 10$ either $a_i+1$ or $a_i-1$ or both appear somewhere before $a_i$ in the list. How many such lists are there?

$$\textbf{(A) }\ 120 \qquad \textbf{(B) }\ 512 \qquad \textbf{(C) }\ 1024 \qquad \textbf{(D) }\ 181{,}440 \qquad \textbf{(E) }\ 362{,}880$$
--- hint ---
Show that for every $i$, the set $\{a_1, \dots, a_i\}$ is a block of consecutive integers.
--- hint ---
Each new entry extends the block either at the bottom or at the top. What does that choice determine?
--- solution ---
By induction, $\{a_1, \dots, a_i\}$ is a block of consecutive integers: the new entry $a_i$ is not yet in the block but is adjacent to one of its elements, so it is either one less than the minimum or one more than the maximum. So after $a_1$, each of the $9$ later entries is a choice of "down" or "up". Given these $9$ choices, the final block is $\{1, \dots, 10\}$ only if $a_1 = 1 + (\text{number of downs})$, which determines $a_1$ and hence the whole list; conversely every sequence of $9$ choices gives a valid list. There are $2^9 = 512$ lists, answer $\textbf{(B) }\ 512$.

=== PROBLEM ===
id: amc10b-2011-p21
type: math
difficulty: 4
category: competition
title: Four Integers From Their Pairwise Differences
source: AMC 10B 2011, Problem 21 (also AMC 12B 2011, Problem 13)
url: https://artofproblemsolving.com/wiki/index.php/2011_AMC_10B_Problems/Problem_21
tags: algebra, logic, case analysis
time: 7 min
answer: (B) $31$
accept: B | 31
--- statement ---
Brian writes down four integers $w > x > y > z$ whose sum is $44$. The pairwise positive differences of these numbers are $1, 3, 4, 5, 6,$ and $9$. What is the sum of the possible values for $w$?

$$\textbf{(A) }\ 16 \qquad \textbf{(B) }\ 31 \qquad \textbf{(C) }\ 48 \qquad \textbf{(D) }\ 62 \qquad \textbf{(E) }\ 93$$
--- hint ---
The largest difference is $w - z = 9$. Let $p = w - x$, $q = x - y$, $r = y - z$ be the three gaps.
--- hint ---
The six differences are $p, q, r, p+q, q+r, p+q+r$. Which three numbers from $\{1, 3, 4, 5, 6\}$ can be $p, q, r$?
--- solution ---
With gaps $p, q, r$, the differences are $p, q, r, p+q, q+r$ and $p+q+r = w - z = 9$. The gaps are distinct elements of $\{1, 3, 4, 5, 6\}$ with sum $9$, so $\{p, q, r\} = \{1, 3, 5\}$. The remaining differences $p+q$ and $q+r$ must be $4$ and $6$, which forces $q = 1$. So $(p, q, r) = (3, 1, 5)$ or $(5, 1, 3)$.

- $(3, 1, 5)$: $x = w - 3$, $y = w - 4$, $z = w - 9$, so $4w - 16 = 44$ and $w = 15$.
- $(5, 1, 3)$: $x = w - 5$, $y = w - 6$, $z = w - 9$, so $4w - 20 = 44$ and $w = 16$.

The sum of the possible values is $15 + 16 = 31$, answer $\textbf{(B) }\ 31$.

=== PROBLEM ===
id: amc12b-2014-p11
type: math
difficulty: 4
category: competition
title: Largest Entry Given Mean, Median and Mode
source: AMC 12B 2014, Problem 11 (also AMC 10B 2014, Problem 18)
url: https://artofproblemsolving.com/wiki/index.php/2014_AMC_12B_Problems/Problem_11
tags: statistics, optimization, case analysis
time: 7 min
answer: (E) $35$
accept: E | 35
--- statement ---
A list of $11$ positive integers has a mean of $10$, a median of $9$, and a unique mode of $8$. What is the largest possible value of an integer in the list?

$$\textbf{(A) }\ 24 \qquad \textbf{(B) }\ 30 \qquad \textbf{(C) }\ 31 \qquad \textbf{(D) }\ 33 \qquad \textbf{(E) }\ 35$$
--- hint ---
The sum is $110$. To make the largest entry big, make the other ten entries as small as possible.
--- hint ---
Do casework on how many times $8$ appears.
--- solution ---
Sort the list as $a_1 \le \cdots \le a_{11}$. The sum is $110$ and $a_6 = 9$, so the $8$s are among $a_1, \dots, a_5$. Let $8$ appear $k \ge 2$ times; every other value appears fewer than $k$ times. Minimize $a_1 + \cdots + a_{10}$ in each case:

- $k = 2$: $1, 2, 3, 8, 8, 9, 10, 11, 12, 13$, sum $77$, so $a_{11} = 33$.
- $k = 3$: $1, 1, 8, 8, 8, 9, 9, 10, 10, 11$, sum $75$, so $a_{11} = 35$.
- $k = 4$: $1, 8, 8, 8, 8, 9, 9, 9, 10, 10$, sum $80$, so $a_{11} = 30$.
- $k = 5$: $8, 8, 8, 8, 8, 9, 9, 9, 9, 10$, sum $86$, so $a_{11} = 24$.

The largest possible value is $35$, for example in the list $1, 1, 8, 8, 8, 9, 9, 10, 10, 11, 35$. The answer is $\textbf{(E) }\ 35$.

=== PROBLEM ===
id: amc12-2001-p12
type: math
difficulty: 4
category: competition
title: Multiples of 3 or 4 but Not 5
source: AMC 12 2001, Problem 12
url: https://artofproblemsolving.com/wiki/index.php/2001_AMC_12_Problems/Problem_12
tags: counting, inclusion-exclusion
time: 4 min
answer: (B) $801$
accept: B | 801
--- statement ---
How many positive integers not exceeding $2001$ are multiples of $3$ or $4$ but not $5$?

$$\textbf{(A) }\ 768 \qquad \textbf{(B) }\ 801 \qquad \textbf{(C) }\ 934 \qquad \textbf{(D) }\ 1067 \qquad \textbf{(E) }\ 1167$$
--- hint ---
Count multiples of $3$ or $4$ by inclusion-exclusion, then remove those that are also multiples of $5$.
--- hint ---
A multiple of $3$ or $4$ that is also a multiple of $5$ is a multiple of $15$ or $20$.
--- solution ---
Multiples of $3$ or $4$: $\floor{2001/3} + \floor{2001/4} - \floor{2001/12} = 667 + 500 - 166 = 1001$. Of these, the multiples of $5$ are the multiples of $15$ or $20$: $\floor{2001/15} + \floor{2001/20} - \floor{2001/60} = 133 + 100 - 33 = 200$. The count is $1001 - 200 = 801$, answer $\textbf{(B) }\ 801$.

=== PROBLEM ===
id: amc12a-2002-p17
type: math
difficulty: 4
category: competition
title: Primes Using Each Nonzero Digit Once
source: AMC 12A 2002, Problem 17
url: https://artofproblemsolving.com/wiki/index.php/2002_AMC_12A_Problems/Problem_17
tags: number theory, primes, digits, bounding
time: 6 min
answer: (B) $207$
accept: B | 207
--- statement ---
Several sets of prime numbers, such as $\{7,83,421,659\}$ use each of the nine nonzero digits exactly once. What is the smallest possible sum such a set of primes could have?

$$\textbf{(A) }\ 193 \qquad \textbf{(B) }\ 207 \qquad \textbf{(C) }\ 225 \qquad \textbf{(D) }\ 252 \qquad \textbf{(E) }\ 447$$
--- hint ---
Which digits can be the last digit of a prime with two or more digits?
--- hint ---
The digits $4$, $6$, $8$ can never be units digits, so they contribute at least $10$ times their value.
--- solution ---
A prime other than $2$ is odd, so the digits $2$, $4$, $6$, $8$ can be a units digit only for the prime $2$ itself; similarly $5$ can be a units digit only for the prime $5$. In particular $4$, $6$ and $8$ must sit in the tens place or higher, contributing at least $10(4 + 6 + 8) = 180$. The other digits $1, 2, 3, 5, 7, 9$ contribute at least $1 + 2 + 3 + 5 + 7 + 9 = 27$. So the sum is at least $207$, and $\{2, 3, 5, 41, 67, 89\}$ achieves it. The answer is $\textbf{(B) }\ 207$.

=== PROBLEM ===
id: amc10b-2010-p22
type: math
difficulty: 4
category: competition
title: Seven Candies in Three Bags
source: AMC 10B 2010, Problem 22
url: https://artofproblemsolving.com/wiki/index.php/2010_AMC_10B_Problems/Problem_22
tags: counting, inclusion-exclusion
time: 4 min
answer: (C) $1932$
accept: C | 1932
--- statement ---
Seven distinct pieces of candy are to be distributed among three bags. The red bag and the blue bag must each receive at least one piece of candy; the white bag may remain empty. How many arrangements are possible?

$$\textbf{(A) }\ 1930 \qquad \textbf{(B) }\ 1931 \qquad \textbf{(C) }\ 1932 \qquad \textbf{(D) }\ 1933 \qquad \textbf{(E) }\ 1934$$
--- hint ---
Without restrictions there are $3^7$ arrangements. Subtract the bad ones.
--- solution ---
There are $3^7 = 2187$ ways to assign each candy to a bag. The red bag is empty in $2^7 = 128$ of them, the blue bag in $128$, and both in $1$. By inclusion-exclusion the count is $2187 - 128 - 128 + 1 = 1932$, answer $\textbf{(C) }\ 1932$.

=== PROBLEM ===
id: ml-screwy-pirates
type: math
difficulty: 4
category: brainteaser
title: Five Pirates Divide 100 Coins
source: Classic; also in X. Zhou, A Practical Guide to Quantitative Finance Interviews, Chapter 2
tags: game theory, backward induction
time: 10 min
answer: $98$ coins
accept: 98
--- statement ---
Five pirates, ranked by seniority, must divide $100$ indivisible gold coins. The most senior pirate proposes a division, and all pirates, including the proposer, vote on it. If at least half of the pirates vote yes, the division is carried out. Otherwise the proposer is thrown overboard, and the most senior remaining pirate makes a new proposal under the same rules. Every pirate is perfectly rational and cares, in this order, about (1) staying alive, (2) getting as many coins as possible, and (3) seeing more pirates thrown overboard when everything else is equal. How many coins does the most senior pirate keep?
--- hint ---
Start from the end: what happens when only the two most junior pirates are left?
--- hint ---
A pirate votes yes only if the proposal gives him strictly more than he would get after the proposer is thrown overboard.
--- solution ---
Number the pirates $1$ (most senior) to $5$. Work backward.

- Pirates $4, 5$: pirate $4$'s own vote is half, so he takes everything: $(100, 0)$.
- Pirates $3, 4, 5$: pirate $3$ needs one more vote. Pirate $5$ gets $0$ otherwise, so $1$ coin buys his vote: $(99, 0, 1)$.
- Pirates $2, 3, 4, 5$: pirate $2$ needs one more vote. Pirate $4$ gets $0$ otherwise: $(99, 0, 1, 0)$.
- All five: pirate $1$ needs two more votes. Pirates $3$ and $5$ get $0$ under pirate $2$'s plan, so $1$ coin each buys them: $(98, 0, 1, 0, 1)$.

The most senior pirate keeps $98$ coins.

=== PROBLEM ===
id: ml-monkey-and-coconuts
type: math
difficulty: 4
category: brainteaser
title: The Monkey and the Coconuts
source: M. Gardner, Scientific American (1958), after the 1926 story "Coconuts" by Ben Ames Williams
tags: number theory, congruences, recursion
time: 12 min
answer: $3121$
accept: 3121
--- statement ---
Five sailors and a monkey are shipwrecked on an island. They gather a pile of coconuts and go to sleep. During the night one sailor wakes up, divides the pile into five equal shares with one coconut left over, gives the extra coconut to the monkey, hides his share, and pushes the rest back into one pile. Later each of the other four sailors, one at a time, does exactly the same: each time the pile splits into five equal shares with one coconut left over, which goes to the monkey. In the morning the sailors divide the remaining coconuts into five equal shares, with none left over. What is the smallest possible number of coconuts in the original pile?
--- hint ---
One night step sends a pile of $N$ coconuts to $\frac45(N - 1)$. Look for a constant $c$ such that $N + c$ is simply multiplied by $\frac45$.
--- hint ---
With $c = 4$: imagine borrowing $4$ extra coconuts. What power of $5$ must divide $N + 4$?
--- solution ---
Write $N_0$ for the original pile and $N_k$ for the pile after $k$ sailors. Each night step requires $N_k \equiv 1 \pmod 5$ and gives $N_{k+1} = \frac45(N_k - 1)$, so $N_{k+1} + 4 = \frac45(N_k + 4)$. Let $M_k = N_k + 4$. The five night steps need $5 \mid M_0, M_1, \dots, M_4$, with $M_{k+1} = \frac45 M_k$; this holds exactly when $5^5 \mid M_0$. So $M_0 = 3125t$ and $N_5 = 4^5 t - 4 = 1024t - 4$.

The morning condition $5 \mid N_5$ means $1024t \equiv 4 \pmod 5$, that is $4t \equiv 4$, so $t \equiv 1 \pmod 5$. The smallest choice is $t = 1$, giving $N_0 = 3125 - 4 = 3121$. Check: the piles are $3121, 2496, 1996, 1596, 1276, 1020$, and $1020 = 5 \cdot 204$.
--- notes ---
In another common version the morning division also leaves one coconut for the monkey; then the answer is $15621$. The shift by $4$ has a well-known interpretation as "negative coconuts": the pile $N_0 = -4$ satisfies every step formally, since $\frac45(-4 - 1) = -4$.

=== PROBLEM ===
id: ml-two-heads-in-a-row
type: math
difficulty: 4
category: brainteaser
title: Waiting for Two Heads in a Row
source: Classic quant-interview puzzle
tags: probability, expected value, markov chains
time: 6 min
answer: $6$
accept: 6
--- statement ---
You flip a fair coin until you get two heads in a row. What is the expected number of flips?
--- hint ---
Keep track of a state: either the last flip was a head, or it was not (including the start).
--- hint ---
Write one equation for the expected number of remaining flips from each state.
--- solution ---
Let $E$ be the expected number of flips still needed from the start (or right after a tail), and $F$ the expected number needed right after a single head. Then
$$E = 1 + \tfrac12 F + \tfrac12 E, \qquad F = 1 + \tfrac12 \cdot 0 + \tfrac12 E.$$
The first gives $E = 2 + F$; substituting $F = 1 + \frac E2$ gives $E = 3 + \frac E2$, so $E = 6$.
--- notes ---
For the pattern heads-then-tails the expected waiting time is only $4$, even though both patterns have probability $\frac14$ at any given position. The difference is that $HH$ overlaps with itself: a failed attempt at $HH$ (an $HT$) throws away all progress, while a failed attempt at $HT$ (an $HH$) keeps a head.

=== PROBLEM ===
id: ml-chameleon-colors
type: math
difficulty: 4
category: brainteaser
title: Chameleons Changing Color
source: Classic; also in X. Zhou, A Practical Guide to Quantitative Finance Interviews, Chapter 2 ("Chameleon colors")
tags: invariants, modular arithmetic
time: 8 min
answer: No
accept: no
--- statement ---
An island has $13$ red, $15$ green and $17$ blue chameleons. Whenever two chameleons of different colors meet, both change to the third color (for example, a red and a green chameleon both become blue). No other color changes happen. Is it possible that at some point all chameleons have the same color?
--- hint ---
Look for a quantity that a meeting never changes. Try differences of the counts.
--- hint ---
Work modulo $3$.
--- solution ---
No. Let the counts be $(R, G, B)$. A meeting lowers two of the counts by $1$ and raises the third by $2$, so each pairwise difference changes by $0$ or $\pm 3$. Hence the differences $G - R$, $B - G$ and $B - R$ modulo $3$ never change. Initially they are $2$, $2$ and $4 \equiv 1$, none divisible by $3$. If all chameleons had the same color, two of the counts would be $0$, and their difference $0$ would be divisible by $3$. So this can never happen.
--- notes ---
The same argument shows that with counts $(a, b, c)$, all chameleons can end up one color only if two of the counts are congruent modulo $3$.

=== PROBLEM ===
id: ml-take-one-three-or-four
type: math
difficulty: 4
category: brainteaser
title: Taking 1, 3 or 4 Coins
source: Original
tags: combinatorial games, periodicity, induction
time: 8 min
answer: $29$
accept: 29
--- statement ---
A pile has $n$ coins. Two players take turns; on each turn a player removes $1$, $3$ or $4$ coins (never more than remain). The player who takes the last coin wins. For how many values of $n$ with $1 \le n \le 100$ does the second player have a winning strategy?
--- hint ---
Call $n$ losing if the player about to move loses with best play. $n = 0$ is losing. Compute which $n$ from $1$ to $15$ are losing.
--- hint ---
The losing positions are periodic with period $7$.
--- solution ---
A position is losing exactly when every move leads to a winning position. Computing from $n = 0$: the losing positions are $0, 2, 7, 9, 14, 16, \dots$, that is, $n \equiv 0$ or $2 \pmod 7$.

Proof by induction. From $n \equiv 0 \pmod 7$, the moves lead to residues $6, 4, 3$; from $n \equiv 2$, to residues $1, 6, 5$. Neither list contains $0$ or $2$. From every other residue there is a move to $0$ or $2$: from $1$ take $1$; from $3$ take $3$; from $4$ take $4$; from $5$ take $3$; from $6$ take $4$. These moves are always legal, because a position with residue $r$ has at least $r$ coins.

The second player wins exactly when $n$ is losing. In $1 \le n \le 100$ there are $14$ multiples of $7$ ($7, \dots, 98$) and $15$ numbers $\equiv 2 \pmod 7$ ($2, 9, \dots, 100$), so the answer is $29$.
