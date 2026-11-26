Course review problems (algorithms, theory of computation, NLP, deep learning), difficulty 4.

=== PROBLEM ===
id: cc-ski-rental-deterministic
type: cs
difficulty: 4
category: course
title: Deterministic Ski Rental
source: MIT 6.1220 style · online algorithms
url: https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/
tags: online algorithms, competitive analysis
time: 12 min
answer: $\frac{19}{10}$ (rent for $9$ days, buy on day $10$)
accept: 19/10 | 1.9
--- statement ---
Renting skis costs $1$ per day and buying costs $B = 10$. You ski on consecutive days starting at day $1$ and learn only at the end of each day whether you will ski again. A deterministic online strategy is determined by the day $k$ on which it buys (renting on days $1, \dots, k-1$), or by never buying.

The competitive ratio of a strategy is $\sup_d \mathrm{ALG}(d)/\mathrm{OPT}(d)$ over the number of ski days $d \ge 1$, where $\mathrm{OPT}(d) = \min(d, B)$.

Find the best competitive ratio of a deterministic strategy and prove that no deterministic strategy does better.
--- hint ---
The adversary's best move is to stop right after you buy.
--- hint ---
Compute the ratio when $d = k$ separately for $k \le B$ and $k > B$.
--- solution ---
**Upper bound.** Buy on day $k = B$. If $d < B$, ALG pays $d = \mathrm{OPT}$. If $d \ge B$, ALG pays $(B - 1) + B$ and OPT pays $B$. The ratio is $(2B - 1)/B = 2 - 1/B$.

**Lower bound.** Never buying has unbounded ratio. If the strategy buys on day $k$, take $d = k$: ALG pays $k - 1 + B$.

- If $k \le B$: OPT $= k$ and the ratio is $1 + (B-1)/k \ge 1 + (B-1)/B = 2 - 1/B$.
- If $k > B$: OPT $= B$ and the ratio is $(k - 1 + B)/B \ge 2$.

So the best deterministic ratio is $2 - 1/B$, which for $B = 10$ is $19/10$, achieved only by buying on day $10$.
--- notes ---
Randomized strategies do better against an oblivious adversary: the optimal ratio tends to $e/(e-1) \approx 1.58$ as $B \to \infty$ (see the level-8 problem on randomized ski rental).

=== PROBLEM ===
id: cc-morris-counter-variance
type: cs
difficulty: 4
category: course
title: Mean and Variance of the Morris Counter
source: MIT 6.1220 style · streaming algorithms
tags: streaming, randomized algorithms, approximate counting
time: 15 min
answer: $\E[2^{X_n}] = n + 1$ and $\Var(2^{X_n} - 1) = \frac{n(n-1)}{2}$
accept: n(n-1)/2 | (n^2-n)/2
--- statement ---
The Morris counter keeps one integer $X$, initially $0$. On each event it sets $X \leftarrow X + 1$ with probability $2^{-X}$ (and otherwise leaves $X$ unchanged). After $n$ events it reports $\hat n = 2^{X_n} - 1$.

1. Show that $\hat n$ is unbiased: $\E[2^{X_n}] = n + 1$.
2. Compute $\Var(\hat n)$ exactly.
3. How many independent copies must you average so that Chebyshev's inequality gives $\Pr[\abs{\hat n_{\text{avg}} - n} > \varepsilon n] \le \delta$?
--- hint ---
Condition on $X_n$ and compute $\E[2^{X_{n+1}} \mid X_n]$.
--- hint ---
Do the same for $\E[4^{X_{n+1}} \mid X_n]$; you should get $4^{X_n} + 3 \cdot 2^{X_n}$.
--- solution ---
1. Given $X_n = x$, $\E[2^{X_{n+1}}] = 2^x(1 - 2^{-x}) + 2^{x+1} 2^{-x} = 2^x + 1$. Taking expectations, $\E[2^{X_{n+1}}] = \E[2^{X_n}] + 1$, and $\E[2^{X_0}] = 1$, so $\E[2^{X_n}] = n + 1$.

2. Given $X_n = x$, $\E[4^{X_{n+1}}] = 4^x(1 - 2^{-x}) + 4^{x+1} 2^{-x} = 4^x + 3 \cdot 2^x$. Hence $\E[4^{X_{n+1}}] = \E[4^{X_n}] + 3(n+1)$, so
$$\E[4^{X_n}] = 1 + \frac{3n(n+1)}{2}.$$
Then $\Var(\hat n) = \Var(2^{X_n}) = 1 + \frac{3n(n+1)}{2} - (n+1)^2 = \frac{n^2 - n}{2} = \frac{n(n-1)}{2}$.

