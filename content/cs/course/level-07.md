Course review problems (algorithms, theory of computation, NLP, deep learning), difficulty 7.

=== PROBLEM ===
id: cc-karger-min-cut
type: cs
difficulty: 7
category: course
title: Karger's Contraction Algorithm and the Number of Min Cuts
source: MIT 6.1220 style · Motwani–Raghavan §1.1, Karger (1993)
url: https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/
tags: randomized algorithms, min cut, graphs
time: 1 hr
--- statement ---
Karger's algorithm takes a connected multigraph $G$ on $n$ vertices and repeatedly contracts a uniformly random edge (merging its endpoints and deleting self-loops, keeping parallel edges) until two vertices remain; it outputs the cut between them.

1. Fix a minimum cut $C$. Prove that the algorithm outputs exactly $C$ with probability at least $\binom n2^{-1} = \frac{2}{n(n-1)}$.
2. Conclude that every graph has at most $\binom n2$ minimum cuts, and show this is tight.
3. How many independent runs make the probability of missing a minimum cut at most $1/n$? What is the total running time if one run takes $O(n^2)$?
--- hint ---
If the min cut has size $k$, every vertex has degree at least $k$. What does that say about the number of edges?
--- hint ---
Contraction never creates new cuts: every cut of the contracted graph is a cut of $G$, so the min cut size stays $k$ while $C$ survives.
--- solution ---
1. Let $\abs C = k$. Every vertex has degree at least $k$ (its star is a cut), so $G$ has at least $nk/2$ edges and a random edge lies in $C$ with probability at most $2/n$. After $i$ contractions in which no edge of $C$ was picked, the graph has $n - i$ vertices, $C$ is still a cut, and every cut of the contracted graph is a cut of $G$, so its min cut is still $k$, it has at least $(n-i)k/2$ edges, and the next contraction hits $C$ with probability at most $2/(n-i)$. The output is $C$ iff no edge of $C$ is ever contracted, so
$$\Pr[\text{output } C] \ge \prod_{i=0}^{n-3}\Big(1 - \frac{2}{n-i}\Big) = \prod_{j=3}^{n} \frac{j-2}{j} = \frac{2}{n(n-1)}.$$

2. The events "the output is $C$" for different min cuts $C$ are disjoint, so their probabilities, each at least $\binom n2^{-1}$, sum to at most $1$. Hence there are at most $\binom n2$ min cuts. The cycle $C_n$ has min cut $2$, and removing any $2$ of its $n$ edges gives a min cut, so it has exactly $\binom n2$ min cuts.

3. After $T$ runs, the probability that none outputs a fixed min cut is at most $(1 - \binom n2^{-1})^T \le e^{-T/\binom n2}$. Taking $T = \binom n2 \ln n$ makes this at most $1/n$. With $O(n^2)$ per run, the total is $O(n^4 \log n)$. (Karger–Stein recursion brings this down to $O(n^2 \log^3 n)$.)

=== PROBLEM ===
id: cc-cook-levin-theorem
type: cs
difficulty: 7
category: course
title: Prove the Cook–Levin Theorem
source: MIT 18.404 style · Sipser §7.4
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: np-completeness, sat, cook-levin, reductions
time: 1 hr
--- statement ---
Prove that $\mathrm{SAT}$ is NP-complete: show $\mathrm{SAT} \in \mathrm{NP}$, and for every $A \in \mathrm{NP}$ give a polynomial-time reduction $w \mapsto \phi_w$ with $w \in A \iff \phi_w$ is satisfiable. Then show that $3\mathrm{SAT}$ is NP-complete.
--- hint ---
Let $N$ be an NTM deciding $A$ in time $n^k - 3$. An accepting computation fits in an $n^k \times n^k$ table whose rows are configurations.
--- hint ---
Use variables $x_{i,j,s}$ meaning "cell $(i,j)$ contains symbol $s$". Correctness of the whole table can be checked locally, one $2 \times 3$ window at a time.
--- solution ---
$\mathrm{SAT} \in \mathrm{NP}$: a satisfying assignment is a certificate checkable in linear time.

