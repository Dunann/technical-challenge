Course review problems (algorithms, theory of computation, NLP, deep learning), difficulty 5.

=== PROBLEM ===
id: cc-treap-expected-depth
type: cs
difficulty: 5
category: course
title: Expected Depth of a Key in a Treap
source: MIT 6.1220 style · randomized data structures
url: https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/
tags: randomized algorithms, treaps, linearity of expectation
time: 20 min
answer: $\frac{13}{6}$
accept: 13/6 | 2.1667 | 2.167
--- statement ---
A treap stores the keys $1, 2, \dots, n$. Each key gets an independent uniformly random priority (ties have probability $0$), and the tree is a binary search tree on keys and a min-heap on priorities.

1. Prove that key $i \ne k$ is a proper ancestor of key $k$ if and only if $i$ has the smallest priority among the keys $\min(i,k), \dots, \max(i,k)$.
2. Conclude that the expected depth of key $k$ (the root has depth $0$) is $H_k + H_{n-k+1} - 2$, where $H_j = \sum_{r=1}^{j} 1/r$.
3. Evaluate it for $n = 7$, $k = 4$.
--- hint ---
The treap is the BST you get by inserting keys in increasing order of priority.
--- hint ---
Consider the first key, in priority order, from the interval between $i$ and $k$. Where do $i$ and $k$ end up relative to it?
--- solution ---
1. The treap equals the BST obtained by inserting keys in increasing priority order. Let $j$ be the first key inserted among $I = \{\min(i,k), \dots, \max(i,k)\}$. Until $j$ is inserted, no key of $I$ is present, so $i$, $j$ and $k$ follow the same search path (every key already present is either below or above all of $I$). When $j$ is inserted it lands at the end of that path. If $j = i$, then $k$ later follows the same path to $i$ and continues below it, so $i$ is an ancestor of $k$. If $j = k$, then $k$ is placed first and $i$ is not its ancestor. If $j$ lies strictly between, then $i$ and $k$ go into different subtrees of $j$ and neither is an ancestor of the other.

2. By part 1, $\Pr[i \text{ is an ancestor of } k] = 1/(\abs{i-k}+1)$, since each of the $\abs{i-k}+1$ keys in the interval is equally likely to have the smallest priority. By linearity of expectation,
$$\E[\operatorname{depth}(k)] = \sum_{i<k} \frac{1}{k-i+1} + \sum_{i>k} \frac{1}{i-k+1} = (H_k - 1) + (H_{n-k+1} - 1).$$

3. For $n = 7$, $k = 4$: $2(H_4 - 1) = 2 \cdot \frac{13}{12} = \frac{13}{6} \approx 2.17$. (Averaging over all $7!$ priority orders gives the same value.)

=== PROBLEM ===
id: cc-universal-hashing-family
type: cs
difficulty: 5
category: course
title: The Carter–Wegman Family Is Universal
source: MIT 6.1220 style · CLRS (3rd ed.) §11.3.3
url: https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/
tags: hashing, universal hashing, probability
time: 25 min
--- statement ---
Let $p$ be a prime, $m < p$, and for $a \in \{1, \dots, p-1\}$, $b \in \{0, \dots, p-1\}$ define
$$h_{a,b}(x) = \big((ax + b) \bmod p\big) \bmod m, \qquad x \in \{0, \dots, p-1\}.$$

