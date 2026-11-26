# Math: AMC 8 problems 16-25, early AMC 10 and AMC 12 problems, and brainteasers (level 3)

=== PROBLEM ===
id: amc8-2016-p24
type: math
difficulty: 3
category: competition
title: A Five-Digit Number With Divisibility Clues
source: AMC 8 2016, Problem 24
url: https://artofproblemsolving.com/wiki/index.php/2016_AMC_8_Problems/Problem_24
tags: number theory, divisibility, logic
time: 4 min
answer: (A) $1$
accept: A | 1
--- statement ---
The digits $1$, $2$, $3$, $4$, and $5$ are each used once to write a five-digit number $PQRST$. The three-digit number $PQR$ is divisible by $4$, the three-digit number $QRS$ is divisible by $5$, and the three-digit number $RST$ is divisible by $3$. What is $P$?

$$\textbf{(A) }\ 1 \qquad \textbf{(B) }\ 2 \qquad \textbf{(C) }\ 3 \qquad \textbf{(D) }\ 4 \qquad \textbf{(E) }\ 5$$
--- hint ---
The condition on $QRS$ pins down one digit immediately.
--- hint ---
$PQR$ is divisible by $4$ exactly when the two-digit number $QR$ is. List the options for $QR$ using the digits $1$ to $4$.
--- solution ---
$QRS$ is divisible by $5$, so $S = 5$. $PQR$ is divisible by $4$, so $QR$ is a multiple of $4$ made of two different digits from $\{1,2,3,4\}$: $QR \in \{12, 24, 32\}$. $RST$ is divisible by $3$, so $R + 5 + T$ is a multiple of $3$.

- $QR = 12$: $T \in \{3, 4\}$ gives $R + 5 + T = 10$ or $11$. No.
- $QR = 32$: $T \in \{1, 4\}$ gives $8$ or $11$. No.
- $QR = 24$: $T \in \{1, 3\}$ gives $10$ or $12$, so $T = 3$ and $P = 1$.

The number is $12453$, so $P = 1$, answer $\textbf{(A) }\ 1$.

=== PROBLEM ===
id: amc8-2018-p18
type: math
difficulty: 3
category: competition
title: Counting the Factors of 23,232
source: AMC 8 2018, Problem 18
url: https://artofproblemsolving.com/wiki/index.php/2018_AMC_8_Problems/Problem_18
tags: number theory, divisor counting
time: 3 min
answer: (E) $42$
accept: E | 42
--- statement ---
How many positive factors does $23{,}232$ have?

$$\textbf{(A) }\ 9 \qquad \textbf{(B) }\ 12 \qquad \textbf{(C) }\ 28 \qquad \textbf{(D) }\ 36 \qquad \textbf{(E) }\ 42$$
--- hint ---
Find the prime factorization. The digit pattern suggests trying $11$.
--- hint ---
If $n = p_1^{e_1} \cdots p_k^{e_k}$, then $n$ has $(e_1 + 1)\cdots(e_k + 1)$ positive divisors.
--- solution ---
$23{,}232 = 2^6 \cdot 363 = 2^6 \cdot 3 \cdot 11^2$. The number of positive factors is $(6+1)(1+1)(2+1) = 42$, answer $\textbf{(E) }\ 42$.

=== PROBLEM ===
id: amc8-2019-p25
type: math
difficulty: 3
category: competition
title: Sharing 24 Apples
source: AMC 8 2019, Problem 25
url: https://artofproblemsolving.com/wiki/index.php/2019_AMC_8_Problems/Problem_25
tags: counting, stars and bars
time: 3 min
answer: (C) $190$
accept: C | 190
--- statement ---
Alice has $24$ apples. In how many ways can she share them with Becky and Chris so that each of the three people has at least two apples?

