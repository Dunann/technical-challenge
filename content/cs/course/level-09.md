Course review problems (algorithms, theory of computation, NLP, deep learning), difficulty 9.

=== PROBLEM ===
id: cc-karger-stein-analysis
type: cs
difficulty: 9
category: course
title: Analyze the Karger–Stein Recursive Min Cut Algorithm
source: MIT 6.1220 style · Karger & Stein, J. ACM 43(4), 1996
tags: randomized algorithms, min cut, recursion, probability
time: 3 hr
--- statement ---
Karger–Stein on a multigraph $G$ with $n$ vertices: if $n \le 6$, find a min cut by brute force. Otherwise let $t = \ceil{1 + n/\sqrt2}$, run random edge contraction from $n$ down to $t$ vertices twice independently to get $G_1$ and $G_2$, recurse on both, and return the smaller of the two cuts found.

1. Show that a fixed minimum cut survives contraction from $n$ to $t$ vertices with probability at least $1/2$.
2. Show that the running time is $O(n^2 \log n)$, assuming contraction to $t$ vertices takes $O(n^2)$.
3. Let $P(n)$ be a lower bound on the probability that the algorithm returns a fixed min cut. Show that $P(n) \ge 1 - \big(1 - \tfrac12 P(t)\big)^2$ and conclude that $P(n) = \Omega(1/\log n)$.
4. How many independent repetitions give failure probability at most $1/n^c$, and what is the total running time?
--- hint ---
From the analysis of Karger's algorithm, the min cut survives contraction from $n$ to $t$ vertices with probability at least $\prod_{i=t+1}^{n}(1 - 2/i) = \frac{t(t-1)}{n(n-1)}$.
--- hint ---
For part 3, let $p_k$ be the bound at recursion depth $k$ counted from the leaves. Show $p_{k+1} \ge p_k - p_k^2/4$, then prove $p_k \ge 1/(k+1)$ by induction.
--- solution ---
1. While contracting from $i$ vertices, every vertex has degree at least the min cut size $c$, so there are at least $ic/2$ edges and the next contraction hits the fixed cut with probability at most $2/i$. Surviving all contractions down to $t$ vertices has probability at least
$$\prod_{i=t+1}^{n}\frac{i-2}{i} = \frac{t(t-1)}{n(n-1)}.$$
With $t \ge 1 + n/\sqrt2$, $t(t-1) \ge (1 + n/\sqrt2)(n/\sqrt2) \ge n^2/2 \ge n(n-1)/2$, so the probability is at least $1/2$.

2. $T(n) = 2T(\ceil{1 + n/\sqrt2}) + O(n^2)$. The recursion has depth $\log_{\sqrt2} n + O(1) = O(\log n)$; at depth $k$ there are $2^k$ subproblems of size about $n/2^{k/2}$, costing $2^k \cdot O(n^2/2^k) = O(n^2)$ per level. Total $O(n^2 \log n)$.

3. The algorithm finds the fixed min cut if, in at least one branch, the cut survives the contraction (probability at least $\frac12$) and the recursive call then finds it (probability at least $P(t)$). The branches are independent, so the failure probability is at most $(1 - \frac12 P(t))^2$, giving
$$P(n) \ge 1 - \Big(1 - \frac{P(t)}{2}\Big)^2 = P(t) - \frac{P(t)^2}{4}.$$
Let $p_k$ be the bound at depth $k$ above the leaves, with $p_0 = 1$. The map $x \mapsto x - x^2/4$ is increasing on $[0, 2]$, so it suffices to show that $x = 1/(k+1)$ maps to at least $1/(k+2)$:
$$\frac{1}{k+1} - \frac{1}{4(k+1)^2} \ge \frac{1}{k+2} \iff \frac{1}{(k+1)(k+2)} \ge \frac{1}{4(k+1)^2} \iff 4(k+1) \ge k + 2,$$
which holds. Hence $p_k \ge 1/(k+1)$. The depth is $O(\log n)$, so $P(n) = \Omega(1/\log n)$.