1. Prove that $\mathcal H = \{h_{a,b}\}$ is universal: for all $x \ne y$, $\Pr_{a,b}[h_{a,b}(x) = h_{a,b}(y)] \le 1/m$.
2. Conclude that hashing $n$ fixed keys into $m$ buckets with a random $h \in \mathcal H$ gives at most $\binom{n}{2}/m$ colliding pairs in expectation.
3. Show that if $a = 0$ were also allowed, the family would no longer be universal for $p = 5$, $m = 2$.
--- hint ---
Fix $x \ne y$ and set $r = (ax+b) \bmod p$, $s = (ay+b) \bmod p$. What does the map $(a,b) \mapsto (r,s)$ look like?
--- hint ---
For a fixed $r$, how many $s \ne r$ in $\{0,\dots,p-1\}$ satisfy $s \equiv r \pmod m$?
--- solution ---
1. Fix $x \ne y$. Since $r - s \equiv a(x - y) \pmod p$ and $a \ne 0$, $x - y \ne 0$ in the field $\Z_p$, we get $r \ne s$. Conversely, given $r \ne s$, the system $ax + b \equiv r$, $ay + b \equiv s$ has the unique solution $a = (r-s)(x-y)^{-1}$, $b = r - ax$, and $a \ne 0$. So $(a, b) \mapsto (r, s)$ is a bijection from the $p(p-1)$ choices of $(a,b)$ onto the $p(p-1)$ ordered pairs with $r \ne s$, and $(r,s)$ is uniform over them.

A collision means $r \equiv s \pmod m$. For a fixed $r$, the number of $s \ne r$ in $\{0, \dots, p-1\}$ with $s \equiv r \pmod m$ is at most $\ceil{p/m} - 1 \le (p-1)/m$. So
$$\Pr[\text{collision}] \le \frac{p \cdot (p-1)/m}{p(p-1)} = \frac1m.$$

2. Let $X = \sum_{x<y} \mathbf 1[h(x) = h(y)]$ over the $\binom n2$ pairs of keys. By linearity, $\E[X] \le \binom n2 /m$.

3. With $a = 0$ allowed there are $25$ functions. For $a = 0$ every pair collides ($5$ functions). For $a \ne 0$, $(r, s)$ is uniform over the $20$ ordered pairs with $r \ne s$; residues $\{0,2,4\}$ and $\{1,3\}$ give $3 \cdot 2 + 2 \cdot 1 = 8$ colliding pairs. So any $x \ne y$ collide with probability $13/25 > 1/2$.