3. The average of $k$ copies has variance $\frac{n(n-1)}{2k} < \frac{n^2}{2k}$. Chebyshev gives failure probability below $\frac{1}{2k\varepsilon^2}$, so $k = \ceil{1/(2\varepsilon^2\delta)}$ copies suffice. (A median of $O(\log(1/\delta))$ such averages, each with failure probability $1/4$, improves the dependence on $\delta$.)

=== PROBLEM ===
id: cc-minimum-pumping-length
type: cs
difficulty: 4
category: course
title: Minimum Pumping Length of a Regular Language
source: MIT 18.404 style · adapted from Sipser, Chapter 1 exercises
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: regular languages, pumping lemma
time: 15 min
answer: $3$
accept: 3
--- statement ---
A number $p \ge 0$ is a pumping length for a language $A$ if every $s \in A$ with $\abs{s} \ge p$ can be written $s = xyz$ with $\abs{y} \ge 1$, $\abs{xy} \le p$, and $xy^iz \in A$ for all $i \ge 0$. The minimum pumping length of $A$ is the smallest such $p$.

Find the minimum pumping length of
$$A = 0^*1^+0^+1^* \;\cup\; 10^*1$$
over the alphabet $\{0,1\}$, and prove your answer.
--- hint ---
Look at the shortest strings in $A$. Can `10` or `11` be pumped?
--- hint ---
For $p = 3$, split into cases by the form of $s$: does it start with $0$, with $11$, with $100$, or with $101$?
--- solution ---
**$p = 2$ fails.** The string $10 \in A$ (take $0^0 1^1 0^1 1^0$). The possible $y$ with $\abs{xy} \le 2$ are $y = 1$, $y = 10$, or $y = 0$ (with $x = 1$). Pumping down gives $0$, $\varepsilon$, or $1$, none of which is in $A$. So every pumping length is at least $3$.

**$p = 3$ works.** Let $s \in A$ with $\abs{s} \ge 3$.

- $s = 0^a1^b0^c1^d$ with $a \ge 1$ ($b, c \ge 1$): take $y$ = the first $0$. Changing $a$ to any $a - 1 + i \ge 0$ stays in $0^*1^+0^+1^*$.
- $a = 0$, $b \ge 2$: take $y$ = the first $1$; $b - 1 + i \ge 1$ for all $i \ge 0$.
- $a = 0$, $b = 1$, $c \ge 2$: take $y$ = the $0$ in position $2$ ($\abs{xy} = 2$); $c - 1 + i \ge 1$.
- $a = 0$, $b = 1$, $c = 1$: then $d \ge 1$ since $\abs{s} \ge 3$. Take $y$ = the $1$ in position $3$ ($\abs{xy} = 3$); the result $10\,1^{d-1+i}$ stays in $0^*1^+0^+1^*$.
- $s = 10^c1 \in 10^*1$ with $c \ge 1$: take $y$ = the first $0$; $10^{c-1+i}1 \in 10^*1$.

Every case has $\abs{xy} \le 3$, so the minimum pumping length is $3$.

=== PROBLEM ===
id: cc-rice-theorem-classification
type: cs
difficulty: 4
category: course
title: When Does Rice's Theorem Apply?
source: MIT 18.404 style · Sipser, Chapter 5 (Rice's theorem)
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: decidability, rice's theorem, turing machines
time: 15 min
answer: Decidable: (b), (c), (e), (h). Undecidable: (a), (d), (f), (g).
accept: bceh | b,c,e,h
--- statement ---
For each language, decide whether it is decidable. Where Rice's theorem applies, say so; where it does not, explain why. Here $M$ ranges over single-tape Turing machines (Sipser's model: the head moves left or right on every step and stays put when it tries to move left from the first cell).

- (a) $\{\langle M \rangle : L(M) \text{ is regular}\}$
- (b) $\{\langle M \rangle : M \text{ has at most } 100 \text{ states}\}$
- (c) $\{\langle M \rangle : M \text{ on the empty input ever makes a left move}\}$, meaning a transition with direction $L$
- (d) $\{\langle M \rangle : L(M) = L(M)^{R}\}$, where $L^R$ is the set of reversals of strings in $L$
- (e) $\{\langle M \rangle : M \text{ halts on every input within } 1000 \text{ steps}\}$
- (f) $\{\langle M \rangle : M \text{ accepts } \langle M \rangle\}$
- (g) $\{\langle M \rangle : 0110 \in L(M)\}$
- (h) $\{\langle M \rangle : L(M) \text{ is Turing-recognizable}\}$

