Competition math, difficulty 8: USAMO P2/P5, IMO P2/P5, Putnam A3/B3/A4/B4, USA TSTST and similar.
About 1–2 hours each for the target solver. Statements are quoted from the official papers
(IMO), the AoPS wiki (USAMO), Kedlaya's Putnam archive and the official TSTST solutions.

=== PROBLEM ===
id: imo-2014-p5
type: math
difficulty: 8
category: competition
title: Splitting Cape Town Coins Into 100 Groups
source: IMO 2014, Problem 5
url: https://artofproblemsolving.com/wiki/index.php/2014_IMO_Problems/Problem_5
tags: number theory, combinatorics, greedy algorithms
time: 1.5 hr
--- statement ---
For each positive integer $n$, the Bank of Cape Town issues coins of denomination $\frac{1}{n}$. Given a finite collection of such coins (of not necessarily different denominations) with total value at most $99 + \frac{1}{2}$, prove that it is possible to split this collection into $100$ or fewer groups, such that each group has total value at most $1$.
--- hint ---
Prove the general version: a collection of total value at most $N - \frac{1}{2}$ can be split into $N$ groups. First simplify the collection. If several coins together are worth exactly $\frac{1}{k}$, you may glue them into a single coin of value $\frac{1}{k}$.
--- hint ---
After gluing as long as possible, there is at most one coin of value $\frac{1}{k}$ for each even $k$, and at most $k - 1$ coins of value $\frac{1}{k}$ for each odd $k > 1$. Coins of value $1$ can each go in a group of their own.
--- hint ---
For $k = 1, \dots, N$, put all coins of values $\frac{1}{2k-1}$ and $\frac{1}{2k}$ into group $k$. Then add the remaining coins, each of value less than $\frac{1}{2N}$, one at a time to the lightest group.
--- solution ---
We prove the general statement: for every positive integer $N$, a collection of total value at most $N - \frac12$ can be split into at most $N$ groups, each of total value at most $1$. The problem is the case $N = 100$.

**Step 1: merging.** If some coins together have total value exactly $\frac1k$ for a positive integer $k$, replace them by one coin of value $\frac1k$. A valid splitting of the new collection gives a valid splitting of the old one (put the parts in the group of the merged coin). Each merge reduces the number of coins, so after finitely many merges none is possible. Then:

- for each even $k$ there is at most one coin of value $\frac1k$, since two of them would merge into a coin of value $\frac{1}{k/2}$;
- for each odd $k > 1$ there are at most $k - 1$ coins of value $\frac1k$, since $k$ of them would merge into a coin of value $1$.

**Step 2: coins of value 1.** Let $d$ be the number of coins of value $1$. Since $d \le N - \frac12$, we have $d \le N - 1$. Put each of these coins in its own group. The rest has total value at most $(N - d) - \frac12$ and $N - d \ge 1$, so it suffices to prove the claim for $N - d$ in place of $N$ when there are no coins of value $1$. Assume this from now on.

**Step 3: large coins.** For $k = 1, \dots, N$ let group $G_k$ consist of all coins of values $\frac{1}{2k-1}$ and $\frac{1}{2k}$. Group $G_1$ holds at most one coin, of value $\frac12$. For $k \ge 2$, by Step 1,
$$\text{value}(G_k) \le \frac{2k-2}{2k-1} + \frac{1}{2k} < \frac{2k-2}{2k-1} + \frac{1}{2k-1} = 1.$$
Every coin of value at least $\frac{1}{2N}$ is now in some group.

