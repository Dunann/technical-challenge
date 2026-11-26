Projects, level 3: simple experiments with a small discovery (1–2 hours each).

=== PROBLEM ===
id: pl-polya-random-walk
type: project
difficulty: 3
category: discovery
title: Does a Random Walk Come Home? Dimensions 1, 2 and 3
source: Original
url: https://mathworld.wolfram.com/PolyasRandomWalkConstants.html
tags: random walks, recurrence, simulation, polya
time: 1.5 hr
--- statement ---
**Goal.** Estimate by simulation the probability that a simple random walk on $\Z^d$ returns to its starting point, for $d = 1, 2, 3$, and connect what you see to Pólya's recurrence theorem.

**Background.** At each step the walk moves to one of the $2d$ neighboring lattice points with equal probability. Pólya proved in 1921 that the walk returns to the origin with probability 1 when $d \le 2$ and with probability less than 1 when $d \ge 3$. ("A drunk man will find his way home, but a drunk bird may get lost forever.")

**Milestones.**
1. Simulate 20,000 independent walks of $10^5$ steps in each dimension, vectorized over walks. For each walk record the time of the first return to the origin, if any.
2. Plot the fraction of walks that have returned by step $n$ against $n$ (log scale), for $n$ from 10 to $10^5$, for all three dimensions.
3. Describe how the three curves differ. Estimate the limiting return probability in 3D and how fast the 2D curve approaches 1.
4. Compute $\sum_n P(S_{2n} = 0)$ for $d = 1, 2, 3$ using $P(S_{2n} = 0) \approx c_d\, n^{-d/2}$, and use the identity "expected number of returns $= \frac{p}{1-p}$" to explain recurrence and transience.
5. Compare your 3D estimate with the exact value of Pólya's constant.

**Deliverable.** The plot, a table of return fractions, and a one-page explanation.