Give the letters of the decidable languages as your answer.
--- hint ---
Rice's theorem needs a property of the language $L(M)$ (two machines with the same language are both in or both out) that is nontrivial (some recognizable language has it and some does not).
--- hint ---
For (c), if $M$ never moves left, what does it see after it passes the end of the input? For (e), how much of the input can $M$ read in $1000$ steps?
--- solution ---
- (a), (d), (g): nontrivial properties of $L(M)$. Properties (a) and (d) hold for $\emptyset$ but fail for $\{0^n1^n : n \ge 0\}$ and $\{01\}$ respectively; (g) holds for $\{0110\}$ but fails for $\emptyset$. **Undecidable** by Rice.
- (b): a syntactic property of the description, not of $L(M)$. **Decidable** by inspection.
- (c): on the empty input, if $M$ never moves left it reads only blanks moving right, so after $\abs{Q} + 1$ such steps a state repeats on a blank cell and $M$ moves right forever. Simulate $\abs{Q} + 1$ steps and accept iff a left move happened. **Decidable**; Rice does not apply because this is not a property of $L(M)$.
- (e): in $1000$ steps $M$ reads at most the first $1000$ cells. Simulate $M$ for $1000$ steps on every string of length at most $1000$ (a longer input looks the same as its length-$1000$ prefix during those steps). Finitely many runs, so **decidable**. Not a property of $L(M)$.
- (f): **undecidable**: reduce $A_{TM}$ by mapping $\langle M, w\rangle$ to a machine $M'$ that ignores its input and runs $M$ on $w$; then $M'$ accepts $\langle M'\rangle$ iff $M$ accepts $w$. Rice does not apply: by the recursion theorem there is $M_1$ with $L(M_1) = \{\langle M_1\rangle\}$, which is in the set, while a different machine $M_2$ with $L(M_2) = \{\langle M_1 \rangle\}$ is not.
- (h): every $L(M)$ is recognizable, so the property is trivial and the language is the set of all valid descriptions. **Decidable**.

Decidable: (b), (c), (e), (h).

=== PROBLEM ===
id: cc-viterbi-time-flies
type: cs
difficulty: 4
category: course
title: Viterbi Decoding Versus Greedy Tagging
source: Original
url: https://web.stanford.edu/~jurafsky/slp3/
tags: hmm, viterbi, part-of-speech tagging, dynamic programming
time: 15 min
answer: N V P N, with joint probability $\frac{3}{125000} = 2.4 \times 10^{-5}$
accept: NVPN | N,V,P,N
--- statement ---
An HMM part-of-speech tagger has tags $\{N, V, P\}$ (noun, verb, preposition). Initial probabilities are $\pi(N) = 0.5$, $\pi(V) = 0.4$, $\pi(P) = 0.1$. Transition probabilities $a(s \to t)$:

| from \ to | N | V | P |
|---|---|---|---|
| N | 0.4 | 0.5 | 0.1 |
| V | 0.4 | 0.3 | 0.3 |
| P | 0.8 | 0.1 | 0.1 |

Emission probabilities for the words that occur (the remaining mass goes to other words):

| word | N | V | P |
|---|---|---|---|
| time | 0.1 | 0.1 | 0 |
| flies | 0.1 | 0.2 | 0 |
| like | 0 | 0.3 | 0.2 |
| arrows | 0.1 | 0 | 0 |

For the sentence `time flies like arrows`:

1. Run the Viterbi algorithm and give the most likely tag sequence with its joint probability $P(\text{tags}, \text{words})$.
2. Greedy decoding picks the best tag at each position given the previous greedy tag (maximizing $\pi \cdot$ emission at the first word and transition $\cdot$ emission afterward). What does it output, and what is that sequence's probability?
--- hint ---
Viterbi scores: $v_1(t) = \pi(t)\, b_t(\text{time})$ and $v_i(t) = \max_s v_{i-1}(s)\, a(s \to t)\, b_t(w_i)$. Keep back-pointers.
--- hint ---
At `like`, the tag $V$ has the higher Viterbi score, but check which predecessor the final $N$ prefers.
--- solution ---
Viterbi table (back-pointers in brackets):