4. With success probability at least $a/\log n$ per run, $r$ runs all fail with probability at most $(1 - a/\log n)^{r} \le e^{-ar/\log n}$. Taking $r = (c/a)\ln n \log n = O(\log^2 n)$ makes this at most $n^{-c}$. Total time $O(n^2 \log n \cdot \log^2 n) = O(n^2\log^3 n)$, compared with $O(n^4 \log n)$ for repeating plain contraction.

=== PROBLEM ===
id: cc-immerman-szelepcsenyi
type: cs
difficulty: 9
category: course
title: Prove NL = coNL
source: MIT 18.404 style · Sipser §8.6 (Immerman–Szelepcsényi)
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: space complexity, nondeterminism, nl, inductive counting
time: 3 hr
--- statement ---
Prove that $\overline{\mathrm{PATH}} = \{\langle G, s, t\rangle : G \text{ is a directed graph with no path from } s \text{ to } t\}$ is in $\mathrm{NL}$. Conclude that $\mathrm{NL} = \mathrm{coNL}$.

Recall that a nondeterministic log-space machine decides a language if, on inputs in the language, some branch accepts, and on other inputs no branch accepts. Branches may also reject; you may not assume any branch "knows" a global fact it has not verified.
--- hint ---
Let $R_i$ be the set of vertices reachable from $s$ by paths of length at most $i$, and $c_i = \abs{R_i}$. If the machine knows $c_i$, it can enumerate $R_i$ nondeterministically and be sure it has found all of it.
--- hint ---
Given $c_i$, compute $c_{i+1}$: for each vertex $v$, loop over all $u$, guess whether $u \in R_i$ and verify each "yes" by guessing a path. If the number of verified $u$'s is not $c_i$, reject. Then $v \in R_{i+1}$ iff some verified $u$ equals $v$ or has an edge to $v$.
--- solution ---
Let $m$ be the number of vertices. Then $R_0 = \{s\}$, $c_0 = 1$, and $R_{m-1}$ is the set of all vertices reachable from $s$.

**Verifying membership in $R_i$.** To check $u \in R_i$, guess a path $s = x_0, x_1, \dots, x_j = u$ with $j \le i$ one vertex at a time, checking each edge; store only the current vertex and a step counter. Some branch succeeds iff $u \in R_i$.

**Computing $c_{i+1}$ from $c_i$.** Set $c_{i+1} = 0$. For each vertex $v$:

- Set $\mathit{count} = 0$ and $\mathit{found} = \text{false}$.
- For each vertex $u$: guess whether $u \in R_i$. If the guess is yes, verify it by guessing a path as above, rejecting this branch if the path check fails; then increment $\mathit{count}$, and if $u = v$ or $(u,v)$ is an edge, set $\mathit{found} = \text{true}$.
- If $\mathit{count} \ne c_i$, reject this branch. Otherwise, if $\mathit{found}$, increment $c_{i+1}$.

Every surviving branch verified exactly $c_i$ distinct members of $R_i$, so it saw all of $R_i$, and therefore $\mathit{found}$ is true iff $v \in R_{i+1}$. So every branch that survives computes the correct $c_{i+1}$, and at least one branch survives (the one that guesses correctly).

**Deciding $\overline{\mathrm{PATH}}$.** Compute $c_1, c_2, \dots, c_{m-1}$ in turn, keeping only the current and next count. Finally, loop over all $u$, guess and verify membership in $R_{m-1}$ as above, count the verified vertices, and reject if any verified $u$ equals $t$. If the count equals $c_{m-1}$, accept; otherwise reject. A branch accepts only if it has listed all of $R_{m-1}$ without meeting $t$, which happens iff $t$ is unreachable; and in that case the correctly guessing branch accepts.

**Space.** The machine stores $i$, $c_i$, $c_{i+1}$, $v$, $u$, $\mathit{count}$, a current path vertex and a step counter: a constant number of $O(\log m)$-bit values. So $\overline{\mathrm{PATH}} \in \mathrm{NL}$.