$$\textbf{(A) }\ 105 \qquad \textbf{(B) }\ 114 \qquad \textbf{(C) }\ 190 \qquad \textbf{(D) }\ 210 \qquad \textbf{(E) }\ 380$$
--- hint ---
Give each person $2$ apples first. How many apples are left to hand out freely?
--- hint ---
Count the ways to write $18$ as an ordered sum of three nonnegative integers.
--- solution ---
After giving each person $2$ apples, $18$ apples remain, to be split among three people with no restriction. The number of ordered triples of nonnegative integers with sum $18$ is $\binom{18 + 2}{2} = \binom{20}{2} = 190$, answer $\textbf{(C) }\ 190$.

=== PROBLEM ===
id: amc10a-2019-p5
type: math
difficulty: 3
category: competition
title: Most Consecutive Integers Summing to 45
source: AMC 10A 2019, Problem 5 (also AMC 12A 2019, Problem 4)
url: https://artofproblemsolving.com/wiki/index.php/2019_AMC_10A_Problems/Problem_5
tags: algebra, number theory, sums
time: 3 min
answer: (D) $90$
accept: D | 90
--- statement ---
What is the greatest number of consecutive integers whose sum is $45?$

$$\textbf{(A) }\ 9 \qquad \textbf{(B) }\ 25 \qquad \textbf{(C) }\ 45 \qquad \textbf{(D) }\ 90 \qquad \textbf{(E) }\ 120$$
--- hint ---
The integers do not have to be positive.
--- hint ---
If $N$ consecutive integers start at $a$, their sum is $\frac{N(2a + N - 1)}{2}$.
--- solution ---
If $N$ consecutive integers starting at $a$ sum to $45$, then $N(2a + N - 1) = 90$, so $N$ divides $90$ and $N \le 90$. $N = 90$ works with $a = -44$: the integers $-44, -43, \dots, 44, 45$ sum to $45$ because everything except $45$ cancels. The answer is $\textbf{(D) }\ 90$.

=== PROBLEM ===
id: amc10a-2017-p10
type: math
difficulty: 3
category: competition
title: Choosing a Fourth Rod for a Quadrilateral
source: AMC 10A 2017, Problem 10 (also AMC 12A 2017, Problem 6)
url: https://artofproblemsolving.com/wiki/index.php/2017_AMC_10A_Problems/Problem_10
tags: geometry, polygon inequality
time: 3 min
answer: (B) $17$
accept: B | 17
--- statement ---
Joy has $30$ thin rods, one each of every integer length from $1$ cm through $30$ cm. She places the rods with lengths $3$ cm, $7$ cm, and $15$ cm on a table. She then wants to choose a fourth rod that she can put with these three to form a quadrilateral with positive area. How many of the remaining rods can she choose as the fourth rod?

$$\textbf{(A) }\ 16 \qquad \textbf{(B) }\ 17 \qquad \textbf{(C) }\ 18 \qquad \textbf{(D) }\ 19 \qquad \textbf{(E) }\ 20$$
--- hint ---
Four lengths form a quadrilateral with positive area exactly when the longest is less than the sum of the other three.
--- hint ---
Treat the cases where the fourth rod $d$ is the longest and where $15$ is the longest separately.
--- solution ---
If $15$ is the longest side, we need $15 < 3 + 7 + d$, so $d > 5$. If $d$ is the longest, we need $d < 3 + 7 + 15 = 25$. So $6 \le d \le 24$: that is $19$ lengths, but the rods of length $7$ and $15$ are already on the table. Joy can choose $19 - 2 = 17$ rods, answer $\textbf{(B) }\ 17$.

=== PROBLEM ===
id: amc12a-2023-p4
type: math
difficulty: 3
category: competition
title: Digits of a Product of Powers
source: AMC 12A 2023, Problem 4 (also AMC 10A 2023, Problem 5)
url: https://artofproblemsolving.com/wiki/index.php/2023_AMC_12A_Problems/Problem_4
tags: arithmetic, exponents, powers of ten
time: 2 min
answer: (E) $18$
accept: E | 18
--- statement ---
How many digits are in the base-ten representation of $8^5 \cdot 5^{10} \cdot 15^5$?