**Hardness.** Let $N$ decide $A$ in time $n^k - 3$, with states $Q$ and tape alphabet $\Gamma$. A *tableau* is an $n^k \times n^k$ table whose rows are configurations, each written as $\# \cdots \#$ with the state symbol placed just left of the scanned cell; its first row is the start configuration on $w$ and each row follows from the previous by a legal move (repeat the last row after halting). Let $C = Q \cup \Gamma \cup \{\#\}$ and introduce variables $x_{i,j,s}$ for $1 \le i,j \le n^k$, $s \in C$. Set $\phi_w = \phi_{\text{cell}} \wedge \phi_{\text{start}} \wedge \phi_{\text{accept}} \wedge \phi_{\text{move}}$:

- $\phi_{\text{cell}}$: each cell holds exactly one symbol: $\bigwedge_{i,j}\big[\bigvee_s x_{i,j,s} \wedge \bigwedge_{s \ne t}(\overline{x_{i,j,s}} \vee \overline{x_{i,j,t}})\big]$.
- $\phi_{\text{start}}$: row $1$ is $\#\, q_0\, w_1 \cdots w_n \sqcup \cdots \sqcup\, \#$, a conjunction of single literals.
- $\phi_{\text{accept}}$: $\bigvee_{i,j} x_{i,j,q_{\text{accept}}}$.
- $\phi_{\text{move}}$: every $2 \times 3$ window is *legal*, meaning consistent with $N$'s transition function. For each window position, this is an OR over the constant number of legal window contents of an AND of six literals.

**Key claim.** If row $i$ is a configuration and every window between rows $i$ and $i+1$ is legal, then row $i+1$ is a configuration that legally follows row $i$. Away from the state symbol, legal windows force the middle cell to be copied; around the state symbol, the windows covering it force the update prescribed by one transition, and overlapping windows force all of them to use the same transition since the state symbol in row $i+1$ must appear consistently. By induction on $i$, a satisfying assignment encodes an accepting computation; conversely an accepting computation gives a tableau satisfying $\phi_w$.

**Size.** There are $n^{2k}$ cells and $\abs C$ is a constant, so $\phi_{\text{cell}}$, $\phi_{\text{accept}}$, $\phi_{\text{move}}$ have size $O(n^{2k})$ and $\phi_{\text{start}}$ has size $O(n^k)$. Each piece is written by a simple loop, so the reduction runs in polynomial time.

**3SAT.** $\phi_{\text{cell}}$, $\phi_{\text{start}}$, $\phi_{\text{accept}}$ are already in CNF. Each window constraint is a constant-size formula, so it converts (by distributing) into a constant-size CNF; then $\phi_w$ is in CNF with polynomial size. Split each clause $(\ell_1 \vee \cdots \vee \ell_r)$ with $r > 3$ into $(\ell_1 \vee \ell_2 \vee z_1)(\overline{z_1} \vee \ell_3 \vee z_2)\cdots(\overline{z_{r-3}} \vee \ell_{r-1} \vee \ell_r)$ with new variables, which preserves satisfiability; pad short clauses by repeating literals. This gives $\mathrm{SAT} \le_p 3\mathrm{SAT}$, and $3\mathrm{SAT} \in \mathrm{NP}$.

=== PROBLEM ===
id: cc-min-tm-not-recognizable
type: cs
difficulty: 7
category: course
title: Minimal Turing Machines Cannot Be Enumerated
source: MIT 18.404 style · Sipser §6.1 and Chapter 6 exercises
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: recursion theorem, recognizability, kolmogorov complexity
time: 1 hr
--- statement ---
Call $M$ *minimal* if no Turing machine with a shorter description recognizes the same language, and let $\mathit{MIN}_{TM} = \{\langle M\rangle : M \text{ is minimal}\}$.

1. Using the recursion theorem, give a short proof that $A_{TM}$ is undecidable.
2. Prove that $\mathit{MIN}_{TM}$ is infinite.
3. Prove that no infinite subset of $\mathit{MIN}_{TM}$ is Turing-recognizable. In particular $\mathit{MIN}_{TM}$ is not Turing-recognizable.
--- hint ---
The recursion theorem lets a machine obtain its own description $\langle C \rangle$ and then compute with it.
--- hint ---
For part 3, a recognizable language has an enumerator. Build a machine that searches the enumeration for a machine whose description is longer than its own.
--- solution ---
**Recursion theorem.** For any TM $T$ computing a function $t(a, w)$ there is a TM $R$ with $R(w) = t(\langle R\rangle, w)$; informally, a machine may begin with "obtain own description".

