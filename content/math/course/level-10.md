# Course review problems, level 10

Hard graduate-level proofs building on 18.06, 18.650 and the mathematics of model families.

=== PROBLEM ===
id: mc-18650-wilks-theorem-one-dimension
type: math
difficulty: 10
category: course
title: Wilks' Theorem in One Dimension, With Local Power
source: MIT 18.650 style · Wilks (1938); see van der Vaart, Asymptotic Statistics, Chapters 5–7 and 16
url: https://ocw.mit.edu/courses/18-650-statistics-for-applications-fall-2016/
tags: statistics, likelihood ratio test, wilks theorem, wald test, score test, local alternatives, le cam, proof
time: 5 hr
--- statement ---
Let $X_1, X_2, \dots$ be i.i.d. with density $f(\cdot;\theta)$, $\theta \in \Theta \subseteq \R$, with $\ell(\theta;x) = \ln f(x;\theta)$, $\ell_n(\theta) = \sum_{i=1}^n \ell(\theta;X_i)$ and true value $\theta_0$. Assume:

- **(A1)** $\Theta$ is an open interval containing $\theta_0$; the support of $f(\cdot;\theta)$ does not depend on $\theta$; the model is identifiable.
- **(A2)** $\theta \mapsto \ell(\theta;x)$ is three times continuously differentiable for every $x$ in the support.
- **(A3)** $\int f(x;\theta)\,dx$ may be differentiated twice under the integral sign at $\theta_0$, and $0 < I(\theta_0) < \infty$, where $I(\theta) = \E_\theta[\ell'(\theta;X)^2]$; moreover $I$ is continuous at $\theta_0$.
- **(A4)** For some $\delta_0 > 0$ and $M$ with $\E_{\theta_0}M(X) < \infty$, $\abs{\ell'''(\theta;x)} \le M(x)$ when $\abs{\theta - \theta_0} \le \delta_0$.
- **(A5)** $\E_{\theta_0}\abs{\ell(\theta;X)} < \infty$ when $\abs{\theta - \theta_0} \le \delta_0$.

Let $\hat\theta_n$ be the root of $\ell_n'(\theta) = 0$ closest to $\theta_0$ (defined arbitrarily if there is none), and set
$$
\Lambda_n = 2\left[\ell_n(\hat\theta_n) - \ell_n(\theta_0)\right], \quad W_n = nI(\hat\theta_n)(\hat\theta_n - \theta_0)^2, \quad S_n = \frac{\ell_n'(\theta_0)^2}{nI(\theta_0)}.
$$
Do not assume consistency or asymptotic normality of $\hat\theta_n$: prove what you need. You may use the LLN, the CLT, Slutsky's theorem, and the following facts of Le Cam: if, under $P_n$, $\left(T_n, \ln\frac{dQ_n}{dP_n}\right)$ converges in distribution to a bivariate normal with mean $(0, -\tfrac12\sigma^2)$, variances $(\tau^2, \sigma^2)$ and covariance $c$, then (first lemma) $Q_n$ is contiguous to $P_n$, so anything that tends to $0$ in $P_n$-probability also tends to $0$ in $Q_n$-probability, and (third lemma) under $Q_n$, $T_n \to N(c, \tau^2)$.

1. Prove that $\Lambda_n \to \chi^2_1$ in distribution under $\theta_0$.
2. Prove that $W_n - \Lambda_n \to 0$ and $S_n - \Lambda_n \to 0$ in probability under $\theta_0$.
3. Let $\theta_n = \theta_0 + h/\sqrt{n}$ and let $Q_n$ be the law of $(X_1, \dots, X_n)$ under $\theta_n$. Prove that under $Q_n$, $\Lambda_n$ converges to a noncentral $\chi^2_1$ distribution with noncentrality $h^2 I(\theta_0)$, and give the limiting power of the level-$\alpha$ likelihood-ratio test.
--- hint ---
Consistency: show $\frac1n[\ell_n(\theta_0 \pm \delta) - \ell_n(\theta_0)] \to -\mathrm{KL} < 0$, so $\ell_n$ has a local maximum within $\delta$ of $\theta_0$ with probability tending to $1$.
--- hint ---
Let $\Delta_n = n^{-1/2}\ell_n'(\theta_0)$. Expanding $\ell_n'(\hat\theta_n) = 0$ gives $\sqrt n(\hat\theta_n - \theta_0) = \Delta_n / D_n$ with $D_n \to I(\theta_0)$ in probability. Expanding $\ell_n(\theta_0)$ around $\hat\theta_n$ gives $\Lambda_n = n(\hat\theta_n - \theta_0)^2 I(\theta_0) + o_P(1)$.
--- hint ---
For part 3, prove local asymptotic normality, $\ell_n(\theta_0 + h/\sqrt n) - \ell_n(\theta_0) = h\Delta_n - \tfrac12 h^2 I(\theta_0) + o_P(1)$, and apply Le Cam's lemmas with $T_n = \Delta_n$.
--- solution ---
Write $I = I(\theta_0)$ and $\Delta_n = n^{-1/2}\ell_n'(\theta_0)$. All $o_P$, $O_P$ statements are under $\theta_0$ unless stated.

**Step 0: score identities.** Differentiating $\int f = 1$ twice under the integral gives $\E_{\theta_0}[\ell'(\theta_0;X)] = 0$ and $\E_{\theta_0}[\ell''(\theta_0;X)] = -I$. So $\Delta_n \to N(0, I)$ by the CLT, and $-n^{-1}\ell_n''(\theta_0) \to I$ almost surely by the LLN. By (A4) and the LLN, $\sup_{\abs{\theta - \theta_0} \le \delta_0} \abs{n^{-1}\ell_n'''(\theta)} \le n^{-1}\sum_i M(X_i) = O_P(1)$.

**Step 1: consistency.** For $0 < \delta \le \delta_0$, by (A5) and the strong law, $\frac1n[\ell_n(\theta_0 \pm \delta) - \ell_n(\theta_0)] \to \E_{\theta_0}\ln\frac{f(X;\theta_0 \pm \delta)}{f(X;\theta_0)}$, which is $< \ln \E_{\theta_0}\frac{f(X;\theta_0\pm\delta)}{f(X;\theta_0)} = 0$ by strict Jensen (common support makes the inner expectation $1$; identifiability makes the ratio non-constant). So with probability tending to $1$, $\ell_n(\theta_0)$ exceeds $\ell_n(\theta_0 \pm \delta)$, $\ell_n$ has an interior maximum on $[\theta_0 - \delta, \theta_0 + \delta]$, and that maximum is a root of $\ell_n'$. Hence $P(\abs{\hat\theta_n - \theta_0} < \delta) \to 1$ for every $\delta$: $\hat\theta_n \to \theta_0$ in probability.

**Step 2: asymptotic normality.** On $\{\abs{\hat\theta_n - \theta_0} \le \delta_0\}$, Taylor's theorem gives
$$
0 = \ell_n'(\hat\theta_n) = \ell_n'(\theta_0) + (\hat\theta_n - \theta_0)\ell_n''(\theta_0) + \tfrac12(\hat\theta_n - \theta_0)^2\ell_n'''(\theta_n^*),
$$
so $\sqrt n(\hat\theta_n - \theta_0) = \Delta_n/D_n$ with $D_n = -n^{-1}\ell_n''(\theta_0) - \tfrac12(\hat\theta_n - \theta_0)n^{-1}\ell_n'''(\theta_n^*) = I + o_P(1)$ by Steps 0 and 1. By Slutsky, $\sqrt n(\hat\theta_n - \theta_0) \to N(0, 1/I)$; in particular $\sqrt n(\hat\theta_n - \theta_0) = O_P(1)$.

**Part 1.** Expand $\ell_n(\theta_0)$ around $\hat\theta_n$, where $\ell_n'(\hat\theta_n) = 0$:
$$
\ell_n(\theta_0) = \ell_n(\hat\theta_n) + \tfrac12(\theta_0 - \hat\theta_n)^2\ell_n''(\hat\theta_n) + \tfrac16(\theta_0 - \hat\theta_n)^3\ell_n'''(\theta_n^{**}).
$$
So
$$
\Lambda_n = n(\hat\theta_n - \theta_0)^2\left[-n^{-1}\ell_n''(\hat\theta_n)\right] + \tfrac13\, n(\hat\theta_n - \theta_0)^2\,(\hat\theta_n - \theta_0)\, n^{-1}\ell_n'''(\theta_n^{**}).
$$
The last term is $O_P(1)\cdot o_P(1)\cdot O_P(1) = o_P(1)$. Also $-n^{-1}\ell_n''(\hat\theta_n) = -n^{-1}\ell_n''(\theta_0) + O_P(1)\abs{\hat\theta_n - \theta_0} = I + o_P(1)$. Therefore
$$
\Lambda_n = I\, n(\hat\theta_n - \theta_0)^2 + o_P(1) \to I \cdot \frac{Z^2}{I} = Z^2 \sim \chi^2_1, \qquad Z \sim N(0,1),
$$
by Step 2 and the continuous mapping theorem.

**Part 2.** $W_n - I\,n(\hat\theta_n - \theta_0)^2 = n(\hat\theta_n - \theta_0)^2\left(I(\hat\theta_n) - I\right) = O_P(1)\,o_P(1)$ by consistency and continuity of $I$. And $S_n = \Delta_n^2/I = n(\hat\theta_n - \theta_0)^2 D_n^2/I = I\,n(\hat\theta_n - \theta_0)^2 + o_P(1)$. Both equal $\Lambda_n + o_P(1)$ by Part 1. In particular $\Lambda_n = \Delta_n^2/I + o_P(1)$.

**Part 3.** For $n$ large, $\abs{h}/\sqrt n \le \delta_0$ and Taylor's theorem gives
$$
L_n := \ln\frac{dQ_n}{dP_n} = \ell_n(\theta_0 + h/\sqrt n) - \ell_n(\theta_0) = h\Delta_n + \frac{h^2}{2}\cdot\frac{\ell_n''(\theta_0)}{n} + \frac{h^3}{6\sqrt n}\cdot\frac{\ell_n'''(\tilde\theta_n)}{n} = h\Delta_n - \tfrac12 h^2 I + o_P(1).
$$
By the CLT, under $P_n$, $(\Delta_n, L_n) \to (Y, hY - \tfrac12 h^2 I)$ with $Y \sim N(0, I)$: a bivariate normal with means $(0, -\tfrac12 h^2 I)$, variances $(I, h^2 I)$ and covariance $hI$. This has the form required by Le Cam's lemmas with $\sigma^2 = h^2 I$, $\tau^2 = I$, $c = hI$. By the third lemma, under $Q_n$, $\Delta_n \to N(hI, I)$. By the first lemma, $\Lambda_n - \Delta_n^2/I$, which is $o_P(1)$ under $P_n$ (Part 2), is also $o_P(1)$ under $Q_n$. Hence under $Q_n$
$$
\Lambda_n = \frac{\Delta_n^2}{I} + o_{Q_n}(1) \to \left(Z + h\sqrt{I}\right)^2, \qquad Z \sim N(0,1),
$$
which is noncentral $\chi^2_1$ with noncentrality $h^2 I(\theta_0)$. The level-$\alpha$ test rejects when $\Lambda_n > z_{\alpha/2}^2$, so its power tends to
$$
P\left(\abs{Z + h\sqrt I} > z_{\alpha/2}\right) = \Phi\left(-z_{\alpha/2} - h\sqrt I\right) + \Phi\left(-z_{\alpha/2} + h\sqrt I\right),
$$
which equals $\alpha$ at $h = 0$ and increases to $1$ as $\abs h \to \infty$. By Part 2 and contiguity, the Wald and score tests have the same limiting power.
--- notes ---
If the global maximizer of $\ell_n$ is consistent (for example under Wald's conditions), it equals the root used here with probability tending to $1$, and the theorem holds for the usual likelihood-ratio statistic $2[\sup_\theta \ell_n(\theta) - \ell_n(\theta_0)]$. In $d$ dimensions with an $r$-dimensional null hypothesis the same argument, using projections, gives $\chi^2_{d - r}$.

=== PROBLEM ===
id: mc-1806-hoffman-wielandt
type: math
difficulty: 10
category: course
title: The Hoffman–Wielandt and Mirsky Inequalities
source: Standard theorems · Hoffman and Wielandt (1953), Mirsky (1960); see Horn and Johnson, Matrix Analysis, Chapters 6–8
tags: linear algebra, eigenvalues, singular values, perturbation theory, doubly stochastic matrices, birkhoff-von neumann, proof
time: 5 hr
--- statement ---
1. (Birkhoff–von Neumann) Prove that every doubly stochastic matrix (nonnegative entries, every row and column summing to $1$) is a convex combination of permutation matrices. You may use Hall's marriage theorem.
2. (Hoffman–Wielandt) Let $A$ and $B$ be normal $n \times n$ complex matrices with eigenvalues $\alpha_1, \dots, \alpha_n$ and $\beta_1, \dots, \beta_n$. Prove that there is a permutation $\pi$ with
$$
\sum_{i=1}^n \abs{\alpha_i - \beta_{\pi(i)}}^2 \le \norm{A - B}_F^2 .
$$
3. For real symmetric $A, B$ with eigenvalues $\alpha_1 \ge \dots \ge \alpha_n$ and $\beta_1 \ge \dots \ge \beta_n$, prove
$$
\sum_{i=1}^n (\alpha_i - \beta_i)^2 \;\le\; \norm{A - B}_F^2 \;\le\; \sum_{i=1}^n (\alpha_i - \beta_{n+1-i})^2 .
$$
4. (Mirsky) For real $m \times n$ matrices $A, B$ with singular values $\sigma_1(\cdot) \ge \sigma_2(\cdot) \ge \cdots$, prove $\sum_i \left(\sigma_i(A) - \sigma_i(B)\right)^2 \le \norm{A - B}_F^2$, and deduce the Frobenius-norm case of the Eckart–Young theorem: $\norm{A - B}_F^2 \ge \norm{A - A_k}_F^2$ whenever $\mathrm{rank}\, B \le k$, where $A_k$ is the rank-$k$ truncated SVD of $A$.
5. Show that the conclusion of part 2 can fail when $A$ and $B$ are not normal.
--- hint ---
For part 1, check Hall's condition for the bipartite graph of nonzero entries, then subtract a multiple of a permutation matrix and induct on the number of nonzero entries.
--- hint ---
For part 2, write $A = U\,\mathrm{diag}(\alpha)\,U^*$ and $B = V\,\mathrm{diag}(\beta)\,V^*$, and show that $\norm{A - B}_F^2 = \sum_{i,j}\abs{\alpha_i - \beta_j}^2 \abs{W_{ij}}^2$ with $W = U^*V$. The matrix $(\abs{W_{ij}}^2)$ is doubly stochastic.
--- hint ---
For part 4, apply part 3 to the symmetric matrices $\begin{pmatrix} 0 & A \\ A^T & 0 \end{pmatrix}$ and $\begin{pmatrix} 0 & B \\ B^T & 0 \end{pmatrix}$.
--- solution ---
**1.** Let $S$ be doubly stochastic. For a set $R$ of rows, let $C(R)$ be the set of columns having a nonzero entry in some row of $R$. Then
$$
\abs{R} = \sum_{i \in R}\sum_{j \in C(R)} S_{ij} \le \sum_{j \in C(R)}\sum_{i} S_{ij} = \abs{C(R)},
$$
so by Hall's theorem there is a permutation $\pi$ with $S_{i\pi(i)} > 0$ for all $i$. Let $\theta = \min_i S_{i\pi(i)} \in (0, 1]$ and $P_\pi$ the permutation matrix. If $\theta = 1$, then $S = P_\pi$. Otherwise $S' = (S - \theta P_\pi)/(1 - \theta)$ is doubly stochastic with fewer nonzero entries, and $S = \theta P_\pi + (1 - \theta)S'$. Induction on the number of nonzero entries finishes the proof.

**2.** Normal matrices are unitarily diagonalizable: $A = U\Lambda U^*$, $B = VMV^*$, $\Lambda = \mathrm{diag}(\alpha)$, $M = \mathrm{diag}(\beta)$. The Frobenius norm is unitarily invariant, so with $W = U^*V$,
$$
\norm{A - B}_F^2 = \norm{U^*(A - B)V}_F^2 = \norm{\Lambda W - WM}_F^2 = \sum_{i,j}\abs{\alpha_i - \beta_j}^2\abs{W_{ij}}^2 .
$$
Since $W$ is unitary, $S_{ij} = \abs{W_{ij}}^2$ is doubly stochastic. The function $g(S) = \sum_{i,j} c_{ij}S_{ij}$ with $c_{ij} = \abs{\alpha_i - \beta_j}^2$ is linear, so by part 1, $g(S) = \sum_k \theta_k\, g(P_{\pi_k}) \ge \min_k g(P_{\pi_k})$. For the minimizing permutation $\pi$, $\sum_i \abs{\alpha_i - \beta_{\pi(i)}}^2 = g(P_\pi) \le \norm{A - B}_F^2$.

**3.** Real symmetric matrices are normal with real eigenvalues, and the argument of part 2 gives $\min_\pi g(P_\pi) \le \norm{A - B}_F^2 \le \max_\pi g(P_\pi)$. Now $g(P_\pi) = \sum\alpha_i^2 + \sum\beta_i^2 - 2\sum_i\alpha_i\beta_{\pi(i)}$. If $i < j$ and $\pi(i) > \pi(j)$, swapping the values $\pi(i)$ and $\pi(j)$ changes $\sum_i \alpha_i\beta_{\pi(i)}$ by $(\alpha_i - \alpha_j)(\beta_{\pi(j)} - \beta_{\pi(i)}) \ge 0$. Repeatedly removing inversions shows $\sum_i \alpha_i\beta_{\pi(i)}$ is maximized by the identity (rearrangement inequality) and, by the symmetric argument, minimized by the reversal $i \mapsto n + 1 - i$. This gives both inequalities.

**4.** For $C \in \R^{m\times n}$ with $q = \min(m,n)$, the symmetric matrix $J(C) = \begin{pmatrix} 0 & C \\ C^T & 0 \end{pmatrix}$ has eigenvalues $\pm\sigma_1(C), \dots, \pm\sigma_q(C)$ and $\abs{m - n}$ further zeros: if $Cv = \sigma u$ and $C^T u = \sigma v$ then $J(C)(u, \pm v) = \pm\sigma(u, \pm v)$, and the $2q$ vectors $(u_i, \pm v_i)/\sqrt2$ together with $(x, 0)$ for $x \in N(C^T) \cap \mathrm{span}(u_1, \dots, u_q)^\perp$ and $(0, y)$ for $y \in N(C) \cap \mathrm{span}(v_1,\dots,v_q)^\perp$ form an orthonormal eigenbasis. Sorted in decreasing order, the eigenvalues are $\sigma_1 \ge \dots \ge \sigma_q \ge 0 = \dots = 0 \ge -\sigma_q \ge \dots \ge -\sigma_1$. Applying part 3 to $J(A)$ and $J(B)$, the sorted lists pair $\sigma_i(A)$ with $\sigma_i(B)$, $-\sigma_i(A)$ with $-\sigma_i(B)$, and zeros with zeros, so
$$
2\sum_{i=1}^q \left(\sigma_i(A) - \sigma_i(B)\right)^2 \le \norm{J(A) - J(B)}_F^2 = 2\norm{A - B}_F^2 .
$$
If $\mathrm{rank}\, B \le k$, then $\sigma_i(B) = 0$ for $i > k$, so $\norm{A - B}_F^2 \ge \sum_{i > k}\sigma_i(A)^2 = \norm{A - A_k}_F^2$: this is Eckart–Young in the Frobenius norm.

**5.** Take $A = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ and $B = \begin{pmatrix} 0 & 1 \\ \varepsilon & 0 \end{pmatrix}$ with $0 < \varepsilon < 2$. The eigenvalues are $0, 0$ and $\pm\sqrt\varepsilon$, so every pairing gives $\sum\abs{\alpha_i - \beta_{\pi(i)}}^2 = 2\varepsilon$, while $\norm{A - B}_F^2 = \varepsilon^2 < 2\varepsilon$. Eigenvalues of non-normal matrices can move like the square root of the perturbation.

=== PROBLEM ===
id: mc-kesten-stigum-theorem
type: math
difficulty: 10
category: course
title: The Kesten–Stigum Theorem via Size-Biased Trees
source: Standard theorem · Kesten and Stigum (1966); proof of Lyons, Pemantle and Peres (1995); see Lyons and Peres, Probability on Trees and Networks, chapter "Limit Theorems for Galton–Watson Processes"
url: https://rdlyons.pages.iu.edu/prbtree/prbtree.html
tags: branching processes, galton-watson, martingales, size-biased trees, change of measure, proof
time: 6 hr
--- statement ---
Let $(Z_n)$ be a Galton–Watson process with $Z_0 = 1$ and offspring variable $L$ with $p_k = P(L = k)$ and mean $m \in (1, \infty)$. Let $q$ be its extinction probability. The martingale $W_n = Z_n/m^n$ converges almost surely to a limit $W$. Prove the Kesten–Stigum theorem:

- if $\E[L\ln^+ L] < \infty$, then $\E W = 1$ and $\{W > 0\} = \{\text{survival}\}$ up to a null set;
- if $\E[L \ln^+ L] = \infty$, then $W = 0$ almost surely.

You may use the following measure-theoretic fact. Let $\mu, \nu$ be probability measures on a space with filtration $\mathcal F_n \uparrow \mathcal F_\infty$, such that $\mu|_{\mathcal F_n}$ has density $X_n$ with respect to $\nu|_{\mathcal F_n}$ for each $n$, and let $X = \limsup_n X_n$. Then for every $A \in \mathcal F_\infty$,
$$
\mu(A) = \int_A X\, d\nu + \mu\left(A \cap \{X = \infty\}\right).
$$
--- hint ---
Let $\mathrm{GW}$ be the law of the family tree and define the size-biased law $\widehat{\mathrm{GW}}$ by $d\widehat{\mathrm{GW}}|_{\mathcal F_n} = W_n\, d\mathrm{GW}|_{\mathcal F_n}$. By the fact above, $\E W = 1$ iff $\limsup W_n < \infty$ $\widehat{\mathrm{GW}}$-almost surely, and $W = 0$ a.s. iff $\limsup W_n = \infty$ $\widehat{\mathrm{GW}}$-almost surely.
--- hint ---
Construct $\widehat{\mathrm{GW}}$ explicitly: a spine of vertices $\xi_0, \xi_1, \dots$, each with an independent size-biased number $\widehat L_k$ of children, $P(\widehat L = k) = kp_k/m$, one of them chosen uniformly to continue the spine, and independent ordinary Galton–Watson trees hanging off all other children.
--- hint ---
Conditionally on the spine, $\E[W_n \mid \text{spine}] = m^{-n} + \sum_{k=0}^{n-1}(\widehat L_k - 1)m^{-(k+1)}$. Compare $\E\ln^+\widehat L$ with $\E[L\ln^+L]$ and use the two Borel–Cantelli lemmas.
--- solution ---
**Setting.** Work on the space of rooted family trees with $\mathcal F_n$ generated by the first $n$ generations. Let $\mathrm{GW}$ be the law of the Galton–Watson tree and $W_n(t) = Z_n(t)/m^n$. Since $W_n$ is a $\mathrm{GW}$-martingale with mean $1$, the measures $W_n\,d\mathrm{GW}|_{\mathcal F_n}$ are consistent and define a probability measure $\widehat{\mathrm{GW}}$ on $\mathcal F_\infty$.

**Step 1: the spine construction.** Build a random tree $\widehat T$ with a ray $\xi = (\xi_0, \xi_1, \dots)$: $\xi_0$ is the root; $\xi_k$ has $\widehat L_k$ children, i.i.d. with $P(\widehat L = j) = jp_j/m$; $\xi_{k+1}$ is chosen uniformly among them; every other child of every $\xi_k$ starts an independent $\mathrm{GW}$ tree. Let $\widehat{\mathrm{GW}}{}^*$ be the joint law of $(\widehat T, \xi)$. For a tree $t$ of height $n$ and a vertex $x$ of $t$ at generation $n$, each spine vertex $\xi_j$, $j < n$, on the path to $x$ contributes $\frac{k p_k}{m}\cdot\frac1k = \frac{p_k}{m}$ (with $k$ its number of children in $t$), and each other vertex contributes $p_k$. So
$$
\widehat{\mathrm{GW}}{}^*\left(\widehat T|_n = t,\ \xi_n = x\right) = \frac{1}{m^n}\prod_{v \in t,\ \abs v < n} p_{k_v(t)} = \frac{\mathrm{GW}(T|_n = t)}{m^n}.
$$
Summing over the $Z_n(t)$ choices of $x$, $P(\widehat T|_n = t) = W_n(t)\,\mathrm{GW}(T|_n = t)$. So the law of $\widehat T$ is $\widehat{\mathrm{GW}}$.

**Step 2: reduction.** Apply the fact with $\mu = \widehat{\mathrm{GW}}$, $\nu = \mathrm{GW}$, $X_n = W_n$; $\mathrm{GW}$-a.s. $X = \lim W_n = W$. Taking $A$ to be the whole space:
- if $\limsup W_n < \infty$ $\widehat{\mathrm{GW}}$-a.s., then $1 = \E_{\mathrm{GW}}[W]$;
- if $\limsup W_n = \infty$ $\widehat{\mathrm{GW}}$-a.s., then $1 = \E_{\mathrm{GW}}[W] + 1$, so $W = 0$ $\mathrm{GW}$-a.s.

**Step 3: conditional mean along the spine.** Let $\mathcal G$ be generated by the spine and the $\widehat L_k$. Generation $n$ consists of $\xi_n$ and, for each $k < n$, the generation-$n$ descendants of the $\widehat L_k - 1$ non-spine children of $\xi_k$, each of which roots an independent $\mathrm{GW}$ tree and contributes on average $m^{n-k-1}$. Hence
$$
\E[W_n \mid \mathcal G] = m^{-n} + \sum_{k=0}^{n-1}\frac{\widehat L_k - 1}{m^{k+1}} \le 1 + \sum_{k \ge 0}\frac{\widehat L_k}{m^{k+1}}.
$$
Also $\E\ln^+\widehat L = \frac1m\sum_j jp_j\ln^+ j = \frac1m\E[L\ln^+L]$.

**Step 4: the case $\E[L\ln^+L] < \infty$.** For i.i.d. $Y_k \ge 0$ with $\E Y < \infty$ and any $\varepsilon > 0$, $\sum_{k \ge 1} P(Y_k > \varepsilon k) \le \E Y/\varepsilon < \infty$, so $Y_k \le \varepsilon k$ eventually (Borel–Cantelli). With $Y_k = \ln^+\widehat L_k$ and $\varepsilon < \ln m$, $\widehat L_k \le e^{\varepsilon k}$ eventually, so $\sum_k \widehat L_k m^{-k} < \infty$ a.s. Thus $\sup_n \E[W_n \mid \mathcal G] < \infty$ a.s., and by conditional Fatou, $\E[\liminf_n W_n \mid \mathcal G] < \infty$, so $\liminf W_n < \infty$ a.s. This event depends only on the tree, so it has $\widehat{\mathrm{GW}}$-probability $1$.

To upgrade $\liminf$ to $\limsup$: $\widehat{\mathrm{GW}}(Z_n = 0) = \E_{\mathrm{GW}}[W_n; Z_n = 0] = 0$, and for $A \in \mathcal F_n$,
$$
\E_{\widehat{\mathrm{GW}}}\left[W_{n+1}^{-1}; A\right] = \mathrm{GW}(A \cap \{Z_{n+1} > 0\}) \le \mathrm{GW}(A \cap \{Z_n > 0\}) = \E_{\widehat{\mathrm{GW}}}\left[W_n^{-1}; A\right].
$$
So $1/W_n$ is a positive $\widehat{\mathrm{GW}}$-supermartingale and converges a.s. to a finite limit; hence $W_n$ converges in $(0, \infty]$, and $\limsup W_n = \liminf W_n < \infty$ $\widehat{\mathrm{GW}}$-a.s. By Step 2, $\E W = 1$.

**Step 5: the case $\E[L\ln^+L] = \infty$.** Then $\E\ln^+\widehat L = \infty$, so for every $c > 0$, $\sum_k P(\ln^+\widehat L_k > ck) = \infty$, and by the second Borel–Cantelli lemma (the $\widehat L_k$ are independent) $\widehat L_k > e^{ck}$ infinitely often. The children of $\xi_k$ are in generation $k + 1$, so $W_{k+1} \ge \widehat L_k/m^{k+1}$. Taking $c > \ln m$ gives $\limsup W_n = \infty$ $\widehat{\mathrm{GW}}$-a.s., and by Step 2, $W = 0$ $\mathrm{GW}$-a.s.

**Step 6: $\{W > 0\}$ is survival.** Decomposing at the root, $W = \frac1m\sum_{i=1}^{Z_1} W^{(i)}$, where the $W^{(i)}$ are the limits for the subtrees of the root's children, i.i.d. copies of $W$ independent of $Z_1$. So $\rho = P(W = 0)$ satisfies $\rho = \E[\rho^{Z_1}] = f(\rho)$, where $f$ is the offspring generating function. For $m > 1$ the fixed points of $f$ in $[0,1]$ are $q$ and $1$. In the case $\E[L\ln^+L] < \infty$, $\E W = 1$ forces $\rho < 1$, so $\rho = q$. Since extinction implies $W = 0$ and both events have probability $q$, they agree up to a null set.
--- notes ---
The same change-of-measure method gives conceptual proofs of the Kesten–Stigum theorem for multitype processes and of Biggins' theorem for branching random walks. The converse direction shows the striking fact that, without the $L\ln L$ condition, $Z_n$ grows strictly slower than $m^n$ on survival, even though $\E Z_n = m^n$; Seneta and Heyde showed that some normalization $c_n$ with $c_{n+1}/c_n \to m$ always works.