$$\textbf{(A) }\ 14 \qquad \textbf{(B) }\ 15 \qquad \textbf{(C) }\ 16 \qquad \textbf{(D) }\ 17 \qquad \textbf{(E) }\ 18$$
--- hint ---
Write everything in terms of the primes $2$, $3$ and $5$.
--- hint ---
Pair each factor of $2$ with a factor of $5$ to make powers of $10$.
--- solution ---
$8^5 \cdot 5^{10} \cdot 15^5 = 2^{15} \cdot 5^{10} \cdot 3^5 \cdot 5^5 = 2^{15} \cdot 5^{15} \cdot 3^5 = 243 \cdot 10^{15}$. That is $243$ followed by $15$ zeros, which has $18$ digits, answer $\textbf{(E) }\ 18$.

=== PROBLEM ===
id: amc10a-2020-p6
type: math
difficulty: 3
category: competition
title: Even-Digit Numbers Divisible by 5
source: AMC 10A 2020, Problem 6 (also AMC 12A 2020, Problem 4)
url: https://artofproblemsolving.com/wiki/index.php/2020_AMC_10A_Problems/Problem_6
tags: counting, digits
time: 2 min
answer: (B) $100$
accept: B | 100
--- statement ---
How many $4$-digit positive integers (that is, integers between $1000$ and $9999$, inclusive) having only even digits are divisible by $5?$

$$\textbf{(A) }\ 80 \qquad \textbf{(B) }\ 100 \qquad \textbf{(C) }\ 125 \qquad \textbf{(D) }\ 200 \qquad \textbf{(E) }\ 500$$
--- hint ---
A number divisible by $5$ ends in $0$ or $5$. Which of these is even?
--- solution ---
The last digit must be $0$. The first digit is $2$, $4$, $6$ or $8$ ($4$ choices, since it cannot be $0$), and the middle two digits are any of the $5$ even digits. The count is $4 \cdot 5 \cdot 5 \cdot 1 = 100$, answer $\textbf{(B) }\ 100$.

=== PROBLEM ===
id: amc10b-2020-p15
type: math
difficulty: 3
category: competition
title: Erasing Every Third, Fourth and Fifth Digit
source: AMC 10B 2020, Problem 15
url: https://artofproblemsolving.com/wiki/index.php/2020_AMC_10B_Problems/Problem_15
tags: periodicity, sequences, counting
time: 8 min
answer: (D) $11$
accept: D | 11
--- statement ---
Steve wrote the digits $1$, $2$, $3$, $4$, and $5$ in order repeatedly from left to right, forming a list of $10{,}000$ digits, beginning $123451234512\ldots.$ He then erased every third digit from his list (that is, the $3$rd, $6$th, $9$th, $\ldots$ digits from the left), then erased every fourth digit from the resulting list (that is, the $4$th, $8$th, $12$th, $\ldots$ digits from the left in what remained), and then erased every fifth digit from what remained at that point. What is the sum of the three digits that were then in the positions $2019, 2020, 2021$?

$$\textbf{(A) }\ 7 \qquad \textbf{(B) }\ 9 \qquad \textbf{(C) }\ 10 \qquad \textbf{(D) }\ 11 \qquad \textbf{(E) }\ 12$$
--- hint ---
After each erasure the list is still periodic. Track the length of the repeating block.
--- hint ---
The original list has period $5$. Erasing every third digit gives period $\text{lcm}(5,3)$ in the original positions, which becomes a block of $10$ digits. Continue.
--- solution ---
The original list repeats every $5$ digits. Erasing every third digit keeps $2$ of every $3$ digits, so a block of $15$ original digits becomes a repeating block of $10$: $1245235134$. Erasing every fourth digit from a list of period $10$ keeps $3$ of every $4$, so a block of $20$ becomes a block of $15$: $124235341452513$. Erasing every fifth digit keeps $4$ of every $5$, so a block of $15$ becomes a block of $12$: $124253415251$.

