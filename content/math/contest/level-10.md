# Competition math, level 10

The hardest olympiad problems (IMO P3/P6 with very low average scores), the hardest Putnam A6/B6 problems, and Miklós Schweitzer problems. Each takes a strong solver five hours or more.

=== PROBLEM ===
id: imo-2007-p3
type: math
difficulty: 10
category: competition
title: Two Rooms With Equal Largest Cliques
source: IMO 2007, Problem 3
url: https://artofproblemsolving.com/wiki/index.php/2007_IMO_Problems/Problem_3
tags: combinatorics, graph theory, cliques, algorithms
time: 5–8 hr
--- statement ---
In a mathematical competition some competitors are friends. Friendship is always mutual. Call a group of competitors a *clique* if each two of them are friends. (In particular, any group of fewer than two competitors is a clique.) The number of members of a clique is called its *size*.

Given that, in this competition, the largest size of a clique is even, prove that the competitors can be arranged in two rooms such that the largest size of a clique contained in one room is the same as the largest size of a clique contained in the other room.
--- hint ---
Start from an extreme arrangement: a clique $M$ of the largest size $2m$ alone in room $A$, everyone else in room $B$. Then move people one at a time and watch $c(A)$ and $c(B)$, the largest clique sizes in the two rooms.
--- hint ---
Moving one member of $M$ from $A$ to $B$ lowers $c(A)$ by exactly $1$ and raises $c(B)$ by at most $1$. Stop as soon as $c(A) \le c(B)$. Show that then $c(A) = |A| = k \ge m$, and that the only bad case left is $c(B) = k+1$.
--- hint ---
In the bad case, either some $x \in B \cap M$ lies outside some $(k+1)$-clique of room $B$ (send $x$ back), or every $(k+1)$-clique of room $B$ contains all of $B \cap M$. In the second case, repeatedly move a non-member of $M$ out of a $(k+1)$-clique of room $B$ into room $A$. Everyone who ends up in room $A$ is a friend of every member of $B \cap M$.
--- solution ---
Write $c(X)$ for the largest size of a clique inside a set $X$ of competitors, and let $A$, $B$ denote the current contents of the two rooms.

**Step 1.** Let $M$ be a clique of the largest size $2m$. Put $M$ in room $A$ and everyone else in room $B$. Then $c(A) = 2m \ge c(B)$.

**Step 2.** While $c(A) > c(B)$, move one person from room $A$ to room $B$. Room $A$ always consists of members of $M$ only, so $A$ is a clique and $c(A) = |A|$; each move lowers $c(A)$ by exactly $1$ and raises $c(B)$ by at most $1$. When the loop stops we therefore have $c(A) \le c(B) \le c(A) + 1$. Put $k = c(A) = |A \cap M|$. We have $k \ge m$: otherwise room $B$ contains at least $m+1$ members of $M$, so $c(B) - c(A) \ge (m+1) - (m-1) = 2$, and the loop would have stopped earlier. Consequently $|B \cap M| = 2m - k \le m \le k$.

If $c(B) = k$ we are done. Otherwise $c(B) = k+1$.

**Step 3.** Suppose some $x \in B \cap M$ and some clique $C \subseteq B$ with $|C| = k+1$ satisfy $x \notin C$. Move $x$ to room $A$. Now $A$ consists of $k+1$ members of $M$, so $c(A) = k+1$; room $B$ still contains $C$, and removing a person cannot increase $c(B)$, so $c(B) = k+1$. Done.

**Step 4.** Otherwise every clique of size $k+1$ in room $B$ contains $B \cap M$. While $c(B) = k+1$, choose a clique $C \subseteq B$ with $|C| = k+1$ and move one member of $C \setminus M$ to room $A$. Such a member exists because $|C| = k+1 > m \ge |B \cap M|$. These moves never change $B \cap M$, and every $(k+1)$-clique of the current room $B$ is also one of the room $B$ at the start of Step 4, so it still contains $B \cap M$. Each move lowers $c(B)$ by at most $1$, so the loop ends with $c(B) = k$.

It remains to show $c(A) = k$ at the end. Room $A$ contains the clique $A \cap M$ of size $k$, so $c(A) \ge k$. Let $Q \subseteq A$ be any clique. Every member of $Q$ is a friend of every member of $B \cap M$: members of $M$ because $M$ is a clique, and people moved in Step 4 because each of them belonged to a clique containing $B \cap M$. Hence $Q \cup (B \cap M)$ is a clique, and since $Q \cap M \subseteq A$ is disjoint from $B \cap M$,
$$
2m \ge |Q| + |B \cap M| = |Q| + 2m - k,
$$
so $|Q| \le k$. Thus $c(A) = c(B) = k$.
--- notes ---
Official solution: IMO 2007 Shortlist, problem C6, https://www.imo-official.org/assets/documents/problems/2007/IMO2007SL.pdf. Evan Chen's notes: https://web.evanchen.cc/exams/IMO-2007-notes.pdf. AoPS thread: https://aops.com/community/p893746.

The parity assumption is necessary: a triangle has largest clique size $3$, and any split of it into two rooms gives largest sizes $2$ and $1$ (or $3$ and $0$).

=== PROBLEM ===
id: imo-2009-p6
type: math
difficulty: 10
category: competition
title: The Grasshopper and the Mines
source: IMO 2009, Problem 6
url: https://artofproblemsolving.com/wiki/index.php/2009_IMO_Problems/Problem_6
tags: combinatorics, induction, ordering
time: 5–8 hr
--- statement ---
Let $a_1, a_2, \ldots, a_n$ be distinct positive integers and let $M$ be a set of $n-1$ positive integers not containing $s = a_1 + a_2 + \cdots + a_n$. A grasshopper is to jump along the real axis, starting at the point $0$ and making $n$ jumps to the right with lengths $a_1, a_2, \ldots, a_n$ in some order. Prove that the order can be chosen in such a way that the grasshopper never lands on any point in $M$.
--- hint ---
Induction does work, but only with the right case split. Prove the statement for sets $M$ with *at most* $n-1$ elements, order the lengths $a_1 < a_2 < \cdots < a_n$, and look at $x = s - a_n$, the point from which the longest jump would finish the trip.
--- hint ---
Split according to whether $x \in M$ and whether some element of $M$ is larger than $x$. If every element of $M$ is at most $x$, apply induction while ignoring the largest element $\mu$ of $M$; if the resulting route lands on $\mu$, repair it by swapping the jump that lands there with the long jump $a_n$.
--- hint ---
In the remaining case ($x \in M$ and some element of $M$ exceeds $x$), find an index $i < n$ such that neither $s - a_i$ nor $s - a_i - a_n$ is in $M$, by counting: each element of $M$ can rule out at most one index through each of these two families of numbers. Then reach $s - a_i - a_n$ by induction and finish with $a_n$ and $a_i$.
--- solution ---
Call the elements of $M$ *mines*. We prove by induction on $n$ the statement

> $P(n)$: if $a_1, \ldots, a_n$ are distinct positive integers with sum $s$ and $M$ is a set of at most $n-1$ positive integers with $s \notin M$, then some order of the jumps avoids $M$.

Mines larger than $s$ play no role. $P(1)$ is trivial since $M = \varnothing$. Let $n \ge 2$, assume $P(1), \ldots, P(n-1)$, order $a_1 < \cdots < a_n$ and put $x = s - a_n = a_1 + \cdots + a_{n-1} \ge 1$.

**Case 1: $x \notin M$ and some mine is larger than $x$.** Then at most $n-2$ mines lie in $(0, x)$. By $P(n-1)$, the jumps $a_1, \ldots, a_{n-1}$ can be ordered to reach $x$ without landing on a mine; then jump $a_n$ to $s \notin M$.

**Case 2: every mine is at most $x$.** If $M = \varnothing$ any order works. Otherwise let $\mu$ be the largest mine. Then $x \notin M \setminus \{\mu\}$ (if $x \in M$ then $x = \mu$). Apply $P(n-1)$ to $a_1, \ldots, a_{n-1}$ and the at most $n-2$ mines $M \setminus \{\mu\}$: we get an order reaching $x$, with landing points $p_1 < p_2 < \cdots < p_{n-1} = x$, avoiding all mines except possibly $\mu$. If no $p_i$ equals $\mu$, finish with $a_n$. Otherwise $p_j = \mu$, where the $j$-th jump has length $a_t$. Replace the $j$-th jump by $a_n$ and make the jump $a_t$ last. The landing points become $p_1, \ldots, p_{j-1}$ (all less than $\mu$ and not mines), then $p_i + (a_n - a_t)$ for $j \le i \le n-1$ (all greater than $p_j = \mu$, the largest mine), and finally $s \notin M$.