**Stretch goals.** Compute the 3D return probability to four digits without simulation, from $P(S_{2n} = 0)$ summed exactly with multinomial coefficients (or from Watson's integral). Measure the expected number of distinct sites visited in $n$ steps in each dimension.
--- hint ---
Keep an integer array of shape (walks, $d$). Each step, choose an axis and a sign for every walk at once; a walk is at the origin when all its coordinates are zero.
--- hint ---
If each return happens with probability $p$ independently of the past (strong Markov property), the number of returns is geometric, with mean $\frac{p}{1-p}$. That mean is also $\sum_{n \ge 1} P(S_{2n} = 0)$.
--- solution ---
**Reference approach.** NumPy arrays of walk positions, a boolean "returned" mask updated every step; $10^5$ steps for 20,000 walks takes a minute or two per dimension.

**Expected results.** Fraction of walks returned by step $n$:

| $n$ | 1D | 2D | 3D |
|---|---|---|---|
| 10 | 0.75 | 0.42 | 0.25 |
| 100 | 0.92 | 0.58 | 0.31 |
| 1,000 | 0.975 | 0.68 | 0.330 |
| 10,000 | 0.992 | 0.74 | 0.336 |
| 100,000 | 0.997 | 0.78 | 0.338 |

In 1D the gap to 1 shrinks like $\sqrt{2/(\pi n)}$. In 2D the curve keeps rising but only logarithmically: the probability of no return by step $n$ behaves like $\pi/\ln n$ for large $n$, so even $10^5$ steps leave more than 20% of walks away. In 3D the curve flattens near $0.34$; the exact value is Pólya's constant $p_3 \approx 0.3405$.

**Explanation.** $P(S_{2n} = 0) \sim c_d\, n^{-d/2}$, whose sum diverges for $d = 1, 2$ and converges for $d = 3$. Since the expected number of returns is $\frac{p}{1-p}$, divergence means $p = 1$ (recurrence) and convergence means $p < 1$ (transience). In 3D, $\sum_{n \ge 1} P(S_{2n} = 0) \approx 0.516$, so $p_3 = \frac{0.516}{1.516} \approx 0.3405$.

**Common pitfalls.** Concluding from the simulation that the 2D walk is transient: a finite simulation can never distinguish a slowly rising curve from a plateau, which is why the series argument matters. Checking for a return only at even times is fine, but checking only every 100 steps undercounts.
--- notes ---
- G. Pólya, *Über eine Aufgabe der Wahrscheinlichkeitsrechnung betreffend die Irrfahrt im Straßennetz*, Mathematische Annalen 84 (1921).
- MathWorld, [Pólya's Random Walk Constants](https://mathworld.wolfram.com/PolyasRandomWalkConstants.html), with $p_3 = 0.3405373296\ldots$ and the values for $d = 4, \dots, 8$.
- Wikipedia, [Random walk](https://en.wikipedia.org/wiki/Random_walk).
- P. G. Doyle and J. L. Snell, *Random Walks and Electric Networks* (1984), explain recurrence through electrical resistance.

=== PROBLEM ===
id: pl-benford-law
type: project
difficulty: 3
category: discovery
title: Testing Benford's Law on Real and Synthetic Data
source: Original
url: https://en.wikipedia.org/wiki/Benford%27s_law
tags: benford, statistics, chi-square test, scale invariance
time: 1.5 hr
--- statement ---
**Goal.** Find which datasets follow Benford's law for leading digits, which do not, and explain the difference.

**Background.** Benford's law says that in many collections of numbers the leading digit $d$ appears with probability $\log_{10}(1 + 1/d)$: about 30.1% ones and only 4.6% nines. It is used, with care, to screen accounting data for fabrication.

**Milestones.**
1. Write a function that extracts the leading digit of a positive number robustly (for example via scientific notation) and computes the digit frequencies of a list.
2. Test the law on: country populations for 2022 from the World Bank API (indicator `SP.POP.TOTL`, excluding regional aggregates), country GDP, country land area, the first 1,000 powers of 2, the first 1,000 Fibonacci numbers, the primes below $10^6$, uniform integers on $[1, 1000]$, and lognormal samples with $\sigma = 0.5$ and $\sigma = 3$.
3. For each dataset report the frequencies, a chi-square statistic against Benford's law (8 degrees of freedom), and the mean absolute deviation (MAD) from the Benford frequencies.
4. Explain which datasets fit and why, in terms of how many orders of magnitude the data span and of scale invariance.
5. Prove that the leading digits of $2^n$ follow Benford's law, using the equidistribution of $n \log_{10} 2 \bmod 1$.

**Deliverable.** A table of frequencies and test statistics, a bar chart comparing a few datasets with the Benford curve, and a short explanation with the proof.

**Stretch goals.** Repeat for the second digit (Benford gives a much flatter distribution, from about 12.0% for 0 to 8.5% for 9). Collect the sizes of all files on your computer and test them.
--- hint ---
`int(f"{x:e}"[0])` gives the leading digit of a positive float. The World Bank API returns JSON: `https://api.worldbank.org/v2/country/all/indicator/SP.POP.TOTL?format=json&date=2022&per_page=400`, and `https://api.worldbank.org/v2/country?format=json&per_page=400` tells you which codes are aggregates.
--- hint ---
The leading digit of $x$ is $d$ exactly when the fractional part of $\log_{10} x$ lies in $[\log_{10} d, \log_{10}(d+1))$. Benford's law is the statement that $\log_{10} x \bmod 1$ is uniform.
--- solution ---
**Reference approach.** `requests` for the API, a list comprehension for digits, `np.bincount` for counts, and the chi-square statistic computed directly. Sequences are generated with Python integers (which are exact).

**Expected results.** First-digit frequency of 1 and the fit:

| dataset | $n$ | share of 1s | chi-square | verdict |
|---|---|---|---|---|
| country population 2022 | about 217 | about 31% | about 4 | fits |
| country GDP 2022 | about 209 | about 31% | about 5 | fits |
| country area | about 216 | about 30% | about 2 | fits |
| powers of 2 | 1,000 | 30.1% | about 0.2 | fits almost exactly |
| Fibonacci numbers | 1,000 | 30.1% | about 0.2 | fits almost exactly |
| lognormal, $\sigma = 3$ | 10,000 | about 30% | about 7 | fits |
| lognormal, $\sigma = 0.5$ | 10,000 | about 42% | thousands | fails |
| uniform on $[1, 1000]$ | 10,000 | about 11% | thousands | fails |
| primes below $10^6$ | 78,498 | about 12% | tens of thousands | fails |

The critical value at the 5% level is $15.5$. With about 200 countries the test has little power, so "fits" means "not rejected"; MAD values around $0.01$ are typical for such small samples.

**Explanation.** Benford's law holds when $\log_{10} x \bmod 1$ is close to uniform, which happens when the data spread smoothly over several orders of magnitude (populations from $10^4$ to $10^9$, lognormal with large $\sigma$). It fails for data confined to less than an order of magnitude (lognormal with small $\sigma$, heights) or with an artificial range (uniform on $[1, 1000]$, primes below $10^6$, whose leading digits are close to uniform). Scale invariance gives another argument: if a law for leading digits does not change when all values are multiplied by a constant (changing units), it must be Benford's.

**Proof for powers of 2.** The leading digit of $2^n$ is $d$ iff $\{n \log_{10} 2\} \in [\log_{10} d, \log_{10}(d+1))$. Since $\log_{10} 2$ is irrational, Weyl's equidistribution theorem says the fractional parts are uniform in the limit, so the frequency tends to $\log_{10}(1 + 1/d)$. The same argument works for Fibonacci numbers, since $F_n \approx \varphi^n/\sqrt5$ and $\log_{10}\varphi$ is irrational.

**Common pitfalls.** Including World Bank aggregates ("World", "High income"), which double-count. Taking the first character of `str(x)` for floats like `1e-05` or `0.003`. Treating a non-rejection on 200 data points as confirmation.
--- notes ---
- Wikipedia, [Benford's law](https://en.wikipedia.org/wiki/Benford%27s_law).
- F. Benford, *The law of anomalous numbers*, Proceedings of the American Philosophical Society 78 (1938); T. P. Hill, *A statistical derivation of the significant-digit law*, Statistical Science 10 (1995).
- [World Bank Indicators API documentation](https://datahelpdesk.worldbank.org/knowledgebase/articles/889392-about-the-indicators-api-documentation).
- M. Nigrini, *Benford's Law: Applications for Forensic Accounting, Auditing, and Fraud Detection* (2012), proposes the MAD thresholds used in practice.

=== PROBLEM ===
id: pl-chebyshev-bias
type: project
difficulty: 3
category: discovery
title: The Prime Race Between 1 and 3 Modulo 4
source: Original
url: https://en.wikipedia.org/wiki/Chebyshev%27s_bias
tags: primes, number theory, prime races, chebyshev bias
time: 1 hr
answer: $26861$
accept: 26861
--- statement ---
**Goal.** Race the primes of the form $4k+1$ against those of the form $4k+3$, find the first point where the $4k+1$ primes take the lead, and measure how rarely they lead.

**Background.** Let $\pi(x; 4, a)$ be the number of primes $p \le x$ with $p \equiv a \pmod 4$. Both are asymptotically $\frac{x}{2\ln x}$, yet Chebyshev noticed in 1853 that $\pi(x; 4, 3)$ is almost always the larger.

**Milestones.**
1. Sieve the primes below $10^7$ and compute the running difference $D(x) = \pi(x; 4, 3) - \pi(x; 4, 1)$.
2. Find the smallest $x$ with $\pi(x; 4, 1) > \pi(x; 4, 3)$. This is the answer to report.
3. Find all intervals below $10^7$ where the $4k+1$ primes lead, and the fraction of primes $p < 10^7$ at which they lead.
4. Plot $D(x)$ and $D(x) \cdot \frac{\ln x}{\sqrt{x}}$ against $x$ (log scale). Describe what the normalized plot suggests.
5. Repeat the race for primes modulo 3 (classes 1 and 2) and find which class leads.

**Deliverable.** The first crossing, the list of lead intervals, the two plots, and a paragraph on the bias.

**Stretch goals.** Read Rubinstein and Sarnak's explanation: the bias comes from squares. Check numerically that $D(x)$ is roughly $\frac{1}{2}\pi(\sqrt{x})$ on average.
--- hint ---
A NumPy sieve of Eratosthenes up to $10^7$ takes under a second. With the primes in an array, `np.cumsum(p % 4 == 3) - np.cumsum(p % 4 == 1)` gives $D$ at every prime.
--- hint ---
The lead changes only at primes, so it is enough to evaluate $D$ at each prime.
--- solution ---
**Reference approach.** Sieve, cumulative sums, and `np.flatnonzero(D < 0)` to locate the leads.

**Expected results.** The first time $\pi(x; 4, 1) > \pi(x; 4, 3)$ is at $x = 26861$ (a prime $\equiv 1 \pmod 4$), and the lead lasts only until the next prime. The next leads form a cluster of short intervals between the primes $616841$ and $633797$. Below $10^7$ the $4k+1$ primes lead on 53 short intervals in total, at about 0.04% of the primes.

The normalized difference $D(x)\ln x/\sqrt{x}$ wanders around a positive mean of about $1.2$ for $x \le 10^7$ (the asymptotic mean is 1; lower-order terms push it up in this range) and rarely dips below zero, which shows both the bias and its scale. For primes modulo 3, the class $2 \pmod 3$ leads at every prime below $10^7$; the first lead of the class $1 \pmod 3$ is at $608{,}981{,}813{,}029$ (Bays and Hudson, 1978).

**Explanation.** Write $\pi(x; 4, 3) - \pi(x; 4, 1)$ through the explicit formula for $L(s, \chi_4)$. The squares of primes are all $\equiv 1 \pmod 4$; accounting for them gives a positive bias of order $\sqrt{x}/\ln x$, while the zeros of $L(s, \chi_4)$ contribute oscillating terms of the same size. Assuming the generalized Riemann hypothesis and linear independence of the zeros, Rubinstein and Sarnak (1994) showed that the set of $x$ where the $4k+3$ primes lead has logarithmic density about $0.9959$.

**Common pitfalls.** Counting 2 in either class. Measuring the lead fraction with natural density over a finite range and expecting it to match the logarithmic density. Using floating point for the sieve bound and missing the last primes.

The answer is $26861$.
--- notes ---
- Wikipedia, [Chebyshev's bias](https://en.wikipedia.org/wiki/Chebyshev%27s_bias).
- J. Leech, *Note on the distribution of prime numbers*, Journal of the London Mathematical Society 32 (1957), found the crossing at 26861.
- M. Rubinstein and P. Sarnak, *Chebyshev's bias*, Experimental Mathematics 3 (1994).
- A. Granville and G. Martin, [Prime number races](https://arxiv.org/abs/math/0408319), American Mathematical Monthly 113 (2006), an accessible survey.

=== PROBLEM ===
id: pl-site-percolation
type: project
difficulty: 3
category: discovery
title: Finding the Percolation Threshold of the Square Lattice
source: Original
url: https://en.wikipedia.org/wiki/Percolation_threshold
tags: percolation, phase transitions, union-find, simulation
time: 1.5 hr
--- statement ---
**Goal.** Estimate the site percolation threshold of the square lattice by simulation and watch the transition sharpen as the lattice grows.

**Background.** Each site of an $L \times L$ grid is open with probability $p$, independently. The grid percolates if an open path of nearest-neighbor sites connects the top row to the bottom row. In the limit $L \to \infty$ this jumps from probability 0 to 1 at a critical value $p_c$, which has no known closed form.

**Milestones.**
1. Write a function that decides whether a random grid percolates, using breadth-first search, union-find, or `scipy.ndimage.label` (4-connectivity).
2. For $L = 16, 32, 64, 128$, estimate the spanning probability on a grid of $p$ values from $0.54$ to $0.64$ (at least 500 grids per point).
3. Plot the four curves on one figure and estimate, for each $L$, the value $p_{50}(L)$ where the spanning probability crosses $1/2$.
4. Extrapolate $p_{50}(L)$ to $L \to \infty$ and compare with the literature value.
5. At $p$ near your estimate, plot one grid with the largest open cluster highlighted and describe its shape.

**Deliverable.** The curves, a table of $p_{50}(L)$, your estimate of $p_c$, and the cluster image.

**Stretch goals.** Implement the Newman–Ziff algorithm, which adds sites one at a time in random order with union-find and gets the whole spanning curve from a single run per sample. Estimate the fraction of sites in the largest cluster just above $p_c$ and how it scales with $L$.
--- hint ---
`scipy.ndimage.label(grid)` labels 4-connected clusters; the grid percolates when some label appears in both the first and the last row.
--- hint ---
The width of the transition window shrinks like $L^{-1/\nu}$ with $\nu = 4/3$ in two dimensions.
--- solution ---
**Reference approach.** Labeling with `scipy.ndimage.label` and set intersection of the labels in the top and bottom rows; 2,000 grids per point for $L \le 64$ and 500 for $L = 128$ run in a few minutes.

**Expected results.** The curves cross $1/2$ at about $0.588$ for $L = 16$, $0.5925$ for $L = 32$, and $0.5928$ for $L = 64$ and $128$, while their slope at the crossing grows with $L$: at $L = 128$ the spanning probability goes from about 0.05 at $p = 0.57$ to about 0.97 at $p = 0.62$. The estimate of $p_c$ is $0.593 \pm 0.001$; the best known value is $p_c \approx 0.592746$. The largest cluster at $p_c$ is a ragged fractal with holes on every scale (its fractal dimension is $91/48 \approx 1.896$).

**Common pitfalls.** Using 8-connectivity (diagonal neighbors), which gives a different problem with threshold $1 - p_c \approx 0.407$. Too few samples per point, so the crossing estimate is dominated by noise; the standard error of a spanning fraction from $T$ samples is about $0.5/\sqrt{T}$. Confusing site and bond percolation (bond percolation on the square lattice has $p_c = 1/2$ exactly).
--- notes ---
- Wikipedia, [Percolation threshold](https://en.wikipedia.org/wiki/Percolation_threshold).
- M. E. J. Newman and R. M. Ziff, [A fast Monte Carlo algorithm for site or bond percolation](https://arxiv.org/abs/cond-mat/0101295), Physical Review E 64 (2001).
- D. Stauffer and A. Aharony, *Introduction to Percolation Theory* (2nd ed., 1994).

=== PROBLEM ===
id: pl-logistic-map-lyapunov
type: project
difficulty: 3
category: discovery
title: Order and Chaos in the Logistic Map
source: Original
url: https://en.wikipedia.org/wiki/Logistic_map
tags: dynamical systems, chaos, bifurcation, lyapunov exponent
time: 1.5 hr
--- statement ---
**Goal.** Draw the bifurcation diagram of the logistic map, compute its Lyapunov exponent across the parameter range, and locate the onset of chaos and the period-3 window.

**Background.** The logistic map $x_{n+1} = r x_n (1 - x_n)$ on $[0, 1]$ has a stable fixed point for small $r$, then cycles of period 2, 4, 8, ..., then chaos interrupted by periodic windows. The Lyapunov exponent $\lambda(r) = \lim \frac{1}{N}\sum_{n<N} \ln\abs{r(1 - 2x_n)}$ is negative for stable cycles and positive for chaos.

**Milestones.**
1. For 4,000 values of $r$ in $[2.5, 4]$, iterate 1,000 steps to discard the transient and then plot the next 200 values of $x$. Vectorize over $r$.
2. Compute $\lambda(r)$ on the same grid and plot it under the bifurcation diagram with a shared $x$-axis.
3. Find the first $r$ where $\lambda$ becomes positive, to 4 decimal places, by zooming in.
4. Find the start of the period-3 window and compare with $1 + \sqrt 8$.
5. Check $\lambda(4) = \ln 2$ numerically and explain it with the substitution $x = \sin^2\theta$.

**Deliverable.** The two-panel figure, the onset of chaos, the period-3 window, and the explanation for $r = 4$.

**Stretch goals.** Estimate the fraction of $r \in [3.57, 4]$ with $\lambda(r) > 0$ and discuss why the answer depends on the grid resolution and iteration count. Zoom into the period-3 window and find a small copy of the whole diagram.
--- hint ---
Iterate a whole array `x` of length 4,000 (one entry per $r$) at once: `x = r * x * (1 - x)`.
--- hint ---
At $r = 4$, $x = \sin^2\theta$ turns the map into $\theta \mapsto 2\theta \pmod \pi$, which doubles small differences at every step.
--- solution ---
**Reference approach.** One vectorized loop for both panels: accumulate $\ln\abs{r(1 - 2x)}$ during the measurement phase. A plot with `',k'` markers and small alpha shows the fine structure.

**Expected results.**
- $\lambda(2.5) = \ln 0.5 \approx -0.693$ (stable fixed point $x^* = 0.6$, multiplier $2 - r$).
- $\lambda$ touches 0 at each period-doubling ($r = 3$, $1 + \sqrt6 \approx 3.449$, about $3.544$, ...), with dips to large negative values at superstable parameters in between.
- The first sustained positive values appear at $r \approx 3.5699$; the accumulation point of period doublings is $r_\infty \approx 3.569946$.
- $\lambda(3.7) \approx 0.35$, $\lambda(3.9) \approx 0.49$, $\lambda(4) = \ln 2 \approx 0.693$.
- The period-3 window opens at $r = 1 + \sqrt8 \approx 3.8284$ (by a tangent bifurcation); just inside it, at $r = 3.83$, $\lambda \approx -0.37$.
- On a grid of 43,000 values of $r$ in $[3.57, 4]$ with 5,000 iterations, about 90% have $\lambda > 0$. The periodic windows are dense, so this number depends on resolution, but the chaotic set has positive measure (Jakobson's theorem).

**Explanation for $r = 4$.** With $x = \sin^2\theta$, $4x(1-x) = \sin^2 2\theta$, so the map is angle doubling, and $\abs{d\theta_{n+1}/d\theta_n} = 2$ at every step: $\lambda = \ln 2$.

**Common pitfalls.** Too short a transient near bifurcation points, where convergence is slow, which smears the diagram. Taking $\ln 0$ when an orbit lands exactly on $x = 1/2$ (add a tiny constant or skip). Expecting a clean answer for the "fraction of chaotic $r$" from a finite grid.
--- notes ---
- Wikipedia, [Logistic map](https://en.wikipedia.org/wiki/Logistic_map) and [Lyapunov exponent](https://en.wikipedia.org/wiki/Lyapunov_exponent).
- R. M. May, *Simple mathematical models with very complicated dynamics*, Nature 261 (1976).
- S. H. Strogatz, *Nonlinear Dynamics and Chaos* (2nd ed., 2015), Chapter 10.
- Next step: the level-4 project on estimating the Feigenbaum constant.

=== PROBLEM ===
id: pl-expression-interpreter
type: project
difficulty: 3
category: engineering
title: A Tiny Interpreter for Arithmetic Expressions
source: Original
url: https://craftinginterpreters.com/parsing-expressions.html
tags: parsing, interpreters, recursive descent, testing
time: 2 hr
--- statement ---
**Goal.** Write a tokenizer, a recursive-descent parser and an evaluator for arithmetic expressions with variables, and test it against Python by random expression generation.

**Background.** Most interpreters share the same pipeline: characters become tokens, tokens become a syntax tree, and the tree is evaluated. Arithmetic is the smallest language where operator precedence and associativity matter.

**Milestones.**
1. Tokenizer: numbers (integers and decimals such as `3.25`), identifiers, the operators `+ - * / % ^`, parentheses and `=`. Report the position of any invalid character.
2. Parser: build a syntax tree with the usual precedence (`^` above unary minus above `* / %` above `+ -`), left associativity for `+ - * / %` and right associativity for `^`. Each grammar rule should be one function.
3. Evaluator: walk the tree; support assignments `x = 3 * 4` and variable lookup; raise clear errors for unknown variables and division by zero.
4. A read-eval-print loop that keeps variables between lines and does not crash on errors.
5. Tests: hand-written cases (below) plus a random tester that generates 10,000 random expression trees, prints them, parses and evaluates them with your interpreter, and compares with Python's evaluation of the same tree.

Hand-written cases: `1 + 2 * 3` is 7, `(1 + 2) * 3` is 9, `7 - 3 - 2` is 2, `2 ^ 3 ^ 2` is 512, `-2 ^ 2` is $-4$, `2 ^ -1` is 0.5, `10 / 4` is 2.5. The inputs `1 +`, `(1 + 2`, `1 2` and `3 $ 4` must give syntax errors that point at the right position.

**Deliverable.** The interpreter (no `eval`, no parser libraries), the test suite, and a short note on the grammar.

**Stretch goals.** Add function calls (`sqrt(2)`, `max(1, 2, 3)`) and user-defined functions `f(x) = x ^ 2 + 1`. Rewrite the parser as a Pratt parser and compare the code.
--- hint ---
One grammar that gives the required precedence:
```text
statement := IDENT "=" expr | expr
expr      := term (("+" | "-") term)*
term      := unary (("*" | "/" | "%") unary)*
unary     := "-" unary | power
power     := atom ("^" unary)?
atom      := NUMBER | IDENT | "(" expr ")"
```
Note that the right operand of `^` is a `unary`, which allows `2 ^ -1` and makes `^` right-associative.
--- hint ---
For the random tester, generate a tree, then print it with every subexpression in parentheses. Fully parenthesized output tests evaluation; printing with minimal parentheses (only where precedence requires) tests the parser. Skip trees that divide by zero or produce huge powers.
--- solution ---
**Reference approach.** About 150 lines of Python. Tokens as `(kind, text, position)` tuples; a `Parser` class with `peek`, `advance`, `expect` and one method per rule; tree nodes as small dataclasses (`Num`, `Var`, `Unary`, `Binary`, `Assign`); an `evaluate(node, env)` function with a `match` statement.

**Expected results.** All hand-written cases pass. The random tester typically finds one or two bugs in a first implementation, most often associativity (`7 - 3 - 2` parsed as `7 - (3 - 2)` when the loop is written recursively), the precedence of unary minus relative to `^`, or a tokenizer that accepts `1.2.3`. After fixes, 10,000 random trees agree with Python up to floating-point tolerance (Python's `**` has the same precedence rules as the grammar above: `-2 ** 2` is $-4$).

**Common pitfalls.** Writing `expr := term "+" expr`, which makes `-` right-associative. Treating `-` in the tokenizer as part of a number, which breaks `3-2`. Comparing floats with `==` in the tester. Letting a syntax error leave the parser in a state that breaks the next REPL line.
--- notes ---
- R. Nystrom, *Crafting Interpreters*, chapters [Parsing Expressions](https://craftinginterpreters.com/parsing-expressions.html) and following; free online at [craftinginterpreters.com](https://craftinginterpreters.com/).
- A. Kladov, [Simple but Powerful Pratt Parsing](https://matklad.github.io/2020/04/13/simple-but-powerful-pratt-parsing.html).
- Wikipedia, [Shunting yard algorithm](https://en.wikipedia.org/wiki/Shunting_yard_algorithm), an alternative to recursive descent.
- Python's [ast module](https://docs.python.org/3/library/ast.html) can parse the same expressions (with `**`) to cross-check your trees.

=== PROBLEM ===
id: pl-ai-assisted-cli-review
type: project
difficulty: 3
category: engineering
title: An AI-Built CLI Expense Tracker and Its Code Review
source: Original
url: https://google.github.io/eng-practices/review/reviewer/
tags: ai-assisted coding, code review, testing, sqlite, cli
time: 2 hr
--- statement ---
**Goal.** Use an AI coding assistant to build a small command-line expense tracker quickly, then review the generated code as if a colleague had sent it to you, and fix what you find.

**Background.** AI assistants write working code fast, but the code needs the same review as any other: correctness on edge cases, data safety, error handling and tests. This project practices both halves.

**Specification** (give it to the assistant as written):
- Commands: `add AMOUNT CATEGORY [--date YYYY-MM-DD] [--note TEXT]`, `list [--month YYYY-MM] [--category C]`, `summary --month YYYY-MM` (total per category, sorted by total), `export FILE.csv`, `import FILE.csv`, `delete ID`.
- Data in a SQLite file whose path is set by `--db` (default `expenses.db`).
- Amounts are given with up to two decimals and must be summed exactly.
- `import` must skip malformed rows, report their line numbers, and import the rest.
- Dates default to today in local time.

**Milestones.**
1. Generate the tool with an AI assistant (Claude Code, GitHub Copilot, Cursor or similar). Record how long it takes and how many prompts you used.
2. Before reading the code, write your own test plan: at least 15 cases, including edge cases (amount `0.1 + 0.2`, negative and zero amounts, `--month 2024-02`, a CSV with a quoted comma in the note, an empty database, a category with a quote character).
3. Implement the tests with `pytest` and run them. Record failures.
4. Review the code by reading it. Look for: money stored as floats, SQL built by string formatting, missing transactions, unclosed connections, wrong month boundaries, time-zone mistakes, CSV quoting, silent exception handling, and anything outside the specification.
5. Fix the problems (yourself or by prompting) and rerun the tests.

**Deliverable.** The final code, the test suite, and a review document listing each issue with severity, how you found it (test or reading), and the fix. End with a paragraph on what the assistant did well and what it missed.

**Stretch goals.** Ask a second AI model to review the original code and compare its findings with yours.
--- hint ---
Write the test plan before reading the generated code, so that the code does not anchor your idea of what to test.
--- hint ---
Integer cents (or `decimal.Decimal`) are the standard fix for exact sums. SQLite's parameter substitution (`?` placeholders) is the standard fix for injection.
--- solution ---
**Reference approach.** Keep the assistant on a short leash: give it the specification, ask for a single module plus tests, and do not accept code you have not run. Store amounts as integer cents, parse them with `decimal.Decimal`, compute month ranges as `[first day, first day of next month)`, and wrap imports in one transaction.

**Expected results.** A first version usually appears in 10–20 minutes and works on the happy path. A careful test plan and review typically find several real issues. The ones that come up most often in this specification:
- floating-point money (`0.1 + 0.2` summing to `0.30000000000000004`, or totals off by a cent after rounding);
- month filters written as string prefixes or as `day <= 31`, which are fragile, or as `BETWEEN` with an inclusive end date;
- `import` that aborts on the first bad row, or skips bad rows without reporting line numbers;
- the CSV writer created without `newline=""`, which inserts blank lines on Windows;
- broad `except Exception: pass` blocks that hide errors;
- dates taken in UTC instead of local time near midnight;
- features not in the specification, which are code to maintain and review.
SQL injection is less common in recent assistant output but worth checking.

**Common pitfalls.** Reviewing only by reading, without tests, or only by tests, without reading. Accepting fixes from the assistant without rerunning the full suite. Writing the review as a list of style nits instead of ranking issues by impact.
--- notes ---
- Google Engineering Practices, [How to do a code review](https://google.github.io/eng-practices/review/reviewer/).
- [pytest documentation](https://docs.pytest.org/en/stable/); the `tmp_path` fixture gives each test its own database file.
- Python documentation for `sqlite3` (placeholders and transactions), `decimal` and `csv`.

=== PROBLEM ===
id: pl-auto-mpg-regression
type: project
difficulty: 3
category: data-science
title: A Linear Regression Review on Auto MPG
source: Original
url: https://archive.ics.uci.edu/dataset/9/auto+mpg
tags: linear regression, diagnostics, transformations, multicollinearity
time: 2 hr
--- statement ---
**Goal.** Review linear regression on a real dataset: fit, check the assumptions with diagnostics, fix what fails, and interpret the coefficients correctly.

**Background.** The Auto MPG dataset has 398 cars from model years 1970–1982 with fuel economy (miles per gallon), weight, horsepower, displacement, cylinders, acceleration, model year and origin. Seaborn ships it as `mpg`.

**Milestones.**
1. Load the data (`seaborn.load_dataset("mpg")`), drop the rows with missing horsepower, and plot mpg against weight, horsepower and model year.
2. Fit `mpg ~ weight` and `mpg ~ weight + model_year` with statsmodels. Report $R^2$, coefficients with standard errors, and interpret each coefficient in units.
3. Diagnostics for the second model: residuals against fitted values, a Q–Q plot, and the Breusch–Pagan test for heteroscedasticity. Describe the problems.
4. Refit with $\log(\text{mpg})$ as the response (and optionally $\log(\text{weight})$). Repeat the diagnostics and interpret the coefficients as percentage changes.
5. Fit the model with all predictors (origin as a categorical variable). Compute variance inflation factors, and explain any coefficient whose sign seems wrong.

**Deliverable.** A notebook with the fits, the diagnostic plots before and after the transformation, and a short written interpretation of the final model.

**Stretch goals.** Compare the predictive accuracy of the linear and log models with cross-validation on the original mpg scale.
--- hint ---
`statsmodels.formula.api.ols("np.log(mpg) ~ weight + model_year", data=df).fit()` accepts transformations in the formula; `statsmodels.stats.diagnostic.het_breuschpagan` takes the residuals and the design matrix.
--- hint ---
In a log-linear model, a coefficient $b$ means a one-unit increase multiplies the response by $e^b$, about $100b$ percent when $b$ is small.
--- solution ---
**Reference approach.** statsmodels formulas, residual plots with Matplotlib, `variance_inflation_factor` from `statsmodels.stats.outliers_influence`.

**Expected results.**
- After dropping 6 rows, $n = 392$.
- `mpg ~ weight`: $R^2 \approx 0.69$, slope about $-0.0077$ mpg per pound (about $-7.7$ mpg per 1,000 lb).
- `mpg ~ weight + model_year`: $R^2 \approx 0.81$; weight $-0.0066$ (standard error $0.0002$) and model year $+0.76$ mpg per year (standard error $0.05$), holding the other fixed.
- Diagnostics: the residual plot is curved (U-shaped: the model overpredicts in the middle and underpredicts at both ends) and fans out at higher fitted values; Breusch–Pagan $p \approx 10^{-4}$.
- `np.log(mpg) ~ weight + model_year`: $R^2 \approx 0.87$ on the log scale, Breusch–Pagan $p \approx 0.3$, and the residual plot is close to structureless. Each extra 1,000 lb lowers mpg by about 27% ($e^{-0.31} - 1$), and each model year raises it by about 3.2%. With $\log(\text{weight})$ the elasticity is about $-0.93$: 1% more weight, about 0.93% lower mpg.
- Full model: $R^2 \approx 0.82$. Displacement, cylinders, horsepower and weight have VIFs around 10–20 (pairwise correlations 0.84–0.95). Displacement gets a positive coefficient (about $+0.024$, $p \approx 0.002$) although bigger engines use more fuel: holding weight, horsepower and cylinders fixed is not a realistic comparison, and the coefficient is not a causal effect.

**Common pitfalls.** Comparing $R^2$ between a model for mpg and a model for $\log(\text{mpg})$ as if they were on the same scale; compare predictions on one scale instead. Interpreting a coefficient without "holding the other predictors fixed". Treating `origin` or `cylinders` as numeric without thinking about it. Calling a coefficient insignificant and concluding the variable does not matter when collinearity has inflated its standard error.
--- notes ---
- [Auto MPG at the UCI repository](https://archive.ics.uci.edu/dataset/9/auto+mpg); seaborn copy [mpg.csv](https://github.com/mwaskom/seaborn-data/blob/master/mpg.csv).
- [statsmodels regression documentation](https://www.statsmodels.org/stable/regression.html).
- G. James, D. Witten, T. Hastie and R. Tibshirani, *An Introduction to Statistical Learning* (2nd ed., 2021), Section 3.3.3, discusses the same diagnostics on this dataset.

=== PROBLEM ===
id: pl-cookie-cats-ab-test
type: project
difficulty: 3
category: data-science
title: Analyzing a Mobile Game A/B Test
source: Original
url: https://www.kaggle.com/datasets/yufengsui/mobile-games-ab-testing
tags: a/b testing, hypothesis testing, bootstrap, retention
time: 1.5 hr
--- statement ---
**Goal.** Analyze a real A/B test from the mobile game Cookie Cats and decide whether moving a progress gate from level 30 to level 40 changed player retention.

**Background.** In Cookie Cats, players hit a gate that forces them to wait or pay. In an experiment, new players were assigned to a gate at level 30 (`gate_30`, the control) or level 40 (`gate_40`). The dataset has one row per player: `version`, `sum_gamerounds` (rounds played in the first 14 days), and `retention_1` and `retention_7` (whether the player came back 1 and 7 days after installing).

**Milestones.**
1. Load the data from Kaggle and check it: the number of players per group, missing values, and the distribution of `sum_gamerounds` (look for outliers).
2. Test whether the split between groups is consistent with a 50/50 assignment (a sample ratio mismatch check).
3. For 1-day and 7-day retention, compute the rate in each group, the difference with a 95% confidence interval, and a p-value (two-proportion $z$-test or chi-square).
4. Bootstrap the difference in 7-day retention (at least 1,000 resamples) and report the probability that `gate_30` has higher retention.
5. Compare `sum_gamerounds` between groups with a test that is robust to the heavy tail.
6. Write a recommendation with its caveats.

**Deliverable.** A notebook and a half-page recommendation.

**Stretch goals.** Compute the power the test had to detect a 1 percentage point change in 7-day retention, and the sample size needed for 80% power at a 0.5 point change.
--- hint ---
`scipy.stats.binomtest(n_control, n_total, 0.5)` tests the split. For proportions, the standard error of a difference is $\sqrt{p_1(1-p_1)/n_1 + p_2(1-p_2)/n_2}$.
--- hint ---
One player has tens of thousands of game rounds. Means of `sum_gamerounds` are fragile; compare medians or use a rank test.
--- solution ---
**Reference approach.** pandas group-bys, `scipy.stats.chi2_contingency` or a hand-coded $z$-test, a resampling loop for the bootstrap, and `scipy.stats.mannwhitneyu` for game rounds.

**Expected results.**
- 90,189 players: 44,700 in `gate_30` and 45,489 in `gate_40`, no missing values. `sum_gamerounds` has median 16, 4.4% zeros, and a maximum of 49,854 (one player, clearly an outlier or a data error).
- Sample ratio: a binomial test against 1/2 gives $p \approx 0.009$. The imbalance is small (0.9 percentage points) but worth reporting; it may come from the assignment mechanism, and it does not by itself invalidate the comparison.
- 1-day retention: 44.82% against 44.23%, difference $0.59$ points, 95% CI about $[-0.06, 1.24]$, $p \approx 0.074$.
- 7-day retention: 19.02% against 18.20%, difference $0.82$ points, 95% CI about $[0.31, 1.33]$, $p \approx 0.0016$.
- Bootstrap: about 99.9% of resamples have higher 7-day retention for `gate_30`.
- Game rounds: medians 17 and 16; Mann–Whitney $p \approx 0.05$.

**Recommendation.** Keep the gate at level 30: 7-day retention is about 0.8 points (4% relative) higher, a difference that is unlikely to be chance. Caveats: retention is only one metric (revenue and long-term engagement were not measured), the sample ratio mismatch should be investigated, and the test was run once.

**Common pitfalls.** Running many tests (1-day, 7-day, rounds, subgroups) and reporting the significant one without mentioning the others. Using a $t$-test on `sum_gamerounds` with the outlier included. Interpreting "not significant" for 1-day retention as "no effect".
--- notes ---
- Data: [Mobile Games A/B Testing - Cookie Cats on Kaggle](https://www.kaggle.com/datasets/yufengsui/mobile-games-ab-testing).
- R. Kohavi, D. Tang and Y. Xu, *Trustworthy Online Controlled Experiments* (2020), Chapter 21 on sample ratio mismatch.
- R. Kohavi et al., [Online controlled experiments at large scale](https://www.exp-platform.com/Documents/2013%20controlledExperimentsAtScale.pdf), KDD 2013.

=== PROBLEM ===
id: pl-kmeans-from-scratch
type: project
difficulty: 3
category: from-scratch
title: k-Means and k-Means++ from Scratch
source: Original
url: https://en.wikipedia.org/wiki/K-means%2B%2B
tags: k-means, clustering, initialization, unsupervised learning
time: 1.5 hr
--- statement ---
**Goal.** Implement Lloyd's algorithm for $k$-means with random and $k$-means++ initialization, measure how much the initialization matters, and test whether $k$-means recovers the digits in a handwritten digit dataset.

**Background.** $k$-means minimizes the inertia $\sum_i \norm{x_i - c_{a(i)}}^2$ by alternating assignment and centroid steps. It converges to a local minimum that depends on the start. $k$-means++ picks each new initial center with probability proportional to the squared distance to the nearest center chosen so far.

**Milestones.**
1. Implement Lloyd's algorithm in NumPy (vectorized distance computation, stopping when centers stop moving, handling empty clusters).
2. Implement random initialization ($k$ distinct data points) and $k$-means++.
3. On `make_blobs(n_samples=1500, centers=15, cluster_std=0.5, random_state=3)`, run 100 single starts of each initialization. Compare the distribution of final inertia with the best value found by `KMeans(15, n_init=200)`.
4. On the scikit-learn digits dataset (1,797 images, 64 features), run $k = 10$ with 50 starts of each initialization. Report the best and median inertia, the adjusted Rand index against the true digits, and the cluster purity of the best run.
5. Plot inertia against $k$ for $k = 2, \dots, 20$ on digits and say whether an "elbow" at $k = 10$ appears.

**Deliverable.** The implementation, a histogram of final inertias for both initializations on the blobs, a table of digit results, the elbow plot, and the cluster centers displayed as $8 \times 8$ images.

**Stretch goals.** Implement the greedy variant of $k$-means++ used by scikit-learn (sample several candidates per step and keep the best) and compare.
--- hint ---
Compute squared distances as $\norm{x}^2 - 2x^\top c + \norm{c}^2$ for speed. If a cluster becomes empty, reseed it at the point farthest from its center.
--- hint ---
Purity is $\frac{1}{n}\sum_j \max_\ell \abs{\{i : a(i) = j, y_i = \ell\}}$; the adjusted Rand index is `sklearn.metrics.adjusted_rand_score`.
--- solution ---
**Reference approach.** About 40 lines of NumPy. Lloyd's algorithm converges in 10–30 iterations on these datasets.

**Expected results (blobs).** The best inertia found is about 684. Some centers are close together (minimum center distance about 0.54 with cluster standard deviation 0.5), so even the true labels give a worse inertia (about 728). Single runs from random initialization end at a median of about 1.8 times the best, and about 1–2% of runs find it. Plain $k$-means++ ends at a median of about 1.2 times the best; scikit-learn's greedy $k$-means++ at about 1.04 times, finding the best in about 17% of single runs. Several restarts are needed either way.

**Expected results (digits).** Best inertia about $1.165 \times 10^6$ for both initializations (median about $1.19 \times 10^6$). The adjusted Rand index is about 0.6 (range about 0.4–0.75 over starts) and purity about 79%. Digits 0, 2, 3, 4, 6 and 7 form clean clusters; the 1s split into two clusters, one of which they share with most of the 8s, and another cluster mixes 9s with 5s and 8s. Here $k$-means++ helps little, because the clusters are not well separated. The inertia curve decreases smoothly with no visible elbow at $k = 10$ (about $1.50 \times 10^6$ at $k = 5$, $1.17 \times 10^6$ at $k = 10$, $0.95 \times 10^6$ at $k = 20$).

**Common pitfalls.** Comparing inertia across different $k$ to choose $k$ (it always decreases). Evaluating with accuracy instead of a permutation-invariant score. Forgetting to handle empty clusters, which produces NaN centers.
--- notes ---
- Wikipedia, [k-means clustering](https://en.wikipedia.org/wiki/K-means_clustering) and [k-means++](https://en.wikipedia.org/wiki/K-means%2B%2B).
- D. Arthur and S. Vassilvitskii, *k-means++: the advantages of careful seeding*, SODA 2007, prove an $O(\log k)$ approximation guarantee in expectation.
- [sklearn.datasets.load_digits](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_digits.html).

=== PROBLEM ===
id: pl-logistic-regression-newton
type: project
difficulty: 3
category: from-scratch
title: Logistic Regression by Gradient Descent and Newton's Method
source: Original
url: https://en.wikipedia.org/wiki/Logistic_regression
tags: logistic regression, newton's method, optimization, separability
time: 2 hr
--- statement ---
**Goal.** Fit logistic regression from scratch with gradient descent and with Newton's method, compare their convergence, and find out what happens when the data are linearly separable.

**Background.** Logistic regression models $P(y = 1 \mid x) = \sigma(\beta^\top x)$ and fits $\beta$ by minimizing the negative log-likelihood $\ell(\beta) = \sum_i \left[\log(1 + e^{\beta^\top x_i}) - y_i \beta^\top x_i\right]$, which is convex. Newton's method for this problem is also called iteratively reweighted least squares.

**Milestones.**
1. Load `sklearn.datasets.load_breast_cancer` (569 tumors, 30 features), standardize the features and add an intercept.
2. Derive the gradient $X^\top(p - y)$ and Hessian $X^\top W X$ with $W = \operatorname{diag}(p_i(1 - p_i))$. Add an L2 penalty $\frac{\lambda}{2}\norm{\beta}^2$ on the non-intercept coefficients.
3. Implement Newton's method and gradient descent (step size $1/L$ with $L = \frac{1}{4}\lambda_{\max}(X^\top X) + \lambda$). With $\lambda = 1$, plot the gap to the optimal loss against the iteration for both methods on a log scale.
4. Check your coefficients against `LogisticRegression(C=1)` from scikit-learn.
5. Set $\lambda = 0$ and run Newton's method. Watch the loss and $\norm{\beta}$ and explain what happens.
6. Report test accuracy with a 70/30 split and 10-fold cross-validated accuracy for $\lambda = 1$.

**Deliverable.** The code, the convergence plot, the comparison with scikit-learn, and an explanation of the $\lambda = 0$ behavior.

**Stretch goals.** Find the smallest subset of features for which the unpenalized MLE still does not exist.
--- hint ---
Compute $\log(1 + e^z)$ with `np.logaddexp(0, z)` to avoid overflow.
--- hint ---
If some $\beta$ classifies every training point correctly, then scaling it by $t \to \infty$ drives the loss to 0 without reaching it.
--- solution ---
**Reference approach.** About 30 lines. Newton step: solve $H\delta = g$ with `np.linalg.solve` and set $\beta \leftarrow \beta - \delta$.

**Expected results ($\lambda = 1$).** Newton converges in about 10 iterations, with the gradient norm dropping from about $800$ to $10^{-14}$; the last few iterations show quadratic convergence (the number of correct digits roughly doubles). Gradient descent needs about 10,000 iterations to get within $10^{-6}$ of the optimal loss (gap about $9$ after 100 iterations and $0.3$ after 1,000). The coefficients agree with scikit-learn to about $10^{-6}$. The optimal penalized loss is about $37.8$.

**Expected results ($\lambda = 0$).** The data are linearly separable after standardization. Newton's loss falls toward 0 (about $10^{-11}$ after 40 iterations) while $\norm{\beta}$ grows without bound (above $10^4$). The maximum-likelihood estimate does not exist; any software that reports one has stopped at an arbitrary point. Regularization (or Firth's correction) fixes this.

**Accuracy.** With $\lambda = 1$, about 96% on a 70/30 split and about 98% with 10-fold cross-validation.

**Common pitfalls.** Standardizing with statistics from the full dataset before splitting. Penalizing the intercept. Using scikit-learn's default (which has $C = 1$) and comparing it with an unpenalized implementation. Writing `1 / (1 + np.exp(-z))` for large negative $z$, which overflows harmlessly but produces warnings, or computing $\log p$ from it, which gives $-\infty$.
--- notes ---
- Wikipedia, [Logistic regression](https://en.wikipedia.org/wiki/Logistic_regression).
- [load_breast_cancer](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_breast_cancer.html), from the [UCI Breast Cancer Wisconsin (Diagnostic)](https://archive.ics.uci.edu/dataset/17/breast+cancer+wisconsin+diagnostic) dataset.
- A. Albert and J. A. Anderson, *On the existence of maximum likelihood estimates in logistic regression models*, Biometrika 71 (1984).
- T. Hastie, R. Tibshirani and J. Friedman, *The Elements of Statistical Learning* (2nd ed., 2009), Section 4.4.1 on IRLS.

=== PROBLEM ===
id: pl-chutes-and-ladders
type: project
difficulty: 3
category: model-families
title: Chutes and Ladders as an Absorbing Markov Chain
source: Original
url: https://en.wikipedia.org/wiki/Absorbing_Markov_chain
tags: markov chains, absorbing chains, fundamental matrix, games
time: 1 hr
answer: $\approx 39.60$ turns
accept: 39.6 | 39.60 | 39.598
--- statement ---
**Goal.** Compute exactly the expected length of a one-player game of Chutes and Ladders with an absorbing Markov chain, and check it by simulation.

**Background.** The player starts off the board (square 0) and each turn spins a number from 1 to 6, uniformly. Landing on the bottom of a ladder moves the player up; landing on the top of a chute moves the player down. The player must land exactly on square 100; a spin that would go past 100 leaves the player in place. The board (Milton Bradley layout):
- Ladders: 1→38, 4→14, 9→31, 21→42, 28→84, 36→44, 51→67, 71→91, 80→100.
- Chutes: 16→6, 48→26, 49→11, 56→53, 62→19, 64→60, 87→24, 93→73, 95→75, 98→78.

**Milestones.**
1. Build the $101 \times 101$ transition matrix on squares $0, \dots, 100$, with square 100 absorbing. Squares at the bottom of ladders and top of chutes are never occupied at the end of a turn.
2. Compute the fundamental matrix $N = (I - Q)^{-1}$ of the transient part and the expected number of turns from square 0. Report it to two decimal places.
3. Simulate 100,000 games and compare the mean, and plot the distribution of game lengths. Report the median and the shortest possible game.
4. Compute the probability that the game is over within $n$ turns for $n = 1, \dots, 200$ from matrix powers, and compare with the simulation.
5. Change the rule so that reaching or passing 100 wins, and recompute the expectation.

**Deliverable.** The matrix code, the exact expectation, the distribution plot, and the effect of the rule change.

**Stretch goals.** Which single chute, if removed, shortens the expected game the most? For a two-player game, find the probability that the first player wins.
--- hint ---
Row $s$ of the transition matrix: for each spin $d$, the destination is $s + d$ (or $s$ if $s + d > 100$), then apply the ladder or chute at the destination, if any. Each spin adds $1/6$.
--- hint ---
The expected number of turns from each transient state is the vector $N\mathbf{1}$, or equivalently the solution $t$ of $(I - Q)t = \mathbf{1}$.
--- solution ---
**Reference approach.** NumPy for the matrix and `np.linalg.solve(np.eye(100) - Q, np.ones(100))`; `fractions.Fraction` or SymPy gives the exact rational value if wanted.

**Expected results.** The expected number of turns from the start is about $39.598$ (an exact rational number with a 61-digit numerator). Simulation gives $39.6 \pm 0.1$ with 100,000 games. The distribution is right-skewed: the median is 33 turns, the shortest game takes 7 turns (probability about 0.0016), and 10% of games last more than about 73 turns. With "reach or pass 100 wins", the expectation drops to about $36.19$.

**Common pitfalls.** Applying a ladder and then a chute in sequence (no square is both). Leaving the bottom-of-ladder squares as reachable states, which is harmless for the expectation but confuses the distribution plot. Off-by-one in the starting square (0 is off the board, and a spin of 1 from 0 lands on the ladder at 1). Using a different board: some printings put the chute at 47 instead of 48, which changes the answer to about $39.23$.

The answer is about $39.60$ turns.
--- notes ---
- Wikipedia, [Absorbing Markov chain](https://en.wikipedia.org/wiki/Absorbing_Markov_chain) and [Snakes and ladders](https://en.wikipedia.org/wiki/Snakes_and_ladders).
- DataGenetics, [Mathematical analysis of Chutes and Ladders](https://datagenetics.com/blog/november12011/index.html), simulates the same board with the "reach or pass" rule and reports an average of 36.2 turns.
- J. G. Kemeny and J. L. Snell, *Finite Markov Chains* (1960), Chapter 3, introduces the fundamental matrix.

=== PROBLEM ===
id: pl-wright-fisher-drift
type: project
difficulty: 3
category: model-families
title: Genetic Drift in the Wright–Fisher Model
source: Original
url: https://en.wikipedia.org/wiki/Wright%E2%80%93Fisher_model
tags: population genetics, markov chains, diffusion approximation, simulation
time: 1.5 hr
--- statement ---
**Goal.** Simulate genetic drift in the Wright–Fisher model, measure fixation probabilities and times, and compare them with the diffusion approximation and Kimura's formula.

**Background.** A diploid population of $N$ individuals carries $2N$ copies of a gene. Each generation, the $2N$ copies are drawn with replacement from the previous generation, so the count of allele A goes from $i$ to $\text{Binomial}(2N, i/2N)$. Without selection the allele frequency drifts until it hits 0 (loss) or 1 (fixation).

**Milestones.**
1. Simulate 20,000 populations with $N = 100$ in parallel (vectorized over populations) until each fixes or loses the allele. Do this for starting frequencies $p_0 = 0.5$, $0.1$ and $1/(2N)$.
2. Report the fixation probability and the mean time to absorption, and the mean time to fixation among runs that fix.
3. Compare with the diffusion approximations: fixation probability $p_0$, mean absorption time $-4N[p_0 \ln p_0 + (1 - p_0)\ln(1 - p_0)]$ and mean conditional fixation time $-4N\frac{(1 - p_0)\ln(1 - p_0)}{p_0}$.
4. Track the expected heterozygosity $H_t = \E[2p_t(1 - p_t)]$ and check that it decays by the factor $1 - \frac{1}{2N}$ per generation.
5. Add selection: allele A has relative fitness $1 + s$, so the sampling probability becomes $\frac{p(1+s)}{p(1+s) + 1 - p}$. Estimate the fixation probability of a single new mutant with $s = 0.01$ and compare with Kimura's formula $\frac{1 - e^{-2s}}{1 - e^{-4Ns}}$.

**Deliverable.** Plots of a few frequency trajectories, a table comparing simulation with theory, and the heterozygosity plot.

**Stretch goals.** Prove that the fixation probability without selection equals $p_0$ (the frequency is a martingale). Find the value of $Ns$ at which selection starts to dominate drift.
--- hint ---
`rng.binomial(2 * N, i / (2 * N))` with an array `i` advances all populations at once. Freeze populations that are already absorbed.
--- hint ---
$\E[2p_{t+1}(1-p_{t+1}) \mid p_t] = \left(1 - \frac{1}{2N}\right) 2p_t(1 - p_t)$ follows from the binomial variance.
--- solution ---
**Reference approach.** A while-loop over generations with array state; even $p_0 = 0.5$ finishes in about 1,000 generations for all runs.

**Expected results ($N = 100$, 20,000 runs).**

| $p_0$ | fixation prob. | mean absorption time | theory | mean fixation time | theory |
|---|---|---|---|---|---|
| 0.5 | about 0.49–0.50 | about 274 | 277 | about 274 | 277 |
| 0.1 | about 0.10 | about 129 | 130 | about 370 | 379 |
| 0.005 | about 0.005 | about 12 | 12.6 | about 400 (noisy, only about 100 runs fix) | 399 |

A new neutral mutation is almost always lost within a few generations, but the rare ones that fix take about $4N$ generations. Heterozygosity decays by about $0.9949$ per generation (theory $0.995$).

**Selection.** With $s = 0.01$ ($4Ns = 4$), a single mutant fixes with probability about $0.0203$ in 200,000 runs; Kimura's formula gives $0.0202$, close to the classical $2s$. Even a beneficial mutation is lost about 98% of the time.

**Common pitfalls.** Mixing up $N$ and $2N$ in the formulas. Stopping the loop at a fixed number of generations and counting unfinished runs as losses. Floating-point rounding pushing the sampling probability slightly above 1 in the selection model (clip it).
--- notes ---
- Wikipedia, [Wright–Fisher model](https://en.wikipedia.org/wiki/Wright%E2%80%93Fisher_model), [Genetic drift](https://en.wikipedia.org/wiki/Genetic_drift) and [Fixation (population genetics)](https://en.wikipedia.org/wiki/Fixation_(population_genetics)).
- M. Kimura, *On the probability of fixation of mutant genes in a population*, Genetics 47 (1962).
- W. J. Ewens, *Mathematical Population Genetics I* (2nd ed., 2004), Chapters 1 and 4.