Since $2019 = 12 \cdot 168 + 3$, positions $2019, 2020, 2021$ correspond to positions $3, 4, 5$ of this block, which hold $4, 2, 5$. (The final list has well over $2021$ digits, about $10{,}000 \cdot \tfrac23 \cdot \tfrac34 \cdot \tfrac45 = 4000$.) The sum is $4 + 2 + 5 = 11$, answer $\textbf{(D) }\ 11$.

=== PROBLEM ===
id: amc10a-2020-p15
type: math
difficulty: 3
category: competition
title: A Random Divisor of 12! Is a Perfect Square
source: AMC 10A 2020, Problem 15
url: https://artofproblemsolving.com/wiki/index.php/2020_AMC_10A_Problems/Problem_15
tags: number theory, probability, divisor counting
time: 5 min
answer: (E) $23$
accept: E | 23
--- statement ---
A positive integer divisor of $12!$ is chosen at random. The probability that the divisor chosen is a perfect square can be expressed as $\frac{m}{n}$, where $m$ and $n$ are relatively prime positive integers. What is $m+n$?

$$\textbf{(A) }\ 3 \qquad \textbf{(B) }\ 5 \qquad \textbf{(C) }\ 12 \qquad \textbf{(D) }\ 18 \qquad \textbf{(E) }\ 23$$
--- hint ---
Find the prime factorization of $12!$. The exponent of a prime $p$ is $\floor{12/p} + \floor{12/p^2} + \cdots$.
--- hint ---
A divisor is a perfect square exactly when every exponent in its factorization is even.
--- solution ---
$12! = 2^{10} \cdot 3^5 \cdot 5^2 \cdot 7 \cdot 11$, so it has $11 \cdot 6 \cdot 3 \cdot 2 \cdot 2 = 792$ divisors. A square divisor has an even exponent for each prime: $6$ choices for $2$ ($0, 2, \dots, 10$), $3$ for $3$, $2$ for $5$, and $1$ each for $7$ and $11$, giving $36$. The probability is $\frac{36}{792} = \frac{1}{22}$, so $m + n = 23$, answer $\textbf{(E) }\ 23$.

=== PROBLEM ===
id: amc12a-2022-p10
type: math
difficulty: 3
category: competition
title: Pairing 1 Through 14 With a Doubling Rule
source: AMC 12A 2022, Problem 10 (also AMC 10A 2022, Problem 14)
url: https://artofproblemsolving.com/wiki/index.php/2022_AMC_12A_Problems/Problem_10
tags: counting, matchings
time: 6 min
answer: (E) $144$
accept: E | 144
--- statement ---
How many ways are there to split the integers $1$ through $14$ into $7$ pairs such that in each pair, the greater number is at least $2$ times the lesser number?

$$\textbf{(A) }\ 108 \qquad \textbf{(B) }\ 120 \qquad \textbf{(C) }\ 126 \qquad \textbf{(D) }\ 132 \qquad \textbf{(E) }\ 144$$
--- hint ---
Can two numbers from $8$ to $14$ be in the same pair?
--- hint ---
So each pair has one number from $1$ to $7$ and one from $8$ to $14$. Assign partners to $7, 6, 5, \dots$ in that order.
--- solution ---
Two numbers from $\{8, \dots, 14\}$ cannot be paired, since $2 \cdot 8 > 14$. There are $7$ such numbers and $7$ pairs, so each pair has exactly one number from $\{8, \dots, 14\}$ and one from $\{1, \dots, 7\}$. Assign partners in decreasing order of the small number:

- $7$ needs a partner $\ge 14$: $1$ way.
- $6$ needs $\ge 12$: $12$ or $13$, $2$ ways.
- $5$ needs $\ge 10$: $10, 11, 12, 13$ minus the one used, $3$ ways.
- $4$ needs $\ge 8$: any of the $4$ remaining numbers, then $3$ has $3$ choices, $2$ has $2$, and $1$ has $1$.

The total is $1 \cdot 2 \cdot 3 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 144$, answer $\textbf{(E) }\ 144$.

