# Competition math, level 9

USAMO P3/P6, IMO P3/P6 and Putnam A5/B5/A6/B6 problems. Each takes a strong solver several hours.

=== PROBLEM ===
id: imo-2003-p6
type: math
difficulty: 9
category: competition
title: A Prime That Never Divides $n^p - p$
source: IMO 2003, Problem 6
url: https://artofproblemsolving.com/wiki/index.php/2003_IMO_Problems/Problem_6
tags: number theory, orders, primes
time: 2–3 hr
--- statement ---
Show that for each prime $p$, there exists a prime $q$ such that $n^p - p$ is not divisible by $q$ for any positive integer $n$.
--- hint ---
Suppose $n^p \equiv p \pmod q$. If $q$ divides $p^p - 1$, raising both sides to the $p$-th power removes $p$ from the right side. What does that say about the order of $n$ modulo $q$?
--- hint ---
Look for $q$ among the prime factors of
$$N = \frac{p^p - 1}{p - 1} = 1 + p + p^2 + \dots + p^{p-1},$$
and note that $N \equiv 1 + p \pmod{p^2}$.
--- hint ---
Since $N \not\equiv 1 \pmod{p^2}$, some prime factor $q$ of $N$ satisfies $q \not\equiv 1 \pmod{p^2}$. For this $q$, show that $n^p \equiv p \pmod q$ forces $n^p \equiv 1 \pmod q$, so $p \equiv 1 \pmod q$, and then look at $N$ modulo $q$.
--- solution ---
Let
$$N = \frac{p^p - 1}{p - 1} = 1 + p + p^2 + \dots + p^{p-1}.$$

**Choice of $q$.** Modulo $p^2$ we have $N \equiv 1 + p \not\equiv 1$. A product of primes that are all $\equiv 1 \pmod{p^2}$ is itself $\equiv 1 \pmod{p^2}$, so $N$ has a prime factor $q$ with $q \not\equiv 1 \pmod{p^2}$. Also $N \equiv 1 \pmod p$, so $q \neq p$.

**This $q$ works.** Suppose $q \mid n^p - p$ for some integer $n$. Then $q \nmid n$, since otherwise $q \mid p$. Because $q \mid N$ and $N \mid p^p - 1$,
$$n^{p^2} = (n^p)^p \equiv p^p \equiv 1 \pmod q.$$
By Fermat, $n^{q-1} \equiv 1 \pmod q$. So the order of $n$ modulo $q$ divides $\gcd(p^2, q-1)$, which is $1$ or $p$ because $p^2 \nmid q - 1$. Hence $n^p \equiv 1 \pmod q$, and together with $n^p \equiv p$ this gives $p \equiv 1 \pmod q$. But then
$$N = 1 + p + \dots + p^{p-1} \equiv \underbrace{1 + 1 + \dots + 1}_{p} = p \pmod q,$$
so $q \mid N$ gives $q \mid p$, that is $q = p$, a contradiction. Therefore $q \nmid n^p - p$ for every integer $n$.

For example, $p = 2$ gives $N = 3$ and $q = 3$: indeed $n^2 - 2 \not\equiv 0 \pmod 3$.
--- notes ---
The key fact behind the choice is that every prime factor $q \neq p$ of $\Phi_p(a) = 1 + a + \dots + a^{p-1}$ has $a$ of order exactly $p$ modulo $q$.

- AoPS thread: https://aops.com/community/p266
- Evan Chen's solution notes: https://web.evanchen.cc/exams/IMO-2003-notes.pdf

=== PROBLEM ===
id: imo-2006-p3
type: math
difficulty: 9
category: competition
title: The Best Constant for a Cyclic Quartic Form
source: IMO 2006, Problem 3
url: https://artofproblemsolving.com/wiki/index.php/2006_IMO_Problems/Problem_3
tags: algebra, inequalities, am-gm
time: 2–3 hr
answer: $M = \frac{9\sqrt{2}}{32}$
accept: 9\sqrt{2}/32 | 9\sqrt2/32 | 9sqrt(2)/32 | 9*sqrt(2)/32 | 9√2/32 | \frac{9\sqrt{2}}{32} | \frac{9\sqrt2}{32} | M=9\sqrt{2}/32 | M=9sqrt(2)/32
--- statement ---
Determine the least real number $M$ such that the inequality
$$\left| ab(a^2-b^2)+bc(b^2-c^2)+ca(c^2-a^2) \right| \le M\left(a^2+b^2+c^2\right)^2$$
holds for all real numbers $a$, $b$ and $c$.
--- hint ---
The left side vanishes when $a = b$, when $b = c$, when $c = a$ and when $a + b + c = 0$. Factor it.
--- hint ---
The factored form is symmetric up to sign, so assume $a \le b \le c$. Bound $(b-a)(c-b)$ by a function of $c - a$, and use the identity
$$3(a^2+b^2+c^2) = (a+b+c)^2 + (a-b)^2 + (b-c)^2 + (c-a)^2.$$
--- hint ---
With $x = (c-a)^2$ and $y = (a+b+c)^2$ you need to bound $x^3 y$ in terms of $\tfrac32 x + y$. Apply AM-GM to the four numbers $\tfrac{x}{2}, \tfrac{x}{2}, \tfrac{x}{2}, y$, then check that every inequality can be tight at once.
--- solution ---
**Factoring.** As a polynomial in $a$, the expression $E = ab(a^2-b^2)+bc(b^2-c^2)+ca(c^2-a^2)$ is cubic with leading coefficient $b - c$ and vanishes at $a = b$, $a = c$ and $a = -b-c$. Hence
$$E = (b-c)(a-b)(a-c)(a+b+c), \qquad |E| = |(a-b)(b-c)(c-a)| \cdot |a+b+c|.$$
This is symmetric in $a, b, c$, so assume $a \le b \le c$.

**Upper bound.** By AM-GM, $(b-a)(c-b) \le \tfrac14 \big((b-a)+(c-b)\big)^2 = \tfrac14 (c-a)^2$, so
$$|E| \le \tfrac14 (c-a)^3 \, |a+b+c|.$$
Also $(a-b)^2 + (b-c)^2 \ge \tfrac12 (c-a)^2$ (QM-AM on $b-a$ and $c-b$), so the identity in the second hint gives
$$3(a^2+b^2+c^2) \ge (a+b+c)^2 + \tfrac32 (c-a)^2 = y + \tfrac32 x,$$
where $x = (c-a)^2$ and $y = (a+b+c)^2$. By AM-GM on $\tfrac x2, \tfrac x2, \tfrac x2, y$:
$$\frac{x^3 y}{8} \le \left(\frac{\tfrac32 x + y}{4}\right)^4 \le \left(\frac{3(a^2+b^2+c^2)}{4}\right)^4,$$
so $x^3 y \le \tfrac{81}{32}(a^2+b^2+c^2)^4$ and $(c-a)^3|a+b+c| = \sqrt{x^3 y} \le \tfrac{9}{4\sqrt2}(a^2+b^2+c^2)^2$. Therefore
$$|E| \le \frac14 \cdot \frac{9}{4\sqrt2}\,(a^2+b^2+c^2)^2 = \frac{9\sqrt2}{32}\,(a^2+b^2+c^2)^2.$$

**Equality.** All steps are tight when $b - a = c - b$ (the first two) and $\tfrac x2 = y$ (the AM-GM). With $b$ the midpoint, $a + b + c = 3b$ and $c - a = 2d$ where $d = c - b$; the condition $\tfrac12(2d)^2 = 9b^2$ gives $d = \tfrac{3}{\sqrt2}b$. So
$$(a, b, c) = \left(1 - \tfrac{3}{\sqrt2},\ 1,\ 1 + \tfrac{3}{\sqrt2}\right)$$
attains equality, and the least constant is $M = \frac{9\sqrt2}{32}$.
--- notes ---
- Official shortlist solution (problem A6): https://www.imo-official.org/assets/documents/problems/2006/IMO2006SL.pdf
- AoPS thread: https://aops.com/community/p571945
- Evan Chen's solution notes: https://web.evanchen.cc/exams/IMO-2006-notes.pdf