**Case 3: $x \in M$ and some mine is larger than $x$.** Then at most $n-3$ mines lie in $(0, x)$, and at most $n-2$ mines lie in $(0, s) \setminus \{x\}$. Consider the numbers $s - a_i$ for $1 \le i \le n-1$, which are distinct and lie in $(x, s)$, and the numbers $x - a_i$ for $1 \le i \le n-1$, which are distinct and lie in $[0, x)$. Each mine in $(x, s)$ equals at most one $s - a_i$, and each mine in $(0, x)$ equals at most one $x - a_i$, so at most $n-2$ indices $i$ have $s - a_i \in M$ or $x - a_i \in M$. Choose an index $i \le n-1$ with $s - a_i \notin M$ and $y = x - a_i \notin M$.

If $n = 2$, then $y = 0$: jump $a_2$ (landing on $s - a_1 \notin M$), then $a_1$. If $n \ge 3$, the $n-2$ lengths $a_j$ with $j \ne i, n$ have sum $y \ge 1$, $y \notin M$, and $M \cap (0, y) \subseteq M \cap (0, x)$ has at most $n-3$ elements. By $P(n-2)$ the grasshopper reaches $y$ safely; then it jumps $a_n$ to $y + a_n = s - a_i \notin M$ and finally $a_i$ to $s$.

The three cases cover all possibilities, which completes the induction.
--- notes ---
Official solutions: IMO 2009 Shortlist, problem C7, https://www.imo-official.org/assets/documents/problems/2009/IMO2009SL.pdf (the official proof is a different, longer induction). The proof above follows Evan Chen's notes: https://web.evanchen.cc/exams/IMO-2009-notes.pdf. AoPS thread: https://aops.com/community/p1562840.

The bound $|M| = n-1$ is sharp: with lengths $1, 2, \ldots, n$ and $M = \{1, 2, \ldots, n\}$ the first jump always lands in $M$.

=== PROBLEM ===
id: imo-2012-p3
type: math
difficulty: 10
category: competition
title: The Liar's Guessing Game
source: IMO 2012, Problem 3
url: https://artofproblemsolving.com/wiki/index.php/2012_IMO_Problems/Problem_3
tags: combinatorics, games, potential function, binary representation
time: 5–8 hr
--- statement ---
The *liar's guessing game* is a game played between two players $A$ and $B$. The rules of the game depend on two positive integers $k$ and $n$ which are known to both players.

At the start of the game $A$ chooses integers $x$ and $N$ with $1 \le x \le N$. Player $A$ keeps $x$ secret, and truthfully tells $N$ to player $B$. Player $B$ now tries to obtain information about $x$ by asking player $A$ questions as follows: each question consists of $B$ specifying an arbitrary set $S$ of positive integers (possibly one specified in some previous question), and asking $A$ whether $x$ belongs to $S$. Player $B$ may ask as many such questions as he wishes. After each question, player $A$ must immediately answer it with *yes* or *no*, but is allowed to lie as many times as she wants; the only restriction is that, among any $k+1$ consecutive answers, at least one answer must be truthful.

After $B$ has asked as many questions as he wants, he must specify a set $X$ of at most $n$ positive integers. If $x$ belongs to $X$, then $B$ wins; otherwise, he loses. Prove that:

1. If $n \ge 2^k$, then $B$ can guarantee a win.
2. For all sufficiently large $k$, there exists an integer $n \ge 1.99^k$ such that $B$ cannot guarantee a win.
--- hint ---
Say an answer is *inconsistent* with a number $i$ if it would be a lie were $x = i$. No number can be inconsistent with $k+1$ consecutive answers if it is the true $x$. For part 1, it suffices to show: whenever $B$ knows that $x$ lies in a set $T$ with $|T| \ge 2^k + 1$, he can find an element of $T$ that is certainly not $x$.
--- hint ---
Part 1: set aside one element $z \in T$ and label $2^k$ other elements of $T$ by the binary strings of length $k$. Ask "is $x = z$?" until the first *yes* (if $k+1$ answers *no* come first, then $x \ne z$). Then ask, for each digit position, whether the label of $x$ has a $0$ there.
--- hint ---
Part 2: take $N = n+1$ and let $m_i$ be the number of most recent consecutive answers inconsistent with $i$. Let $A$ always give the answer that minimizes $\phi = \sum_{i=1}^{n+1} \lambda^{m_i}$, where $1 < \lambda < 2$. The two possible new values of $\phi$ add up to $\lambda \phi + n + 1$.
--- solution ---
An answer to "is $x \in S$?" is *inconsistent* with $i$ if it is *yes* and $i \notin S$, or *no* and $i \in S$. An answer inconsistent with the true $x$ is a lie, so $x$ is never inconsistent with $k+1$ consecutive answers.

**Part 1.** Suppose $B$ knows $x \in T$ with $|T| \ge 2^k + 1$ (initially $T = \{1, \ldots, N\}$). We show $B$ can find $y \in T$ with $y \ne x$; removing $y$ and repeating, he reduces $T$ to at most $2^k \le n$ elements and names $X = T$.

Choose distinct $z, w_s \in T$, where $s$ runs over the $2^k$ binary strings of length $k$. $B$ asks "is $x \in \{z\}$?" repeatedly. If $A$ answers *no* $k+1$ times in a row, one of these answers is true, so $x \ne z$ and we take $y = z$. Otherwise $B$ stops at the first *yes*. Then for $j = 1, \ldots, k$ he asks whether $x \in S_j = \{w_s : \text{the } j\text{-th digit of } s \text{ is } 0\}$. Let $s^*$ be the string whose $j$-th digit is $1$ if the $j$-th answer was *yes* and $0$ if it was *no*. Each of these $k$ answers is inconsistent with $y = w_{s^*}$, and so is the preceding *yes* to "is $x \in \{z\}$?" because $w_{s^*} \ne z$. These are $k+1$ consecutive answers, so $y \ne x$.

**Part 2.** Fix $1 < \lambda < 2$ and let $n = \lfloor (2-\lambda)\lambda^{k+1} \rfloor - 1$, so $n + 1 \le (2 - \lambda)\lambda^{k+1}$. Taking $\lambda = 1.995$, we have $n \ge 0.005 \cdot 1.995^{k+1} - 2 \ge 1.99^k$ for all large $k$, since $(1.995/1.99)^k \to \infty$.

Strategy for $A$: choose $N = n+1$ and any $x \le N$. At each moment let $m_i$ ($1 \le i \le n+1$) be the number of most recent consecutive answers inconsistent with $i$, and $\phi = \sum_{i=1}^{n+1} \lambda^{m_i}$. To each question, $A$ gives the answer that makes the new $\phi$ smaller.

*Claim: $\phi < \lambda^{k+1}$ at all times.* Initially $\phi = n+1 \le (2-\lambda)\lambda^{k+1} < \lambda^{k+1}$. If the question is "is $x \in S$?", the answer *yes* gives $\phi_1 = \sum_{i \in S} 1 + \sum_{i \notin S} \lambda^{m_i + 1}$ and the answer *no* gives $\phi_2 = \sum_{i \in S} \lambda^{m_i+1} + \sum_{i \notin S} 1$. Hence
$$
\min(\phi_1, \phi_2) \le \frac{\phi_1 + \phi_2}{2} = \frac{\lambda \phi + n + 1}{2} < \frac{\lambda^{k+2} + (2 - \lambda)\lambda^{k+1}}{2} = \lambda^{k+1}.
$$

Since every term $\lambda^{m_i} \le \phi < \lambda^{k+1}$, every $m_i \le k$: no number $i \le n+1$, in particular not $x$, is ever inconsistent with $k+1$ consecutive answers. So this strategy obeys the rules whichever $x$ was chosen, and the answers do not depend on $x$. Against any strategy of $B$ the game therefore runs identically for all $x \in \{1, \ldots, n+1\}$, and the final set $X$ (at most $n$ elements) misses some $i \le n+1$. Had $A$ chosen $x = i$, she would have played legally and won. So $B$ cannot guarantee a win.
--- notes ---
Official solution: IMO 2012 Shortlist, problem C6, https://www.imo-official.org/assets/documents/problems/2012/IMO2012SL.pdf. Evan Chen's notes: https://web.evanchen.cc/exams/IMO-2012-notes.pdf. AoPS thread: https://aops.com/community/p2736406.