=== PROBLEM ===
id: amc10a-2019-p9
type: math
difficulty: 3
category: competition
title: When the Sum Does Not Divide the Product
source: AMC 10A 2019, Problem 9
url: https://artofproblemsolving.com/wiki/index.php/2019_AMC_10A_Problems/Problem_9
tags: number theory, factorials, primes
time: 5 min
answer: (B) $996$
accept: B | 996
--- statement ---
What is the greatest three-digit positive integer $n$ for which the sum of the first $n$ positive integers is $\underline{not}$ a divisor of the product of the first $n$ positive integers?

$$\textbf{(A) }\ 995 \qquad \textbf{(B) }\ 996 \qquad \textbf{(C) }\ 997 \qquad \textbf{(D) }\ 998 \qquad \textbf{(E) }\ 999$$
--- hint ---
The question is whether $\frac{n(n+1)}{2}$ divides $n!$, that is, whether $n + 1$ divides $2\,(n-1)!$.
--- hint ---
What happens when $n + 1$ is an odd prime? When $n + 1$ is composite?
--- solution ---
$\frac{n(n+1)}{2}$ divides $n!$ exactly when $n + 1$ divides $2\,(n-1)!$. If $n + 1$ is an odd prime, it does not divide $2\,(n-1)!$, since every factor is smaller than $n + 1$. If $n + 1$ is composite and large, it does divide $(n-1)!$: write $n + 1 = ab$ with $1 < a \le b < n$; if $a \ne b$ both appear in $(n-1)!$, and if $a = b$ then $a$ and $2a$ both appear (as $2a < n$ for $a \ge 3$).

So we need the largest three-digit $n$ with $n + 1$ prime. $1000$, $999$ and $998$ are composite, and $997$ is prime, so $n = 996$, answer $\textbf{(B) }\ 996$.

=== PROBLEM ===
id: amc10b-2019-p10
type: math
difficulty: 3
category: competition
title: A Triangle With Perimeter 50 and Area 100
source: AMC 10B 2019, Problem 10 (also AMC 12B 2019, Problem 6)
url: https://artofproblemsolving.com/wiki/index.php/2019_AMC_10B_Problems/Problem_10
tags: geometry, triangles, optimization
time: 4 min
answer: (A) $0$
accept: A | 0
--- statement ---
In a given plane, points $A$ and $B$ are $10$ units apart. How many points $C$ are there in the plane such that the perimeter of $\triangle ABC$ is $50$ units and the area of $\triangle ABC$ is $100$ square units?

$$\textbf{(A) }\ 0 \qquad \textbf{(B) }\ 2 \qquad \textbf{(C) }\ 4 \qquad \textbf{(D) }\ 8 \qquad \textbf{(E) }\ \text{infinitely many}$$
--- hint ---
The area condition fixes the distance from $C$ to line $AB$.
--- hint ---
Among all points at a fixed distance from line $AB$, which one makes $AC + BC$ smallest?
--- solution ---
The area is $\frac12 \cdot 10 \cdot h = 100$, so $C$ is at distance $h = 20$ from line $AB$. The perimeter condition says $AC + BC = 40$. On a line parallel to $AB$, the sum $AC + BC$ is smallest at the point on the perpendicular bisector of $AB$ (reflect $A$ across the parallel line to see this), where $AC = BC = \sqrt{5^2 + 20^2} = \sqrt{425}$. So $AC + BC \ge 2\sqrt{425} = \sqrt{1700} > \sqrt{1600} = 40$. No point works, answer $\textbf{(A) }\ 0$.

=== PROBLEM ===
id: ahsme-1998-p6
type: math
difficulty: 3
category: competition
title: Splitting 1998 Into Two Close Factors
source: AHSME 1998, Problem 6
url: https://artofproblemsolving.com/wiki/index.php/1998_AHSME_Problems/Problem_6
tags: number theory, factorization
time: 2 min
answer: (C) $17$
accept: C | 17
--- statement ---
If $1998$ is written as a product of two positive integers whose difference is as small as possible, then the difference is