=== PROBLEM ===
id: imo-2008-p3
type: math
difficulty: 9
category: competition
title: A Large Prime Divisor of $n^2 + 1$
source: IMO 2008, Problem 3
url: https://artofproblemsolving.com/wiki/index.php/2008_IMO_Problems/Problem_3
tags: number theory, quadratic residues, primes
time: 2–3 hr
--- statement ---
Prove that there exist infinitely many positive integers $n$ such that $n^2 + 1$ has a prime divisor which is greater than $2n + \sqrt{2n}$.
--- hint ---
Work backwards: start from a prime $p \equiv 1 \pmod 4$ and choose $n$ with $p \mid n^2 + 1$. How small can you make $n$ relative to $p$?
--- hint ---
Take $n$ to be the smaller of the two solutions of $x^2 \equiv -1 \pmod p$ in $\{1, \dots, p-1\}$, so $n \le \tfrac{p-1}{2}$, and set $k = p - 2n \ge 1$. You need $k > \sqrt{2n}$.
--- hint ---
Since $2n \equiv -k \pmod p$, multiplying $n^2 + 1 \equiv 0$ by $4$ gives $p \mid k^2 + 4$. So $k^2 + 4 \ge p$.
--- solution ---
**Infinitely many primes $p \equiv 1 \pmod 4$.** If $q$ is an odd prime with $q \mid m^2 + 1$, then $m$ has order $4$ modulo $q$, so $4 \mid q - 1$. Given finitely many primes $p_1, \dots, p_r \equiv 1 \pmod 4$, every prime factor of $(2p_1 \cdots p_r)^2 + 1$ is odd, is $\equiv 1 \pmod 4$, and differs from all $p_i$.

**The construction.** Let $p \equiv 1 \pmod 4$ be a prime with $p > 20$. Then $-1$ is a quadratic residue modulo $p$, and the two solutions of $x^2 \equiv -1$ in $\{1, \dots, p-1\}$ add up to $p$. Let $n$ be the smaller one, so $p \mid n^2 + 1$ and $n \le \tfrac{p-1}{2}$. Put $k = p - 2n \ge 1$. Since $2n \equiv -k \pmod p$,
$$0 \equiv 4(n^2 + 1) = (2n)^2 + 4 \equiv k^2 + 4 \pmod p,$$
so $p \le k^2 + 4$, that is, $k \ge \sqrt{p - 4}$.

As $p > 20$, this gives $k > 4$, so $k \ge 5$ and $p - 4 = 2n + k - 4 > 2n$. Hence $k \ge \sqrt{p-4} > \sqrt{2n}$ and
$$p = 2n + k > 2n + \sqrt{2n}.$$
So $n^2 + 1$ has the prime divisor $p > 2n + \sqrt{2n}$.

**Infinitely many $n$.** Each such prime gives such an $n$, and $n^2 + 1 \ge p$, so $n \ge \sqrt{p-1}$. Letting $p$ run through the infinitely many primes $p \equiv 1 \pmod 4$ produces arbitrarily large, hence infinitely many, values of $n$.
--- notes ---
The official solution uses primes $p \equiv 1 \pmod 8$ to get the slightly stronger bound $p > 2n + \sqrt{10n}$.

- Official shortlist solution (problem N6): https://www.imo-official.org/assets/documents/problems/2008/IMO2008SL.pdf
- AoPS thread: https://aops.com/community/p1190546
- Evan Chen's solution notes: https://web.evanchen.cc/exams/IMO-2008-notes.pdf

=== PROBLEM ===
id: imo-2011-p3
type: math
difficulty: 9
category: competition
title: A Functional Inequality That Forces Zeros
source: IMO 2011, Problem 3
url: https://artofproblemsolving.com/wiki/index.php/2011_IMO_Problems/Problem_3
tags: algebra, functional equations, inequalities
time: 2–3 hr
--- statement ---
Let $f : \R \to \R$ be a real-valued function defined on the set of real numbers that satisfies
$$f(x + y) \le y f(x) + f(f(x))$$
for all real numbers $x$ and $y$. Prove that $f(x) = 0$ for all $x \le 0$.
--- hint ---
Substitute $y = z - x$ so that the inequality reads $f(z) \le (z - x) f(x) + f(f(x))$ for all $x, z$. It is easier to control the argument of $f$ this way.
--- hint ---
Remove the double $f$: put $z = f(w)$ in the inequality for $x$, and $z = f(x)$ in the inequality for $w$, then add the two.
--- hint ---
You should get $w f(w) + x f(x) \le 2 f(x) f(w)$. Now choose $w = 2f(x)$.
--- solution ---
Setting $y = z - x$ gives
$$f(z) \le (z - x) f(x) + f(f(x)) \quad \text{for all } x, z \in \R. \qquad (1)$$

**Step 1: $x f(x) \le 0$ for all $x$.** Apply (1) with $z = f(w)$, and again with the roles of $x$ and $w$ swapped and $z = f(x)$:
$$f(f(w)) \le (f(w) - x) f(x) + f(f(x)), \qquad f(f(x)) \le (f(x) - w) f(w) + f(f(w)).$$
Adding and cancelling $f(f(x)) + f(f(w))$ gives $x f(x) + w f(w) \le 2 f(x) f(w)$. Put $w = 2 f(x)$: the right side is $2f(x) f(2f(x)) = w f(w)$, so $x f(x) \le 0$. In particular $f(x) \ge 0$ for $x < 0$.

**Step 2: $f(x) \le 0$ for all $x$.** Suppose $f(p) > 0$ for some $p$. By (1) with $x = p$,
$$f(z) \le (z - p) f(p) + f(f(p)),$$
and the right side tends to $-\infty$ as $z \to -\infty$. So $f(z) < 0$ for some $z < 0$, contradicting Step 1.

**Step 3: conclusion.** For $x < 0$, Steps 1 and 2 give $f(x) = 0$. For $f(0)$: take $x < 0$ and $z < 0$ in (1). Then $f(x) = f(z) = 0$, so $0 \le f(f(x)) = f(0)$. With Step 2, $f(0) = 0$.
--- notes ---
The function need not vanish for $x > 0$: for example $f(x) = 0$ for $x \le 0$ and $f(x) = -e^{x}$ for $x > 0$ satisfies the inequality (then $f(f(x)) = 0$, and the inequality reduces to $e^{y} \ge y$).

- Official shortlist solution (problem A6): https://www.imo-official.org/assets/documents/problems/2011/IMO2011SL.pdf
- AoPS thread: https://aops.com/community/p2363539
- Evan Chen's solution notes: https://web.evanchen.cc/exams/IMO-2011-notes.pdf

=== PROBLEM ===
id: imo-2013-p3
type: math
difficulty: 9
category: competition
title: Excircle Touch Points and a Right Angle
source: IMO 2013, Problem 3
url: https://artofproblemsolving.com/wiki/index.php/2013_IMO_Problems/Problem_3
tags: geometry, excircles, angle chasing
time: 3–4 hr
--- statement ---
Let the excircle of triangle $ABC$ opposite the vertex $A$ be tangent to the side $BC$ at the point $A_1$. Define the points $B_1$ on $CA$ and $C_1$ on $AB$ analogously, using the excircles opposite $B$ and $C$, respectively. Suppose that the circumcentre of triangle $A_1B_1C_1$ lies on the circumcircle of triangle $ABC$. Prove that triangle $ABC$ is right-angled.