**Conclusion.** $\mathrm{PATH}$ is NL-complete under log-space reductions, so $\overline{\mathrm{PATH}}$ is coNL-complete. For $A \in \mathrm{coNL}$, $A \le_L \overline{\mathrm{PATH}} \in \mathrm{NL}$, and NL is closed under log-space reductions, so $A \in \mathrm{NL}$. Thus $\mathrm{coNL} \subseteq \mathrm{NL}$, and taking complements gives $\mathrm{NL} \subseteq \mathrm{coNL}$.
--- notes ---
The same inductive counting on the configuration graph shows $\mathrm{NSPACE}(f) = \mathrm{coNSPACE}(f)$ for every $f(n) \ge \log n$. It also gives a short proof that context-sensitive languages are closed under complement, a question open for more than $20$ years before Immerman and Szelepcsényi settled it in 1987.

=== PROBLEM ===
id: cc-time-hierarchy-theorem
type: cs
difficulty: 9
category: course
title: Prove the Time Hierarchy Theorem
source: MIT 18.404 style · Sipser §9.1
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: time complexity, diagonalization, hierarchy theorems
time: 2.5 hr
--- statement ---
Let $t : \N \to \N$ be time constructible with $t(n) \ge n\log n$. Prove that there is a language decidable by a single-tape Turing machine in time $O(t(n))$ but not decidable by any single-tape Turing machine in time $o\big(t(n)/\log t(n)\big)$.

Conclude that $\mathrm{TIME}(n^k) \subsetneq \mathrm{TIME}(n^{k+1})$ for every $k \ge 1$ and that $\mathrm{P} \subsetneq \mathrm{EXPTIME}$.
--- hint ---
Diagonalize: build $D$ that, on input $\langle M\rangle 1 0^j$, simulates $M$ on its own input for about $t(n)/\log t(n)$ steps and does the opposite. The padding lets each $M$ be tested on arbitrarily long inputs.
--- hint ---
Where does the $\log t(n)$ go? $D$ must count the simulated steps, and moving a $\log t(n)$-bit counter along with the simulated head costs $O(\log t(n))$ per step.
--- solution ---
**The machine $D$.** On input $w$ of length $n$:

1. Compute $t(n)$ (possible in $O(t(n))$ time by time constructibility) and write the counter $T = \ceil{t(n)/\log t(n)}$ in binary.
2. If $w$ is not of the form $\langle M\rangle 1 0^j$ for a single-tape TM $M$, or if $\abs{\langle M\rangle} > \log t(n)$, reject.
3. Simulate $M$ on $w$ for up to $T$ steps, decrementing the counter after each step.
4. If $M$ accepted, reject. If $M$ rejected, accept. If the counter reached $0$, reject.

Let $A = L(D)$.

**Running time of $D$.** $D$ keeps several tracks on its tape: $M$'s tape, and next to the simulated head a block holding $M$'s current state, $M$'s transition table, and the counter. Each simulated step looks up the transition, updates the cell, decrements the counter and moves the block one cell, all in $O(\abs{\langle M\rangle} + \log t(n)) = O(\log t(n))$ time thanks to the check in step 2. So step 3 takes $O\big(\frac{t(n)}{\log t(n)} \cdot \log t(n)\big) = O(t(n))$. Steps 1, 2 and 4 take $O(t(n))$, using $t(n) \ge n\log n$ to pay for parsing the input. So $A \in \mathrm{TIME}(t(n))$.

**$A$ is not decidable in time $o(t(n)/\log t(n))$.** Suppose a single-tape TM $M$ decides $A$ in time $g(n) = o(t(n)/\log t(n))$. Choose $j$ so large that, for $w = \langle M\rangle 10^j$ and $n = \abs w$, both $\abs{\langle M\rangle} \le \log t(n)$ and $g(n) < t(n)/\log t(n)$ hold; this is possible since $t(n) \to \infty$ and $g = o(t/\log t)$. On $w$, $D$ passes step 2 and its simulation finishes within the budget, so $D$ accepts $w$ iff $M$ rejects $w$. Hence $L(D) \ne L(M)$, contradicting $L(M) = A = L(D)$.