**Step 4: small coins.** Each remaining coin has value $c < \frac{1}{2N}$. Add them one at a time. Before a coin $c$ is added, the groups hold total value at most $N - \frac12 - c < N - \frac12$, so the lightest of the $N$ groups has value less than $\frac{N - 1/2}{N} = 1 - \frac{1}{2N}$. Adding $c$ to it keeps its value below $1$. When all coins are placed we have at most $N$ groups, each of value at most $1$.
--- notes ---
This is ISL 2014 N3. The official solutions are in the [IMO 2014 Shortlist](https://www.imo-official.org/assets/documents/problems/2014/IMO2014SL.pdf); discussion on [AoPS](https://aops.com/community/p3543144). The shortlist also remarks that $99 + \frac12$ cannot be replaced by $100$: take $98$ coins of value $1$, one of value $\frac12$, two of value $\frac13$ and four of value $\frac15$ (total $98 + \frac{59}{30}$). The last seven coins would have to fit into two groups, which is impossible because no sub-collection of them has value in $[\frac{29}{30}, 1]$.

=== PROBLEM ===
id: imo-2019-p5
type: math
difficulty: 8
category: competition
title: Harry's Coin-Flipping Process
source: IMO 2019, Problem 5
url: https://artofproblemsolving.com/wiki/index.php/2019_IMO_Problems/Problem_5
tags: combinatorics, recursion, processes
time: 1.5 hr
answer: $\frac{n(n+1)}{4}$
accept: n(n+1)/4 | (n^2+n)/4 | n(n+1)/4 steps
--- statement ---
The Bank of Bath issues coins with an $H$ on one side and a $T$ on the other. Harry has $n$ of these coins arranged in a line from left to right. He repeatedly performs the following operation: if there are exactly $k > 0$ coins showing $H$, then he turns over the $k$th coin from the left; otherwise, all coins show $T$ and he stops. For example, if $n = 3$ the process starting with the configuration $THT$ would be $THT \to HHT \to HTT \to TTT$, which stops after three operations.

(a) Show that, for each initial configuration, Harry stops after a finite number of operations.

(b) For each initial configuration $C$, let $L(C)$ be the number of operations before Harry stops. For example, $L(THT) = 3$ and $L(TTT) = 0$. Determine the average value of $L(C)$ over all $2^n$ possible initial configurations $C$.
--- hint ---
Induct on $n$ and look at the last coin. If it shows $T$, it is never touched. What happens when it shows $H$?
--- hint ---
For a string $s = s_1 \cdots s_{n-1}$, compare the process on $s$ with the process on $\bar s_{n-1} \bar s_{n-2} \cdots \bar s_1 H$, where $\bar H = T$ and $\bar T = H$ (reverse, flip every coin, append $H$).
--- hint ---
The two processes mirror each other step by step until the long string becomes $HH \cdots H$, which then needs exactly $n$ more steps. This gives $E(n) = E(n-1) + \frac{n}{2}$ for the average $E(n)$.
--- solution ---
Write configurations as strings in $H, T$, and let $\bar H = T$, $\bar T = H$. Let $\operatorname{next}(C)$ be the result of one operation.

**Claim 1.** For a string $s$ of length $n-1$, the process on $sT$ is the process on $s$ with a $T$ appended. Indeed, $sT$ and $s$ have the same number $k \le n-1$ of heads, so the same coin among the first $n-1$ is flipped and the last coin is never touched. Hence $L(sT) = L(s)$.

**Claim 2.** For $s = s_1 \cdots s_{n-1}$ let $\varphi(s) = \bar s_{n-1} \bar s_{n-2} \cdots \bar s_1 H$. If $s$ has $k > 0$ heads then $\varphi(s)$ has $(n-1-k) + 1 = n - k$ heads, so the operation on $\varphi(s)$ flips its coin in position $n-k$, which is $\bar s_k$. The operation on $s$ flips $s_k$. Therefore $\varphi(\operatorname{next}(s)) = \operatorname{next}(\varphi(s))$. Starting from $\varphi(s)$, after $L(s)$ steps we reach $\varphi(TT\cdots T) = HH\cdots H$ (length $n$). From $H^m$ (all $m$ coins heads) the process flips coin $m$, giving $H^{m-1}T$, which by Claim 1 behaves like $H^{m-1}$; so $H^m$ stops after exactly $m$ steps. Hence
$$L(\varphi(s)) = L(s) + n.$$

**(a)** By induction on $n$: for $n = 1$ the process clearly stops. Every string of length $n$ is either $sT$ or $\varphi(s)$ for a string $s$ of length $n - 1$, and both claims give a finite number of steps.

**(b)** Let $E(n)$ be the average of $L$ over the $2^n$ strings of length $n$, with $E(0) = 0$. As $s$ runs over all $2^{n-1}$ strings of length $n-1$, the strings $sT$ run over all strings ending in $T$, and $\varphi(s)$ runs over all strings ending in $H$ ($\varphi$ is a bijection onto them). So
$$\sum_{|C| = n} L(C) = \sum_s L(s) + \sum_s \big(L(s) + n\big) = 2^n E(n-1) + n \cdot 2^{n-1},$$
that is, $E(n) = E(n-1) + \frac{n}{2}$. Hence $E(n) = \frac{1 + 2 + \cdots + n}{2} = \frac{n(n+1)}{4}$.
--- notes ---
This is ISL 2019 C3. Official solutions (four of them, including a graph description of the whole process) are in the [IMO 2019 Shortlist](https://www.imo-official.org/assets/documents/problems/2019/IMO2019SL.pdf); discussion on [AoPS](https://aops.com/community/p12752847). A quick check by brute force for $n \le 10$ confirms the formula.

=== PROBLEM ===
id: imo-2022-p5
type: math
difficulty: 8
category: competition
title: Solving $a^p = b! + p$
source: IMO 2022, Problem 5
url: https://artofproblemsolving.com/wiki/index.php/2022_IMO_Problems/Problem_5
tags: number theory, factorials, lifting the exponent
time: 1.5 hr
answer: $(a, b, p) = (2, 2, 2)$ and $(3, 4, 3)$
accept: (2,2,2),(3,4,3) | (3,4,3),(2,2,2) | (2,2,2) and (3,4,3)
--- statement ---
Find all triples $(a, b, p)$ of positive integers with $p$ prime and
$$a^p = b! + p.$$
--- hint ---
Compare $a$ with $p$. If $a < p$, consider separately $a \le b$ and $a > b$.
--- hint ---
If $a > p$, show that $p \mid a$ and $p^2 \nmid b!$, so $b < 2p$. Then look at the number $\frac{a}{p}$, or bound $a^p$ from below when $a \ge p^2$.
--- hint ---
If $a = p$, then $b! = p(p^{p-1} - 1)$ with $b \ge p + 1$. Compute $v_2(p^{p-1} - 1)$ by lifting the exponent and compare it with $v_2\big((p+1)!\big)$.
--- solution ---
Clearly $a \ge 2$, since $b! + p \ge 3$.

**Case $a < p$.** If $a \le b$, then $a \mid b!$ and $a \mid a^p$, so $a \mid p$, forcing $a = p$, a contradiction. If $a > b$, then $b! \le a! < a^a$, and
$$a^p - b! > a^p - a^a \ge a^p - a^{p-1} = a^{p-1}(a - 1) \ge 2^{p-1} \ge p,$$
contradicting $a^p - b! = p$.

**Case $a > p$.** Then $b! = a^p - p > p^p - p \ge p!$, so $b > p$ and $p \mid b!$. Hence $p \mid a^p$, so $p \mid a$ and $p^2 \mid a^p$. Then $b! = a^p - p \equiv -p \pmod{p^2}$, so $v_p(b!) = 1$, which forces $b < 2p$.
- If $a < p^2$: write $a = pc$ with $2 \le c < p$ (note $a > p$). Then $c \mid a^p$, and $c < p < b$ gives $c \mid b!$, so $c \mid p$, impossible.
- If $a \ge p^2$: pairing factors and using AM–GM, $(2p-1)! = p \prod_{j=1}^{p-1} j(2p-j) < p \cdot p^{2(p-1)} = p^{2p-1}$. So $b! + p \le (2p-1)! + p < p^{2p-1} + p \le p^{2p} \le a^p$, a contradiction.

**Case $a = p$.** Then $b! = p^p - p$. For $p = 2$: $b! = 2$, so $b = 2$. For $p = 3$: $b! = 24$, so $b = 4$. For $p = 5$: $3120$ is not a factorial ($6! = 720$, $7! = 5040$). Let $p \ge 7$. Since $p^p - p > p!$, we have $b \ge p + 1$, so $(p+1)! \mid b!$ and
$$v_2\big((p+1)!\big) \le v_2(b!) = v_2(p^{p-1} - 1).$$
By lifting the exponent (for odd $x$ and even $m$, $v_2(x^m - 1) = v_2(x-1) + v_2(x+1) + v_2(m) - 1$),
$$v_2(p^{p-1} - 1) = 2v_2(p-1) + v_2(p+1) - 1 = v_2\!\left(\tfrac{p-1}{2}\right) + v_2(p-1) + v_2(p+1).$$
The numbers $\frac{p-1}{2} < p - 1 < p + 1$ are three distinct factors of $(p+1)!$. Since $p + 1 \ge 8$, the range $1, \dots, p+1$ contains at least four even numbers, so some even factor of $(p+1)!$ is none of these three. Hence $v_2\big((p+1)!\big) \ge v_2\big(\tfrac{p-1}{2}(p-1)(p+1)\big) + 1 = v_2(p^{p-1}-1) + 1$, a contradiction.

So the solutions are $(2, 2, 2)$ and $(3, 4, 3)$, and both work: $2^2 = 2! + 2$ and $3^3 = 4! + 3$.
--- notes ---
This is ISL 2022 N4. The [IMO 2022 Shortlist](https://www.imo-official.org/assets/documents/problems/2022/IMO2022SL.pdf) gives four solutions; one replaces the 2-adic count by Zsigmondy's theorem. Discussion on [AoPS](https://aops.com/community/p25635158).

=== PROBLEM ===
id: imo-2018-p5
type: math
difficulty: 8
category: competition
title: Integer Cyclic Sums Force an Eventually Constant Sequence
source: IMO 2018, Problem 5
url: https://artofproblemsolving.com/wiki/index.php/2018_IMO_Problems/Problem_5
tags: number theory, p-adic valuation, sequences
time: 1.5 hr
--- statement ---
Let $a_1, a_2, \dots$ be an infinite sequence of positive integers. Suppose that there is an integer $N > 1$ such that, for each $n \ge N$, the number
$$\frac{a_1}{a_2} + \frac{a_2}{a_3} + \cdots + \frac{a_{n-1}}{a_n} + \frac{a_n}{a_1}$$
is an integer. Prove that there is a positive integer $M$ such that $a_m = a_{m+1}$ for all $m \ge M$.
--- hint ---
Subtract the expressions for $n$ and $n + 1$.
--- hint ---
The difference $\frac{a_n}{a_{n+1}} + \frac{a_{n+1} - a_n}{a_1}$ is an integer for $n \ge N$. Fix a prime $p$ and compare $v_p(a_n)$ with $v_p(a_{n+1})$.
--- hint ---
Show: if $v_p(a_n) < v_p(a_{n+1})$ then $v_p(a_{n+1}) = v_p(a_1)$, and if $v_p(a_n) > v_p(a_{n+1})$ then $v_p(a_{n+1}) \ge v_p(a_1)$. Deduce that eventually $a_{n+1} \mid a_n$.
--- solution ---
Subtracting the expressions for $n + 1$ and $n$, the number
$$D_n = \frac{a_n}{a_{n+1}} + \frac{a_{n+1} - a_n}{a_1}$$
is an integer for every $n \ge N$.

Fix a prime $p$ and write $x = v_p(a_n)$, $y = v_p(a_{n+1})$, $c = v_p(a_1)$, where $n \ge N$.
- If $x < y$: the first term of $D_n$ has valuation $x - y < 0$, and $v_p(a_{n+1} - a_n) = x$, so the second term has valuation $x - c$. Since $v_p(D_n) \ge 0$, the two terms must have equal valuations (otherwise the sum has valuation $\min(x-y, x-c) < 0$). So $y = c$.
- If $x > y$: the first term has positive valuation, and $v_p(a_{n+1} - a_n) = y$, so the second term has valuation $y - c$, which must be $\ge 0$. So $y \ge c$.

**Claim.** For each prime $p$, the sequence $e_n = v_p(a_n)$, $n \ge N$, is eventually constant; if $p \nmid a_1$ it is non-increasing for $n \ge N$.

*Proof.* If $e_n < e_{n+1}$ for some $n \ge N$, then $e_{n+1} = c$. From then on the value stays $c$: another increase would need $e_{n+2} = c$, contradicting $e_{n+2} > c$; a decrease would need $e_{n+2} \ge c$, contradicting $e_{n+2} < c$. So either the sequence never increases (it is non-increasing in non-negative integers, hence eventually constant) or it is constant equal to $c$ after its first increase. If $c = 0$, an increase would give $e_{n+1} = 0 > e_n \ge 0$, impossible. $\square$

Only finitely many primes divide $a_1$, so there is $M \ge N$ such that for all $m \ge M$: $v_p(a_{m+1}) = v_p(a_m)$ for every $p \mid a_1$, and $v_p(a_{m+1}) \le v_p(a_m)$ for every $p \nmid a_1$. Thus $a_{m+1} \mid a_m$ for all $m \ge M$. A sequence of positive integers in which each term divides the previous one is non-increasing, so it is eventually constant.
--- notes ---
Official solutions are in the [IMO 2018 Shortlist](https://www.imo-official.org/assets/documents/problems/2018/IMO2018SL.pdf); see also [Evan Chen's notes](https://web.evanchen.cc/exams/IMO-2018-notes.pdf) and [AoPS](https://aops.com/community/p10632353). An alternative is to show that the numerator and denominator of $a_n / a_1$ in lowest terms are both non-increasing.

=== PROBLEM ===
id: imo-2009-p5
type: math
difficulty: 8
category: competition
title: Triangles With Sides $a$, $f(b)$, $f(b + f(a) - 1)$
source: IMO 2009, Problem 5
url: https://artofproblemsolving.com/wiki/index.php/2009_IMO_Problems/Problem_5
tags: algebra, functional equations
time: 1.5 hr
answer: $f(n) = n$ for all positive integers $n$
accept: f(n)=n | f(x)=x | identity
--- statement ---
Determine all functions $f$ from the set of positive integers to the set of positive integers such that, for all positive integers $a$ and $b$, there exists a non-degenerate triangle with sides of lengths
$$a, \quad f(b) \quad \text{and} \quad f(b + f(a) - 1).$$
(A triangle is non-degenerate if its vertices are not collinear.)
--- hint ---
Take $a = 1$ and show $f(1) = 1$ (otherwise $f$ is periodic, hence bounded). Then take $b = 1$.
--- hint ---
You should get $f(f(n)) = n$. Now set $a = 2$ and $b = f(n)$, and let $\delta = f(2) - 1$.
--- hint ---
This gives $f(n+1) = f(n) + \delta$ or $f(n-1) = f(n) + \delta$ for every $n$. Use induction to show $f$ is an arithmetic progression, then use $f(f(2)) = 2$.
--- solution ---
Let $P(a, b)$ denote the condition. For integers, non-degeneracy means all three strict triangle inequalities hold.

**Step 1: $f(1) = 1$.** $P(1, b)$ gives $|f(b) - f(b + f(1) - 1)| < 1$, so $f(b + f(1) - 1) = f(b)$ for all $b$. If $f(1) > 1$, then $f$ is periodic with period $f(1) - 1$, hence bounded by some $B$. Then $P(a, 1)$ with $a > 2B$ fails, since $f(1) + f(f(a)) \le 2B < a$. So $f(1) = 1$.

**Step 2: $f(f(n)) = n$.** $P(n, 1)$ gives a triangle with sides $n$, $1$, $f(f(n))$, so $|n - f(f(n))| < 1$, i.e. $f(f(n)) = n$. In particular $f$ is a bijection, and $f(2) \ne f(1) = 1$, so $\delta := f(2) - 1 \ge 1$.

**Step 3.** $P(2, f(n))$ gives a triangle with sides $2$, $f(f(n)) = n$ and $f(f(n) + \delta)$. Let $y = f(f(n) + \delta)$; then $|y - n| < 2$, and applying $f$ gives $f(y) = f(n) + \delta$. If $y = n$ then $\delta = 0$, which is false. So $y \in \{n - 1, n + 1\}$, that is,
$$f(n+1) = f(n) + \delta \quad \text{or} \quad f(n-1) = f(n) + \delta.$$

**Step 4.** We show $f(n) = 1 + (n-1)\delta$ by induction. It holds for $n = 1, 2$. If it holds up to $n \ge 2$, then $f(n-1) = f(n) - \delta \ne f(n) + \delta$, so Step 3 gives $f(n+1) = f(n) + \delta$.

**Step 5.** Now $2 = f(f(2)) = f(1 + \delta) = 1 + \delta^2$, so $\delta = 1$ and $f(n) = n$.

Conversely, $f(n) = n$ works: the sides $a$, $b$, $a + b - 1$ satisfy $a + b > a + b - 1$, $a + (a + b - 1) > b$ and $b + (a + b - 1) > a$.
--- notes ---
Official solutions are in the [IMO 2009 Shortlist](https://www.imo-official.org/assets/documents/problems/2009/IMO2009SL.pdf); see also [Evan Chen's notes](https://web.evanchen.cc/exams/IMO-2009-notes.pdf) and [AoPS](https://aops.com/community/p1562848).

=== PROBLEM ===
id: imo-2012-p5
type: math
difficulty: 8
category: competition
title: Equal Tangents in a Right Triangle
source: IMO 2012, Problem 5
url: https://artofproblemsolving.com/wiki/index.php/2012_IMO_Problems/Problem_5
tags: geometry, power of a point, circles
time: 1.5 hr
--- statement ---
Let $ABC$ be a triangle with $\angle BCA = 90^\circ$, and let $D$ be the foot of the altitude from $C$. Let $X$ be a point in the interior of the segment $CD$. Let $K$ be the point on the segment $AX$ such that $BK = BC$. Similarly, let $L$ be the point on the segment $BX$ such that $AL = AC$. Let $M$ be the point of intersection of $AL$ and $BK$. Show that $MK = ML$.
--- hint ---
The conditions say that $L$ lies on the circle $\omega_A$ with centre $A$ through $C$, and $K$ lies on the circle $\omega_B$ with centre $B$ through $C$. Both circles also pass through the reflection $C'$ of $C$ in $AB$. What does the right angle at $C$ say about these circles?
--- hint ---
Line $CD$ is the line $CC'$, the radical axis of $\omega_A$ and $\omega_B$. Let $AX$ meet $\omega_B$ again at $K_1$ and $BX$ meet $\omega_A$ again at $L_1$. Use the power of $X$.
--- hint ---
$K, K_1, L, L_1$ lie on a circle $\omega$. Show that $AL$ and $BK$ are tangent to $\omega$; then $M$ is the intersection of two tangents.
--- solution ---
Let $C'$ be the reflection of $C$ in $AB$; since $CD \perp AB$, the points $C, D, C'$ are collinear and $D$ is the midpoint of $CC'$. Let $\omega_A$ be the circle with centre $A$ and radius $AC$, and $\omega_B$ the circle with centre $B$ and radius $BC$. Since $AC' = AC$ and $BC' = BC$, both circles pass through $C$ and $C'$. Also $L \in \omega_A$ (as $AL = AC$) and $K \in \omega_B$ (as $BK = BC$).

Since $\angle ACB = 90^\circ$, line $AC$ is perpendicular to the radius $BC$ of $\omega_B$, so $AC$ is tangent to $\omega_B$ at $C$. Likewise $BC$ is tangent to $\omega_A$ at $C$.

Let line $AX$ meet $\omega_B$ again at $K_1$, and line $BX$ meet $\omega_A$ again at $L_1$. The point $X$ lies on the common chord $CC'$, strictly inside both circles, so by the power of the point $X$,
$$XK \cdot XK_1 = XC \cdot XC' = XL \cdot XL_1.$$
Since $K, K_1$ lie on line $AX$ on opposite sides of $X$, and $L, L_1$ lie on the different line $BX$ on opposite sides of $X$, the converse of the power of a point shows that $K, K_1, L, L_1$ lie on one circle $\omega$.

The power of $A$ with respect to $\omega_B$ equals the squared tangent length $AC^2$, so $AK \cdot AK_1 = AC^2 = AL^2$. But $AK \cdot AK_1$ is also the power of $A$ with respect to $\omega$, since $K, K_1 \in \omega$ lie on a line through $A$. So the power of $A$ with respect to $\omega$ equals $AL^2$ with $L \in \omega$, which means $AL$ is tangent to $\omega$ at $L$ (a second intersection $L'$ on ray $AL$ would satisfy $AL \cdot AL' = AL^2$, so $L' = L$). In the same way, $BK^2 = BC^2 = BL \cdot BL_1$ shows that $BK$ is tangent to $\omega$ at $K$.

Hence $MK$ and $ML$ are the two tangent segments from $M$ to $\omega$, and $MK = ML$.
--- notes ---
This is ISL 2012 G5; the solution above is the official one from the [IMO 2012 Shortlist](https://www.imo-official.org/assets/documents/problems/2012/IMO2012SL.pdf). Discussion on [AoPS](https://aops.com/community/p2737425).

=== PROBLEM ===
id: imo-2013-p2
type: math
difficulty: 8
category: competition
title: Separating 2013 Red and 2014 Blue Points by Lines
source: IMO 2013, Problem 2
url: https://artofproblemsolving.com/wiki/index.php/2013_IMO_Problems/Problem_2
tags: combinatorics, combinatorial geometry, convex hull
time: 1.5 hr
answer: $2013$
accept: 2013
--- statement ---
A configuration of $4027$ points in the plane is called *Colombian* if it consists of $2013$ red points and $2014$ blue points, and no three of the points of the configuration are collinear. By drawing some lines, the plane is divided into several regions. An arrangement of lines is *good* for a Colombian configuration if the following two conditions are satisfied:

- no line passes through any point of the configuration;
- no region contains points of both colours.

Find the least value of $k$ such that for any Colombian configuration of $4027$ points, there is a good arrangement of $k$ lines.
--- hint ---
For a lower bound, place points alternately red and blue around a convex polygon. How many sides of the polygon can one line cross?
--- hint ---
For the upper bound: two points $A, B$ of the same colour can be cut off from all other points by two lines parallel to $AB$, one on each side and very close to it.
--- hint ---
Pair up the points of one colour. Use the convex hull to get rid of one extra point (if a hull vertex is red) or two blue points (if all hull vertices are blue) with a single line.
--- solution ---
The answer is $k = 2013$.

**Lower bound.** Put $2013$ red and $2013$ blue points alternately at the vertices of a regular $4026$-gon, and the last blue point anywhere keeping no three points collinear. Each of the $4026$ sides joins a red point and a blue point. If no line crosses a side, the whole side lies in one region, which then contains both colours. So every side must be crossed. A line through no vertex meets the boundary of a convex polygon in at most two points, so it crosses at most two sides. Hence $k \ge 4026 / 2 = 2013$.

**Upper bound.** Regions are intersections of open half-planes, so two points lie in different regions as soon as some line separates them.

*Strip lemma.* For two configuration points $A, B$, no other configuration point lies on line $AB$. So two lines parallel to $AB$, one on each side and close enough to it, bound a strip that contains $A$ and $B$ but no other configuration point. Any other configuration point $Q$ is outside the strip, so one of the two lines separates $Q$ from $A$ and from $B$.

*Case 1: some vertex $P$ of the convex hull is red.* One line separates $P$ from all other points. Split the remaining $2012$ red points into $1006$ pairs and draw the two strip lines for each pair. That is $1 + 2012 = 2013$ lines. For a red point $R$ and a blue point $Q$: if $R = P$, the first line separates them; otherwise the strip of $R$'s pair contains $R$ but not $Q$, so one of its lines separates them.

*Case 2: all hull vertices are blue.* The hull has at least three vertices, so it has an edge $B_1B_2$ with both endpoints blue. All other points lie strictly on one side of line $B_1B_2$, so a line parallel to $B_1B_2$, slightly inside, separates $\{B_1, B_2\}$ from the rest. Pair the remaining $2012$ blue points and draw two strip lines per pair: again $1 + 2012 = 2013$ lines, and the same argument (with colours exchanged) shows the arrangement is good.

Small perturbations make sure no line passes through a point of the configuration.
--- notes ---
Official solutions are in the [IMO 2013 Shortlist](https://www.imo-official.org/assets/documents/problems/2013/IMO2013SL.pdf); see also [Evan Chen's notes](https://web.evanchen.cc/exams/IMO-2013-notes.pdf) and [AoPS](https://aops.com/community/p5720110). The pairing step uses that $2012$ is even; it is worth thinking about what changes for other numbers of points.

=== PROBLEM ===
id: usamo-2025-p5
type: math
difficulty: 8
category: competition
title: When $n + 1$ Divides $\sum_i \binom{n}{i}^k$
source: USAMO 2025, Problem 5
url: https://artofproblemsolving.com/wiki/index.php/2025_USAMO_Problems/Problem_5
tags: number theory, binomial coefficients, induction
time: 1.5 hr
answer: all even positive integers $k$
accept: even | all even k | k even | all even
--- statement ---
Determine, with proof, all positive integers $k$ such that
$$\frac{1}{n+1} \sum_{i=0}^n \binom{n}{i}^k$$
is an integer for every positive integer $n.$
--- hint ---
A small value of $n$ rules out odd $k$. For even $k$, try $n = p - 1$ for a prime $p$: what is $\binom{p-1}{i}$ modulo $p$?
--- hint ---
Look at $n = p^2 - 1$ modulo $p^2$ and compare the sum with the sum for $n = p - 1$. Try to reduce from $n + 1$ to $\frac{n+1}{p}$.
--- hint ---
Lemma: if $p^e \mid n + 1$ and $m = \frac{n+1}{p}$, then $\binom{n}{i} \equiv \pm \binom{m-1}{\lfloor i/p \rfloor} \pmod{p^e}$. Prove it by writing $\binom{n}{i} = \prod_{j=1}^{i} \frac{n+1-j}{j}$ and separating the $j$ divisible by $p$.
--- solution ---
The answer is all even $k$. Let $S(n) = \sum_{i=0}^n \binom{n}{i}^k$.

**Odd $k$ fails.** For $n = 2$, $S(2) = 2 + 2^k$, and $3 \mid 2 + 2^k$ holds exactly when $2^k \equiv 1 \pmod 3$, i.e. when $k$ is even.

**Lemma.** Let $p$ be a prime and $e \ge 1$ with $p^e \mid n + 1$, and put $m = \frac{n+1}{p}$. Then for $0 \le i \le n$,
$$\binom{n}{i} \equiv \pm \binom{m-1}{\lfloor i/p \rfloor} \pmod{p^e}.$$

*Proof.* Write $\binom{n}{i} = \prod_{j=1}^{i} \frac{n+1-j}{j}$ and let $q = \lfloor i/p \rfloor$. For $j = pt$ with $1 \le t \le q$, the factor is $\frac{n+1-pt}{pt} = \frac{m-t}{t}$, and these factors multiply to $\binom{m-1}{q}$. Let $U = \prod j$ and $V = \prod (n+1-j)$ over the $j \le i$ with $p \nmid j$, and let $r$ be the number of such $j$. Then $U \binom{n}{i} = V \binom{m-1}{q}$ as integers. Since $n + 1 \equiv 0 \pmod{p^e}$, $V \equiv \prod(-j) = (-1)^r U \pmod{p^e}$. As $U$ is prime to $p$, dividing by $U$ gives $\binom{n}{i} \equiv (-1)^r \binom{m-1}{q} \pmod{p^e}$. $\square$

**Even $k$ works.** Now let $k$ be even. With $p, e, m$ as in the lemma, $\binom{n}{i}^k \equiv \binom{m-1}{\lfloor i/p \rfloor}^k \pmod{p^e}$. As $i$ runs over $0, 1, \dots, n = pm - 1$, the value $\lfloor i/p \rfloor$ takes each of $0, \dots, m-1$ exactly $p$ times, so
$$S(n) \equiv p \cdot S(m-1) \pmod{p^e}.$$
We prove $n + 1 \mid S(n)$ for all $n \ge 0$ by strong induction ($S(0) = 1$). For $n \ge 1$, let $p^e$ be any prime power exactly dividing $n + 1$ ($e \ge 1$) and $m = \frac{n+1}{p}$. Then $p^{e-1} \mid m = (m-1) + 1$ and $m - 1 < n$, so by induction $p^{e-1} \mid S(m-1)$, hence $p^e \mid p\, S(m-1)$ and $p^e \mid S(n)$. This holds for every prime power exactly dividing $n+1$, so $n + 1 \mid S(n)$.
--- notes ---
Solutions: [Evan Chen's USAMO 2025 notes](https://web.evanchen.cc/exams/USAMO-2025-notes.pdf) and [AoPS](https://aops.com/community/p34335836). With the signs tracked, the same proof shows $n + 1 \mid \sum_{i=0}^n \big((-1)^i \binom{n}{i}\big)^k$ for every $k \ge 0$.

=== PROBLEM ===
id: usamo-2024-p2
type: math
difficulty: 8
category: competition
title: Intersections Divisible by the Number of Sets
source: USAMO 2024, Problem 2
url: https://artofproblemsolving.com/wiki/index.php/2024_USAMO_Problems/Problem_2
tags: combinatorics, extremal combinatorics, smoothing
time: 2 hr
answer: $50\binom{100}{50}$
accept: 5044567227278209666740624862800 | 50\binom{100}{50} | 50*C(100,50) | 50C(100,50)
--- statement ---
Let $S_1, S_2, \ldots, S_{100}$ be finite sets of integers whose intersection is not empty. For each non-empty $T \subseteq \{S_1, S_2, \ldots, S_{100}\}$, the size of the intersection of the sets in $T$ is a multiple of the number of sets in $T$. What is the least possible number of elements that are in at least 50 sets?
--- hint ---
For $I \subseteq \{1, \dots, 100\}$, let $f(I)$ be the number of integers lying in $S_i$ exactly for $i \in I$. Rewrite the condition and the objective in terms of $f$.
--- hint ---
Build a construction greedily from the top: $f(\{1, \dots, 100\}) = 100$, then the smallest admissible values on sets of size $99$, $98$, and so on. You should find $f(I) = 2|I| - 100$.
--- hint ---
For the bound, use a "push-down" on $I$ with $|I| \ge 50$ and $f(I) \ge |I|$: decrease $f(I)$ by $|I|$ and increase $f(J)$ by $1$ for each $J \subset I$ with $|J| = |I| - 1$. Check that this keeps the condition and never increases the objective.
--- solution ---
The answer is $50\binom{100}{50}$.

**Reformulation.** Write $[100] = \{1, \dots, 100\}$. For $I \subseteq [100]$, let $f(I)$ be the number of integers that lie in $S_i$ for $i \in I$ and in no $S_j$ for $j \notin I$. For non-empty $J$, the intersection $\bigcap_{j \in J} S_j$ has $\sum_{I \supseteq J} f(I)$ elements. So the conditions are
$$P(J): \quad |J| \text{ divides } \sum_{I \supseteq J} f(I) \quad (J \ne \emptyset), \qquad f([100]) > 0,$$
and we must minimise $A = \sum_{|I| \ge 50} f(I)$. Conversely, any non-negative integers $f(I)$, $I \ne \emptyset$, satisfying these conditions come from sets $S_i$ (take $f(I)$ fresh integers for each $I$ and put them into $S_i$ for $i \in I$). The conditions $P(J)$ with $|J| \ge 50$ only involve $f(I)$ with $|I| \ge 50$.

**Construction.** Let $f_0(I) = 2|I| - 100$ for $|I| \ge 50$. If $|J| = 100 - k \ge 50$, the sets $I \supseteq J$ with $|I| = 100 - k + j$ number $\binom{k}{j}$, so
$$\sum_{I \supseteq J} f_0(I) = \sum_{j=0}^{k} \binom{k}{j}(100 - 2k + 2j) = (100 - 2k)2^k + k\,2^k = |J| \cdot 2^k,$$
and $P(J)$ holds. For $|J| < 50$, choose $f_0(J) \ge 0$ by downward induction on $|J|$ so that $P(J)$ holds (possible since $f_0(J)$ appears in $P(J)$ with coefficient $1$). Using $i\binom{100}{i} = 100\binom{99}{i-1}$, $\sum_{j \ge 49}\binom{99}{j} = 2^{98} + \binom{99}{49}$, $\sum_{i \ge 50}\binom{100}{i} = 2^{99} + \frac12\binom{100}{50}$ and $\binom{99}{49} = \frac12\binom{100}{50}$:
$$A = \sum_{i=50}^{100}\binom{100}{i}(2i - 100) = 200\Big(2^{98} + \tfrac12\tbinom{100}{50}\Big) - 100\Big(2^{99} + \tfrac12\tbinom{100}{50}\Big) = 50\binom{100}{50}.$$

**Lower bound.** A *push-down* on $I$ (with $|I| \ge 50$ and $f(I) \ge |I|$) decreases $f(I)$ by $|I|$ and increases $f(J)$ by $1$ for each of the $|I|$ sets $J \subset I$ with $|J| = |I| - 1$.
- It preserves every $P(J)$: if $J \not\subseteq I$ nothing in $P(J)$ changes; if $J \subseteq I$, the term $f(I)$ drops by $|I|$ and the $|I| - |J|$ sets between $J$ and $I$ of size $|I| - 1$ gain $1$ each, a net change of $-|J|$.
- It does not change $A$ if $|I| > 50$ (lose $|I|$, gain $|I|$) and decreases $A$ by $50$ if $|I| = 50$.

Start from any valid $f$. By $P([100])$, $f([100])$ is a positive multiple of $100$; push down on $[100]$ until $f([100]) = 100$. Then push down on every $I$ with $|I| = 99$ until $f(I) < 99$, then on every $I$ with $|I| = 98$ until $f(I) < 98$, and so on down to size $50$. Push-downs on size $s$ only change sizes $s$ and $s - 1$, so at the end $f([100]) = 100$ and $0 \le f(I) < |I|$ for $50 \le |I| \le 99$, while $A$ has not increased.

Now by downward induction on $|I| = 99, 98, \dots, 50$: $P(I)$ and the induction hypothesis give $f(I) \equiv f_0(I) \pmod{|I|}$, and both lie in $[0, |I|)$, so $f(I) = f_0(I)$. Thus the final assignment equals $f_0$ on sizes $\ge 50$ and has $A = 50\binom{100}{50}$, so the original $A$ was at least $50\binom{100}{50}$.
--- notes ---
Solutions: [Evan Chen's USAMO 2024 notes](https://web.evanchen.cc/exams/USAMO-2024-notes.pdf) and [AoPS](https://aops.com/community/p30216494). Because push-downs above size $50$ do not change $A$, the optimum is far from unique.

=== PROBLEM ===
id: putnam-2014-b4
type: math
difficulty: 8
category: competition
title: All Roots of $\sum 2^{k(n-k)} x^k$ Are Real
source: Putnam 2014, B4
url: https://kskedlaya.org/putnam-archive/2014.pdf
tags: algebra, polynomials, intermediate value theorem
time: 1.5 hr
--- statement ---
Show that for each positive integer $n$, all the roots of the polynomial
$$\sum_{k=0}^n 2^{k(n-k)} x^k$$
are real numbers.
--- hint ---
It is enough to find $n + 1$ real points at which the polynomial alternates in sign. The roots must be negative; try powers of $2$.
--- hint ---
Evaluate at $x_j = -2^{2j - n}$ for $j = 0, 1, \dots, n$ and factor out $2^{j^2}$.
--- hint ---
You should get $f_n(x_j) = (-1)^j 2^{j^2} \sum_{i=-j}^{n-j} (-1)^i 2^{-i^2}$. Show the last sum is positive when $n \ge 3$ using alternating series on each side of $i = 0$.
--- solution ---
Let $f_n(x) = \sum_{k=0}^n 2^{k(n-k)} x^k$. For $n = 1, 2$ we have $f_1 = 1 + x$ and $f_2 = (1 + x)^2$. Let $n \ge 3$.

For $j = 0, 1, \dots, n$ put $x_j = -2^{2j - n}$. The $k$-th term of $f_n(x_j)$ is
$$(-1)^k 2^{k(n-k) + k(2j-n)} = (-1)^k 2^{2jk - k^2} = (-1)^k 2^{j^2 - (k-j)^2}.$$
With $i = k - j$,
$$f_n(x_j) = (-1)^j 2^{j^2} g_j, \qquad g_j = \sum_{i=-j}^{n-j} (-1)^i 2^{-i^2} = 1 + A_j + A_{n-j},$$
where $A_m = \sum_{i=1}^{m} (-1)^i 2^{-i^2}$ (and $A_0 = 0$). The terms $2^{-i^2}$ strictly decrease, so $A_m$ is a partial sum of an alternating series starting with $-\frac12$: $A_1 = -\frac12$, and for $m \ge 2$, $A_m = -\frac12 + \big(\frac1{16} - \frac1{512} + \cdots\big) > -\frac12$. Hence $A_m \ge -\frac12$ for all $m$, with equality only for $m = 1$. So $g_j \ge 0$, with equality only if $j = 1$ and $n - j = 1$, i.e. $n = 2$. For $n \ge 3$ every $g_j > 0$, so $f_n(x_j)$ has sign $(-1)^j$.

The points $x_0 > x_1 > \cdots > x_n$ give $n$ sign changes, so by the intermediate value theorem $f_n$ has a root in each of the $n$ open intervals $(x_{j+1}, x_j)$. These are $n$ distinct real roots of a polynomial of degree $n$, so all its roots are real.
--- notes ---
Solutions: [Kedlaya, Ng and Poonen's 2014 solutions](https://kskedlaya.org/putnam-archive/2014s.pdf). The problem was proposed by David Speyer. The same idea shows more generally that $\sum_k q^{k(n-k)} x^k$ has only real roots for $q \ge 2$ (the argument above only needs the alternating tails to be dominated).

=== PROBLEM ===
id: putnam-2018-b4
type: math
difficulty: 8
category: competition
title: A Recurrence That Hits Zero Must Be Periodic
source: Putnam 2018, B4
url: https://kskedlaya.org/putnam-archive/2018.pdf
tags: algebra, recurrences, trigonometry, fibonacci numbers
time: 1.5 hr
--- statement ---
Given a real number $a$, we define a sequence by $x_0 = 1$, $x_1 = x_2 = a$, and $x_{n+1} = 2x_n x_{n-1} - x_{n-2}$ for $n \geq 2$. Prove that if $x_n = 0$ for some $n$, then the sequence is periodic.
--- hint ---
Compute $x_3$ and $x_4$ as polynomials in $a$. Do you recognise them?
--- hint ---
They are Chebyshev polynomials: try $a = \cos\theta$ and guess $x_n = \cos(F_n \theta)$ with Fibonacci numbers $F_n$. Handle $|a| > 1$ separately.
--- hint ---
If $x_n = 0$ then $\theta$ is a rational multiple of $2\pi$, say $\theta = 2\pi c/d$. Fibonacci numbers modulo $d$ are periodic.
--- solution ---
**Case $|a| > 1$.** We show $|x_{n+1}| \ge |x_n| \ge 1$ for all $n$, so no term vanishes. This holds for $n = 0, 1$ since $|x_0| = 1 < |a| = |x_1| = |x_2|$. If $|x_0| \le |x_1| \le \cdots \le |x_n|$ with $n \ge 2$, then
$$|x_{n+1}| \ge 2|x_n||x_{n-1}| - |x_{n-2}| \ge 2|x_n| - |x_n| = |x_n|,$$
using $|x_{n-1}| \ge 1$ and $|x_{n-2}| \le |x_n|$.

**Case $|a| \le 1$.** Write $a = \cos\theta$ with $\theta \in [0, \pi]$. Let $F_0 = 0$, $F_1 = F_2 = 1$, $F_{n+1} = F_n + F_{n-1}$. We claim $x_n = \cos(F_n\theta)$. This holds for $n = 0, 1, 2$, and if it holds up to $n \ge 2$, then
$$2x_n x_{n-1} = 2\cos(F_n\theta)\cos(F_{n-1}\theta) = \cos(F_{n+1}\theta) + \cos(F_{n-2}\theta),$$
because $F_n + F_{n-1} = F_{n+1}$ and $F_n - F_{n-1} = F_{n-2}$. So $x_{n+1} = 2x_nx_{n-1} - x_{n-2} = \cos(F_{n+1}\theta)$.

Suppose $x_n = 0$. Then $n \ge 1$, $F_n \ge 1$ and $F_n\theta = \frac{\pi}{2} + \pi t$ for an integer $t$, so $\theta = 2\pi \frac{c}{d}$ with integers $c = 2t + 1$ and $d = 4F_n$. The pairs $(F_m, F_{m+1}) \bmod d$ take finitely many values, and the map $(u, v) \mapsto (v, u + v)$ is a bijection of $(\Z/d\Z)^2$, so the sequence of pairs is purely periodic: there is $\ell \ge 1$ with $F_{m+\ell} \equiv F_m \pmod d$ for all $m \ge 0$. Then $F_{m+\ell}\theta - F_m\theta = 2\pi c \cdot \frac{F_{m+\ell} - F_m}{d} \in 2\pi\Z$, so $x_{m+\ell} = x_m$ for all $m$. The sequence is periodic.
--- notes ---
Solutions: [Kedlaya, Ng and Poonen's 2018 solutions](https://kskedlaya.org/putnam-archive/2018s.pdf). Writing $a = \cos\theta$ with complex $\theta$ also handles $|a| > 1$ in one stroke.

=== PROBLEM ===
id: putnam-2022-b4
type: math
difficulty: 8
category: competition
title: A Cycle of Overlapping Arithmetic Progressions
source: Putnam 2022, B4
url: https://kskedlaya.org/putnam-archive/2022.pdf
tags: algebra, combinatorics, arithmetic progressions, modular arithmetic
time: 1.5 hr
answer: all multiples of $3$ with $n \ge 9$
--- statement ---
Find all integers $n$ with $n \geq 4$ for which there exists a sequence of distinct real numbers $x_1,\dots,x_n$ such that each of the sets
$$\{x_1,x_2,x_3\},\ \{x_2,x_3,x_4\},\ \dots,\ \{x_{n-2},x_{n-1},x_n\},\ \{x_{n-1},x_n, x_1\}, \text{ and } \{x_n, x_1, x_2\}$$
forms a 3-term arithmetic progression when arranged in increasing order.
--- hint ---
Two consecutive triples share two numbers. How are their common differences related?
--- hint ---
Consecutive common differences have ratio $1$, $2$ or $\frac12$. After scaling, all differences are powers of $2$ and all $x_i$ are integers. What does each triple look like modulo $3$?
--- hint ---
For $n = 3m + 3$ with $m \ge 2$, try concatenating an increasing run of odd numbers, the number $4m - 2$, a decreasing run of multiples of $4$, and the number $2$. Rule out $n = 6$ by a short case analysis.
--- solution ---
The answer is all multiples of $3$ that are at least $9$. Indices are taken cyclically.

**Necessity of $3 \mid n$.** Let $d_m$ be the common difference of the progression formed by $\{x_m, x_{m+1}, x_{m+2}\}$. Two numbers of a progression with difference $d$ differ by $d$ or $2d$. The triples for $m$ and $m+1$ share $x_{m+1}, x_{m+2}$, so $|x_{m+1} - x_{m+2}| \in \{d_m, 2d_m\} \cap \{d_{m+1}, 2d_{m+1}\}$, giving $d_{m+1}/d_m \in \{1, 2, \frac12\}$. Scale so the smallest common difference is $1$; then every $d_m$ is a power of $2$, and translating we may take $x_1 = 0$. Consecutive terms differ by $d_m$ or $2d_m$, so all $x_i$ are integers. Each triple is $\{u, u + d, u + 2d\}$ with $3 \nmid d$, so it contains one number from each residue class modulo $3$. Comparing the triples starting at $m$ and $m+1$ gives $x_{m+3} \equiv x_m \pmod 3$ for all $m$ (cyclically). If $3 \nmid n$, then $3$ generates $\Z/n\Z$, so all $x_i$ would be congruent modulo $3$, contradicting that $x_1, x_2, x_3$ are not. So $3 \mid n$.

**Construction for $n = 3m + 3$, $m \ge 2$.** Take
$$1, 3, 5, \dots, 4m - 1, \quad 4m - 2, \quad 4m, 4m - 4, \dots, 4, 0, \quad 2.$$
This has $2m + 1 + (m + 1) + 1 = 3m + 3$ terms. They are distinct: the first run is odd, the second run consists of multiples of $4$, and $4m - 2 \ne 2$ are both $\equiv 2 \pmod 4$. Checking the triples: inside each run they are progressions; at the junctions we get $\{4m-3, 4m-1, 4m-2\}$, $\{4m-1, 4m-2, 4m\}$, $\{4m-2, 4m, 4m-4\}$, $\{4, 0, 2\}$, $\{0, 2, 1\}$ and $\{2, 1, 3\}$, all progressions. For $m = 2$ this is $1, 3, 5, 7, 6, 8, 4, 0, 2$.

**$n = 6$ is impossible.** Rotate so that the smallest common difference, scaled to $1$, occurs for $\{x_1, x_2, x_3\}$. Reversing the sequence (and rotating back) swaps the roles of $x_1$ and $x_3$, so we may assume the median of this triple is not $x_1$; applying $x \mapsto -x$ and translating, $x_1 = 0$ is its minimum and $(x_2, x_3) \in \{(1, 2), (2, 1)\}$. Each new term is determined by the previous two up to the options "extend below, extend above, or insert the midpoint"; the midpoint option is excluded when it would create a common difference below $1$ or a repeated value. This gives $x_4 = 3$, and then
$$(x_5, x_6) \in \{(4, 5), (-1, -5), (-1, 7), (5, 7), (5, 4)\}.$$
In no case is $\{x_5, x_6, x_1\} = \{x_5, x_6, 0\}$ an arithmetic progression. So $n = 6$ fails, and together with $3 \mid n$ and $n \ge 4$ the answer is $n \in \{9, 12, 15, \dots\}$.
--- notes ---
Solutions: [Kedlaya, Ng and Poonen's 2022 solutions](https://kskedlaya.org/putnam-archive/2022s.pdf). "Distinct" means pairwise distinct; if it only meant "not all equal", repeating $-1, 0, 1$ would work for every multiple of $3$. A computer search over integer sequences confirms that no example exists for $n \in \{4, 5, 6, 7, 8\}$ with values in $[-20, 20]$.

=== PROBLEM ===
id: putnam-2025-a4
type: math
difficulty: 8
category: competition
title: Matrices That Commute Exactly Along a Cycle
source: Putnam 2025, A4
url: https://kskedlaya.org/putnam-archive/2025.pdf
tags: linear algebra, commuting matrices, eigenvectors
time: 1.5 hr
answer: $3$
accept: 3
--- statement ---
Find the minimal value of $k$ such that there exist $k$-by-$k$ real matrices $A_1, \dots, A_{2025}$ with the property that $A_i A_j = A_j A_i$ if and only if $|i-j| \in \{0,1,2024\}$.
--- hint ---
The commuting pattern is a cycle of length $2025$. Why is $k = 2$ impossible? Think about what commutes with a $2 \times 2$ matrix that has two distinct eigenvalues, and with one that does not.
--- hint ---
For $k = 3$, try matrices of rank one that are projections: $A_i$ fixes a vector $v_i$ and kills $v_{i-1}$ and $v_{i+1}$.
--- hint ---
Choose $v_1, \dots, v_{2025} \in \R^3$ in general position (no two parallel, no three coplanar). Show $A_i$ and $A_{i+1}$ are simultaneously diagonalisable, and that any matrix commuting with $A_j$ has $v_j$ as an eigenvector.
--- solution ---
The answer is $k = 3$. Indices are taken modulo $2025$.

**$k = 1$ fails** because all $1 \times 1$ matrices commute.

**$k = 2$ fails.** Suppose $2 \times 2$ matrices work.
- No $A_i$ is scalar, since a scalar matrix commutes with everything.
- No $A_i$ has two distinct eigenvalues. Otherwise the matrices commuting with $A_i$ are exactly the polynomials in $A_i$, which commute with each other; then $A_{i-1}$ and $A_{i+1}$ would commute, but their indices differ by $2$.

So each $A_i$ has a repeated real eigenvalue $\lambda_i$ and $N_i = A_i - \lambda_i I$ is a non-zero nilpotent matrix; the $N_i$ have the same commuting pattern. $N_i$ has rank $1$ with $N_i^2 = 0$, so $\ker N_i = \operatorname{im} N_i$ is a line $\ell_i$. If $N_{i+1}$ commutes with $N_i$, it maps $\ker N_i$ into itself, so a vector spanning $\ell_i$ is an eigenvector of the nilpotent $N_{i+1}$, with eigenvalue $0$. Thus $\ell_i \subseteq \ker N_{i+1}$, i.e. $\ell_i = \ell_{i+1}$. Going around the cycle, all $\ell_i$ equal one line $\ell = \R v$. Then each $N_i$ maps $\R^2$ onto $\ell$ and kills $\ell$, so $N_i = c_i N$ for one fixed matrix $N$ and scalars $c_i$. All the $N_i$ then commute, a contradiction.

**Construction for $k = 3$.** Choose $v_1, \dots, v_{2025} \in \R^3$ with no two parallel and no three coplanar. Let $A_i$ be the linear map with
$$A_i v_i = v_i, \qquad A_i v_{i-1} = A_i v_{i+1} = 0$$
(well defined because $v_{i-1}, v_i, v_{i+1}$ form a basis). It is diagonalisable with eigenspaces $\R v_i$ (eigenvalue $1$) and the plane $\Pi_i = \operatorname{span}(v_{i-1}, v_{i+1})$ (eigenvalue $0$).

*Neighbours commute.* The planes $\Pi_i = \operatorname{span}(v_{i-1}, v_{i+1})$ and $\Pi_{i+1} = \operatorname{span}(v_i, v_{i+2})$ are distinct (no three coplanar), so they meet in a line $\R w$. Then $v_i, v_{i+1}, w$ is a basis: if $w \in \operatorname{span}(v_i, v_{i+1})$, then $w \in \Pi_i \cap \operatorname{span}(v_i, v_{i+1}) = \R v_{i+1}$ and $w \in \Pi_{i+1} \cap \operatorname{span}(v_i, v_{i+1}) = \R v_i$, so $w = 0$. In this basis $A_i = \operatorname{diag}(1, 0, 0)$ and $A_{i+1} = \operatorname{diag}(0, 1, 0)$ (since $v_{i+1}, w \in \Pi_i$ and $v_i, w \in \Pi_{i+1}$). So $A_i A_{i+1} = A_{i+1} A_i$.

*Non-neighbours do not commute.* If $B$ commutes with $A_j$, then $B$ preserves the eigenspace $\R v_j$, so $v_j$ is an eigenvector of $B$. For $j \notin \{i-1, i, i+1\}$, the vector $v_j$ is neither in $\R v_i$ (no two parallel) nor in $\Pi_i$ (no three coplanar), and since $A_i$ is diagonalisable with these two eigenspaces, $v_j$ is not an eigenvector of $A_i$. Hence $A_i$ does not commute with $A_j$.
--- notes ---
Solutions: [Kedlaya's 2025 solutions](https://kskedlaya.org/putnam-archive/2025s.pdf). A special case of the construction is $A_i = u_i u_i^{T}$ for unit vectors $u_i$ with $u_i \perp u_j$ exactly when $i, j$ are neighbours on the cycle. A numerical check with random vectors confirms the commuting pattern.

=== PROBLEM ===
id: putnam-2015-a4
type: math
difficulty: 8
category: competition
title: The Infimum of a Binary Series Built From Floors
source: Putnam 2015, A4
url: https://kskedlaya.org/putnam-archive/2015.pdf
tags: analysis, series, floor function, binary expansions
time: 1.5 hr
answer: $\frac{4}{7}$
accept: 4/7
--- statement ---
For each real number $x$, let
$$f(x) = \sum_{n\in S_x} \frac{1}{2^n},$$
where $S_x$ is the set of positive integers $n$ for which $\lfloor nx \rfloor$ is even. What is the largest real number $L$ such that $f(x) \geq L$ for all $x \in [0,1)$? (As usual, $\lfloor z \rfloor$ denotes the greatest integer less than or equal to $z$.)
--- hint ---
Compare sums $F(S) = \sum_{n \in S} 2^{-n}$ lexicographically: if the smallest element of $S \triangle S'$ lies in $S$, then $F(S) \ge F(S')$. Compute $f$ for $x$ slightly below $\frac23$.
--- hint ---
The candidate is $F(\{1, 4, 7, 10, \dots\}) = \frac47$. If $f(x) < \frac47$, what does the lexicographic comparison say about $S_x$?
--- hint ---
It would force three consecutive integers $n, n+1, n+2 \notin S_x$. Since $x < 1$, the three floors would be equal and odd, which forces $x < \frac12$; but then $2 \in S_x$.
--- solution ---
The answer is $L = \frac47$. For $S \subseteq \Z_{>0}$ let $F(S) = \sum_{n \in S} 2^{-n}$, so $f(x) = F(S_x)$, and let $T = \{1, 4, 7, \dots\}$, so $F(T) = \frac{1/2}{1 - 1/8} = \frac47$.

**Comparison rule.** If $S \ne S'$ and the smallest element $m$ of the symmetric difference lies in $S$, then $F(S) - F(S') \ge 2^{-m} - \sum_{j > m} 2^{-j} = 0$.

**Lower bound $f(x) \ge \frac47$.** Suppose $f(x) < \frac47$ for some $x \in [0, 1)$. Then $S_x \ne T$ and the smallest element $m$ of $S_x \triangle T$ lies in $T$. Since $\lfloor x \rfloor = 0$, $1 \in S_x$, so $m \ge 4$, $m \equiv 1 \pmod 3$, and $m - 2, m - 1, m$ are all outside $S_x$ (the first two because they agree with $T$ below $m$). So $\lfloor (m-2)x \rfloor$, $\lfloor (m-1)x \rfloor$, $\lfloor mx \rfloor$ are all odd. Consecutive ones differ by $0$ or $1$ (as $0 \le x < 1$), and two odd numbers cannot differ by $1$, so all three are equal. Then $2x = mx - (m-2)x < 1$, so $x < \frac12$, $\lfloor 2x \rfloor = 0$ and $2 \in S_x$. But then $f(x) \ge \frac12 + \frac14 > \frac47$, a contradiction.

**Sharpness.** Fix $N$ and let $x = \frac23 - \varepsilon$ with $0 < \varepsilon < \frac{1}{9N}$, so $j\varepsilon < \frac13$ for $j \le 3N$. For $1 \le k \le N$:
$$\lfloor (3k-2)x \rfloor = \Big\lfloor 2k - 2 + \tfrac23 - (3k-2)\varepsilon \Big\rfloor = 2k - 2, \quad \lfloor (3k-1)x \rfloor = \Big\lfloor 2k - 1 + \tfrac13 - (3k-1)\varepsilon \Big\rfloor = 2k - 1,$$
$$\lfloor 3kx \rfloor = \lfloor 2k - 3k\varepsilon \rfloor = 2k - 1.$$
So among $1, \dots, 3N$, exactly the numbers $\equiv 1 \pmod 3$ lie in $S_x$, and $f(x) \le \sum_{k=1}^{N} 2^{-(3k-2)} + \sum_{n > 3N} 2^{-n}$, which tends to $\frac47$ as $N \to \infty$. Hence no number larger than $\frac47$ is a lower bound.
--- notes ---
Solutions: [Kedlaya, Ng and Poonen's 2015 solutions](https://kskedlaya.org/putnam-archive/2015s.pdf). The infimum is not attained. A numerical scan over $x = i/3000$ gives a minimum of about $0.571429$.

=== PROBLEM ===
id: tstst-2018-p8
type: math
difficulty: 8
category: competition
title: When $n^2$ Divides $b^n + 1$ Infinitely Often
source: USA TSTST 2018, Problem 8
url: https://artofproblemsolving.com/community/p10570998
tags: number theory, lifting the exponent, orders
time: 1.5 hr
answer: exactly those $b > 2$ for which $b + 1$ is not a power of $2$
--- statement ---
For which positive integers $b > 2$ do there exist infinitely many positive integers $n$ such that $n^2$ divides $b^n+1$?
--- hint ---
If $b + 1$ is a power of $2$, take a valid $n > 1$ and its smallest prime factor $p$. What can the order of $b$ modulo $p$ be?
--- hint ---
Otherwise, start with an odd prime $p_0 \mid b + 1$; lifting the exponent gives $p_0^2 \mid b^{p_0} + 1$. Build $n = p_0 p_1 \cdots p_k$ one new prime at a time.
--- hint ---
To find the next prime, let $c = b^{n/p}$ where $p$ is the last prime added, and look at $\frac{c^p + 1}{c + 1}$. Its gcd with $c + 1$ divides $p$, it is odd, and it is larger than $p$.
--- solution ---
The answer is: exactly those $b > 2$ for which $b + 1$ is not a power of $2$.

We use lifting the exponent: for an odd prime $p$, an integer $c$ with $p \mid c + 1$, and odd $t$, $v_p(c^t + 1) = v_p(c + 1) + v_p(t)$.

**If $b + 1 = 2^s$, only $n = 1$ works.** Then $b$ is odd. Suppose $n > 1$ and $n^2 \mid b^n + 1$. If $n$ were even, $b^n \equiv 1 \pmod 8$ and $b^n + 1 \equiv 2 \pmod 4$, contradicting $4 \mid n^2$. So $n$ is odd; let $p$ be its smallest prime factor. Then $p \nmid b$ and $b^{2n} \equiv 1 \pmod p$, so the order of $b$ divides $\gcd(2n, p - 1)$. Every prime factor of $n$ is at least $p$, so $\gcd(n, p - 1) = 1$ and the order divides $2$. Hence $p \mid (b - 1)(b + 1)$; as $p$ is odd and $b + 1$ is a power of $2$, $p \mid b - 1$. Then $b^n + 1 \equiv 2 \pmod p$, contradicting $p \mid b^n + 1$.

**If $b + 1$ is not a power of $2$, there are infinitely many $n$.** We build distinct odd primes $p_0, p_1, \dots$ such that for each $k \ge 0$, with $n_k = p_0 \cdots p_k$ and $n_{-1} = 1$:

(a) $p_k \mid b^{n_{k-1}} + 1$, and (b) $n_{k-1}^2 \mid b^{n_{k-1}} + 1$.

Start with an odd prime $p_0 \mid b + 1$. Given (a) and (b) for $k$, we first get $n_k^2 \mid b^{n_k} + 1$. Put $c = b^{n_{k-1}}$. Then $b^{n_k} + 1 = c^{p_k} + 1$. By (a) and lifting the exponent, $v_{p_k}(c^{p_k} + 1) = v_{p_k}(c+1) + 1 \ge 2$. For $p_i$ with $i < k$, $c + 1 \mid c^{p_k} + 1$ and (b) give $p_i^2 \mid c^{p_k} + 1$. So $n_k^2 \mid b^{n_k} + 1$, which is (b) for $k + 1$.

Now we find $p_{k+1}$. Let $Q = \frac{c^{p} + 1}{c + 1} = \sum_{j=0}^{p-1} (-c)^j$ with $p = p_k$.
- Since $-c \equiv 1 \pmod{c+1}$, $Q \equiv p \pmod{c + 1}$, so $\gcd(Q, c + 1)$ divides $p$.
- $Q$ is odd: if $c$ is odd it is a sum of $p$ odd terms, and if $c$ is even every term except $(-c)^0 = 1$ is even.
- $v_p(Q) = v_p(c^p + 1) - v_p(c + 1) = 1$.
- $Q = (c^{p-1} - c^{p-2}) + \cdots + (c^2 - c) + 1 \ge c^{p-2}(c-1) + 1 \ge 2 \cdot 3^{p-2} + 1 > p$, since $c \ge b \ge 3$.

So $Q$ has an odd prime factor $q \ne p$. Then $q \nmid c + 1$ (as $\gcd(Q, c+1) \mid p$). Every prime of $n_k$ divides $c + 1$: $p_k$ by (a), and $p_i$ for $i < k$ by (b). So $q \nmid n_k$, and $q \mid c^p + 1 = b^{n_k} + 1$. Take $p_{k+1} = q$; this is (a) for $k + 1$.

The numbers $n_0 < n_1 < n_2 < \cdots$ all satisfy $n_k^2 \mid b^{n_k} + 1$.
--- notes ---
Official solutions are in the [USA TSTST 2018 solutions](https://web.evanchen.cc/exams/sols-TSTST-2018.pdf). The problem combines the ideas of IMO 1990 Problem 3 (for $b = 2$ the only solutions are $n = 1, 3$) and IMO 2000 Problem 5. A quick search finds, for example, $n = 1, 3, 21, 609, 903$ for $b = 5$, and only $n = 1$ below $20000$ for $b = 3, 7, 15$.

=== PROBLEM ===
id: jane-street-robot-javelin
type: math
difficulty: 8
category: brainteaser
title: Robot Javelin With a Leaked Bit
source: Jane Street Puzzle, December 2025 (Robot Javelin)
url: https://www.janestreet.com/puzzles/robot-javelin-index/
tags: probability, game theory, nash equilibrium, information
time: 2 hr
answer: $\frac{229 - 60\sqrt{5}}{192} \approx 0.4939370904$
accept: 0.493937090364649 | (229-60sqrt5)/192 | (229-60sqrt(5))/192 | (229-60\sqrt{5})/192
--- statement ---
Two robots play head-to-head Robot Javelin. Each robot makes a first throw whose distance is uniform on $[0, 1]$. Then, without knowing the other robot's result, each robot either keeps its distance or erases it and throws again; the second throw is also uniform on $[0, 1]$ (independent of everything else) and must be kept. The robot with the larger final distance wins.

For years robots have played the Nash equilibrium of this game. In this year's final your robot, Java-lin, meets Spears Robot, and you have just learned that Spears has exploited a leak: before deciding whether to throw again, Spears receives a single bit telling it whether Java-lin's first throw was above or below a threshold $d$ of Spears' choosing. Spears has chosen $d$ to maximize its probability of winning, assuming Java-lin plays the Nash equilibrium strategy. Spears does not know that you know about the leak.

If you change Java-lin's strategy to maximize its probability of winning against Spears' actual strategy, what is Java-lin's probability of winning? Give the exact value.
--- hint ---
Start with the symmetric Nash equilibrium. If the opponent throws again whenever its first throw is below $t$, write down the distribution function of its final distance, and use the fact that at your own threshold you must be indifferent between keeping and throwing again.
--- hint ---
The equilibrium threshold is $g = \frac{\sqrt5 - 1}{2}$. For Spears, the most useful bit is whether Java-lin throws again, that is $d = g$: a threshold below $g$ only splits cases in which Java-lin's final distance is a fresh uniform throw. Given the bit, Spears faces a known distribution and throws again below $\frac12$ or below $1 - \frac{g}{2}$.
--- hint ---
Java-lin's decision does not change the bit, which depends only on its first throw $x$. For each $x$, compare keeping $x$ with throwing again against Spears' response to the bit that $x$ produces. You should find a new threshold $\frac{7}{12}$ for $x < g$, and that Java-lin keeps every $x \ge g$.
--- solution ---
Write $Y$ for Java-lin's final distance, $Z$ for Spears' final distance and $g = \frac{\sqrt5 - 1}{2}$, so $g^2 + g = 1$. Ties have probability $0$.

**Best responses are thresholds.** If a robot's opponent has final distance with distribution function $F$, keeping a first throw $x$ wins with probability $F(x)$, which increases with $x$, while throwing again wins with probability $r = \int_0^1 F$. So the best response keeps exactly when $F(x) > r$, and its winning probability is $\int_0^1 \max(F(z), r)\,dz$.

**Nash equilibrium.** If the opponent throws again below $t$, its final distance has $F_t(z) = tz$ for $z < t$ and $F_t(z) = tz + (z - t)$ for $z \ge t$, and $\int_0^1 F_t = \frac{t}{2} + \frac{(1-t)^2}{2}$. A symmetric threshold equilibrium needs indifference at $t$: $t^2 = \frac t2 + \frac{(1-t)^2}{2}$, i.e. $t^2 + t - 1 = 0$, so $t = g \approx 0.618$.

**Spears' choice of $d$ (Java-lin plays threshold $g$).** Let $V(d)$ be Spears' best winning probability with the bit $[x_J < d]$, where $x_J$ is Java-lin's first throw.
- *$d < g$ is no better than $d = g$.* If $x_J \ge g$ the bit says "above". If $x_J < g$, then $Y$ is a fresh uniform throw independent of $x_J$, and the bit says "below" exactly when $x_J < d$. So the $d$-bit can be produced from the $g$-bit plus randomness independent of $Y$, and any strategy using it can be imitated with the $g$-bit. Hence $V(d) \le V(g)$.
- *$d \ge g$.* Put $\delta = d - g$. If $x_J \ge d$, $Y$ is uniform on $[d, 1]$; the formula above gives the contribution $(1-d)^2/2 + (1-d^2)^2/8$. If $x_J < d$, then $d \cdot P(Y \le z \mid x_J < d) = H(z) = gz + (\min(z, d) - g)^+$ with $R = \int_0^1 H = \frac g2 + \delta(1 - g) - \frac{\delta^2}{2}$. One checks $R \le g^2$ (with equality only at $d = 1$, using $(1-g)^2 = 2 - 3g$), so the cutoff $R/g$ lies in $[0, g]$ and the contribution is $\int_0^1 \max(H, R) = R + \frac{R^2}{2g}$. Therefore
$$V(d) = R + \frac{R^2}{2g} + \frac{(1-d)^2}{2} + \frac{(1-d^2)^2}{8}, \qquad V'(d) = (1-d)\Big(\frac{R}{g} - \frac{d(1+d)}{2}\Big) = -(1-d)\Big(\frac{\delta}{2} + \frac{(1+g)\delta^2}{2g}\Big) \le 0,$$
using $R' = 1 - d$ and $g^2 + g = 1$. So $V$ decreases on $[g, 1]$.

Hence Spears takes $d = g$. If the bit says "below", $Y$ is uniform on $[0,1]$ and Spears throws again below $\frac12$. If it says "above", $Y$ is uniform on $[g, 1]$; keeping $z$ wins with probability $\frac{z - g}{1 - g}$ and throwing again with probability $\frac{1-g}{2}$, so Spears throws again below $s = g + \frac{(1-g)^2}{2} = 1 - \frac g2 \approx 0.691$.

**Java-lin's counter-strategy.** The bit depends only on Java-lin's first throw $x$, so Java-lin can optimise separately for each $x$.
- *$x < g$:* Spears plays threshold $\frac12$, so $P(Z \le z) = H_1(z)$ with $H_1(z) = \frac z2$ for $z < \frac12$ and $H_1(z) = \frac{3z}{2} - \frac12$ for $z \ge \frac12$, and $\int_0^1 H_1 = \frac38$. Keeping beats throwing again exactly when $\frac{3x}{2} - \frac12 > \frac38$, i.e. $x > \frac{7}{12}$.
- *$x \ge g$:* Spears plays threshold $s$, so $P(Z \le z) = H_2(z)$ with $H_2(z) = sz$ for $z < s$ and $H_2(z) = (1+s)z - s$ for $z \ge s$. Throwing again wins with probability $\int_0^1 H_2 = \frac12 - \frac g4 + \frac{g^2}{8} \approx 0.393$, while keeping wins with probability at least $H_2(g) = g - \frac{g^2}{2} \approx 0.427$. So Java-lin keeps.

Java-lin's winning probability is
$$\frac{7}{12}\cdot\frac38 + \int_{7/12}^{g}\Big(\frac{3x}{2} - \frac12\Big)dx + \int_g^1 H_2(x)\,dx = \frac{7}{32} + \Big(\frac{3g^2}{4} - \frac g2 + \frac{7}{192}\Big) + \Big(\frac g2 - \frac{g^2}{8}\Big) = \frac{49}{192} + \frac{5g^2}{8}.$$
With $g^2 = \frac{3 - \sqrt5}{2}$ this is $\frac{229 - 60\sqrt5}{192} \approx 0.4939370904$. (Playing the Nash strategy against Spears would give only about $0.49303$.)
--- notes ---
Puzzle and official solution: [Jane Street, Robot Javelin](https://www.janestreet.com/puzzles/robot-javelin-index/) and its [solution page](https://www.janestreet.com/puzzles/robot-javelin-solution/). The statement here is paraphrased. The answer was checked symbolically and by a Monte Carlo simulation with $2 \times 10^7$ games ($0.49403 \pm 0.00011$), and Spears' value $V(d)$ was maximised numerically (maximum $\approx 0.5069660$ at $d = g$).