The excircle of triangle $ABC$ opposite the vertex $A$ is the circle that is tangent to the line segment $BC$, to the ray $AB$ beyond $B$, and to the ray $AC$ beyond $C$. The excircles opposite $B$ and $C$ are similarly defined.
--- hint ---
Let $A_0$ be the midpoint of the arc $BC$ of the circumcircle that contains $A$. Using $BC_1 = CB_1$, show that $A_0B_1 = A_0C_1$, and that $A, A_0, B_1, C_1$ are concyclic. Define $B_0$ and $C_0$ in the same way.
--- hint ---
The circumcentre $Q$ of $A_1B_1C_1$ lies on the circumcircle, so it lies outside triangle $ABC$ and hence outside triangle $A_1B_1C_1$. So $A_1B_1C_1$ is obtuse, say at $B_1$. Show that then $Q = B_0$.
--- hint ---
Compute $\angle C_1 B_0 A_1$ in two ways: once through the perpendicular bisectors $B_0A_0$ of $B_1C_1$ and $B_0C_0$ of $A_1B_1$ (giving an expression in arcs of the circumcircle), and once through the cyclic quadrilateral formed by $B$, $B_0$, $A_1$, $C_1$.
--- solution ---
Let $\alpha, \beta, \gamma$ be the angles of $ABC$, $s$ the semiperimeter, $a, b, c$ the side lengths, $\Omega$ the circumcircle, and $Q$ the circumcentre of $A_1B_1C_1$. Let $A_0$ be the midpoint of the arc $BC$ of $\Omega$ containing $A$, and define $B_0, C_0$ in the same way.

The usual tangent lengths are
$$BA_1 = s-c,\ CA_1 = s-b,\quad CB_1 = s-a,\ AB_1 = s-c,\quad AC_1 = s-b,\ BC_1 = s-a.$$
All are positive, so $A_1, B_1, C_1$ are interior points of the sides, and $BC_1 = CB_1$.

**Lemma.** $A_0B_1 = A_0C_1$. If $A_0 \ne A$, the points $A, A_0, B_1, C_1$ are concyclic and $A, A_0$ lie on the same side of line $B_1C_1$. The same holds for $B$ (with $B_0, C_1, A_1$) and for $C$.

*Proof.* If $A_0 = A$ then $b = c$ and $AB_1 = s - c = s - b = AC_1$. Otherwise, $A_0B = A_0C$. The points $A$ and $A_0$ lie on the same arc $BC$, so $B$ and $C$ are on the same side of chord $AA_0$, and $\angle ABA_0 = \angle ACA_0$. As $C_1$ lies on ray $BA$ and $B_1$ on ray $CA$, this says $\angle C_1BA_0 = \angle B_1CA_0$. With $A_0B = A_0C$ and $BC_1 = CB_1$, triangles $A_0BC_1$ and $A_0CB_1$ are congruent (SAS). Hence $A_0C_1 = A_0B_1$ and $\angle BC_1A_0 = \angle CB_1A_0$, so the supplements are equal: $\angle AC_1A_0 = \angle AB_1A_0$. The line $AA_0$ is the external bisector of angle $A$ (it is perpendicular to $AM$, where $M$ is the antipode of $A_0$, the midpoint of the other arc $BC$), so $B_1$ and $C_1$ lie on the same side of $AA_0$. Equal angles over $AA_0$ from the same side make $A, A_0, B_1, C_1$ concyclic, with $AA_0$ and $B_1C_1$ opposite sides of the convex cyclic quadrilateral. So $A$ and $A_0$ lie on the same side of $B_1C_1$. $\square$

**Step 1: $A_1B_1C_1$ is obtuse.** The closed triangle $A_1B_1C_1$ lies in the closed triangle $ABC$ and does not contain $A$, $B$ or $C$ (each is an extreme point of $ABC$ different from $A_1, B_1, C_1$). The only points of the closed triangle $ABC$ on $\Omega$ are $A, B, C$, so $Q$ lies outside the closed triangle $A_1B_1C_1$. The circumcentre of an acute or right triangle lies in the closed triangle, so $A_1B_1C_1$ is obtuse. The problem is symmetric under relabelling, so assume $\angle A_1B_1C_1 > 90^\circ$.

**Step 2: $Q = B_0$.** Since the angle at $B_1$ is obtuse, $Q$ and $B_1$ are on opposite sides of line $A_1C_1$. That line joins interior points of $BC$ and $BA$, so it separates $B$ from side $CA$, which contains $B_1$. Hence $Q$ and $B$ are on the same side of $A_1C_1$, and by the Lemma so is $B_0$. Both $Q$ and $B_0$ lie on $\Omega$ and on the perpendicular bisector of $A_1C_1$ (the Lemma gives $B_0A_1 = B_0C_1$). That bisector passes through the midpoint of $A_1C_1$, which is inside $\Omega$, so it meets $\Omega$ in exactly two points, one on each side of $A_1C_1$. Therefore $Q = B_0$.

**Step 3: first computation of $\angle C_1QA_1$.** $Q = B_0$ differs from $A_0$ and $C_0$. By the Lemma, $QA_0$ is the perpendicular bisector of $B_1C_1$ and $QC_0$ that of $A_1B_1$. Since the midpoint of $B_1C_1$ is inside $\Omega$, the ray from $Q$ through it meets $\Omega$ again on this bisector, that is at $A_0$; so ray $QA_0$ bisects angle $C_1QB_1$. Likewise ray $QC_0$ bisects angle $B_1QA_1$. The angles of $A_1B_1C_1$ at $A_1$ and $C_1$ are acute, so the central angles are $\angle C_1QB_1 = 2\angle C_1A_1B_1$ and $\angle B_1QA_1 = 2\angle B_1C_1A_1$. Their sum $2(180^\circ - \angle A_1B_1C_1)$ is less than $180^\circ$ and equals the central angle $\angle C_1QA_1$ (as $B_1$ is on the minor arc $C_1A_1$). So ray $QB_1$ lies inside angle $C_1QA_1$ and
$$\angle C_1QA_1 = 2\angle A_0QB_1 + 2\angle B_1QC_0 = 2\angle A_0B_0C_0.$$
To find $\angle A_0B_0C_0$, place $B, C, A$ counterclockwise on $\Omega$ and measure positions counterclockwise from $B$: $C$ is at $2\alpha$ and $A$ at $2\alpha + 2\beta$. Then $C_0$ (midpoint of the arc $B \to C \to A$) is at $\alpha + \beta$, $A_0$ (midpoint of the arc $C \to A \to B$) is at $180^\circ + \alpha$, and $B_0$ (midpoint of the arc $A \to B \to C$) is at $180^\circ + 2\alpha + \beta$. The arc from $C_0$ to $A_0$ has measure $180^\circ - \beta$ and does not contain $B_0$, so $\angle A_0B_0C_0 = \tfrac12(180^\circ - \beta)$ and
$$\angle C_1B_0A_1 = 180^\circ - \beta.$$

**Step 4: second computation.** If $B_0 = B$ then $\angle C_1B_0A_1 = \angle C_1BA_1 = \beta$. Otherwise, by the Lemma for vertex $B$, the points $B, B_0, A_1, C_1$ are concyclic with $B, B_0$ on the same side of $A_1C_1$, so again $\angle C_1B_0A_1 = \angle C_1BA_1 = \beta$.

Comparing, $\beta = 180^\circ - \beta$, so $\angle ABC = 90^\circ$.
--- notes ---
This is problem G6 of the 2013 shortlist. The converse also holds: in every right triangle the circumcentre of $A_1B_1C_1$ lies on the circumcircle.

- Official shortlist solutions (problem G6): https://www.imo-official.org/assets/documents/problems/2013/IMO2013SL.pdf
- AoPS thread: https://aops.com/community/p5720184
- Evan Chen's solution notes: https://web.evanchen.cc/exams/IMO-2013-notes.pdf

=== PROBLEM ===
id: imo-2014-p6
type: math
difficulty: 9
category: competition
title: Coloring Lines So No Finite Region Is All Blue
source: IMO 2014, Problem 6
url: https://artofproblemsolving.com/wiki/index.php/2014_IMO_Problems/Problem_6
tags: combinatorics, combinatorial geometry, extremal principle, double counting
time: 3–4 hr
--- statement ---
A set of lines in the plane is in *general position* if no two are parallel and no three pass through the same point. A set of lines in general position cuts the plane into regions, some of which have finite area; we call these its *finite regions*. Prove that for all sufficiently large $n$, in any set of $n$ lines in general position it is possible to colour at least $\sqrt{n}$ of the lines blue in such a way that none of its finite regions has a completely blue boundary.