**Corollaries.** $n^k = o\big(n^{k+1}/\log n^{k+1}\big)$, so the language for $t(n) = n^{k+1}$ lies in $\mathrm{TIME}(n^{k+1}) \setminus \mathrm{TIME}(n^k)$. Taking $t(n) = 2^n$, every language in $\mathrm{P}$ is in $\mathrm{TIME}(n^k) \subseteq \mathrm{TIME}(o(2^n/n))$ for some $k$, while the hierarchy gives a language in $\mathrm{TIME}(2^n) \subseteq \mathrm{EXPTIME}$ outside $\mathrm{TIME}(o(2^n/n))$. So $\mathrm{P} \subsetneq \mathrm{EXPTIME}$.
--- notes ---
For multitape machines the same diagonalization, with the Hennie–Stearns $O(t\log t)$ simulation, shows $\mathrm{TIME}(f) \subsetneq \mathrm{TIME}(g)$ whenever $f(n)\log f(n) = o(g(n))$. The step-2 check on $\abs{\langle M\rangle}$ is one way to keep $D$'s running time $O(t(n))$ uniformly over all inputs.

=== PROBLEM ===
id: cc-dpo-derivation
type: cs
difficulty: 9
category: course
title: Derive Direct Preference Optimization
source: MIT 6.4610 style · Rafailov et al., NeurIPS 2023
url: https://arxiv.org/abs/2305.18290
tags: rlhf, dpo, preference learning, kl regularization
time: 2.5 hr
--- statement ---
RLHF fine-tunes a policy $\pi$ to maximize the KL-regularized objective
$$J(\pi) = \E_{x \sim \mathcal D}\Big[\E_{y \sim \pi(\cdot\mid x)} r(x,y) - \beta\,\mathrm{KL}\big(\pi(\cdot\mid x)\,\|\,\pi_{\text{ref}}(\cdot\mid x)\big)\Big],$$
where the reward $r$ is fit to pairwise preferences with the Bradley–Terry model $P(y_w \succ y_l \mid x) = \sigma\big(r(x, y_w) - r(x, y_l)\big)$. Assume $\pi_{\text{ref}}(y\mid x) > 0$ for all $y$.