$$\textbf{(A) }\ 8 \qquad \textbf{(B) }\ 15 \qquad \textbf{(C) }\ 17 \qquad \textbf{(D) }\ 47 \qquad \textbf{(E) }\ 93$$
--- hint ---
The two factors should be as close as possible to $\sqrt{1998} \approx 44.7$.
--- hint ---
Factor $1998$ completely.
--- solution ---
$1998 = 2 \cdot 3^3 \cdot 37$. The divisors closest to $\sqrt{1998} \approx 44.7$ are $37$ and $54 = 2 \cdot 27$; no divisor lies strictly between them, since any divisor $d$ with $37 < d < 54$ would give a cofactor $1998/d$ between $37$ and $54$ as well, and the divisors of $1998$ up to $54$ are $1, 2, 3, 6, 9, 18, 27, 37, 54$. So $1998 = 37 \cdot 54$ and the difference is $17$, answer $\textbf{(C) }\ 17$.

=== PROBLEM ===
id: ml-bridge-and-torch
type: math
difficulty: 3
category: brainteaser
title: Crossing a Bridge With One Flashlight
source: Classic; also in X. Zhou, A Practical Guide to Quantitative Finance Interviews, Chapter 2
tags: optimization, scheduling, logic
time: 8 min
answer: $17$ minutes
accept: 17
--- statement ---
Four people must cross a narrow bridge at night. The bridge holds at most two people at a time, and anyone on the bridge must have the group's only flashlight with them, so after each crossing someone has to bring the flashlight back. Alone, the four people need $1$, $2$, $5$ and $10$ minutes to cross; a pair walks at the pace of the slower person. What is the minimum total time needed to get all four across?
--- hint ---
The obvious plan, where the fastest person walks each of the others across, takes $19$ minutes.
--- hint ---
Let the two slowest people cross together, and make sure a fast person is waiting on the far side to bring the flashlight back.
--- solution ---
A $17$-minute schedule: $1$ and $2$ cross ($2$ min), $1$ returns ($1$), $5$ and $10$ cross ($10$), $2$ returns ($2$), $1$ and $2$ cross ($2$). Total $2 + 1 + 10 + 2 + 2 = 17$.

It cannot be done faster. Consider schedules with $3$ forward trips and $2$ returns. The forward trips must move $4$ people plus the $2$ who came back, so each forward trip carries two people.

- If person $1$ makes both returns, then $1$ is on every forward trip, so the forward trips are $\{1,2\}$, $\{1,5\}$, $\{1,10\}$, and the total is $2 + 5 + 10 + 1 + 1 = 19$.
- Otherwise the returns cost at least $1 + 2 = 3$. The forward trip containing $10$ costs $10$ and the other two cost at least $2$ each, so the total is at least $10 + 2 + 2 + 3 = 17$.

A schedule with $4$ or more forward trips has at least $3$ returns (cost at least $3$), and at least three of its forward trips carry two people, so the forward trips cost at least $10 + 2 + 2 + 1$; the total is at least $18$. The minimum is $17$ minutes.

=== PROBLEM ===
id: ml-hundred-lockers
type: math
difficulty: 3
category: brainteaser
title: One Hundred Lockers
source: Classic puzzle
tags: number theory, divisors, perfect squares
time: 4 min
answer: $10$
accept: 10
--- statement ---
A hallway has $100$ closed lockers numbered $1$ to $100$. One hundred students walk past in turn. Student $k$ toggles every locker whose number is a multiple of $k$ (opening it if it is closed, closing it if it is open). After all $100$ students have passed, how many lockers are open?
--- hint ---
How many times is locker $n$ toggled?
--- hint ---
Which positive integers have an odd number of divisors?
--- solution ---
Locker $n$ is toggled once for each divisor of $n$, so it ends open exactly when $n$ has an odd number of divisors. Divisors of $n$ pair up as $d \leftrightarrow n/d$, and the only divisor without a different partner is $d = \sqrt{n}$, which exists exactly when $n$ is a perfect square. So the open lockers are $1, 4, 9, \dots, 100$: there are $10$ of them.