Note: Results with $\sqrt{n}$ replaced by $c\sqrt{n}$ will be awarded points depending on the value of the constant $c$.
--- hint ---
Be greedy: take a set of blue lines that is maximal (no further line can be coloured blue). If it has $k$ lines, bound the number $n - k$ of remaining lines in terms of $k$.
--- hint ---
For each red line $\ell$, maximality gives a finite region whose boundary is blue except for exactly one side on $\ell$. That region has a vertex where two blue lines meet. Charge $\ell$ to such a vertex; there are $\binom{k}{2}$ of them.
--- hint ---
Charging to any blue vertex gives each one up to four red lines and only $k \gtrsim \sqrt{n/2}$. To get $\sqrt{n}$, orient the region clockwise and charge $\ell$ to the blue vertex that comes right after the side on $\ell$. Show that no blue vertex is charged three times.
--- solution ---
Call a set $B$ of lines *good* if colouring exactly the lines of $B$ blue leaves no finite region with a completely blue boundary. The empty set is good, so there is a good set $B$ that is maximal under inclusion. Let $k = |B|$ and colour the other $n - k$ lines red. A *blue point* is the intersection of two blue lines (there are $\binom{k}{2}$ of them) and a *red point* is the intersection of a red line and a blue line. Every intersection point lies on exactly two lines, so no point is both red and blue, and a red point lies on exactly one red line.

**Charging.** Let $\ell$ be a red line. Since $B \cup \{\ell\}$ is not good, some finite region $A$ has all its sides on lines of $B \cup \{\ell\}$. Since $B$ is good, some side of $A$ lies on $\ell$, and since $A$ is convex exactly one does. List the vertices of $A$ clockwise as $r', r, b_1, \dots, b_m$, where $r'r$ is the side on $\ell$; $m \ge 1$ because $A$ has at least three sides. All sides other than $r'r$ are blue, so $r'$ and $r$ are red points and $b_1, \dots, b_m$ are blue points. Charge $\ell$ to the blue point $b_1$.

**Claim.** No blue point is charged by three different red lines.

*Proof.* Suppose $\ell_1, \ell_2, \ell_3$ are charged to the same blue point $b$, via regions $A_1, A_2, A_3$ and red points $r_1, r_2, r_3$ (the vertex just before $b$). The red line through $r_i$ is $\ell_i$, so $r_1, r_2, r_3$ are distinct. Each segment $r_i b$ is a side of a region, so no line crosses it: $r_i$ is the first intersection point reached when walking from $b$ along one of the four rays from $b$ on the two blue lines through $b$. By pigeonhole two of them, say $r_2$ and $r_3$, lie on opposite rays of the same blue line $m$ through $b$, and $r_1$ lies on the other blue line.

In $A_1$ the vertex $x$ after $b$ (clockwise) is the other end of the side of $A_1$ at $b$ that is not $r_1b$. That side lies on $m$, so $x$ is the first intersection point on one of the two rays of $m$ from $b$, that is, $x \in \{r_2, r_3\}$, and $x$ is a red point. But the vertices of $A_1$ after $b$ are blue points $b_2, \dots$ and then $r_1'$. Since $x$ is red, $x = r_1'$, which lies on $\ell_1$. Then $x$ lies on $\ell_1$, on its own red line ($\ell_2$ or $\ell_3$, which differs from $\ell_1$), and on $m$: three lines through one point, a contradiction. $\square$

**Counting.** Every red line is charged to some blue point, and each blue point receives at most two charges, so
$$n - k \le 2\binom{k}{2} = k^2 - k.$$
Hence $n \le k^2$ and $k \ge \sqrt{n}$. Colouring the lines of $B$ blue proves the statement (in fact for every $n$).
--- notes ---
The shortlist version (2014 C5) asked only for $\lceil \sqrt{n/2} \rceil$ lines, which follows by charging $\ell$ to any blue vertex of the region (each blue point lies in four regions). The orientation trick above is from the shortlist's comment, which also notes that the Problem Selection Committee knew of no example showing that $k \gg \sqrt{n}$ blue lines are sometimes impossible.

- Official shortlist solutions (problem C5): https://www.imo-official.org/assets/documents/problems/2014/IMO2014SL.pdf
- AoPS thread: https://aops.com/community/p3543151
- Evan Chen's solution notes: https://web.evanchen.cc/exams/IMO-2014-notes.pdf

=== PROBLEM ===
id: imo-2018-p3
type: math
difficulty: 9
category: competition
title: An Anti-Pascal Triangle With 2018 Rows
source: IMO 2018, Problem 3
url: https://artofproblemsolving.com/wiki/index.php/2018_IMO_Problems/Problem_3
tags: combinatorics, extremal principle, construction impossibility
time: 3–4 hr
answer: No
accept: no
--- statement ---
An *anti-Pascal triangle* is an equilateral triangular array of numbers such that, except for the numbers in the bottom row, each number is the absolute value of the difference of the two numbers immediately below it. For example, the following array is an anti-Pascal triangle with four rows which contains every integer from $1$ to $10$.

$$\begin{array}{ccccccc} & & & 4 & & & \\ & & 2 & & 6 & & \\ & 5 & & 7 & & 1 & \\ 8 & & 3 & & 10 & & 9 \end{array}$$

Does there exist an anti-Pascal triangle with $2018$ rows which contains every integer from $1$ to $1 + 2 + \dots + 2018$?
--- hint ---
Start at the top and repeatedly step down to the larger of the two numbers below. If the current number is $a$ and the smaller number below is $b$, the next number is $a + b$. What does that say about the number where you reach the bottom row?
--- hint ---
That path forces the bottom entry to be the maximum $N = 1 + 2 + \dots + n$, and it forces all of $1, 2, \dots, n$ to lie on or right next to the path.
--- hint ---
Now look at a corner sub-triangle far from the path. It is again an anti-Pascal triangle, and all its entries exceed $n$. Run the same path argument inside it.
--- solution ---
The answer is no. Let $n = 2018$ and $N = 1 + 2 + \dots + n$. Number the rows $1$ (top) to $n$ (bottom); row $i$ has $i$ entries. Such a triangle has exactly $N$ entries, so they would be exactly $1, \dots, N$, each once.

**Path lemma.** Let $T$ be an anti-Pascal triangle with $m$ rows and distinct positive entries. Let $a_1$ be its top entry, and given $a_i$ in row $i$, let $a_{i+1}$ and $b_i$ be the larger and smaller of the two entries below it. Then $a_i = a_{i+1} - b_i$, so
$$a_m = a_1 + b_1 + b_2 + \dots + b_{m-1},$$
a sum of $m$ distinct entries of $T$.

**The main path.** Apply the lemma to the whole triangle. Then $a_n \le N$, while $a_1, b_1, \dots, b_{n-1}$ are $n$ distinct positive integers, so their sum is at least $1 + \dots + n = N$. Hence equality holds and
$$\{a_1, b_1, \dots, b_{n-1}\} = \{1, 2, \dots, n\}.$$
Let $a_i$ be in column $j_i$ of row $i$. Then $j_{i+1} - j_i \in \{0, 1\}$, and $b_i$ is in row $i+1$ in column $j_i$ or $j_i + 1$. Let $c = j_n$.

**A corner sub-triangle avoids the path.** For $m = c - 2 \ge 1$, let $T$ be the sub-triangle whose bottom row is the bottom-row entries in columns $1, \dots, m$; in row $r \ge n - m + 1$ it occupies columns $1, \dots, r - n + m$. Each entry of $T$ above its bottom row is the difference of the two entries below it, which are also in $T$, so $T$ is an anti-Pascal triangle with $m$ rows. In row $r$, the entry $a_r$ is in column $j_r \ge c - (n - r) = r - n + m + 2$, and $b_{r-1}$ is in column at least $j_{r-1} \ge c - (n - r + 1) = r - n + m + 1$. Both are outside $T$. So $T$ contains none of $1, \dots, n$: its entries are distinct integers that are at least $n + 1$. The lemma applied to $T$ gives an entry of size at least
$$(n+1) + (n+2) + \dots + (n+m).$$
By left-right symmetry, the sub-triangle on the bottom-row columns $c + 2, \dots, n$, with $m' = n - c - 1$ rows, gives the same bound with $m'$ in place of $m$.