The official comment reports that the least $n$ for which $B$ can guarantee a win is $2, 3, 4, 7, 11, 17$ for $k = 1, \ldots, 6$ (computer search). Exponential weights of this kind (potential functions) are a standard tool for Rényi–Ulam guessing games with lies.

=== PROBLEM ===
id: putnam-2014-a6
type: math
difficulty: 10
category: competition
title: Zeros on the Diagonal of Matrix Products
source: Putnam 2014, A6
url: https://kskedlaya.org/putnam-archive/2014.pdf
tags: linear algebra, multilinear algebra, tensor products, extremal problems
time: 5 hr
answer: $k = n^n$
accept: n^n
--- statement ---
Let $n$ be a positive integer. What is the largest $k$ for which there exist $n \times n$ matrices $M_1, \dots, M_k$ and $N_1, \dots, N_k$ with real entries such that for all $i$ and $j$, the matrix product $M_i N_j$ has a zero entry somewhere on its diagonal if and only if $i \neq j$?
--- hint ---
For constructions, try matrices whose rows are standard basis vectors. Count how many such families you get.
--- hint ---
The condition says that the product of the diagonal entries of $M_i N_j$ is nonzero exactly when $i = j$. Write that product as $\prod_{r=1}^n (\text{row } r \text{ of } M_i) \cdot (\text{column } r \text{ of } N_j)$.
--- hint ---
For fixed $i$, the function $(v_1, \ldots, v_n) \mapsto \prod_{r} (\text{row } r \text{ of } M_i) \cdot v_r$ is multilinear in $n$ vectors $v_r \in \R^n$. Show that these $k$ functions are linearly independent and compare with the dimension of the space of all such multilinear functions.
--- solution ---
The answer is $k = n^n$.

**Construction.** Let $e_1, \ldots, e_n$ be the standard basis of $\R^n$. For each tuple $I = (i_1, \ldots, i_n) \in \{1, \ldots, n\}^n$ let $M_I$ be the matrix with rows $e_{i_1}, \ldots, e_{i_n}$ and $N_I = M_I^{T}$, whose columns are $e_{i_1}, \ldots, e_{i_n}$. The $r$-th diagonal entry of $M_I N_J$ is $e_{i_r} \cdot e_{j_r}$, which is $1$ if $i_r = j_r$ and $0$ otherwise. So $M_I N_J$ has a zero on its diagonal if and only if $I \ne J$. This gives $n^n$ pairs.

**Upper bound.** Suppose $M_1, \ldots, M_k$, $N_1, \ldots, N_k$ work. Let $\mathcal{F}$ be the vector space of multilinear functions $F : (\R^n)^n \to \R$, that is, functions of $n$ vectors that are linear in each vector separately. Such an $F$ is determined by its values $F(e_{t_1}, \ldots, e_{t_n})$ for $(t_1, \ldots, t_n) \in \{1, \ldots, n\}^n$, and these values can be arbitrary, so $\dim \mathcal{F} = n^n$.

Let $\rho_{i,r}$ be row $r$ of $M_i$ and $\gamma_{j,r}$ column $r$ of $N_j$. Define
$$
F_i(v_1, \ldots, v_n) = \prod_{r=1}^n \rho_{i,r} \cdot v_r ,
$$
which lies in $\mathcal{F}$. Then $F_i(\gamma_{j,1}, \ldots, \gamma_{j,n}) = \prod_r (M_i N_j)_{rr}$, which is nonzero if and only if $i = j$. If $\sum_i c_i F_i = 0$, evaluating at $(\gamma_{j,1}, \ldots, \gamma_{j,n})$ gives $c_j F_j(\gamma_{j,1}, \ldots, \gamma_{j,n}) = 0$, so $c_j = 0$ for every $j$. Hence $F_1, \ldots, F_k$ are linearly independent in $\mathcal{F}$ and $k \le n^n$.
--- notes ---
Kedlaya's solutions: https://kskedlaya.org/putnam-archive/2014s.pdf. In tensor language, $F_i$ is the tensor product of the rows of $M_i$, an element of $(\R^n)^{\otimes n}$, and the product of the diagonal entries of $M_i N_j$ is its inner product with the tensor product of the columns of $N_j$. The same argument gives the bound $n^m$ when the $M_i$ are $m \times n$ and the $N_j$ are $n \times m$.

=== PROBLEM ===
id: imo-2017-p3
type: math
difficulty: 10
category: competition
title: The Hunter and the Invisible Rabbit
source: IMO 2017, Problem 3
url: https://artofproblemsolving.com/wiki/index.php/2017_IMO_Problems/Problem_3
tags: combinatorics, games, geometry, adversary argument
time: 6–10 hr
answer: No
accept: no
--- statement ---
A hunter and an invisible rabbit play a game in the Euclidean plane. The rabbit's starting point, $A_0$, and the hunter's starting point, $B_0$, are the same. After $n-1$ rounds of the game, the rabbit is at point $A_{n-1}$ and the hunter is at point $B_{n-1}$. In the $n$th round of the game, three things occur in order.

(i) The rabbit moves invisibly to a point $A_n$ such that the distance between $A_{n-1}$ and $A_n$ is exactly $1$.

(ii) A tracking device reports a point $P_n$ to the hunter. The only guarantee provided by the tracking device to the hunter is that the distance between $P_n$ and $A_n$ is at most $1$.

(iii) The hunter moves visibly to a point $B_n$ such that the distance between $B_{n-1}$ and $B_n$ is exactly $1$.

Is it always possible, no matter how the rabbit moves, and no matter what points are reported by the tracking device, for the hunter to choose her moves so that after $10^9$ rounds she can ensure that the distance between her and the rabbit is at most $100$?
--- hint ---
Keeping track of everything the hunter could deduce is hopeless. Instead, be generous to the hunter: suppose that every so often she is told the rabbit's exact position. Can the rabbit still gain a fixed amount of squared distance in each stretch of rounds between such revelations?
--- hint ---
Let the rabbit be at $A$ and the hunter at $B$ with $AB = d$, and let $\ell$ be the line $AB$. Let the rabbit walk $n$ unit steps in a straight line to one of two points $X$, $Y$ symmetric about $\ell$, with $AX = AY = n$ and $XY = 2$. Which reports make the two walks indistinguishable to the hunter?
--- hint ---
Report the projection of the rabbit onto $\ell$; it is within distance $1$ of both walks. The hunter ends at some $H$ with $BH \le n$, and $\max(HX, HY)^2 \ge 1 + (d - 1/n)^2$, which is at least $d^2 + \tfrac12$ when $n \ge 4d$.
--- solution ---
**No.** Fix any strategy of the hunter: her move in each round is a function of the reports received so far. We construct moves of the rabbit and legal reports such that the final distance exceeds $100$. Telling the hunter more can only help her, so we may assume that at the start of each phase below she knows the rabbit's exact position.

**Lemma.** Suppose the rabbit is at $A$ and the hunter at $B$ with $AB = d \ge 1$, and let $n \ge 4d$ be an integer. Then the rabbit can make $n$ moves, with legal reports, such that whatever the hunter does in these $n$ rounds, the distance at the end is at least $\sqrt{d^2 + \tfrac12}$.

*Proof.* Use coordinates with $A = (0, 0)$ and $B = (-d, 0)$, and let $\ell$ be the $x$-axis. Put $X = (\sqrt{n^2 - 1}, 1)$ and $Y = (\sqrt{n^2-1}, -1)$, so $AX = AY = n$. The rabbit walks along segment $AX$ or segment $AY$ in $n$ unit steps; after $i$ steps it is at $\tfrac{i}{n}X$ or $\tfrac{i}{n}Y$. In round $i$ report the point $\big(\tfrac{i}{n}\sqrt{n^2-1}, 0\big)$. Its distance from the rabbit is $\tfrac{i}{n} \le 1$ on either walk, so the reports are legal for both walks, and they are the same for both. Hence the hunter moves identically in both scenarios; let $H = (h_1, h_2)$ be her final position. Since $BH \le n$, we have $h_1 \le n - d$. Using $\sqrt{n^2-1} \ge n - \tfrac1n$,
$$
\sqrt{n^2-1} - h_1 \ge d - \tfrac1n > 0 ,
$$
so
$$
\max(HX^2, HY^2) = \big(\sqrt{n^2-1} - h_1\big)^2 + (|h_2| + 1)^2 \ge \Big(d - \frac1n\Big)^2 + 1 = d^2 + 1 - \frac{2d}{n} + \frac1{n^2} \ge d^2 + \frac12,
$$
because $n \ge 4d$. The rabbit takes whichever of the two walks ends farther from $H$; this choice can be made at the end of the phase because the hunter's moves do not depend on it. $\square$