=== PROBLEM ===
id: cc-substring-language-not-cf
type: cs
difficulty: 5
category: course
title: The Substring Language Is Not Context-Free
source: MIT 18.404 style · adapted from Sipser, Chapter 2 exercises
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: context-free languages, pumping lemma
time: 25 min
--- statement ---
Prove that
$$L = \{ w\#t : w, t \in \{a,b\}^* \text{ and } w \text{ is a substring of } t \}$$
is not context-free.
--- hint ---
Use the pumping lemma for CFLs with $s = a^p b^p \# a^p b^p$.
--- hint ---
Split into cases by where the window $vxy$ (of length at most $p$) sits: entirely left of $\#$, entirely right of $\#$, or straddling $\#$.
--- solution ---
Suppose $L$ is context-free with pumping length $p$, and let $s = a^pb^p\#a^pb^p \in L$. Write $s = uvxyz$ with $\abs{vxy} \le p$, $\abs{vy} \ge 1$, and $uv^ixy^iz \in L$ for all $i \ge 0$.

If $v$ or $y$ contains $\#$, then $uv^0xy^0z$ has no $\#$ and is not in $L$. Otherwise:

- **$vxy$ lies left of $\#$.** Pumping up to $i = 2$ makes $\abs{w} > 2p = \abs{t}$, so $w$ cannot be a substring of $t$.
- **$vxy$ lies right of $\#$.** Pumping down to $i = 0$ makes $\abs{t} < 2p = \abs{w}$.
- **$vxy$ straddles $\#$, with $\#$ inside $x$.** Since $\abs{vxy} \le p$, $v$ is a block of $b$'s at the end of $w$ and $y$ is a block of $a$'s at the start of $t$. If $v \ne \varepsilon$, pump up: $w = a^p b^{p+\abs{v}}$ while $t = a^{p + \abs{y}} b^p$ contains no run of more than $p$ $b$'s, so $w$ is not a substring. If $v = \varepsilon$, then $y \ne \varepsilon$; pump down: $t = a^{p - \abs{y}} b^p$ is shorter than $w = a^p b^p$.

Every case leaves $L$, contradicting the pumping lemma. So $L$ is not context-free.

=== PROBLEM ===
id: cc-cky-counting-pp-attachments
type: cs
difficulty: 5
category: course
title: Counting Parses With CKY
source: Original
url: https://web.stanford.edu/~jurafsky/slp3/
tags: parsing, cky, dynamic programming, ambiguity
time: 25 min
answer: $14$
accept: 14
--- statement ---
Consider the grammar in Chomsky normal form

```text
S   -> NP VP
VP  -> V NP | VP PP
NP  -> NP PP | Det N | I
PP  -> P NP
V   -> saw
Det -> the
N   -> man | telescope | park | hill
P   -> with | in | on
```

How many distinct parse trees does the sentence `I saw the man with the telescope in the park on the hill` have? Use the CKY algorithm, storing in each cell the number of ways each nonterminal can derive the span.
--- hint ---
Start with shorter sentences: `I saw the man with the telescope` has $2$ parses. How many does the version with two prepositional phrases have?
--- hint ---
Fill $\text{count}[i,j,A] = \sum_{k} \sum_{A \to BC} \text{count}[i,k,B] \cdot \text{count}[k,j,C]$ for spans of increasing length.
--- solution ---
Write the words as positions $0$–$13$: `I` $(0,1)$, `saw` $(1,2)$, the object `the man` $(2,4)$, then PPs at $(4,7)$, $(7,10)$, $(10,13)$. Each base NP like `the man` has one parse.

Running CKY with counts gives, for the noun phrases and verb phrases that start at `the man` and `saw`:

| span ends after | NP from `the man` | VP from `saw` |
|---|---|---|
| `man` | 1 | 1 |
| `telescope` | 1 | 2 |
| `park` | 2 | 5 |
| `hill` | 5 | 14 |

For example, the VP over the first two PPs is either $V$ + the NP over everything ($2$ ways), or VP PP where the inner VP ends after `telescope` ($2 \cdot 1$) or after `man` and the PP is `with the telescope in the park`, which itself has $1$ parse (`in the park` attaches inside it). That gives $2 + 2 + 1 = 5$. The top cell is $S = NP(\text{I}) \cdot VP = 14$.

So the sentence has $14$ parses.
--- notes ---
With $k$ prepositional phrases after the object this grammar gives $1, 2, 5, 14, 42, \dots$ parses, the Catalan numbers $C_{k+1}$. The number of parses grows exponentially, which is why CKY stores counts or probabilities per cell instead of enumerating trees.

=== PROBLEM ===
id: cc-rope-relative-position
type: cs
difficulty: 5
category: course
title: Rotary Position Embeddings Depend Only on Offsets
source: MIT 6.4610 style · Su et al., RoFormer (2021)
url: https://arxiv.org/abs/2104.09864
tags: transformers, attention, positional encoding
time: 20 min
answer: $\cos 3 + \cos 0.03 \approx 0.00956$
accept: 0.00956 | 0.0096
--- statement ---
Rotary position embeddings (RoPE) act on a query or key $u \in \R^d$ ($d$ even) at position $m$ by rotating each coordinate pair $(u_{2i-1}, u_{2i})$ by the angle $m\theta_i$:
$$R_m u = \big(\dots,\ u_{2i-1}\cos m\theta_i - u_{2i}\sin m\theta_i,\ u_{2i-1}\sin m\theta_i + u_{2i}\cos m\theta_i,\ \dots\big).$$
The attention logit between a query $q$ at position $m$ and a key $k$ at position $n$ is $\langle R_m q, R_n k\rangle$.

1. Prove that $\langle R_m q, R_n k\rangle = \langle q, R_{n-m} k\rangle$, so the logit depends on the positions only through $n - m$, and that $\norm{R_m u} = \norm{u}$.
2. With $d = 4$, $\theta = (1, 1/100)$ and $q = k = (1, 0, 1, 0)$, compute the logit for the query at position $5$ and the key at position $2$.
--- hint ---
$R_m$ is block diagonal with $2 \times 2$ rotation blocks, so $R_m^\top = R_{-m}$ and $R_a R_b = R_{a+b}$.
--- hint ---
Equivalently, view each pair as a complex number $z_i = u_{2i-1} + \mathrm{i}\, u_{2i}$; rotation multiplies it by $e^{\mathrm{i} m\theta_i}$.
--- solution ---
1. $R_m$ is block diagonal with blocks $\begin{pmatrix} \cos m\theta_i & -\sin m\theta_i \\ \sin m\theta_i & \cos m\theta_i \end{pmatrix}$. Each block is orthogonal, rotations by angles add, and the inverse of rotation by $m\theta_i$ is rotation by $-m\theta_i$. Hence $R_m^\top R_n = R_{-m}R_n = R_{n-m}$, and
$$\langle R_m q, R_n k\rangle = q^\top R_m^\top R_n k = q^\top R_{n-m} k.$$
Orthogonality also gives $\norm{R_m u} = \norm u$. In complex form the logit is $\operatorname{Re}\sum_i \bar{z}_i(q)\, z_i(k)\, e^{\mathrm{i}(n-m)\theta_i}$.

2. The offset is $n - m = -3$. With $z_1(q) = z_1(k) = 1$ and $z_2(q) = z_2(k) = 1$, the logit is $\cos(3 \cdot 1) + \cos(3/100) \approx -0.98999 + 0.99955 = 0.00956$. The fast-rotating pair has nearly cancelled the slow one at this offset.

=== PROBLEM ===
id: cc-gpt2-small-parameter-count
type: cs
difficulty: 5
category: course
title: Counting the Parameters of GPT-2 Small
source: Original
tags: transformers, parameter counting, kv cache
time: 20 min
answer: $124{,}439{,}808$
accept: 124439808 | 124,439,808
--- statement ---
GPT-2 small is a decoder-only transformer with vocabulary $V = 50257$, context length $1024$, model width $d = 768$, $12$ layers, $12$ heads, and MLP width $4d = 3072$. It has learned token and position embeddings, the output layer is tied to the token embedding, every linear layer has a bias, and there is a LayerNorm (gain and bias) before attention and before the MLP in each block plus one final LayerNorm. Attention uses one fused $d \times 3d$ projection for $Q, K, V$ and a $d \times d$ output projection.

1. Count the parameters exactly.
2. How many bytes does the KV cache take per token in 16-bit floats, and for a full $1024$-token context?
3. Estimate the training FLOPs per token, ignoring attention-score computation.
--- hint ---
Per block: two LayerNorms, the QKV projection, the attention output projection, and two MLP linear layers, each with biases.
--- hint ---
A block has $12d^2 + 13d$ parameters.
--- solution ---
1. Embeddings: $50257 \cdot 768 = 38{,}597{,}376$ (tokens) and $1024 \cdot 768 = 786{,}432$ (positions). Each block has
   - two LayerNorms: $2 \cdot 2d = 3072$,
   - QKV: $d \cdot 3d + 3d = 1{,}771{,}776$, output projection: $d^2 + d = 590{,}592$,
   - MLP: $d \cdot 4d + 4d = 2{,}362{,}368$ and $4d \cdot d + d = 2{,}360{,}064$,

   for a total of $12d^2 + 13d = 7{,}087{,}872$. Twelve blocks give $85{,}054{,}464$, and the final LayerNorm adds $1536$. The tied output head adds nothing. Total:
   $$38{,}597{,}376 + 786{,}432 + 85{,}054{,}464 + 1536 = 124{,}439{,}808.$$

2. Each layer caches one key and one value vector of size $d$ per token: $2 \cdot 12 \cdot 768 = 18{,}432$ numbers, or $36{,}864$ bytes per token. For $1024$ tokens that is $37{,}748{,}736$ bytes $= 36$ MiB per sequence.

3. A forward pass costs about $2N$ FLOPs per token and the backward pass about $4N$, so training costs about $6N \approx 7.5 \times 10^8$ FLOPs per token. (The token embedding matrix is used as a $768 \times 50257$ matrix multiply in the tied output head, so counting it is right; only the $0.8$M position-embedding parameters are overcounted.)

=== PROBLEM ===
id: cc-chinchilla-parametric-optimum
type: cs
difficulty: 5
category: course
title: Compute-Optimal Model Size From the Chinchilla Fit
source: MIT 6.7960 style · Hoffmann et al. (2022), Approach 3
url: https://arxiv.org/abs/2203.15556
tags: scaling laws, optimization
time: 25 min
answer: $N_{\text{opt}} \approx 3.2 \times 10^{10}$ parameters (with $D_{\text{opt}} \approx 3.0 \times 10^{12}$ tokens)
accept: 3.2e10 | 3.22e10 | 32000000000 | 32 billion
--- statement ---
The Chinchilla paper fits the final pretraining loss of a model with $N$ parameters trained on $D$ tokens as
$$L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}},$$
with $E = 1.69$, $A = 406.4$, $B = 410.7$, $\alpha = 0.34$, $\beta = 0.28$. Training costs $C \approx 6ND$ FLOPs.