**Contradiction.** Since $m + m' = n - 3 = 2015$, one of $m, m'$ is at least $1008$. So some entry is at least
$$\sum_{i=1}^{1008} (2018 + i) = 1008 \cdot 2018 + \frac{1008 \cdot 1009}{2} = 2{,}542{,}680,$$
which exceeds $N = \frac{2018 \cdot 2019}{2} = 2{,}037{,}171$. So no such triangle exists.
--- notes ---
The same argument rules out every sufficiently large number of rows; the only place $2018$ is used is the final numerical comparison.

- Official shortlist solutions (problem C4): https://www.imo-official.org/assets/documents/problems/2018/IMO2018SL.pdf
- AoPS thread: https://aops.com/community/p10626557
- Evan Chen's solution notes: https://web.evanchen.cc/exams/IMO-2018-notes.pdf

=== PROBLEM ===
id: usamo-2017-p6
type: math
difficulty: 9
category: competition
title: Minimizing a Cyclic Sum With an Unusual Equality Case
source: USAMO 2017, Problem 6
url: https://artofproblemsolving.com/wiki/index.php/2017_USAMO_Problems/Problem_6
tags: algebra, inequalities, tangent line trick
time: 2 hr
answer: $\frac{2}{3}$
accept: 2/3
--- statement ---
Find the minimum possible value of
$$\frac{a}{b^3+4} + \frac{b}{c^3+4} + \frac{c}{d^3+4} + \frac{d}{a^3+4}$$
given that $a$, $b$, $c$, $d$ are nonnegative real numbers such that $a+b+c+d=4$.
--- hint ---
The value at $a = b = c = d = 1$ is $\tfrac45$. Try points where some of the variables are $0$; the minimum is not at the symmetric point.
--- hint ---
Once you have the equality case, look for a linear lower bound $\frac{1}{b^3+4} \ge \lambda - \mu b$ for $b \ge 0$ that is tight at both values of $b$ that occur in it.
--- hint ---
Check that $12 - (3-b)(b^3+4) = b(b+1)(b-2)^2$. After applying the bound, you need an upper bound for $ab + bc + cd + da$; factor it.
--- solution ---
The minimum is $\tfrac23$, attained at $(a, b, c, d) = (2, 2, 0, 0)$, where the sum is $\tfrac{2}{12} + \tfrac{2}{4} = \tfrac23$.

**Lower bound.** For $b \ge 0$,
$$12 - (3 - b)(b^3 + 4) = b^4 - 3b^3 + 4b = b(b+1)(b-2)^2 \ge 0,$$
so $\frac{1}{b^3+4} \ge \frac{3-b}{12}$ (this is the tangent line at $b = 2$, which also passes through the value at $b = 0$). Multiplying by $a \ge 0$ and summing cyclically,
$$\sum_{\text{cyc}} \frac{a}{b^3+4} \ge \frac{3(a+b+c+d) - (ab+bc+cd+da)}{12} = \frac{12 - (a+c)(b+d)}{12}.$$
By AM-GM, $(a+c)(b+d) \le \left(\frac{a+b+c+d}{2}\right)^2 = 4$, so the sum is at least $\frac{12 - 4}{12} = \frac23$.
--- notes ---
The difficulty is finding the equality case $(2,2,0,0)$. A bound of the form $\sum a(\lambda - \mu b)$ keeps that case only if the line is tangent at $b = 2$ and passes through $(0, \tfrac14)$, which it does.

- AoPS thread: https://aops.com/community/p8117097
- Evan Chen's solution notes: https://web.evanchen.cc/exams/USAMO-2017-notes.pdf

=== PROBLEM ===
id: usamo-2019-p6
type: math
difficulty: 9
category: competition
title: Polynomials Satisfying an Identity on a Surface
source: USAMO 2019, Problem 6
url: https://artofproblemsolving.com/wiki/index.php/2019_USAMO_Problems/Problem_6
tags: algebra, polynomials, functional equations
time: 3 hr
answer: $P(x) = c(x^2 + 3)$ for any real constant $c$
--- statement ---
Find all polynomials $P$ with real coefficients such that
$$\frac{P(x)}{yz}+\frac{P(y)}{zx}+\frac{P(z)}{xy}=P(x-y)+P(y-z)+P(z-x)$$
holds for all nonzero real numbers $x,y,z$ satisfying $2xyz=x+y+z$.
--- hint ---
Clear denominators: the polynomial $Q = xP(x) + yP(y) + zP(z) - xyz\big(P(x-y)+P(y-z)+P(z-x)\big)$ vanishes on the surface $2xyz = x + y + z$ (away from the coordinate planes). Show it vanishes on the whole surface, including complex points.
--- hint ---
The point $(t, -t, 0)$ lies on the surface. What does it tell you about $P$? Then find complex points on the surface where $yz$ is constant and $x$ is free.
--- hint ---
Take $y = \tfrac{i}{\sqrt2}$ and $z = -\tfrac{i}{\sqrt2}$, so $yz = \tfrac12$. You get that a second difference $P(x+h) + P(x-h) - 2P(x)$ is constant in $x$, which bounds the degree.
--- solution ---
The answer is $P(x) = c(x^2+3)$ for real $c$.

**Clearing denominators.** Multiplying by $xyz$, the condition says that
$$Q(x,y,z) = xP(x) + yP(y) + zP(z) - xyz\big(P(x-y) + P(y-z) + P(z-x)\big)$$
vanishes at all nonzero real $x, y, z$ with $2xyz = x + y + z$.

**Extension to all complex points of the surface.** If $2xy \ne 1$, the surface condition is equivalent to $z = \frac{x+y}{2xy-1}$. Let $D$ be the degree of $Q$ in $z$ and set
$$R(x,y) = (2xy-1)^D\, Q\!\left(x, y, \tfrac{x+y}{2xy-1}\right),$$
a polynomial in $x, y$. It vanishes at every real $(x,y)$ with $x \ne 0$, $y \ne 0$, $x + y \ne 0$, $2xy \ne 1$ (then $z$ is real and nonzero). That set is dense in $\R^2$, so $R$ is the zero polynomial. Hence $Q(x, y, z) = 0$ for all complex $x, y, z$ with $2xyz = x+y+z$ and $2xy \ne 1$ (for these, $z = \frac{x+y}{2xy-1}$ and $(2xy-1)^D \ne 0$).

**$P$ is even.** The point $(t, -t, 0)$ satisfies $2xyz = 0 = x + y + z$, and $2xy = -2t^2 \ne 1$ for real $t$. So $0 = Q(t,-t,0) = t\big(P(t) - P(-t)\big)$, and $P$ is even.

**$\deg P \le 2$.** Let $h = \tfrac{i}{\sqrt2}$, so $h^2 = -\tfrac12$. For any complex $x$, the point $(x, h, -h)$ satisfies $2xyz = 2x\cdot\tfrac12 = x = x + y + z$, and $2xy = \sqrt2\, i x \ne 1$ unless $x = -h$. Using that $P$ is even,
$$0 = Q(x, h, -h) = xP(x) + hP(h) - hP(-h) - \tfrac{x}{2}\big(P(x-h) + P(2h) + P(x+h)\big),$$
so for $x \ne 0, -h$ (and then for all $x$, as both sides are polynomials)
$$P(x+h) + P(x-h) - 2P(x) = -P(2h).$$
If $\deg P = d \ge 3$ with leading coefficient $p_d$, the left side has degree $d - 2 \ge 1$ with leading coefficient $d(d-1)p_d h^2 \ne 0$, which is not constant. So $\deg P \le 2$ and, being even, $P(x) = cx^2 + e$.