**The rabbit's plan.** In round $1$, the rabbit moves to $A_0 + (0,1)$ or $A_0 - (0,1)$ and the report is $P_1 = A_0$, legal for both. The distances from $B_1$ to these two points add up to at least $2$, so the rabbit can pick one at distance at least $1$ from $B_1$.

Now run phases of $400$ rounds as long as the distance $d$ at the start of a phase is at most $100$ (then $400 \ge 4d$ and $d \ge 1$). Each phase raises $d^2$ by at least $\tfrac12$, so after $j$ phases $d^2 \ge 1 + j/2$, and after at most $20000$ phases $d > 100$. This uses at most $1 + 20000 \cdot 400 < 10^7$ rounds. At that moment the distance $d_0$ satisfies $100 < d_0 \le 100 + 2 \cdot 400 = 900$, since the distance changes by at most $2$ per round. The number $R$ of remaining rounds is more than $10^9 - 10^7 > 4 \cdot 900 \ge 4 d_0$, so a final phase of exactly $R$ rounds, by the lemma, ends with distance at least $\sqrt{d_0^2 + \tfrac12} > 100$ after exactly $10^9$ rounds.

So the hunter cannot ensure a distance of at most $100$.
--- notes ---
Official solution: IMO 2017 Shortlist, problem C5, https://www.imo-official.org/assets/documents/problems/2017/IMO2017SL.pdf. Evan Chen's notes (the argument above follows them): https://web.evanchen.cc/exams/IMO-2017-notes.pdf. AoPS thread: https://aops.com/community/p8633324.

This problem is widely regarded as one of the hardest problems ever set at the IMO. A natural first attempt, "walk toward the latest report", loses for the hunter. The quantitative point of the lemma: the sideways offset of $1$ adds $1$ to the squared distance, while the rabbit's slightly shorter progress along $\ell$ costs only about $2d/n$, so the rabbit gains even though the hunter learns its exact position after every phase.

=== PROBLEM ===
id: schweitzer-2018-p4
type: math
difficulty: 10
category: competition
title: Three Colors for Integer-Distance Point Sets
source: Miklós Schweitzer 2018, Problem 4
url: https://www.math.u-szeged.hu/~mmaroti/schweitzer/schweitzer-2018-eng.pdf
tags: number theory, geometry, integer distances, lattices, quadratic forms
time: 6–10 hr
--- statement ---
Let $P$ be a finite set of points in the plane. Assume that the distance between any two points is an integer. Prove that $P$ can be colored by three colors such that the distance between any two points of the same color is an even number.
--- hint ---
First show that no four points in the plane have all six pairwise distances equal to odd integers. Consider the $3 \times 3$ Gram matrix of three difference vectors, doubled, modulo $8$.
--- hint ---
If some distance $n$ is odd, place one point at $0$ and another at $n$ on the real axis, then scale the whole set by the factor $n$ (parities of distances do not change). Show that all points now lie in a lattice $\Lambda = \{\tfrac{a}{2} + \tfrac{b}{2}\sqrt{d}\, i : a, b \in \Z\}$ for a single squarefree $d \ge 1$.
--- hint ---
Squared distances are $(a^2 + d b^2)/4$, evaluated on differences of points. Split into cases by $d \bmod 8$. In each case color by an additive function of $(a, b)$ modulo $2$ (such as the parity of $a/2$, $(a+b)/2$, or a pair of such parities), so that two points of the same color have an even squared distance. Only $d \equiv 3 \pmod 8$ needs four classes, and there any two classes are at odd distance.
--- solution ---
**Lemma.** No four points of the plane have all pairwise distances odd integers.

*Proof.* Let $p_0, \ldots, p_3$ be such points with distances $d_{ij}$, and $v_i = p_i - p_0$ for $i = 1, 2, 3$. Three vectors in $\R^2$ are linearly dependent, so their Gram matrix $G = (v_i \cdot v_j)$ is singular. The matrix $2G$ has integer entries $2v_i \cdot v_i = 2d_{0i}^2$ and $2 v_i \cdot v_j = d_{0i}^2 + d_{0j}^2 - d_{ij}^2$. Odd squares are $\equiv 1 \pmod 8$, so $2G$ is congruent modulo $8$ to the matrix with $2$ on the diagonal and $1$ elsewhere, whose determinant is $4$. The determinant is a polynomial with integer coefficients in the entries, so $\det(2G) \equiv 4 \pmod 8$, contradicting $\det(2G) = 8 \det G = 0$. $\square$

**Reduction to a lattice.** If all distances are even, one color suffices. Otherwise pick two points at odd distance $n$ and, after a rigid motion, identify the plane with $\C$ so that $0, n \in P$. For $z = x + iy \in P$,
$$
2nx = |z|^2 + n^2 - |z - n|^2 \in \Z .
$$
Replace $P$ by $nP$: distances are multiplied by the odd number $n$, so they stay integers with the same parities, and now every point has real part $x \in \tfrac12 \Z$. Then $4y^2 = 4|z|^2 - (2x)^2 \in \Z$, so $y = \tfrac{m}{2}\sqrt{d}$ with $m \in \Z$ and $d$ a squarefree positive integer (or $y = 0$). If $z_1, z_2 \in P$ have $y_1, y_2 \ne 0$ with squarefree parts $d_1 \ne d_2$, then in
$$
|z_1 - z_2|^2 = (x_1 - x_2)^2 + y_1^2 + y_2^2 - 2y_1y_2
$$
all terms are rational except $2y_1y_2 = \tfrac{m_1m_2}{2}\sqrt{d_1d_2}$, which is irrational, a contradiction. Hence there is one squarefree $d \ge 1$ (take $d = 1$ if all $y = 0$) with
$$
P \subseteq \Lambda = \Big\{ \tfrac{a}{2} + \tfrac{b}{2}\sqrt{d}\, i : a, b \in \Z \Big\}.
$$
For $v = \tfrac{a}{2} + \tfrac{b}{2}\sqrt d\, i \in \Lambda$ write $q(v) = |v|^2 = \tfrac{a^2 + db^2}{4}$. For $z, w \in P$, $q(z - w)$ is the square of an integer, and $|z - w|$ is odd exactly when $q(z-w)$ is odd. Since $0 \in P$, every $z \in P$ also has $q(z) \in \Z$, that is, $a^2 + db^2 \equiv 0 \pmod 4$. In each case below we give a map $\psi$ from a subgroup containing $P$ to a group $\{0,1\}$ or $\{0,1\}^2$ (addition modulo $2$) that is additive and satisfies: $\psi(v) = 0$ implies $q(v)$ is even. Coloring $z \in P$ by $\psi(z)$, two points of the same color have $\psi(z - w) = 0$, hence even distance.

* **$d \equiv 2 \pmod 4$.** $a^2 + db^2 \equiv 0 \pmod 4$ forces $a$ even and then $b$ even. Write $a = 2a'$, $b = 2b'$; then $q = a'^2 + db'^2 \equiv a' \pmod 2$. Take $\psi = a' \bmod 2$ (two colors).
* **$d \equiv 1 \pmod 4$.** $a^2 + b^2 \equiv 0 \pmod 4$ forces $a, b$ even, and $q = a'^2 + db'^2 \equiv a' + b' \pmod 2$. Take $\psi = (a' + b') \bmod 2$ (two colors).
* **$d \equiv 3 \pmod 4$.** $a^2 + db^2 \equiv a^2 - b^2 \pmod 4$, so $P$ lies in the subgroup $\Lambda_1 = \{a \equiv b \pmod 2\}$, on which $\sigma = \tfrac{a+b}{2} \bmod 2$ and $\pi = a \bmod 2$ are additive. If $a, b$ are even, $q = a'^2 + db'^2 \equiv a' + b' = \sigma \pmod 2$. If $a, b$ are odd, $a^2 \equiv b^2 \equiv 1 \pmod 8$, so $a^2 + db^2 \equiv 1 + d \pmod 8$.
    * If $d \equiv 7 \pmod 8$: for odd $a, b$, $q$ is even; so $q$ odd implies $\sigma = 1$. Take $\psi = \sigma$ (two colors).
    * If $d \equiv 3 \pmod 8$: for odd $a, b$, $a^2 + db^2 \equiv 4 \pmod 8$ and $q$ is odd. So $q(v)$ is odd exactly when $(\pi(v), \sigma(v)) \ne (0, 0)$. Take $\psi = (\pi, \sigma) \in \{0,1\}^2$. Points with equal $\psi$ are at even distance, and points with different $\psi$ are at odd distance. If $P$ met all four classes, one point from each class would give four points with pairwise odd distances, contradicting the lemma. So $P$ meets at most three classes, and three colors suffice.