1. Prove that the unique maximizer is $\pi^*(y\mid x) = \frac{1}{Z(x)}\pi_{\text{ref}}(y\mid x)\exp\big(r(x,y)/\beta\big)$, with $Z(x) = \sum_y \pi_{\text{ref}}(y\mid x)e^{r(x,y)/\beta}$.
2. Express $r$ in terms of $\pi^*$, and show that the Bradley–Terry likelihood of a preference depends on $\pi^*$ only, not on $Z$. Derive the DPO loss
$$\mathcal L_{\text{DPO}}(\theta) = -\E_{(x, y_w, y_l)}\left[\log\sigma\left(\beta\log\frac{\pi_\theta(y_w\mid x)}{\pi_{\text{ref}}(y_w\mid x)} - \beta\log\frac{\pi_\theta(y_l\mid x)}{\pi_{\text{ref}}(y_l\mid x)}\right)\right].$$
3. Compute $\nabla_\theta\mathcal L_{\text{DPO}}$ and interpret the weight on each example.
4. Call rewards $r, r'$ equivalent if $r(x,y) - r'(x,y) = f(x)$ for some $f$. Show that equivalent rewards induce the same preference distribution and the same optimal policy, and that every equivalence class contains exactly one reward of the form $\beta\log\frac{\pi(y\mid x)}{\pi_{\text{ref}}(y\mid x)}$ for a policy $\pi$. Explain why this means optimizing over $\pi_\theta$ loses no generality compared with fitting a reward and then running RL.
--- hint ---
For a fixed $x$, rewrite $\E_\pi[r] - \beta\,\mathrm{KL}(\pi\|\pi_{\text{ref}})$ as $-\beta\,\mathrm{KL}(\pi\,\|\,\pi^*) + \beta\log Z(x)$.
--- hint ---
For part 4, given any $r$, the policy $\pi_r \propto \pi_{\text{ref}}e^{r/\beta}$ satisfies $\beta\log(\pi_r/\pi_{\text{ref}}) = r - \beta\log Z(x)$.
--- solution ---
1. Fix $x$ and write $\pi = \pi(\cdot\mid x)$. Then
$$\E_\pi[r] - \beta\,\E_\pi\Big[\log\frac{\pi}{\pi_{\text{ref}}}\Big] = -\beta\,\E_\pi\Big[\log\frac{\pi}{\pi_{\text{ref}}e^{r/\beta}}\Big] = -\beta\,\E_\pi\Big[\log\frac{\pi}{\pi^*}\Big] + \beta\log Z(x) = -\beta\,\mathrm{KL}(\pi\|\pi^*) + \beta\log Z(x).$$
$Z(x)$ does not depend on $\pi$, and $\mathrm{KL}(\pi\|\pi^*) \ge 0$ with equality iff $\pi = \pi^*$ (Gibbs' inequality). The objective separates over $x$, so $\pi^*$ is the unique maximizer (up to prompts of probability $0$).

2. Taking logs, $r(x,y) = \beta\log\frac{\pi^*(y\mid x)}{\pi_{\text{ref}}(y\mid x)} + \beta\log Z(x)$. In a reward difference for the same $x$ the term $\beta\log Z(x)$ cancels:
$$P(y_w \succ y_l\mid x) = \sigma\Big(\beta\log\frac{\pi^*(y_w\mid x)}{\pi_{\text{ref}}(y_w\mid x)} - \beta\log\frac{\pi^*(y_l\mid x)}{\pi_{\text{ref}}(y_l\mid x)}\Big).$$
Parameterize $\pi^*$ by $\pi_\theta$ and maximize the likelihood of the observed preferences; the negative log-likelihood is $\mathcal L_{\text{DPO}}$. No reward model or sampling from $\pi_\theta$ is needed.

3. Let $\hat r_\theta(x,y) = \beta\log\frac{\pi_\theta(y\mid x)}{\pi_{\text{ref}}(y\mid x)}$ and $u = \hat r_\theta(x,y_w) - \hat r_\theta(x,y_l)$. Using $\frac{d}{du}\log\sigma(u) = \sigma(-u)$,
$$\nabla_\theta\mathcal L_{\text{DPO}} = -\beta\,\E\Big[\sigma\big(\hat r_\theta(x,y_l) - \hat r_\theta(x,y_w)\big)\big(\nabla_\theta\log\pi_\theta(y_w\mid x) - \nabla_\theta\log\pi_\theta(y_l\mid x)\big)\Big].$$
Gradient descent raises the likelihood of $y_w$ and lowers that of $y_l$, weighted by how strongly the implicit reward currently ranks the pair the wrong way. Pairs already ranked correctly by a wide margin contribute little, which keeps the policy from drifting far from $\pi_{\text{ref}}$ on easy pairs.

4. If $r' = r + f(x)$, every reward difference for a fixed $x$ is unchanged, so the Bradley–Terry probabilities agree. The optimal policies agree as well, since $e^{r'/\beta} = e^{f(x)/\beta}e^{r/\beta}$ and the factor $e^{f(x)/\beta}$ cancels in the normalization.

   *Existence.* Given $r$, let $\pi_r = \pi_{\text{ref}}e^{r/\beta}/Z(x)$. Then $\beta\log\frac{\pi_r}{\pi_{\text{ref}}} = r - \beta\log Z(x)$, which is equivalent to $r$.

   *Uniqueness.* If $\beta\log\frac{\pi_1}{\pi_{\text{ref}}} - \beta\log\frac{\pi_2}{\pi_{\text{ref}}} = f(x)$, then $\pi_1 = e^{f(x)/\beta}\pi_2$; summing over $y$ gives $e^{f(x)/\beta} = 1$, so $\pi_1 = \pi_2$ and the two rewards are equal.

   Since the Bradley–Terry data identify a reward only up to equivalence, and each class corresponds to exactly one policy through $r \mapsto \beta\log(\pi/\pi_{\text{ref}})$, maximizing the preference likelihood over policies $\pi_\theta$ is the same as maximizing it over reward classes. If the reward class $[r]$ is the maximum-likelihood fit, the DPO optimum is $\pi_r$, which by part 1 is the KL-regularized RL solution for $r$ (and for every reward in its class).
--- notes ---
For a single prompt with two responses, $\pi_{\text{ref}} = (\frac12, \frac12)$, $r = (1, 0)$ and $\beta = 0.1$, the optimal policy puts probability $\sigma(10) \approx 0.99995$ on the first response; with $\beta = 1$ it puts $\sigma(1) \approx 0.73$. Smaller $\beta$ means weaker regularization toward $\pi_{\text{ref}}$.