=== PROBLEM ===
id: ml-mosteller-sock-drawer
type: math
difficulty: 3
category: brainteaser
title: The Sock Drawer
source: F. Mosteller, Fifty Challenging Problems in Probability with Solutions (1965), Problem 1
tags: probability, pell equation, diophantine equations
time: 8 min
answer: $21$
accept: 21
--- statement ---
A drawer contains red socks and black socks. When two socks are drawn at random without replacement, the probability that both are red is $\frac12$. If the number of black socks is even, what is the smallest possible total number of socks in the drawer?
--- hint ---
With $r$ red socks and $n$ socks in total, the condition is $\frac{r}{n} \cdot \frac{r-1}{n-1} = \frac12$.
--- hint ---
Since $\frac{r}{n} > \frac{r-1}{n-1}$, you get $\frac{r-1}{n-1} < \frac{1}{\sqrt2} < \frac{r}{n}$. For each $n$ this leaves at most one candidate $r$; try small $n$.
--- solution ---
We need $2r(r-1) = n(n-1)$ with $1 \le r < n$. From $\frac{r-1}{n-1} < \frac{1}{\sqrt2} < \frac{r}{n}$ we get $\frac{n}{\sqrt2} < r < \frac{n-1}{\sqrt2} + 1$, an interval of length $1 - \frac{1}{\sqrt2} < 1$, so each $n$ has at most one candidate $r$. Checking $n = 2, 3, \dots$:

- $n = 4$, $r = 3$: $\frac34 \cdot \frac23 = \frac12$. This has $1$ black sock (odd), which is the answer to Mosteller's first question, "how small can the drawer be?"
- No $n$ from $5$ to $20$ works.
- $n = 21$, $r = 15$: $\frac{15}{21} \cdot \frac{14}{20} = \frac{210}{420} = \frac12$, with $6$ black socks.

So the smallest total with an even number of black socks is $21$.
--- notes ---
Multiplying $2r(r-1) = n(n-1)$ by $4$ and rearranging gives the Pell-type equation $(2n-1)^2 - 2(2r-1)^2 = -1$. Its solutions give $(n, r) = (4, 3), (21, 15), (120, 85), (697, 493), \dots$, and the number of black socks alternates between odd and even.

=== PROBLEM ===
id: ml-frog-lands-on-ten
type: math
difficulty: 3
category: brainteaser
title: Will the Frog Land on Pad 10?
source: Original
tags: probability, recursion
time: 6 min
answer: $\frac{683}{1024}$
accept: 683/1024 | 0.6669921875
--- statement ---
A frog sits on lily pad $0$ of a long row of pads numbered $0, 1, 2, \dots$. Each jump takes it forward either $1$ pad or $2$ pads, each with probability $\frac12$, independently of earlier jumps. What is the probability that the frog lands on pad $10$ at some point?
--- hint ---
Let $p_n$ be the probability that the frog ever lands on pad $n$. In what way can the frog miss pad $n$?
--- hint ---
The frog misses pad $n$ exactly when it lands on pad $n - 1$ and then jumps $2$.
--- solution ---
The frog skips pad $n$ exactly when it lands on pad $n-1$ and its next jump is $2$. So $1 - p_n = \frac12 p_{n-1}$, that is, $p_n = 1 - \frac12 p_{n-1}$, with $p_0 = 1$. This gives
$$p_1 = \tfrac12,\ p_2 = \tfrac34,\ p_3 = \tfrac58,\ p_4 = \tfrac{11}{16},\ \dots$$
The fixed point of $p \mapsto 1 - \frac p2$ is $\frac23$, and $p_n - \frac23 = -\frac12\left(p_{n-1} - \frac23\right)$, so $p_n = \frac23 + \frac13\left(-\frac12\right)^n$. For $n = 10$:
$$p_{10} = \frac23 + \frac{1}{3 \cdot 1024} = \frac{2049}{3072} = \frac{683}{1024}.$$
--- notes ---
As $n \to \infty$ the probability tends to $\frac23$. This matches the average jump length $\frac32$: in the long run the frog lands on a fraction $\frac{1}{3/2} = \frac23$ of the pads.