In every case $P$ is colored with at most three colors as required.
--- notes ---
Official solutions (in Hungarian, the proof above follows the first one, due to Gábor Kun): https://www.math.u-szeged.hu/~mmaroti/schweitzer/schweitzer-2018-meg.pdf. The problem was proposed by Gábor Damásdi.

The lemma is a classical result: there are no four points in the plane with all mutual distances odd integers (Graham, Rothschild and Straus, 1974). The example of an equilateral triangle with side $1$ shows that two colors are not always enough.

=== PROBLEM ===
id: imo-2020-p6
type: math
difficulty: 10
category: competition
title: A Separating Line Far From Every Point
source: IMO 2020, Problem 6
url: https://artofproblemsolving.com/wiki/index.php/2020_IMO_Problems/Problem_6
tags: combinatorial geometry, projections, packing, contradiction
time: 6–10 hr
--- statement ---
Prove that there exists a positive constant $c$ such that the following statement is true:

Consider an integer $n > 1$, and a set $S$ of $n$ points in the plane such that the distance between any two different points in $S$ is at least $1$. It follows that there is a line $\ell$ separating $S$ such that the distance from any point of $S$ to $\ell$ is at least $c n^{-1/3}$.

(A line $\ell$ separates a set of points $S$ if some segment joining two points in $S$ crosses $\ell$.)

*Note.* Weaker results with $cn^{-1/3}$ replaced by $cn^{-\alpha}$ may be awarded points depending on the value of the constant $\alpha > 1/3$.
--- hint ---
Project $S$ onto a line. If two consecutive projections are $2d$ apart, the perpendicular to the line through the midpoint of that gap separates $S$ and is at distance at least $d$ from every point. So assume that in every direction all gaps between consecutive projections are smaller than $2\delta$, with $\delta = c n^{-1/3}$, and look for a contradiction.
--- hint ---
Project onto the line through a diameter $AB$ of $S$, of length $M$. The gap condition gives $M < 2n\delta$. Now look only at the points of $S$ whose projections lie within distance $\tfrac12$ of $A$: the gap condition says there are many of them.
--- hint ---
Those points lie in a thin cap of the disk of radius $M$ about $B$. Project them onto the line through $A$ perpendicular to $AB$: they are at least $\tfrac{\sqrt3}{2}$ apart there, inside an interval of length less than $2\sqrt{M}$. Compare the lower and upper bounds on their number.
--- solution ---
We show that $c = \tfrac18$ works. Let $\delta = \tfrac18 n^{-1/3}$ and suppose, for contradiction, that every line separating $S$ is at distance less than $\delta$ from some point of $S$.

**Gaps.** For a line $m$ and a point $X$, let $X_m$ be the orthogonal projection of $X$ onto $m$. Suppose $X, Y \in S$ have distinct projections, $X_m Y_m = 2d$, and no point of $S$ projects strictly between $X_m$ and $Y_m$. The line perpendicular to $m$ through the midpoint of $X_m Y_m$ crosses segment $XY$, so it separates $S$, and every point of $S$ is at distance at least $d$ from it. Hence our assumption gives:

(★) for every line $m$, consecutive distinct projections of points of $S$ onto $m$ are less than $2\delta$ apart.

**Step 1.** Choose $A, B \in S$ with $AB = M$ as large as possible; $M \ge 1$. Let $\ell = AB$. Every point of $S$ is within $M$ of both $A$ and $B$, so its projection onto $\ell$ lies on segment $AB$. There are at most $n$ distinct projections, including $A$ and $B$, so by (★)
$$
M < (n - 1) \cdot 2\delta < 2n\delta. \qquad (1)
$$

**Step 2.** Let $H$ be the point of segment $AB$ with $AH = \tfrac12$ (possible since $M \ge 1$), and let $T$ be the set of points of $S$ whose projections onto $\ell$ lie on segment $AH$; let $t = |T|$. Let $A = q_0, q_1, \ldots, q_r$ be the distinct projections in segment $AH$, in order, and $q_{r+1}$ the next projection, which lies beyond $H$ (the projection $B$ is beyond $H$). By (★), $\tfrac12 < q_0q_{r+1} < (r+1)\cdot 2\delta$, so
$$
t \ge r + 1 > \frac{1}{4\delta}. \qquad (2)
$$

**Step 3.** Use coordinates with $A = (0,0)$ and $B = (M, 0)$. A point $(u, v) \in T$ satisfies $0 \le u \le \tfrac12$ and $(u - M)^2 + v^2 \le M^2$, so
$$
v^2 \le M^2 - (M - u)^2 \le M^2 - \big(M - \tfrac12\big)^2 = M - \tfrac14 < M .
$$
So the $v$-coordinates of the points of $T$ lie in an interval of length less than $2\sqrt M$. For two points of $T$, the distance is at least $1$ while the $u$-coordinates differ by at most $\tfrac12$, so the $v$-coordinates differ by at least $\sqrt{1 - \tfrac14} = \tfrac{\sqrt3}{2}$. Therefore $(t-1)\tfrac{\sqrt3}{2} < 2\sqrt M$, and since $M \ge 1$,
$$
t < 1 + \frac{4}{\sqrt3}\sqrt M < 4\sqrt M. \qquad (3)
$$

**Conclusion.** From (2), (3) and (1),
$$
\frac{1}{4\delta} < t < 4\sqrt{M} < 4\sqrt{2n\delta},
$$
so $1 < 16\delta\sqrt{2n\delta}$, that is, $1 < 512\, n \delta^3$. But $512\, n\delta^3 = 512\, n \cdot \tfrac{1}{512\, n} = 1$, a contradiction.
--- notes ---
Official solution: IMO 2020 Shortlist, problem G9, https://www.imo-official.org/assets/documents/problems/2020/IMO2020SL.pdf (the proof above is the official one). Evan Chen's notes: https://web.evanchen.cc/exams/IMO-2020-notes.pdf. AoPS thread: https://aops.com/community/p17821732.

According to the shortlist comments, the exponent $-1/3$ is optimal up to a logarithmic factor, and the original proposal asked for $cn^{-1/2}$, which follows from a simple area argument.

=== PROBLEM ===
id: schweitzer-2020-p2
type: math
difficulty: 10
category: competition
title: Perturbing an Irrational Rotation Keeps It Dense
source: Miklós Schweitzer 2020, Problem 2
url: https://www.math.u-szeged.hu/~mmaroti/schweitzer/schweitzer-2020-eng.pdf
tags: analysis, diophantine approximation, equidistribution, pigeonhole
time: 5 hr
--- statement ---
Prove that if $f\colon \R \to \R$ is a continuous periodic function and $\alpha \in \R$ is irrational, then the sequence $\{n\alpha + f(n\alpha)\}_{n=1}^{\infty}$ is dense modulo $1$ in $[0,1]$.
--- hint ---
Let $\beta > 0$ be a period of $f$. Fix $\varepsilon > 0$; it is enough to show that the sequence meets every interval of length $\varepsilon$ modulo $1$. Try to use only the terms with $n$ a multiple of one well-chosen $k$.
--- hint ---
Choose $k \ge 1$ such that $k\alpha$ is close to an integer and, at the same time, close to an integer multiple of $\beta$. (Pigeonhole on the points $(\{j\alpha\}, \{j\alpha/\beta\})$ of the unit square.)
--- hint ---
If $k\alpha = m + c$ with $m \in \Z$ and $0 < |c| < \varepsilon/2$, and $k\alpha$ is within $\delta$ of a multiple of $\beta$, look at $r_s = sc + f(sk\alpha)$. It is congruent to $sk\alpha + f(sk\alpha)$ modulo $1$, its steps are smaller than $\varepsilon$, and it tends to $\pm\infty$.
--- solution ---
Let $\beta > 0$ be a period of $f$ (if $f$ is constant the claim is the density of $\{n\alpha\}$; the argument below covers it anyway). Being continuous and periodic, $f$ is bounded and uniformly continuous. Fix $\varepsilon > 0$ and choose $\delta > 0$ with $|f(u) - f(v)| < \varepsilon/2$ whenever $|u - v| < \delta$. Write $\lVert t \rVert$ for the distance from $t$ to the nearest integer.