1. Suppose $H$ decides $A_{TM}$. Let $B$ = "On input $w$: obtain $\langle B\rangle$; run $H$ on $\langle B, w\rangle$; do the opposite of its answer." Then $B$ accepts $w$ iff $H$ says $B$ rejects $w$, a contradiction.

2. There are infinitely many distinct recognizable languages (for example $\{0^i\}$ for each $i$), and each has a machine of minimal description length, which is minimal. Distinct languages give distinct minimal machines, so $\mathit{MIN}_{TM}$ is infinite.

3. Let $B \subseteq \mathit{MIN}_{TM}$ be infinite and suppose an enumerator $E$ prints exactly $B$. Let $C$ be the machine:

   "On input $w$: (a) obtain own description $\langle C\rangle$; (b) run $E$ until it prints some $\langle D\rangle$ with $\abs{\langle D\rangle} > \abs{\langle C\rangle}$; (c) simulate $D$ on $w$."

   Step (b) halts because $B$ is infinite while only finitely many descriptions have length at most $\abs{\langle C\rangle}$, and it finds the same $D$ for every $w$. So $L(C) = L(D)$ with $\abs{\langle C\rangle} < \abs{\langle D\rangle}$, contradicting $D \in \mathit{MIN}_{TM}$. Hence no infinite subset is recognizable; with part 2, $\mathit{MIN}_{TM}$ itself is not recognizable.
--- notes ---
The same argument shows that no Turing machine can output infinitely many strings of high Kolmogorov complexity, a form of Berry's paradox.

=== PROBLEM ===
id: cc-sgns-shifted-pmi
type: cs
difficulty: 7
category: course
title: Skip-Gram With Negative Sampling Factorizes Shifted PMI
source: MIT 6.4610 style · Levy & Goldberg (2014)
tags: word2vec, negative sampling, word embeddings, pmi
time: 1 hr
answer: $\ln 3 \approx 1.099$
accept: ln3 | ln(3) | 1.0986 | 1.099
--- statement ---
Skip-gram with negative sampling (SGNS) learns word vectors $\vec w$ and context vectors $\vec c$ by maximizing
$$\ell = \sum_{w}\sum_{c} \#(w,c)\Big[\log\sigma(\vec w\cdot\vec c) + k\,\E_{c_N \sim P_D}\log\sigma(-\vec w\cdot\vec c_N)\Big],$$
where $\#(w,c)$ counts word–context pairs in the corpus $D$, $\abs D = \sum_{w,c}\#(w,c)$, $\#(w) = \sum_c \#(w,c)$, $\#(c) = \sum_w \#(w,c)$, and negatives are drawn from $P_D(c) = \#(c)/\abs D$.