=== PROBLEM ===
id: cc-diffusion-continuous-time-elbo
type: cs
difficulty: 9
category: course
title: The Continuous-Time Diffusion ELBO Depends Only on SNR Endpoints
source: MIT 6.7960 style · Kingma, Salimans, Poole & Ho, Variational Diffusion Models (2021)
url: https://arxiv.org/abs/2107.00630
tags: diffusion, elbo, signal-to-noise ratio, variational inference
time: 3 hr
--- statement ---
A variance-preserving diffusion has latents $z_t = \alpha_t x + \sigma_t\epsilon$ for $t \in [0,1]$, with $\epsilon \sim \mathcal N(0, I)$, $\alpha_t^2 + \sigma_t^2 = 1$, and signal-to-noise ratio $\mathrm{SNR}(t) = \alpha_t^2/\sigma_t^2$ smooth and strictly decreasing. For $s < t$ the forward process satisfies $q(z_t\mid z_s) = \mathcal N(\alpha_{t\mid s}z_s, \sigma_{t\mid s}^2 I)$ with $\alpha_{t\mid s} = \alpha_t/\alpha_s$ and $\sigma_{t\mid s}^2 = \sigma_t^2 - \alpha_{t\mid s}^2\sigma_s^2$.

With $T$ steps, $s(i) = (i-1)/T$ and $t(i) = i/T$, the reverse model is $p(z_s\mid z_t) = q\big(z_s\mid z_t, x = \hat x_\theta(z_t; t)\big)$ for a denoiser $\hat x_\theta$.

1. Show that $q(z_s\mid z_t, x) = \mathcal N(\mu_Q, \sigma_Q^2 I)$ with $\sigma_Q^2 = \sigma_{t\mid s}^2\sigma_s^2/\sigma_t^2$ and $\mu_Q = \frac{\alpha_{t\mid s}\sigma_s^2}{\sigma_t^2}z_t + \frac{\alpha_s\sigma_{t\mid s}^2}{\sigma_t^2}x$.
2. Show that the diffusion term of the ELBO for step $i$ is
$$\mathrm{KL}\big(q(z_s\mid z_t, x)\,\|\,p(z_s\mid z_t)\big) = \tfrac12\big(\mathrm{SNR}(s) - \mathrm{SNR}(t)\big)\norm{x - \hat x_\theta(z_t;t)}^2.$$
3. Let $\mathcal L_T(x) = \sum_{i=1}^T \E_{\epsilon}[\mathrm{KL}_i]$. Show that as $T \to \infty$,
$$\mathcal L_\infty(x) = -\frac12\int_0^1 \mathrm{SNR}'(t)\,\E_\epsilon\norm{x - \hat x_\theta(z_t;t)}^2\,dt,$$
and that after the change of variables $v = \mathrm{SNR}(t)$ the loss depends on the schedule only through $\mathrm{SNR}(0)$ and $\mathrm{SNR}(1)$.
4. Assuming the expected error $e(t) = \E_\epsilon\norm{x - \hat x_\theta(z_t;t)}^2$ is nondecreasing in $t$, show that $\mathcal L_{2T} \le \mathcal L_T$.
--- hint ---
For part 1 multiply $q(z_t\mid z_s)$ by $q(z_s\mid x) = \mathcal N(\alpha_s x, \sigma_s^2 I)$ and complete the square, or use Gaussian conditioning.
--- hint ---
The two Gaussians in part 2 share the covariance $\sigma_Q^2 I$, so the KL is $\norm{\mu_Q - \mu_P}^2/(2\sigma_Q^2)$. Simplify $\frac{\alpha_s^2\sigma_{t\mid s}^2}{\sigma_s^2\sigma_t^2}$.
--- solution ---
1. The exponent of $q(z_t\mid z_s)\,q(z_s\mid x)$ in $z_s$ has precision $\frac{\alpha_{t\mid s}^2}{\sigma_{t\mid s}^2} + \frac{1}{\sigma_s^2} = \frac{\alpha_{t\mid s}^2\sigma_s^2 + \sigma_{t\mid s}^2}{\sigma_{t\mid s}^2\sigma_s^2} = \frac{\sigma_t^2}{\sigma_{t\mid s}^2\sigma_s^2}$, so $\sigma_Q^2 = \sigma_{t\mid s}^2\sigma_s^2/\sigma_t^2$. The linear coefficient is $\frac{\alpha_{t\mid s}}{\sigma_{t\mid s}^2}z_t + \frac{\alpha_s}{\sigma_s^2}x$; multiplying by $\sigma_Q^2$ gives $\mu_Q$.