1. Minimize $L$ subject to $6ND = C$ and show that $N_{\text{opt}} = G\,(C/6)^{a}$ with $a = \beta/(\alpha + \beta)$ and $G = \big(\alpha A/(\beta B)\big)^{1/(\alpha+\beta)}$.
2. Evaluate $N_{\text{opt}}$ and $D_{\text{opt}}$ for $C = 5.76 \times 10^{23}$ FLOPs (Gopher's budget).
3. Compare with the rule of thumb $D \approx 20N$.
--- hint ---
Substitute $D = C/(6N)$ and set the derivative with respect to $N$ to zero.
--- hint ---
The first-order condition is $\alpha A N^{-\alpha} = \beta B D^{-\beta}$.
--- solution ---
1. With $D = C/(6N)$, $L = E + AN^{-\alpha} + B(C/6)^{-\beta}N^{\beta}$. Setting $dL/dN = 0$:
$$\alpha A N^{-\alpha - 1} = \beta B (C/6)^{-\beta} N^{\beta - 1} \iff N^{\alpha+\beta} = \frac{\alpha A}{\beta B}(C/6)^{\beta},$$
so $N_{\text{opt}} = G\,(C/6)^{\beta/(\alpha+\beta)}$ with $G = (\alpha A/(\beta B))^{1/(\alpha+\beta)}$. The second derivative is positive, so this is the minimum. Symmetrically, $D_{\text{opt}} = G^{-1}(C/6)^{\alpha/(\alpha+\beta)}$.

2. $\alpha A/(\beta B) = 138.18/115.0 \approx 1.2016$, so $G \approx 1.2016^{1/0.62} \approx 1.345$, and $a = 0.28/0.62 \approx 0.452$. With $C/6 = 9.6 \times 10^{22}$,
$$N_{\text{opt}} \approx 1.345 \cdot (9.6 \times 10^{22})^{0.452} \approx 3.2 \times 10^{10}, \qquad D_{\text{opt}} = \frac{C}{6N_{\text{opt}}} \approx 3.0 \times 10^{12}.$$
That is about $32$B parameters on $3$T tokens, roughly $93$ tokens per parameter.

3. The rule $D = 20N$ gives $N = \sqrt{C/120} \approx 6.9 \times 10^{10}$, close to Chinchilla's actual $70$B parameters and $1.4$T tokens. The parametric fit (Approach 3) favors smaller models than the paper's other two approaches, so the answer depends on which fit you trust.
--- notes ---
Besiroglu et al. (2024), "Chinchilla Scaling: A replication attempt", refit the Approach 3 data and found estimates more consistent with the $20$ tokens per parameter rule.