**Determining $e$.** For $P = cx^2 + e$ the left side above is $2ch^2 = -c$, and $-P(2h) = -(4ch^2 + e) = 2c - e$. So $e = 3c$ and $P = c(x^2 + 3)$.

**Check.** For $P = x^2 + 3$ and $2xyz = x+y+z$, let $E = x^2+y^2+z^2-xy-yz-zx$. Then
$$xP(x)+yP(y)+zP(z) = (x^3+y^3+z^3) + 3(x+y+z) = \big(3xyz + (x+y+z)E\big) + 6xyz = xyz(9 + 2E),$$
and $xyz\big(P(x-y)+P(y-z)+P(z-x)\big) = xyz(2E + 9)$. So every $P = c(x^2+3)$ works.
--- notes ---
The extension step is where care is needed: an identity on a real surface extends to its complex points here because one variable can be solved rationally in terms of the other two, so the real points are Zariski dense.

- AoPS thread: https://aops.com/community/p12195858
- Evan Chen's solution notes: https://web.evanchen.cc/exams/USAMO-2019-notes.pdf

=== PROBLEM ===
id: putnam-2012-b6
type: math
difficulty: 9
category: competition
title: The Parity of the Cubing Permutation Modulo $p$
source: Putnam 2012, Problem B6
url: https://kskedlaya.org/putnam-archive/2012.pdf
tags: number theory, permutations, inversions, primitive roots
time: 2–3 hr
--- statement ---
Let $p$ be an odd prime number such that $p \equiv 2 \pmod{3}$. Define a permutation $\pi$ of the residue classes modulo $p$ by $\pi(x) \equiv x^3 \pmod{p}$. Show that $\pi$ is an even permutation if and only if $p \equiv 3 \pmod{4}$.
--- hint ---
The fixed point $0$ does not matter. Use a primitive root to turn $\pi$ on the nonzero residues into a permutation of $\Z/(p-1)\Z$.
--- hint ---
You get $\sigma(i) = 3i \bmod (p-1)$ on $\{0, 1, \dots, p-2\}$. Count its inversions directly, splitting $\{0, \dots, p-2\}$ into thirds according to $\lfloor 3i/(p-1) \rfloor$.
--- hint ---
Values $\sigma(i)$ for $i$ in the first, second and third part are exactly the numbers in $\{0, \dots, p-2\}$ that are $\equiv 0$, $\equiv 2$ and $\equiv 1 \pmod 3$ respectively (recall $p - 1 \equiv 1 \pmod 3$).
--- solution ---
**Reduction.** Fixed points do not affect the sign, so consider $\pi$ on the nonzero residues. With a primitive root $g$, the map $i \mapsto g^i$ identifies $\Z/(p-1)\Z$ with the nonzero residues, and $\pi(g^i) = g^{3i}$. So $\pi$ is conjugate to $\sigma(i) = 3i \bmod (p-1)$ on $\{0, 1, \dots, p-2\}$ (a permutation because $\gcd(3, p-1) = 1$), and has the same sign. Let $q = \frac{p-2}{3}$, an integer. Then
$$\sigma(i) = \begin{cases} 3i & 0 \le i \le q, \\ 3i - (p-1) & q < i \le 2q, \\ 3i - 2(p-1) & 2q < i \le p-2. \end{cases}$$
Since $p - 1 \equiv 1 \pmod 3$, the three parts take values $\equiv 0$, $\equiv 2$ and $\equiv 1 \pmod 3$; as $\sigma$ is a bijection, each part takes all numbers in $\{0, \dots, p-2\}$ of its residue class. Within each part $\sigma$ is increasing, and parts with larger indices come later.

**Counting inversions** (pairs $i < j$ with $\sigma(i) > \sigma(j)$).

- $i$ in the first part: $j$ must be in the second or third part with $\sigma(j) < 3i$. These $\sigma(j)$ are the non-multiples of $3$ in $[0, 3i)$, which number $2i$. Total: $\sum_{i=0}^{q} 2i = q(q+1)$.
- $i$ in the second part: $j$ must be in the third part with $\sigma(j) \equiv 1 \pmod 3$ and $\sigma(j) < 3i - (p-1)$. That count is $i - q$, which runs over $1, \dots, q$. Total: $\frac{q(q+1)}{2}$.
- $i$ in the third part: no inversions.

So the number of inversions is $\frac32 q(q+1) = \frac{(p-2)(p+1)}{6}$.

**Parity.** Write $p = 6t + 5$ (as $p$ is odd and $p \equiv 2 \pmod 3$). Then $\frac{(p-2)(p+1)}{6} = (6t+3)(t+1)$, whose parity is that of $t + 1$. And $p \equiv 3 \pmod 4$ exactly when $6t + 2 \equiv 0 \pmod 4$, that is, when $t$ is odd. So $\pi$ is even if and only if $p \equiv 3 \pmod 4$.
--- notes ---
Kedlaya's archive gives two more proofs: one computes the sign as $\prod_{x<y} \frac{\pi(x)-\pi(y)}{x-y} \equiv \prod_{x<y}(x^2+xy+y^2) \pmod p$, and one counts cycles of even length. The statement is a special case of the Duke–Hopkins reciprocity law for finite abelian groups.

- Solutions: https://kskedlaya.org/putnam-archive/2012s.pdf

=== PROBLEM ===
id: putnam-2015-a6
type: math
difficulty: 9
category: competition
title: Intertwined Matrices With Equal Determinants
source: Putnam 2015, Problem A6
url: https://kskedlaya.org/putnam-archive/2015.pdf
tags: linear algebra, determinants, characteristic polynomial
time: 2–3 hr
--- statement ---
Let $n$ be a positive integer. Suppose that $A$, $B$, and $M$ are $n\times n$ matrices with real entries such that $AM = MB$, and such that $A$ and $B$ have the same characteristic polynomial. Prove that $\det(A-MX) = \det(B-XM)$ for every $n\times n$ matrix $X$ with real entries.
--- hint ---
If $M$ were invertible, $A = MBM^{-1}$ and both sides would be easy. Since $M$ need not be invertible, try to use invertibility of other matrices instead.
--- hint ---
Prove the stronger statement $\det(A - tI - MX) = \det(B - tI - XM)$ for all real $t$. This is a polynomial identity in $t$ and the entries of $X$, so you may assume $A - tI$, $B - tI$ and $X$ are invertible.
--- hint ---
With $A_t = A - tI$ and $B_t = B - tI$ you still have $A_t M = M B_t$, so $M = A_t M B_t^{-1}$. Factor $A_t$ out of $A_t - MX$.
--- solution ---
We prove more: for every real $t$, with $A_t = A - tI$ and $B_t = B - tI$,
$$\det(A_t - MX) = \det(B_t - XM).$$
Setting $t = 0$ gives the claim.

**Reduction to the invertible case.** Fix $A, B, M$. Both sides are polynomials in $t$ and the $n^2$ entries of $X$. They need only agree where $\det(A_t)\det(B_t)\det(X) \ne 0$, because that is the complement of the zero set of a nonzero polynomial, hence dense, and two polynomials that agree on a dense set are equal.

**The invertible case.** From $AM = MB$ we get $A_t M = M B_t$, so $M = A_t M B_t^{-1}$. Then
$$\begin{aligned}
\det(A_t - MX) &= \det\big(A_t(I - MB_t^{-1}X)\big) = \det(A_t)\det(I - MB_t^{-1}X) \\
&= \det(A_t)\det\big((X^{-1}B_t - M)B_t^{-1}X\big) \\
&= \det(A_t)\det(B_t)^{-1}\det(X)\det(X^{-1}B_t - M).
\end{aligned}$$
Here we used $I - MB_t^{-1}X = (X^{-1} - MB_t^{-1})X = (X^{-1}B_t - M)B_t^{-1}X$. Since $A$ and $B$ have the same characteristic polynomial, $\det(A_t) = \det(B_t)$, so
$$\det(A_t - MX) = \det(X)\det(X^{-1}B_t - M) = \det(B_t - XM).$$
As a byproduct, $A - MX$ and $B - XM$ have the same characteristic polynomial.
--- notes ---
Another proof (Elkies): choose invertible $U, V$ with $U^{-1}MV = \begin{pmatrix} I & 0 \\ 0 & 0 \end{pmatrix}$. Then $AM = MB$ forces block-triangular shapes for $U^{-1}AU$ and $V^{-1}BV$ with equal top-left blocks, and both determinants factor the same way. A third proof compares $\operatorname{tr}\big((A - MX)^k\big)$ and $\operatorname{tr}\big((B - XM)^k\big)$ term by term.