**Choosing $k$.** Take an integer $Q$ with $1/Q < \varepsilon/2$ and $1/Q < \delta/\beta$. Divide $[0,1)^2$ into $Q^2$ squares of side $1/Q$. Among the $Q^2 + 1$ points $(\{j\alpha\}, \{j\alpha/\beta\})$, $0 \le j \le Q^2$, two lie in the same square, say for $j = a < b$. With $k = b - a \ge 1$ we get $\lVert k\alpha \rVert < 1/Q$ and $\lVert k\alpha/\beta \rVert < 1/Q$. So
$$
k\alpha = m + c, \quad 0 < |c| < \tfrac{\varepsilon}{2}, \qquad k\alpha = j\beta + \tau, \quad |\tau| < \delta,
$$
for some integers $m, j$; here $c \ne 0$ because $\alpha$ is irrational.

**A slowly moving sequence.** For $s \ge 1$ let $r_s = sc + f(sk\alpha)$. Since $sk\alpha = sm + sc$, we have $r_s \equiv sk\alpha + f(sk\alpha) \pmod 1$, so the fractional parts of the $r_s$ are terms of our sequence (those with $n = sk$). By periodicity, $f((s+1)k\alpha) = f(sk\alpha + j\beta + \tau) = f(sk\alpha + \tau)$, which differs from $f(sk\alpha)$ by less than $\varepsilon/2$. Hence
$$
|r_{s+1} - r_s| \le |c| + |f((s+1)k\alpha) - f(sk\alpha)| < \varepsilon .
$$
Since $f$ is bounded and $c \ne 0$, $r_s \to +\infty$ if $c > 0$ and $r_s \to -\infty$ if $c < 0$.

**Density.** Suppose $c > 0$ (the other case is symmetric) and let $y \in [0, 1)$. Choose an integer $z$ with $z + y > r_1$ and let $s$ be the first index with $r_s \ge z + y$; it exists because $r_s \to \infty$, and $s \ge 2$. Then $r_{s-1} < z + y$, so $z + y \le r_s < z + y + \varepsilon$. Thus the fractional part of $r_s$ lies within $\varepsilon$ of $y$ modulo $1$. As $y$ and $\varepsilon$ were arbitrary, the sequence $n\alpha + f(n\alpha)$ is dense modulo $1$.
--- notes ---
Official solutions (in Hungarian; the proof above is the first one there): https://www.math.u-szeged.hu/~mmaroti/schweitzer/schweitzer-2020-meg.pdf. The problem was proposed by Vilmos Totik.

The official remark notes that the sequence need not be equidistributed modulo $1$. The proposer's own solution splits into cases according to whether $1$, $\alpha$, $\alpha/\beta$ are linearly independent over $\Q$, using Kronecker's theorem in the independent case.

=== PROBLEM ===
id: putnam-2021-a6
type: math
difficulty: 10
category: competition
title: Factoring 0-1 Polynomials and Composite Values at 2
source: Putnam 2021, A6
url: https://kskedlaya.org/putnam-archive/2021.pdf
tags: number theory, polynomials, irreducibility, complex roots
time: 5–8 hr
answer: Yes
accept: yes
--- statement ---
Let $P(x)$ be a polynomial whose coefficients are all either $0$ or $1$. Suppose that $P(x)$ can be written as a product of two nonconstant polynomials with integer coefficients. Does it follow that $P(2)$ is a composite integer?
--- hint ---
Write $P = QR$ with $Q, R$ nonconstant; you may take both monic. It would suffice to know that $Q(2) \ge 2$ and $R(2) \ge 2$. Where in the complex plane can the roots of $P$ lie?
--- hint ---
Show that every root $\alpha$ of $P$ has $\operatorname{Re}\alpha < \tfrac32$. Divide $P(\alpha) = 0$ by $\alpha^n$ and bound the tail $|\alpha|^{-2} + |\alpha|^{-3} + \cdots$ (or $|\alpha|^{-3} + \cdots$), treating the sectors $|\arg\alpha| \le \pi/4$ and $\pi/4 < |\arg \alpha| \le \pi/2$ separately.
--- hint ---
Then $Q(x + \tfrac32)$ is a product of factors $x + c$ and $x^2 + bx + c$ with $b, c > 0$, so all its coefficients are positive. Compare its values at $x = \tfrac12$ and $x = -\tfrac12$, and use that $Q$ has no real root in $[1, \infty)$.
--- solution ---
**Yes.** Write $P(x) = a_0 + a_1x + \cdots + a_nx^n$ with $a_i \in \{0,1\}$ and $a_n = 1$.

**Roots of $P$.** Let $\alpha$ be a root. Since $P(t) \ge 1$ for real $t > 0$, $\alpha$ is not a positive real. We show $\operatorname{Re}\alpha < \tfrac32$; this is clear if $\operatorname{Re}\alpha \le 0$, so let $\operatorname{Re}\alpha > 0$ and put $\rho = 1/|\alpha|$. If $|\alpha| \le 1$ we are done, so assume $\rho < 1$. Dividing $P(\alpha) = 0$ by $\alpha^n$,
$$
1 + a_{n-1}\alpha^{-1} + a_{n-2}\alpha^{-2} = -\sum_{j = 3}^{n} a_{n-j}\alpha^{-j}.
$$

*Bound $|\alpha| < \tfrac{1+\sqrt5}{2}$.* Since $\operatorname{Re}(\alpha^{-1}) = \operatorname{Re}(\bar\alpha)/|\alpha|^2 > 0$, we have $|1 + a_{n-1}\alpha^{-1}| \ge 1$, and $1 + a_{n-1}\alpha^{-1} = -\sum_{j \ge 2} a_{n-j}\alpha^{-j}$ gives $1 \le \sum_{j \ge 2}\rho^j < \frac{\rho^2}{1 - \rho}$. So $\rho^2 + \rho - 1 > 0$, that is, $\rho > \tfrac{\sqrt5 - 1}{2}$ and $|\alpha| < \tfrac{1 + \sqrt5}{2}$.

*If $|\arg\alpha| \le \pi/4$:* then $\alpha^{-1}$ and $\alpha^{-2}$ have arguments in $[-\pi/2, \pi/2]$, so the left side above has real part at least $1$, and $1 \le \sum_{j \ge 3}\rho^j < \frac{\rho^3}{1-\rho}$. So $\rho^3 + \rho - 1 > 0$. Since $(\tfrac23)^3 + \tfrac23 - 1 < 0$ and $t^3 + t - 1$ is increasing, $\rho > \tfrac23$, hence $\operatorname{Re}\alpha \le |\alpha| < \tfrac32$.

*If $\pi/4 < |\arg \alpha| < \pi/2$:* then $\operatorname{Re}\alpha < |\alpha|\cos\tfrac{\pi}{4} < \tfrac{1+\sqrt5}{2\sqrt2} < \tfrac32$.

So every root satisfies $\operatorname{Re}\alpha < \tfrac32$, and every real root is $\le 0$.

**Values at $2$.** Let $P = QR$ with $Q, R$ nonconstant integer polynomials. Their leading coefficients multiply to $1$, so after changing both signs if necessary, $Q$ and $R$ are monic. Over $\C$, $Q(x + \tfrac32)$ is the product of the factors $x + (\tfrac32 - \alpha)$ over real roots $\alpha$ of $Q$, with $\tfrac32 - \alpha > 0$, and of the factors
$$
\big(x + \tfrac32 - \alpha\big)\big(x + \tfrac32 - \bar\alpha\big) = x^2 + 2\operatorname{Re}\big(\tfrac32 - \alpha\big)x + \big|\tfrac32 - \alpha\big|^2
$$
over pairs of nonreal roots, with positive coefficients. Hence $F(x) = Q(x + \tfrac32)$ has all coefficients positive, including at least one odd-degree coefficient, so $F(\tfrac12) > F(-\tfrac12)$, that is, $Q(2) > Q(1)$. If $Q(1) \le 0$, then since $Q(x) \to +\infty$, $Q$ would have a real root in $[1, \infty)$, which is impossible. So the integer $Q(1)$ is at least $1$, and $Q(2) \ge 2$. Likewise $R(2) \ge 2$, so $P(2) = Q(2)R(2)$ is composite.
--- notes ---
Kedlaya's solutions (the proof above follows them): https://kskedlaya.org/putnam-archive/2021s.pdf. The argument is from M. Ram Murty, "Prime numbers and irreducible polynomials", Amer. Math. Monthly 109 (2002), 452–458; the final step goes back to Pólya and Szegő.