2. $p(z_s\mid z_t)$ is the same Gaussian with $x$ replaced by $\hat x_\theta$, so $\mu_Q - \mu_P = \frac{\alpha_s\sigma_{t\mid s}^2}{\sigma_t^2}(x - \hat x_\theta)$ and
$$\mathrm{KL} = \frac{1}{2\sigma_Q^2}\cdot\frac{\alpha_s^2\sigma_{t\mid s}^4}{\sigma_t^4}\norm{x - \hat x_\theta}^2 = \frac{\alpha_s^2\sigma_{t\mid s}^2}{2\sigma_s^2\sigma_t^2}\norm{x - \hat x_\theta}^2.$$
Now $\alpha_s^2\sigma_{t\mid s}^2 = \alpha_s^2\sigma_t^2 - \alpha_t^2\sigma_s^2$, so the coefficient is $\frac12\big(\frac{\alpha_s^2}{\sigma_s^2} - \frac{\alpha_t^2}{\sigma_t^2}\big) = \frac12(\mathrm{SNR}(s) - \mathrm{SNR}(t))$.

3. $\mathcal L_T = \frac12\sum_{i=1}^T\big(\mathrm{SNR}(t_i - \tfrac1T) - \mathrm{SNR}(t_i)\big)e(t_i)$. Since $\mathrm{SNR}$ is smooth, $\mathrm{SNR}(t - \frac1T) - \mathrm{SNR}(t) = -\frac1T\mathrm{SNR}'(t) + O(T^{-2})$, so $\mathcal L_T$ is a Riemann sum converging to $-\frac12\int_0^1\mathrm{SNR}'(t)e(t)\,dt$ (assuming $e$ is bounded and Riemann integrable). With $v = \mathrm{SNR}(t)$, $dv = \mathrm{SNR}'(t)\,dt$, and the reversal of limits absorbs the sign:
$$\mathcal L_\infty = \frac12\int_{\mathrm{SNR}(1)}^{\mathrm{SNR}(0)}\E_\epsilon\norm{x - \tilde x_\theta(z_v; v)}^2\,dv,$$
where $z_v = \alpha_v x + \sigma_v\epsilon$ with $\alpha_v^2 = v/(1+v)$, $\sigma_v^2 = 1/(1+v)$, and $\tilde x_\theta(z; v) = \hat x_\theta(z; \mathrm{SNR}^{-1}(v))$. For a denoiser parameterized as a function of $(z, v)$, the integrand does not mention $t$ at all, so two schedules with the same endpoints give the same $\mathcal L_\infty$. The schedule still affects the variance of the Monte Carlo estimate of this integral, which is why it matters in practice.

4. Split each interval $[s, t]$ at its midpoint $m$. The coarse sum contributes $\frac12(\mathrm{SNR}(s) - \mathrm{SNR}(t))e(t)$ and the fine sum contributes $\frac12(\mathrm{SNR}(s) - \mathrm{SNR}(m))e(m) + \frac12(\mathrm{SNR}(m) - \mathrm{SNR}(t))e(t)$. The difference, coarse minus fine, is $\frac12(\mathrm{SNR}(s) - \mathrm{SNR}(m))(e(t) - e(m)) \ge 0$ because $\mathrm{SNR}$ decreases and $e$ is nondecreasing. Summing over intervals, $\mathcal L_{2T} \le \mathcal L_T$: more steps give a tighter bound, and the continuous-time limit is the best of all.
--- notes ---
In terms of noise prediction, $\norm{x - \hat x_\theta}^2 = \mathrm{SNR}(t)^{-1}\norm{\epsilon - \hat\epsilon_\theta}^2$, so with $\gamma(t) = -\log\mathrm{SNR}(t)$ the loss becomes $\frac12\int_0^1\gamma'(t)\,\E\norm{\epsilon - \hat\epsilon_\theta(z_t;t)}^2\,dt$, the form used in the paper.