- Solutions: https://kskedlaya.org/putnam-archive/2015s.pdf

=== PROBLEM ===
id: putnam-2016-b6
type: math
difficulty: 9
category: competition
title: An Alternating Double Series Over $k 2^n + 1$
source: Putnam 2016, Problem B6
url: https://kskedlaya.org/putnam-archive/2016.pdf
tags: analysis, series, binary expansions
time: 2–3 hr
answer: $1$
accept: 1
--- statement ---
Evaluate
$$\sum_{k=1}^\infty \frac{(-1)^{k-1}}{k} \sum_{n=0}^\infty \frac{1}{k2^n + 1}.$$
--- hint ---
First check that the double sum converges absolutely, so you may regroup its terms freely.
--- hint ---
Group the terms by the value $m = k2^n + 1$. Which pairs $(k, n)$ give the same $m$?
--- hint ---
If $m - 1 = 2^e j$ with $j$ odd, the pairs are $k = 2^i j$, $n = e - i$ for $0 \le i \le e$. Only $k = j$ is odd. Sum $\frac{(-1)^{k-1}}{k}$ over these $k$.
--- solution ---
The sum equals $1$.

**Absolute convergence.** $\sum_{k \ge 1}\sum_{n \ge 0} \frac{1}{k(k2^n+1)} \le \sum_{k}\sum_{n} \frac{1}{k^2 2^n} = 2\sum_k \frac{1}{k^2} < \infty$, so the terms $\frac{(-1)^{k-1}}{k(k2^n+1)}$ can be summed in any order.

**Regrouping.** Group by $m = k2^n + 1 \ge 2$. Write $m - 1 = 2^e j$ with $j$ odd; the pairs with $k2^n = m-1$ are $k = 2^i j$, $n = e - i$ for $i = 0, \dots, e$. For $i = 0$, $k$ is odd and the sign is $+$; for $i \ge 1$, $k$ is even and the sign is $-$. So
$$\sum_{k2^n = m-1} \frac{(-1)^{k-1}}{k} = \frac{1}{j} - \sum_{i=1}^{e} \frac{1}{2^i j} = \frac{1}{j}\cdot\frac{1}{2^e} = \frac{1}{m-1}.$$
Therefore
$$S = \sum_{m=2}^\infty \frac{1}{m}\cdot\frac{1}{m-1} = \sum_{m=2}^\infty \left(\frac{1}{m-1} - \frac{1}{m}\right) = 1.$$
--- notes ---
A slick alternative: since $\frac{1}{1+t} = \int_0^1 x^t\,dx$, the sum is $\int_0^1 \sum_{n \ge 0} \log(1 + x^{2^n})\,dx = -\int_0^1 \log(1-x)\,dx = 1$, using $\prod_{n \ge 0}(1 + x^{2^n}) = \frac{1}{1-x}$ (uniqueness of binary expansions).

- Solutions (four of them): https://kskedlaya.org/putnam-archive/2016s.pdf

=== PROBLEM ===
id: putnam-2018-b6
type: math
difficulty: 9
category: competition
title: Bounding Sequences With Parts From $\{1,2,3,4,5,6,10\}$
source: Putnam 2018, Problem B6
url: https://kskedlaya.org/putnam-archive/2018.pdf
tags: combinatorics, generating functions, counting
time: 2 hr
--- statement ---
Let $S$ be the set of sequences of length $2018$ whose terms are in the set $\{1,2,3,4,5,6,10\}$ and sum to $3860$. Prove that the cardinality of $S$ is at most
$$2^{3860} \cdot \left( \frac{2018}{2048} \right)^{2018}.$$
--- hint ---
Express $|S|$ as a coefficient of a power of a polynomial.
--- hint ---
$|S|$ is the coefficient of $x^{3860}$ in $f(x)^{2018}$, where $f(x) = x + x^2 + \dots + x^6 + x^{10}$. A polynomial with nonnegative coefficients bounds each of its coefficients when evaluated at a positive number.
--- hint ---
Evaluate at $x = \tfrac12$ and compute $f(\tfrac12)$.
--- solution ---
Let $f(x) = x + x^2 + x^3 + x^4 + x^5 + x^6 + x^{10}$. Expanding $f(x)^{2018}$, each choice of one term from each factor is a sequence of length $2018$ with terms in $\{1,2,3,4,5,6,10\}$, and contributes $x^{\text{sum}}$. So $|S|$ is the coefficient of $x^{3860}$ in $f(x)^{2018}$.