1. Assume the dimension is large enough that each dot product $x_{wc} = \vec w \cdot \vec c$ can be set independently. Show that the optimum is
$$x_{wc} = \log\frac{\#(w,c)\,\abs D}{\#(w)\,\#(c)} - \log k = \mathrm{PMI}(w,c) - \log k.$$
2. Evaluate the optimal $\vec w \cdot \vec c$ when $\#(w,c) = 30$, $\#(w) = 200$, $\#(c) = 500$, $\abs D = 50{,}000$, $k = 5$.
3. What happens for pairs with $\#(w,c) = 0$, and how does this motivate the "shifted positive PMI" matrix?
--- hint ---
Expand the expectation and collect every term of $\ell$ that involves a particular pair $(w, c)$, including the times $c$ appears as a negative sample for $w$.
--- hint ---
Use $\frac{d}{dx}\log\sigma(x) = \sigma(-x)$ and $\frac{d}{dx}\log\sigma(-x) = -\sigma(x)$.
--- solution ---
1. The negative-sampling term for word $w$ is $k\,\#(w)\,\E_{c_N}\log\sigma(-\vec w\cdot\vec c_N) = k\,\#(w)\sum_c \frac{\#(c)}{\abs D}\log\sigma(-\vec w\cdot\vec c)$. So the terms involving the pair $(w,c)$ are
$$\ell_{wc}(x) = \#(w,c)\log\sigma(x) + k\,\frac{\#(w)\#(c)}{\abs D}\log\sigma(-x).$$
Setting $\ell_{wc}'(x) = \#(w,c)\,\sigma(-x) - k\frac{\#(w)\#(c)}{\abs D}\sigma(x) = 0$ and using $\sigma(x)/\sigma(-x) = e^x$:
$$e^{x} = \frac{\#(w,c)\,\abs D}{k\,\#(w)\#(c)} \quad\Longrightarrow\quad x = \mathrm{PMI}(w,c) - \log k.$$
$\ell_{wc}$ is concave in $x$ (sum of concave functions), so this is the maximum.

2. $\mathrm{PMI} = \ln\frac{30 \cdot 50000}{200 \cdot 500} = \ln 15$, so $x = \ln 15 - \ln 5 = \ln 3 \approx 1.099$.

3. If $\#(w,c) = 0$ the objective $k\frac{\#(w)\#(c)}{\abs D}\log\sigma(-x)$ increases as $x \to -\infty$, matching $\mathrm{PMI} = -\infty$. The implicit matrix is dense and has infinite entries, so it cannot be factorized directly. Replacing it by $\max(\mathrm{PMI}(w,c) - \log k, 0)$ (shifted positive PMI) gives a sparse finite matrix that can be factorized with an SVD and performs comparably to SGNS on similarity tasks.
--- notes ---
Reference: O. Levy and Y. Goldberg, "Neural Word Embedding as Implicit Matrix Factorization", NeurIPS 2014. Word2vec in practice draws negatives from the unigram distribution raised to the power $3/4$, which changes $\#(c)$ in the formula to a smoothed count.

=== PROBLEM ===
id: cc-speculative-decoding
type: cs
difficulty: 7
category: course
title: Speculative Decoding Samples Exactly From the Target
source: MIT 6.4610 style · Leviathan, Kalman & Matias (2023)
url: https://arxiv.org/abs/2211.17192
tags: decoding, sampling, rejection sampling, inference
time: 50 min
answer: $\frac{1 - 0.7^5}{0.3} \approx 2.773$ tokens per target call
accept: 2.773 | 2.7731 | 2.77
--- statement ---
In speculative decoding, a cheap draft model with next-token distribution $q$ proposes a token $x \sim q$. The token is accepted with probability $\min\big(1, p(x)/q(x)\big)$, where $p$ is the target model's distribution. If it is rejected, a replacement is drawn from
$$p'(x) = \frac{\max(0,\ p(x) - q(x))}{\sum_y \max(0,\ p(y) - q(y))}.$$

1. Prove that the emitted token has distribution exactly $p$.
2. Show that the acceptance probability is $\alpha = \sum_x \min(p(x), q(x)) = 1 - \mathrm{TV}(p, q)$.
3. The draft proposes $\gamma$ tokens; the target scores all of them in one forward pass and the tokens are checked left to right. The first rejected token is replaced by a sample from $p'$ and the rest are discarded; if all $\gamma$ are accepted, one extra token is sampled from the target's next distribution. Assuming every check succeeds independently with probability $\alpha$, show that the expected number of tokens emitted per target forward pass is $(1 - \alpha^{\gamma+1})/(1 - \alpha)$.
4. Evaluate it for $p = (0.5, 0.3, 0.2)$, $q = (0.2, 0.5, 0.3)$ and $\gamma = 4$.
--- hint ---
$\Pr[\text{emit } x] = q(x)\min(1, p(x)/q(x)) + \Pr[\text{reject}]\,p'(x)$. Simplify each term.
--- hint ---
The number of tokens emitted is one more than the number of accepted draft tokens.
--- solution ---
1. $q(x)\min(1, p(x)/q(x)) = \min(p(x), q(x))$, so $\Pr[\text{reject}] = 1 - \sum_y \min(p(y),q(y)) = \sum_y \max(0, p(y) - q(y))$, using $\sum_y p(y) = \sum_y \min(p,q) + \sum_y \max(0, p - q)$. Hence $\Pr[\text{reject}]\,p'(x) = \max(0, p(x) - q(x))$ and
$$\Pr[\text{emit } x] = \min(p(x), q(x)) + \max(0, p(x) - q(x)) = p(x).$$

2. $\alpha = \sum_x \min(p(x), q(x))$. Since $\sum_x \max(0, p(x) - q(x)) = \mathrm{TV}(p, q)$, we get $\alpha = 1 - \mathrm{TV}(p,q)$.

3. Let $A$ be the number of accepted draft tokens before the first rejection, capped at $\gamma$. Then $\Pr[A \ge i] = \alpha^i$ for $0 \le i \le \gamma$, and exactly $A + 1$ tokens are emitted (the replacement, or the extra token when $A = \gamma$). So
$$\E[A + 1] = 1 + \sum_{i=1}^{\gamma}\alpha^i = \sum_{i=0}^{\gamma} \alpha^i = \frac{1 - \alpha^{\gamma+1}}{1 - \alpha}.$$
By part 1 applied token by token, the emitted sequence has exactly the target distribution.

4. $\alpha = \min(0.5, 0.2) + \min(0.3, 0.5) + \min(0.2, 0.3) = 0.7$. With $\gamma = 4$: $(1 - 0.7^5)/0.3 = 0.83193/0.3 \approx 2.773$ tokens per target pass. Here $p' = (1, 0, 0)$, since only the first token is under-proposed. A simulation of the procedure matches both the output distribution $p$ and the mean of $2.77$.

=== PROBLEM ===
id: cc-policy-gradient-optimal-baseline
type: cs
difficulty: 7
category: course
title: Policy Gradients and the Variance-Minimizing Baseline
source: MIT 6.7960 style · Sutton & Barto §13.2–13.4 (example is original)
tags: reinforcement learning, policy gradient, variance reduction
time: 1 hr
answer: $b^* = 0.2$, giving variance $0$
accept: 0.2 | 1/5
--- statement ---
1. For an episodic task with trajectories $\tau = (s_0, a_0, r_0, \dots, s_{T-1}, a_{T-1}, r_{T-1})$ and $J(\theta) = \E_{\tau\sim\pi_\theta}\big[\sum_t r_t\big]$, prove that
$$\nabla_\theta J = \E_\tau\Big[\sum_{t} \nabla_\theta\log\pi_\theta(a_t\mid s_t)\, G_t\Big], \qquad G_t = \sum_{t' \ge t} r_{t'}.$$
2. Show that replacing $G_t$ by $G_t - b(s_t)$ for any function $b$ of the state keeps the estimator unbiased.
3. In a one-step bandit with actions $\{0, 1\}$, $\pi_\theta(1) = \sigma(\theta)$, and deterministic rewards $R(1) = 1$, $R(0) = 0$, consider the single-sample estimator $\hat g = \nabla_\theta\log\pi_\theta(a)\,\big(R(a) - b\big)$ with a constant $b$. At $\theta$ with $\sigma(\theta) = 0.8$, find the $b$ that minimizes $\Var(\hat g)$ and the resulting variance. Compare with $b = 0$ and $b = \E[R]$.
--- hint ---
For part 1, write $\nabla_\theta p_\theta(\tau) = p_\theta(\tau)\nabla_\theta\log p_\theta(\tau)$; the dynamics do not depend on $\theta$. Then show that rewards before time $t$ do not interact with the score at time $t$.
--- hint ---
For a constant baseline, $\Var(\hat g) = \E[s^2(R - b)^2] - (\nabla J)^2$ where $s = \nabla_\theta \log\pi_\theta(a)$. Minimize over $b$.
--- solution ---
1. $p_\theta(\tau) = \rho(s_0)\prod_t \pi_\theta(a_t\mid s_t)P(s_{t+1}\mid s_t, a_t)$, so $\nabla_\theta\log p_\theta(\tau) = \sum_t \nabla_\theta\log\pi_\theta(a_t\mid s_t)$. Then
$$\nabla J = \int \nabla p_\theta(\tau) R(\tau)\,d\tau = \E\Big[\sum_t \nabla\log\pi_\theta(a_t\mid s_t)\sum_{t'} r_{t'}\Big].$$
For $t' < t$, condition on the history $h_t$ up to $s_t$: $r_{t'}$ is fixed and $\E[\nabla\log\pi_\theta(a_t\mid s_t)\mid h_t] = \sum_a \nabla\pi_\theta(a\mid s_t) = \nabla 1 = 0$. So those terms vanish and only $G_t$ remains.

2. The same identity gives $\E[\nabla\log\pi_\theta(a_t\mid s_t)\,b(s_t)] = \E\big[b(s_t)\,\E[\nabla\log\pi_\theta(a_t\mid s_t)\mid s_t]\big] = 0$.

3. The scores are $s(1) = 1 - \sigma(\theta) = 0.2$ and $s(0) = -\sigma(\theta) = -0.8$. The mean $\nabla J = \E[sR] = 0.8 \cdot 0.2 = 0.16$ does not depend on $b$, and $\E[s^2(R-b)^2]$ is minimized at
$$b^* = \frac{\E[s^2 R]}{\E[s^2]} = \frac{0.8 \cdot 0.04 \cdot 1}{0.8 \cdot 0.04 + 0.2 \cdot 0.64} = \frac{0.032}{0.16} = 0.2.$$
With $b = 0.2$: $\hat g(1) = 0.2 \cdot 0.8 = 0.16$ and $\hat g(0) = (-0.8)(-0.2) = 0.16$, so the estimator is constant and the variance is $0$. With $b = 0$ the variance is $0.032 - 0.0256 = 0.0064$, and with $b = \E[R] = 0.8$ it is $0.8 \cdot 0.04 \cdot 0.04 + 0.2 \cdot 0.64 \cdot 0.64 - 0.0256 = 0.0576$, nine times worse than no baseline. The optimal baseline weights rewards by the squared score, so it is pulled toward the reward of the rare action, whose score is large.

=== PROBLEM ===
id: cc-ddpm-posterior-and-loss
type: cs
difficulty: 7
category: course
title: The DDPM Forward Posterior and the Noise-Prediction Loss
source: MIT 6.7960 style · Ho, Jain & Abbeel (2020)
url: https://arxiv.org/abs/2006.11239
tags: diffusion, ddpm, gaussians, variational inference
time: 1 hr
answer: $\tilde\beta_2 = \frac{1}{14} \approx 0.0714$
accept: 1/14 | 0.0714 | 0.07143
--- statement ---
The DDPM forward process is $q(x_t\mid x_{t-1}) = \mathcal N(\sqrt{\alpha_t}\,x_{t-1}, \beta_t I)$ with $\alpha_t = 1 - \beta_t$ and $\bar\alpha_t = \prod_{s \le t}\alpha_s$.

1. Show $q(x_t\mid x_0) = \mathcal N(\sqrt{\bar\alpha_t}\,x_0, (1-\bar\alpha_t)I)$.
2. Show $q(x_{t-1}\mid x_t, x_0) = \mathcal N(\tilde\mu_t, \tilde\beta_t I)$ with
$$\tilde\mu_t = \frac{\sqrt{\bar\alpha_{t-1}}\,\beta_t}{1-\bar\alpha_t}x_0 + \frac{\sqrt{\alpha_t}(1-\bar\alpha_{t-1})}{1-\bar\alpha_t}x_t, \qquad \tilde\beta_t = \frac{1-\bar\alpha_{t-1}}{1-\bar\alpha_t}\beta_t.$$
3. Writing $x_t = \sqrt{\bar\alpha_t}x_0 + \sqrt{1-\bar\alpha_t}\,\epsilon$, show $\tilde\mu_t = \frac{1}{\sqrt{\alpha_t}}\big(x_t - \frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon\big)$. With the model $p_\theta(x_{t-1}\mid x_t) = \mathcal N(\mu_\theta, \sigma_t^2 I)$ and $\mu_\theta$ of the same form with $\epsilon_\theta(x_t, t)$ in place of $\epsilon$, show
$$\mathrm{KL}\big(q(x_{t-1}\mid x_t,x_0)\,\|\,p_\theta(x_{t-1}\mid x_t)\big) = \frac{\beta_t^2}{2\sigma_t^2\alpha_t(1-\bar\alpha_t)}\norm{\epsilon - \epsilon_\theta}^2 + \text{const}.$$
4. For $\beta_1 = 0.1$, $\beta_2 = 0.2$, compute $\tilde\beta_2$.
--- hint ---
Part 1: induction, using that a sum of independent Gaussians is Gaussian. Part 2: multiply $q(x_t\mid x_{t-1})$ by $q(x_{t-1}\mid x_0)$ and complete the square in $x_{t-1}$.
--- hint ---
The precision of the posterior is $\alpha_t/\beta_t + 1/(1-\bar\alpha_{t-1})$. Use $\alpha_t(1-\bar\alpha_{t-1}) + \beta_t = 1 - \bar\alpha_t$.
--- solution ---
1. If $x_{t-1} = \sqrt{\bar\alpha_{t-1}}x_0 + \sqrt{1-\bar\alpha_{t-1}}\,\epsilon'$, then $x_t = \sqrt{\bar\alpha_t}x_0 + \sqrt{\alpha_t(1-\bar\alpha_{t-1})}\,\epsilon' + \sqrt{\beta_t}\,\epsilon''$, and the noise has variance $\alpha_t - \bar\alpha_t + 1 - \alpha_t = 1 - \bar\alpha_t$.

2. By Bayes, $q(x_{t-1}\mid x_t,x_0) \propto q(x_t\mid x_{t-1})\,q(x_{t-1}\mid x_0)$ since the process is Markov. The exponent is
$$-\frac{\norm{x_t - \sqrt{\alpha_t}x_{t-1}}^2}{2\beta_t} - \frac{\norm{x_{t-1} - \sqrt{\bar\alpha_{t-1}}x_0}^2}{2(1-\bar\alpha_{t-1})}.$$
The coefficient of $-\frac12\norm{x_{t-1}}^2$ is $\frac{\alpha_t}{\beta_t} + \frac{1}{1-\bar\alpha_{t-1}} = \frac{1-\bar\alpha_t}{\beta_t(1-\bar\alpha_{t-1})}$, so $\tilde\beta_t = \frac{(1-\bar\alpha_{t-1})\beta_t}{1-\bar\alpha_t}$. The linear term is $\big(\frac{\sqrt{\alpha_t}}{\beta_t}x_t + \frac{\sqrt{\bar\alpha_{t-1}}}{1-\bar\alpha_{t-1}}x_0\big)^\top x_{t-1}$; multiplying by $\tilde\beta_t$ gives $\tilde\mu_t$.

3. Substitute $x_0 = (x_t - \sqrt{1-\bar\alpha_t}\,\epsilon)/\sqrt{\bar\alpha_t}$ and use $\sqrt{\bar\alpha_{t-1}}/\sqrt{\bar\alpha_t} = 1/\sqrt{\alpha_t}$. The coefficient of $x_t$ becomes $\frac{\alpha_t(1-\bar\alpha_{t-1}) + \beta_t}{\sqrt{\alpha_t}(1-\bar\alpha_t)} = \frac{1}{\sqrt{\alpha_t}}$ and that of $\epsilon$ becomes $-\frac{\beta_t}{\sqrt{\alpha_t}\sqrt{1-\bar\alpha_t}}$. For Gaussians with fixed covariances $\tilde\beta_t I$ and $\sigma_t^2 I$, the KL equals $\frac{1}{2\sigma_t^2}\norm{\tilde\mu_t - \mu_\theta}^2$ plus terms that do not depend on $\theta$, and $\tilde\mu_t - \mu_\theta = -\frac{\beta_t}{\sqrt{\alpha_t}\sqrt{1-\bar\alpha_t}}(\epsilon - \epsilon_\theta)$. Squaring gives the stated weight. DDPM's $L_{\text{simple}}$ drops this weight.

4. $\bar\alpha_1 = 0.9$, $\bar\alpha_2 = 0.9 \cdot 0.8 = 0.72$, so $\tilde\beta_2 = \frac{0.1}{0.28}\cdot 0.2 = \frac{1}{14} \approx 0.0714$. (A Monte Carlo regression of $x_1$ on $x_2$ for fixed $x_0$ gives residual variance $0.0714$ and slope $\sqrt{0.8}\cdot 0.1/0.28 \approx 0.319$, as predicted.)