Equivalently: if $p = P(2)$ is prime and $P$ has digits $0$ and $1$, then $P$ is irreducible. Brillhart, Filaseta and Odlyzko (1981) proved the same for the digits of a prime in any base $b \ge 2$; the case $b = 10$ is Cohn's theorem.

=== PROBLEM ===
id: imo-2024-p3
type: math
difficulty: 10
category: competition
title: A Sequence That Counts Its Own Terms
source: IMO 2024, Problem 3
url: https://artofproblemsolving.com/wiki/index.php/2024_IMO_Problems/Problem_3
tags: combinatorics, sequences, periodicity, finite automata
time: 6–10 hr
--- statement ---
Let $a_1, a_2, a_3, \ldots$ be an infinite sequence of positive integers, and let $N$ be a positive integer. Suppose that, for each $n > N$, $a_n$ is equal to the number of times $a_{n-1}$ appears in the list $a_1, a_2, \ldots, a_{n-1}$.

Prove that at least one of the sequences $a_1, a_3, a_5, \ldots$ and $a_2, a_4, a_6, \ldots$ is eventually periodic.

(An infinite sequence $b_1, b_2, b_3, \ldots$ is *eventually periodic* if there exist positive integers $p$ and $M$ such that $b_{m+p} = b_m$ for all $m \geq M$.)
--- hint ---
For $n > N$, $a_n = x$ means that $a_{n-1}$ has just made its $x$-th appearance. Show that some value appears infinitely often and that every large value appears only a bounded number of times. Let $k$ be the largest value that appears infinitely often; show that $1, \ldots, k$ all do, and that eventually the terms alternate between *small* values ($\le k$) and *big* values that appear at most $k$ times.
--- hint ---
If a big value $g$ appears late and is followed by $h$, then $h$ is the number of small values that have already appeared at least $g$ times. So, looking only at the small terms, the sequence is a deterministic machine whose state is the vector of appearance counts $(b_1, \ldots, b_k)$ of the small values together with the latest small term.
--- hint ---
The next small term depends only on the relative order of the counts, so it suffices to show that all differences $b_{i+1} - b_i$ stay bounded. Bound them above by injecting appearances of $i+1$ into appearances of $i$. Bound them below by showing that if $b_r$ ever ran far ahead of $b_{r+1}$, the values $r+1, \ldots, k$ would never appear again.
--- solution ---
For $n > N$, $a_n = x$ means that $a_{n-1}$ appears exactly $x$ times in $a_1, \ldots, a_{n-1}$, i.e. position $n-1$ is the $x$-th appearance of the value $a_{n-1}$. Each value has at most one $x$-th appearance, so distinct positions $n > N$ with $a_n = x$ are preceded by distinct values. Fix $M > \max(a_1, \ldots, a_N)$.

**1. Some value appears infinitely often.** Otherwise infinitely many values appear. Each value $x \ge M$ first appears at a position $p > N$, and then $a_{p+1} = 1$. So $1$ appears infinitely often, a contradiction.

**2. Every value $x \ge M$ appears at most $M - 1$ times.** Otherwise take the first position $n$ at which some value $x \ge M$ makes its $M$-th appearance. All appearances of $x$ are at positions $> N$, so its first $M$ appearances are preceded by $M$ distinct values, each having made its $x$-th appearance before position $n$. One of these $M$ distinct positive integers is at least $M$, and it made its $M$-th appearance (as $x \ge M$) before position $n$: a contradiction.

So only finitely many values appear infinitely often; let $k$ be the largest.

**3. Small, medium and big values.** Infinitely many positions $p > N$ have $a_p = k$, preceded by infinitely many distinct values, each of which appears at least $k$ times. For $1 \le j \le k$, all but at most $N$ of these values make their $j$-th appearance at a position $q \ge N$, and then $a_{q+1} = j$; so every $j \le k$ appears infinitely often. On the other hand, a value whose $(k+1)$-st appearance is at a position $q \ge N$ forces $a_{q+1} = k+1$, which happens only finitely often, and fewer than $N$ values have their $(k+1)$-st appearance before position $N$; so only finitely many values appear more than $k$ times. Let $l \ge k$ be the largest of them (or $l = k$ if there are none). Call $x$ *small* if $x \le k$, *medium* if $k < x \le l$, *big* if $x > l$. Small values appear infinitely often, medium values finitely often, and big values at most $k$ times.

Choose $N' > N$ with $a_{N'}$ small, such that all appearances of medium values occur before position $N'$, and every small value appears more than $\max(k, N)$ times among $a_1, \ldots, a_{N'-1}$. For $n \ge N'$: if $a_n$ is small, $a_{n+1}$ is its count, which exceeds $k$ and is not medium, hence big; if $a_n$ is big, $a_{n+1}$ is its count, at most $k$, hence small. So for $n \ge N'$ the terms $a_n$ with $n \equiv N' \pmod 2$ are small and the others are big.

**4. Lemma.** Let $n > N'$ with $a_n = g$ big. Then $a_{n+1}$ equals the number of small values appearing at least $g$ times in $a_1, \ldots, a_{n-1}$.

*Proof.* $a_{n-1}$ is small and $g$ is its count, so $g > \max(k, N)$. Every small value $s$ makes a $g$-th appearance, at some position $q_s \ge g > N$, and then $a_{q_s + 1} = g$. This gives $k$ distinct appearances of $g$; since $g$ is big it appears at most $k$ times, so these are all of them. Hence the appearances of $g$ up to position $n$ correspond exactly to the small values $s$ with $q_s \le n - 1$. $\square$

**5. The machine.** For $n \ge N'$ with $n \equiv N' \pmod 2$ (a *small time*), let $b_i(n)$ be the number of appearances of $i$ in $a_1, \ldots, a_n$, for $1 \le i \le k$. Then $a_{n+1} = b_{a_n}(n)$, the counts of small values do not change at time $n+1$, and by the lemma
$$
a_{n+2} = \#\{ i \le k : b_i(n) \ge b_{a_n}(n) \}, \qquad b(n+2) = b(n) + e_{a_{n+2}} .
$$
So the *state* $\big(b_2(n) - b_1(n), \ldots, b_k(n) - b_1(n);\ a_n\big)$ at the next small time is a function of the state at the current one, because the rule only compares the $b_i$.

**6. Upper bound: $b_{i+1}(n) - b_i(n) \le 2N$ for all $n$ and $1 \le i < k$.** Each appearance of $i+1$ at a position $p > N$ is preceded by a value $y$ making its $(i+1)$-st appearance at $p - 1$; the $i$-th appearance of $y$ is at some $q < p - 1$, and if $q \ge N$ then $a_{q+1} = i$ with $q + 1 < p$. This map from appearances of $i+1$ to appearances of $i$ is injective (distinct $p$ give distinct $y$, hence distinct $q$) and moves to earlier positions. The exceptions are at most $N$ positions $p \le N$ and at most $N$ values $y$ with $q < N$. Put $C = 2N$.