All coefficients of $f(x)^{2018}$ are nonnegative, so for every $x > 0$,
$$|S|\, x^{3860} \le f(x)^{2018}.$$
Take $x = \tfrac12$:
$$f\!\left(\tfrac12\right) = \frac12 + \frac14 + \frac18 + \frac1{16} + \frac1{32} + \frac1{64} + \frac1{1024} = \frac{512+256+128+64+32+16+1}{1024} = \frac{1009}{1024} = \frac{2018}{2048}.$$
Hence
$$|S| \le 2^{3860}\left(\frac{2018}{2048}\right)^{2018}.$$
--- notes ---
The bound $x^{-n} f(x)^k$ is minimized over $x > 0$ when $\frac{x f'(x)}{f(x)} = \frac{n}{k}$, and $n = 3860$, $k = 2018$ were chosen so that the optimum is exactly $x = \tfrac12$ (this is the saddle-point or Chernoff bound). The true value of $|S|$ is about $137$ times smaller than the bound. An equivalent proof is a double induction on $a(k, n) < 2^n (2018/2048)^k$ using $a(k,n) = \sum_{d} a(k-1, n-d)$.

- Solutions: https://kskedlaya.org/putnam-archive/2018s.pdf

=== PROBLEM ===
id: putnam-2020-b6
type: math
difficulty: 9
category: competition
title: Signs of $\lfloor k(\sqrt2 - 1) \rfloor$ Never Go Negative
source: Putnam 2020, Problem B6
url: https://kskedlaya.org/putnam-archive/2020.pdf
tags: number theory, beatty sequences, self-similarity, induction
time: 3–4 hr
--- statement ---
Let $n$ be a positive integer. Prove that
$$\sum_{k=1}^n (-1)^{\lfloor k(\sqrt{2}-1) \rfloor} \geq 0.$$
(As usual, $\lfloor x \rfloor$ denotes the greatest integer less than or equal to $x$.)
--- hint ---
Include $k = 0$ and prove $\sum_{k=0}^n (-1)^{\lfloor k(\sqrt2 - 1)\rfloor} \ge 1$. The signs come in runs of equal values; find the length of each run.
--- hint ---
The $i$-th run consists of the $k$ with $i(\sqrt2+1) \le k < (i+1)(\sqrt2+1)$. Show its length is $3$ if $i = \lfloor j(\sqrt2+1) \rfloor$ for some $j \ge 0$, and $2$ otherwise.
--- hint ---
The partial sum at the end of the $m$-th run, for $m$ odd, is $\sum_{i \le m} (-1)^i(c_i - 2)$, where $c_i$ is the run length. This is again a partial sum of the original sequence, with a much shorter range. Use strong induction.
--- solution ---
Let $\alpha = \sqrt2 - 1$, $\beta = \sqrt2 + 1 = 1/\alpha = 2 + \alpha$, $a_k = \lfloor k\alpha \rfloor$ and $S(n) = \sum_{k=0}^{n} (-1)^{a_k}$. Since $a_0 = 0$, it suffices to show $S(n) \ge 1$ for all $n \ge 0$.

**Runs.** For $i \ge 0$ let $R_i = \{k \ge 0 : a_k = i\} = \{k : i\beta \le k < (i+1)\beta\}$, of size $c_i$. The runs $R_0, R_1, \dots$ are consecutive blocks of integers, and on $R_i$ the sign is $(-1)^i$. Since $(i+1)\beta$ is irrational,
$$c_0 + \dots + c_i = \#\{k \ge 0 : k < (i+1)\beta\} = \lfloor (i+1)\beta \rfloor + 1 = 2i + 3 + \lfloor (i+1)\alpha \rfloor.$$
So $c_0 = 3$ and, for $i \ge 1$, $c_i = 2 + \lfloor (i+1)\alpha \rfloor - \lfloor i\alpha \rfloor \in \{2, 3\}$. Moreover $c_i = 3$ exactly when some integer $j$ satisfies $i\alpha < j < (i+1)\alpha$, i.e. $i < j\beta < i+1$, i.e. $i = \lfloor j\beta \rfloor$. Including $i = 0 = \lfloor 0 \cdot \beta \rfloor$:
$$c_i - 2 = \begin{cases} 1 & \text{if } i = \lfloor j\beta \rfloor \text{ for some } j \ge 0, \\ 0 & \text{otherwise.} \end{cases}$$

**Self-similarity.** Let $T_m = \sum_{i=0}^m (-1)^i c_i$, the value of $S$ at the end of run $R_m$. For $m$ odd, $\sum_{i=0}^m (-1)^i = 0$, so
$$T_m = \sum_{i=0}^m (-1)^i (c_i - 2) = \sum_{j \ge 0,\ \lfloor j\beta \rfloor \le m} (-1)^{\lfloor j\beta \rfloor}.$$
Now $\lfloor j\beta \rfloor = 2j + a_j \equiv a_j \pmod 2$, and $\lfloor j\beta \rfloor \le m \iff j < (m+1)\alpha$. Hence $T_m = S(J)$, where $J$ is the largest integer below $(m+1)\alpha$; note $0 \le J < \frac{m+1}{2}$.

**Strong induction on $n$.** $S(0) = 1$. Let $n \ge 1$ lie in run $R_m$.

- If $m = 0$, then $S(n) = n + 1 \ge 1$.
- If $m$ is odd, $S$ decreases along $R_m$, so $S(n) \ge T_m = S(J)$. Since $n \ge c_0 + \dots + c_{m-1} \ge 2m + 1 > J$, induction gives $S(J) \ge 1$.
- If $m \ge 2$ is even, $S$ increases along $R_m$, so $S(n) > T_{m-1} = S(J')$ with $J' < \frac m2 < n$, and $S(J') \ge 1$ by induction.

So $S(n) \ge 1$ for all $n$, which is the claim.
--- notes ---
The same proof works with $\sqrt2 - 1$ replaced by $\sqrt{d^2+1} - d$ for any positive integer $d$. Kedlaya's archive also gives a second proof via the continued fraction convergents $q_{j-1}/q_j$ of $\sqrt2 - 1$ (Pell numbers), and notes that the run lengths $3, 2, 3, 2, 3, 2, 2, 3, \dots$ confirm a conjectured equality of the OEIS sequences A097509 and A276862.

- Solutions: https://kskedlaya.org/putnam-archive/2020s.pdf

=== PROBLEM ===
id: putnam-2025-b6
type: math
difficulty: 9
category: competition
title: How Fast Can $g(n+1) - g(n)$ Outrun $g(g(n))$
source: Putnam 2025, Problem B6
url: https://kskedlaya.org/putnam-archive/2025.pdf
tags: analysis, functional inequalities, growth rates, bootstrapping
time: 3–4 hr
answer: $r = \frac{1}{4}$
accept: 1/4 | 0.25 | r=1/4
--- statement ---
Let $\mathbb{N} = \{1,2,3,\dots\}$. Find the largest real constant $r$ such that there exists a function $g\colon \mathbb{N} \to \mathbb{N}$ such that
$$g(n+1)-g(n) \geq (g(g(n)))^r$$
for all $n \in \mathbb{N}$.
--- hint ---
Try power functions $g(n) = n^d$. Which exponents $r$ do they allow, and which $d$ is best?
--- hint ---
For larger $r$, bootstrap a growth bound: if $g(n) \ge c\,n^s$ for all large $n$, then summing the differences gives $g(n) \ge c'\,n^{rs^2+1}$ for all large $n$. When does the iteration $s \mapsto rs^2 + 1$ go to infinity?
--- hint ---
Once $g$ grows faster than every polynomial, use the inequality at $n-1$ to compare $g(n^4)$ with $g(n)^4$, and iterate along $n, n^4, n^{16}, \dots$ to contradict that growth.
--- solution ---
The answer is $r = \tfrac14$.

**$r = \tfrac14$ is possible.** Take $g(n) = n^2$. Then $g(n+1) - g(n) = 2n + 1 \ge n = (n^4)^{1/4} = g(g(n))^{1/4}$.

**$r > \tfrac14$ is impossible.** Suppose $g$ works for some $r > \tfrac14$. Then $g(n+1) - g(n) \ge 1$, so $g$ is strictly increasing and $g(n) \ge n$.

*Step 1: $g$ beats every polynomial.* We show that for every $s \ge 1$ there are $c > 0$ and $N$ with $g(n) \ge c\,n^s$ for $n \ge N$. This holds for $s = 1$. Suppose it holds for $s$ with constants $c, N$. For $m$ large enough that $\lceil c m^s \rceil \ge N$, monotonicity gives
$$g(g(m)) \ge g(\lceil c m^s \rceil) \ge c \lceil c m^s \rceil^s \ge c^{1+s} m^{s^2},$$
so $g(m+1) - g(m) \ge c' m^{t}$ with $c' = c^{r(1+s)}$ and $t = rs^2$, for all $m \ge N'$. For $n \ge 2N'$, summing over the $\lfloor n/2 \rfloor \ge n/3$ integers $m$ with $n/2 \le m < n$ gives
$$g(n) \ge g(n) - g(\lceil n/2 \rceil) \ge \frac{n}{3}\cdot c' \left(\frac n2\right)^{t} = c'' n^{rs^2 + 1}.$$
So the claim holds for $rs^2 + 1$. Because $rs^2 + 1 - s \ge 1 - \frac{1}{4r} > 0$ for all $s$, the sequence $s_0 = 1$, $s_{j+1} = rs_j^2 + 1$ increases by at least a fixed amount each step, so it is unbounded, and the claim holds for every $s$.

*Step 2: $g(n^4) < g(n)^4$ for large $n$.* By Step 1 with $s = 5$, for all large $n$ we have $g(n-1) \ge n^4$. Then
$$g(n) > g(n) - g(n-1) \ge g(g(n-1))^r \ge g(n^4)^r,$$
so $g(n^4) < g(n)^{1/r} < g(n)^4$, using $\tfrac1r < 4$ and $g(n) \ge 2$. Say this holds for $n \ge N_1$.

*Step 3: contradiction.* Fix $n \ge N_1$ and choose $M$ with $g(n) < n^M$. Put $x_j = n^{4^j}$. Then $x_j \ge N_1$ and $g(x_{j+1}) = g(x_j^4) < g(x_j)^4$, so by induction $g(x_j) < x_j^M$ for all $j$. But Step 1 with $s = M + 1$ gives $g(x_j) \ge c\,x_j^{M+1} > x_j^M$ for large $j$. This contradiction shows no $g$ exists for $r > \tfrac14$.
--- notes ---
The power-function test explains the answer: $g(n) = n^d$ needs roughly $d - 1 \ge r d^2$, and $\max_d \frac{d-1}{d^2} = \frac14$ at $d = 2$. The proof shows the same threshold for general $g$: for $r > \tfrac14$ the exponent map $s \mapsto rs^2 + 1$ has no fixed point.

- Solutions: https://kskedlaya.org/putnam-archive/2025s.pdf