| | N | V | P |
|---|---|---|---|
| time | $1/20$ | $1/25$ | $0$ |
| flies | $1/500$ [N] | $1/200$ [N] | $0$ |
| like | $0$ | $9/20000$ [V] | $3/10000$ [V] |
| arrows | $3/125000$ [P] | $0$ | $0$ |

For example $v(\text{like}, V) = \max(\tfrac{1}{500}\cdot 0.5, \tfrac{1}{200} \cdot 0.3) \cdot 0.3 = \tfrac{3}{2000} \cdot 0.3$, and $v(\text{arrows}, N) = \max(\tfrac{9}{20000} \cdot 0.4, \tfrac{3}{10000} \cdot 0.8) \cdot 0.1 = 2.4 \times 10^{-5}$, coming from $P$.

Tracing back from $N$ at `arrows` gives **N V P N** with probability $3/125000 = 2.4 \times 10^{-5}$.

Greedy decoding picks $N$ ($0.05 > 0.04$), then $V$ ($0.5 \cdot 0.2 > 0.4 \cdot 0.1$), then $V$ ($0.3 \cdot 0.3 = 0.09 > 0.3 \cdot 0.2 = 0.06$), then $N$, giving N V V N with probability $1.8 \times 10^{-5}$. Greedy commits to $V$ at `like` because its emission is higher, missing that $P \to N$ is much more likely than $V \to N$.

=== PROBLEM ===
id: cc-backprop-relu-network-by-hand
type: cs
difficulty: 4
category: course
title: Backpropagation Through a Small ReLU Network
source: Original
tags: backpropagation, gradients, relu
time: 12 min
answer: $\partial L/\partial x = (7.5, -1.5)$
accept: (7.5,-1.5) | 7.5,-1.5
--- statement ---
A network computes $z = W_1 x + b_1$, $h = \mathrm{ReLU}(z)$, $y = w_2^\top h + b_2$, and the loss $L = \tfrac12 (y - t)^2$, with
$$x = \begin{pmatrix} 1 \\ 2 \end{pmatrix},\quad W_1 = \begin{pmatrix} 1 & -1 \\ 2 & 1 \\ -1 & 3 \end{pmatrix},\quad b_1 = \begin{pmatrix} 0 \\ -1 \\ 0 \end{pmatrix},\quad w_2 = \begin{pmatrix} 1 \\ -2 \\ 1 \end{pmatrix},\quad b_2 = 0.5,\quad t = 1.$$

Compute $L$, $\partial L/\partial w_2$, $\partial L/\partial W_1$, and $\partial L/\partial x$. Give $\partial L/\partial x$ as the final answer.
--- hint ---
Forward pass first: $z = (-1, 3, 5)$. Which hidden unit is inactive?
--- hint ---
Backward: $\delta_y = y - t$, $\delta_h = \delta_y w_2$, $\delta_z = \delta_h \odot \mathbf{1}[z > 0]$, $\partial L/\partial W_1 = \delta_z x^\top$, $\partial L/\partial x = W_1^\top \delta_z$.
--- solution ---
Forward: $z = (-1, 3, 5)$, $h = (0, 3, 5)$, $y = 0 - 6 + 5 + 0.5 = -0.5$, $L = \tfrac12(-1.5)^2 = 1.125$.

Backward: $\delta_y = -1.5$, so $\partial L/\partial w_2 = \delta_y h = (0, -4.5, -7.5)$ and $\partial L/\partial b_2 = -1.5$. Next $\delta_h = \delta_y w_2 = (-1.5, 3, -1.5)$ and, since the first unit is inactive, $\delta_z = (0, 3, -1.5)$. Then
$$\frac{\partial L}{\partial W_1} = \delta_z x^\top = \begin{pmatrix} 0 & 0 \\ 3 & 6 \\ -1.5 & -3 \end{pmatrix},\qquad \frac{\partial L}{\partial x} = W_1^\top \delta_z = \begin{pmatrix} 2 \cdot 3 + (-1)(-1.5) \\ 1 \cdot 3 + 3 \cdot (-1.5) \end{pmatrix} = \begin{pmatrix} 7.5 \\ -1.5 \end{pmatrix}.$$
A central-difference check with step $10^{-6}$ reproduces every entry.