**7. Lower bound.** Suppose that for some $r < k$ the quantity $D(n) = b_{r+1}(n) - b_r(n)$ is unbounded below over small times. It changes by at most $1$ between consecutive small times. Let $n$ be the first small time with $D(n) < \min(D(N'), -(k-1)C)$; then $n > N'$ and $D$ has just decreased, so the last increment was to $b_r$, i.e. $a_n = r$. For $i \le r < i'$, step 6 gives $b_i(n) \ge b_r(n) - (r - i)C$ and $b_{i'}(n) \le b_{r+1}(n) + (i' - r - 1)C$, so
$$
b_i(n) - b_{i'}(n) \ge -D(n) - (i' - i - 1)C > (k-1)C - (k-2)C > 0 .
$$
So $\min_{i \le r} b_i > \max_{i' > r} b_{i'}$ and $a_n \le r$. This persists: if it holds at a small time with $a_n \le r$, then every $i' > r$ has $b_{i'} < b_{a_n}$, so $a_{n+2} = \#\{i : b_i \ge b_{a_n}\} \le r$, and incrementing $b_{a_{n+2}}$ keeps the inequality. Hence all later small terms are at most $r < k$, and big terms exceed $l \ge k$, so $k$ never appears again, a contradiction.

**8. Conclusion.** All differences $b_{i+1} - b_i$ are bounded, so the state of step 5 takes finitely many values and evolves deterministically. Some state repeats, after which the states, and in particular the small terms $a_n$ for $n \ge N'$, $n \equiv N' \pmod 2$, are periodic. These small terms form a tail of $a_1, a_3, a_5, \ldots$ or of $a_2, a_4, a_6, \ldots$, which is therefore eventually periodic.
--- notes ---
Official solutions: IMO 2024 Shortlist, problem C7, https://www.imo-official.org/assets/documents/problems/2024/IMO2024SL.pdf (the proof above combines the first part of Solution 1 with Solution 2). Evan Chen's notes: https://web.evanchen.cc/exams/IMO-2024-notes.pdf. AoPS thread: https://aops.com/community/p31206050.

One can show that the eventual period of the small terms is exactly $k$, the repeating block being a permutation of $1, \ldots, k$, and that every permutation occurs. A short simulation is a good way to see the alternating pattern before proving anything.

=== PROBLEM ===
id: imo-2025-p6
type: math
difficulty: 10
category: competition
title: Matilda's Tiles on a 2025 by 2025 Grid
source: IMO 2025, Problem 6
url: https://www.imo-official.org/assets/documents/problems/2025/2025_eng.pdf
tags: combinatorics, tilings, extremal combinatorics, permutations
time: 6–10 hr
answer: $2112$
accept: 2112
--- statement ---
Consider a $2025 \times 2025$ grid of unit squares. Matilda wishes to place on the grid some rectangular tiles, possibly of different sizes, such that each side of every tile lies on a grid line and every unit square is covered by at most one tile.

Determine the minimum number of tiles Matilda needs to place so that each row and each column of the grid has exactly one unit square that is not covered by any tile.
--- hint ---
$2025 = 45^2$; work with an $n \times n$ grid where $n = k^2$. For a good construction, think of the tiling of the plane by $k \times k$ squares and unit squares (the Pythagorean tiling), with the unit squares left uncovered.
--- hint ---
For the lower bound, add four $n \times 1$ border tiles just outside the grid and mark each uncovered square X. Join each X to the tile just right of it and the tile just below it. Each tile is joined to at most one X on its left and one X above it, so the components are chains alternating tile, X, tile, ..., tile, and the Xs along a chain go up and to the right.
--- hint ---
Take the longest sequence of Xs $x_1, \ldots, x_m$ joined by up-and-right paths along tile edges from the bottom-left corner of the grid to its top-right corner. It splits the grid in two. Use down-right chains for the Xs on and below it and up-left chains for the Xs on and above it. Every chain has at most $m$ Xs, so there are at least $(n + m)/m$ chains; now use $m + n/m \ge 2\sqrt{n}$.
--- solution ---
Let $n = k^2$ with $k = 45$. We show the minimum is $k^2 + 2k - 3 = 2025 + 90 - 3 = 2112$. Number rows $1, \ldots, n$ from the top and columns $1, \ldots, n$ from the left.

**Construction.** For $1 \le a, b \le k$ leave uncovered the square in row $(a-1)k + b$ and column $(b-1)k + k + 1 - a$. As $(a, b)$ varies, the rows and the columns each run over $1, \ldots, n$ exactly once. Place the following tiles (rows $r_1..r_2$ means rows $r_1$ through $r_2$):

* for $1 \le a, b \le k - 1$, the $k \times k$ square in rows $(a-1)k + b + 1 \,..\, ak + b$ and columns $(b-1)k + k + 1 - a \,..\, bk + k - a$;
* for $1 \le j \le k - 1$: rows $1..j$, columns $jk + 1 \,..\, (j+1)k$ (top); rows $(j-1)k + 1 \,..\, jk$, columns $1 \,..\, k - j$ (left); rows $jk + 1 \,..\, (j+1)k$, columns $n - j + 1 \,..\, n$ (right); rows $n - k + j + 1 \,..\, n$, columns $(j-1)k + 1 \,..\, jk$ (bottom).

These are the pieces of the Pythagorean tiling (with the uncovered squares as its unit squares) cut by the boundary of the grid; the pieces along each side merge into $k - 1$ rectangles. One checks directly that they are disjoint, avoid the uncovered squares and cover all other squares. Their number is $(k-1)^2 + 4(k-1) = k^2 + 2k - 3$.

**Lower bound.** Take any valid placement and mark the uncovered squares X. Add four *border tiles*, the $n \times 1$ strips just outside the left, right, top and bottom sides. No two Xs share a row or column, so every square orthogonally adjacent to an X is covered by a tile (possibly a border tile). A *rising path* is a path along tile sides moving only up or right (length zero allowed). Let $O$ and $O'$ be the bottom-left and top-right corners of the grid.

*Fact.* For every lattice point $v$ of the grid that lies on a tile side or is a corner of an X, there are rising paths from $O$ to $v$ and from $v$ to $O'$. Indeed, if $v \ne O$, let $T$ be the tile or X containing the unit square whose top-right corner is $v$ (on the bottom or left edge of the grid, move along that edge, which is a side of a border tile). The point $v$ is not interior to $T$, so it lies on the top or right side of $T$, and since it is the top-right corner of a square of $T$, one can move one unit left along the top side or down along the right side. Sides of an X are sides of the adjacent tiles. Repeating reaches $O$; reversing gives the rising path. The other half is symmetric.

*The reef.* Choose Xs $x_1, \ldots, x_m$ and rising paths from $O$ to the bottom-left corner of $x_1$, from the top-right corner of $x_i$ to the bottom-left corner of $x_{i+1}$, and from the top-right corner of $x_m$ to $O'$, with $m$ as large as possible; by the Fact, $m \ge 1$. These paths together with the diagonals of the $x_i$ form a monotone curve (the *reef*) from $O$ to $O'$, which splits the grid into an upper-left part and a lower-right part. It never enters the interior of a tile, so every tile lies in one part. Let $\mathcal{X}$ be the set of the $m$ reef Xs, and $L$, $U$ the sets of other Xs in the lower and upper parts.

*Chains.* Join every X in $\mathcal{X} \cup L$ to the tile containing the square just right of it and to the tile containing the square just below it (two different tiles, since a rectangle containing both would contain the X). A tile is joined to at most one X on its left (all squares just left of it lie in one column) and at most one X above it (all squares just above it lie in one row). So in this graph Xs have degree $2$ and tiles degree at most $2$. If a tile $R$ is joined to $X_1$ on its left and $X_2$ above it, then $X_2$ is strictly higher and strictly further right than $X_1$; so following a component the Xs move up and to the right, there are no cycles, and every component containing an X is a path starting and ending with a tile: a *lower chain*, with exactly one more tile than Xs. All its tiles lie in the lower part: the tiles right of and below an X on the reef lie below the reef, and if a tile right of or below an X in $L$ were in the upper part, the reef would run along their common side with the X on its upper-left side, contradicting X $\in L$. Symmetrically, joining every X in $\mathcal{X} \cup U$ to the tiles just left of it and just above it gives *upper chains*, whose tiles lie in the upper part. So different chains have different tiles.

*Claim: every chain contains at most $m$ Xs.* Let a lower chain have Xs $y_1, \ldots, y_l$ in up-right order. If $R$ is the tile between $y_i$ and $y_{i+1}$ ($y_i$ on its left, $y_{i+1}$ above it), go from the top-right corner of $y_i$ up the left side of $R$ and then right along its top side to the bottom-left corner of $y_{i+1}$: a rising path. With the Fact at both ends, $y_1, \ldots, y_l$ satisfy the conditions defining the reef, so $l \le m$. Upper chains are handled in the same way.

*Counting.* Every X of $L \cup U$ lies in exactly one chain and every X of $\mathcal{X}$ in exactly two, so the chains contain $k^2 + m$ Xs in total, and there are at least $(k^2 + m)/m$ chains. Each chain has one more tile than Xs, so the number of tiles, border tiles included, is at least
$$
(k^2 + m) + \frac{k^2 + m}{m} = k^2 + 1 + m + \frac{k^2}{m} \ge k^2 + 1 + 2k .
$$
Removing the four border tiles leaves at least $k^2 + 2k - 3 = 2112$ tiles.
--- notes ---
Official solutions: IMO 2025 Shortlist, problem C8, https://www.imo-official.org/assets/documents/problems/2025/IMO2025SL.pdf (the lower bound above is its Solution 1; Solutions 2 and 3 give other proofs). Evan Chen's notes: https://web.evanchen.cc/exams/IMO-2025-notes.pdf. AoPS thread: https://aops.com/community/p35341197.

For a general $n$ the minimum is $\lceil n + 2\sqrt{n} - 3 \rceil$, with a more complicated construction. A brute-force search confirms the values $2, 4, 5, 7, 8$ for $n = 2, \ldots, 6$, and a short program confirms that the construction above is a valid tiling with $k^2 + 2k - 3$ tiles for $k \le 15$.
