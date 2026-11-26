Projects, level 5: simple ML, CS, AI-assisted coding and math projects (3–5 hours each).

=== PROBLEM ===
id: pl-ising-critical-temperature
type: project
difficulty: 5
category: discovery
title: Locating the Ising Phase Transition by Monte Carlo
source: Original
url: https://en.wikipedia.org/wiki/Square_lattice_Ising_model
tags: ising model, monte carlo, phase transitions, finite-size scaling
time: 4 hr
--- statement ---
**Goal.** Simulate the two-dimensional Ising model with the Metropolis algorithm, locate its critical temperature from finite-size data, and compare with Onsager's exact solution.

**Background.** Spins $s_i = \pm 1$ sit on an $L \times L$ periodic square lattice with energy $E = -\sum_{\langle ij \rangle} s_i s_j$ (nearest-neighbor pairs, $J = 1$, $k_B = 1$). Below the critical temperature $T_c = \frac{2}{\ln(1 + \sqrt2)} \approx 2.269$ the spins order spontaneously. On a finite lattice the transition is smeared, and extracting $T_c$ is a lesson in finite-size scaling.

**Milestones.**
1. Implement Metropolis updates vectorized with a checkerboard decomposition: update all "black" sites at once, then all "white" sites, accepting a flip with probability $\min(1, e^{-\Delta E/T})$.
2. Check against exact results: at $T = 2.0$ the spontaneous magnetization is $(1 - \sinh^{-4}(2/T))^{1/8} \approx 0.911$, and the energy per site at $T_c$ tends to $-\sqrt2$ as $L \to \infty$.
3. For $L = 8, 16, 32$ and $T$ from 2.0 to 2.6, measure $\langle\abs{m}\rangle$, the susceptibility $\chi = L^2(\langle m^2\rangle - \langle\abs{m}\rangle^2)/T$, the specific heat $C = L^2 \Var(e)/T^2$, and the Binder cumulant $U = 1 - \frac{\langle m^4\rangle}{3\langle m^2\rangle^2}$. Use at least 10,000 sweeps after 2,000 for equilibration.
4. Estimate $T_c$ from the crossing of the Binder cumulant curves for different $L$, and from the drift of the susceptibility peak.
5. Check that the specific heat peak grows like $\ln L$, as Onsager's solution predicts (the exponent $\alpha = 0$).

**Deliverable.** Plots of the four observables against $T$ for the three sizes, your estimate of $T_c$ with an error bar, and a comparison with the exact value.

**Stretch goals.** Implement the Wolff cluster algorithm and measure how much it reduces the autocorrelation time of $\abs{m}$ near $T_c$ compared with Metropolis (critical slowing down). Estimate $\gamma/\nu$ from the growth of the susceptibility peak (exact value $7/4$).
--- hint ---
On a checkerboard, no two sites of the same color are neighbors, so all sites of one color can be updated simultaneously without changing the stationary distribution. The neighbor sum is `np.roll(s, 1, 0) + np.roll(s, -1, 0) + np.roll(s, 1, 1) + np.roll(s, -1, 1)`.
--- hint ---
At $T_c$ the Binder cumulant approaches a universal value of about $0.61$ for every $L$; away from $T_c$ it goes to $2/3$ (ordered) or 0 (disordered). That is why the curves cross near $T_c$.
--- solution ---
**Reference approach.** NumPy with `int8` spins and a checkerboard mask; 12,000 sweeps at 10 temperatures take well under a minute for $L \le 32$. Start from all spins up at low temperature to shorten equilibration.

**Expected results.**
- $\langle\abs{m}\rangle$ at $T = 2.0$ is about 0.91 for all sizes, matching Onsager–Yang. At $T = 2.27$ the energy per site is about $-1.44$ for $L = 32$, approaching $-\sqrt2 \approx -1.414$.
- Binder cumulant: at $T = 2.25$ the three sizes give about 0.62; by $T = 2.35$ they have separated (about 0.59, 0.55 and 0.42 for $L = 8, 16, 32$). The crossing lies between 2.25 and 2.30, so $T_c = 2.27 \pm 0.02$ from this data; longer runs and $L = 64$ narrow it to $\pm 0.005$.
- The susceptibility peak (with $\abs{m}$) moves toward $T_c$ from above as $L$ grows: at or above 2.5 for $L = 8$, about 2.4 for $L = 16$, and about 2.35 for $L = 32$, with the peak height growing by about $2^{7/4} \approx 3.4$ per doubling of $L$.
- The specific heat peak grows from about 1.2 ($L = 8$) to 1.55 ($L = 16$) to 1.9 ($L = 32$), increments of about $0.35$ per doubling, matching the exact asymptotic $C_{\max} \approx \frac{2}{\pi}\left(\ln(1+\sqrt2)\right)^2 \ln L + \text{const} \approx 0.495 \ln L$ (Ferdinand and Fisher, 1969), which gives $0.343$ per doubling.

**Common pitfalls.** Updating all sites at once (not a valid Metropolis chain; it can oscillate between two checkerboard states). Measuring $\langle m\rangle$ instead of $\langle\abs{m}\rangle$ on a finite lattice, which averages to zero because the whole lattice flips occasionally. Too few sweeps near $T_c$, where the autocorrelation time of Metropolis grows like $L^{2.17}$; estimate error bars by blocking, not by treating consecutive sweeps as independent.
--- notes ---
- Wikipedia, [Square lattice Ising model](https://en.wikipedia.org/wiki/Square_lattice_Ising_model) and [Binder parameter](https://en.wikipedia.org/wiki/Binder_parameter).
- L. Onsager, *Crystal statistics. I. A two-dimensional model with an order-disorder transition*, Physical Review 65 (1944).
- M. E. J. Newman and G. T. Barkema, *Monte Carlo Methods in Statistical Physics* (1999), Chapters 3–4 (Metropolis and Wolff).
- K. Binder, *Finite size scaling analysis of Ising model block distribution functions*, Zeitschrift für Physik B 43 (1981).

=== PROBLEM ===
id: pl-zeta-zeros-random-matrices
type: project
difficulty: 5
category: discovery
title: Riemann Zeta Zeros and Random Matrix Eigenvalues
source: Original
url: https://www-users.cse.umn.edu/~odlyzko/zeta_tables/index.html
tags: random matrix theory, riemann zeta, spacing distribution, number theory
time: 4 hr
--- statement ---
**Goal.** Show numerically that the spacings between zeros of the Riemann zeta function follow the same law as the spacings between eigenvalues of random Hermitian matrices (GUE), and not those of independent points or of real symmetric matrices (GOE).

**Background.** The nontrivial zeros of $\zeta(s)$ that have been computed lie on the line $\frac12 + i\gamma$. Montgomery (1973) conjectured, and Odlyzko's computations (1987 onward) confirmed numerically, that suitably normalized spacings between consecutive $\gamma$'s are distributed like eigenvalue spacings of large random complex Hermitian matrices.

**Milestones.**
1. Download Odlyzko's table of the first 100,000 zeros and the table of zeros number $10^{21} + 1$ to $10^{21} + 10^4$.
2. Unfold: the number of zeros up to height $T$ is $N(T) \approx \frac{T}{2\pi}\ln\frac{T}{2\pi e} + \frac78$. Map each $\gamma_n$ to $N(\gamma_n)$ so that spacings have mean 1. For the high zeros, multiply spacings by the local density $\frac{1}{2\pi}\ln\frac{T}{2\pi}$.
3. Generate eigenvalues of GUE matrices ($N = 400$, $H = (A + A^*)/2$ with complex Gaussian $A$) and GOE matrices (real symmetric), keep the middle half of each spectrum, and unfold with the semicircle density. Also generate independent uniform points (Poisson spacings).
4. Plot the four spacing histograms on one figure with the Wigner surmises $p_{\text{GUE}}(s) = \frac{32}{\pi^2}s^2 e^{-4s^2/\pi}$, $p_{\text{GOE}}(s) = \frac{\pi}{2}s e^{-\pi s^2/4}$ and the Poisson density $e^{-s}$.
5. Compare summary statistics: the variance of the spacings, $P(s < 0.1)$ and $P(s > 2)$. Explain the difference between the low and the high zeros.

**Deliverable.** The figure, a table of statistics, and an explanation of level repulsion.

**Stretch goals.** Compute the pair correlation function of the zeros and compare with Montgomery's $1 - \left(\frac{\sin \pi u}{\pi u}\right)^2$. Compare with gaps between consecutive primes near $10^6$ divided by $\ln p$, which are close to Poisson.
--- hint ---
Without unfolding, the spacing distribution mixes regions of different density and the comparison is meaningless. Check that the unfolded spacings have mean very close to 1.
--- hint ---
For $H = (A + A^*)/2$ with $A_{jk}$ having independent standard normal real and imaginary parts, the off-diagonal entries have $\E\abs{H_{jk}}^2 = 1$, so the spectrum of $H/\sqrt N$ fills $[-2, 2]$ with semicircle density $\frac{1}{2\pi}\sqrt{4 - x^2}$.
--- solution ---
**Reference approach.** `np.loadtxt` for the low zeros (the high-zeros file has a text header and stores $\gamma - 144176897509546973000$), `np.linalg.eigvalsh` for matrices, and histograms with `density=True`.

**Expected results.**

| sample | variance | $P(s < 0.1)$ | $P(s > 2)$ |
|---|---|---|---|
| GUE surmise | 0.178 | 0.0011 | 0.017 |
| GUE matrices, $N = 400$ | about 0.18 | about 0.001 | about 0.018 |
| zeta zeros near $10^{21}$ | about 0.180 | about 0.001 | about 0.017 |
| first $10^5$ zeta zeros | about 0.161 | about 0.001 | about 0.014 |
| GOE matrices / surmise | about 0.28 / 0.273 | about 0.006 / 0.008 | about 0.046 |
| Poisson (uniform points) | about 1.0 | about 0.095 | about 0.135 |

The zeta spacings match GUE: small spacings are suppressed quadratically ($p(s) \propto s^2$, "level repulsion"), while GOE repels only linearly and Poisson not at all. The first $10^5$ zeros are slightly too rigid (variance 0.161 instead of 0.18): the approach to the GUE limit is slow, governed by $\ln(\gamma/2\pi)$, and lower-order corrections explained by Bogomolny and Keating are still visible. Near $10^{21}$ the agreement is excellent.

**Common pitfalls.** Unfolding with a fitted polynomial over a range where the density changes, or not unfolding at all. Using the whole matrix spectrum, including the edges, where the semicircle unfolding is inaccurate. Mixing up the normalizations so that the GUE spacings have mean $\ne 1$.
--- notes ---
- A. M. Odlyzko, [Tables of zeros of the Riemann zeta function](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/index.html), and *On the distribution of spacings between zeros of the zeta function*, Mathematics of Computation 48 (1987).
- H. L. Montgomery, *The pair correlation of zeros of the zeta function*, Proceedings of Symposia in Pure Mathematics 24 (1973). Wikipedia, [Montgomery's pair correlation conjecture](https://en.wikipedia.org/wiki/Montgomery%27s_pair_correlation_conjecture).
- Wikipedia, [Wigner surmise](https://en.wikipedia.org/wiki/Wigner_surmise).
- E. B. Bogomolny and J. P. Keating, *Gutzwiller's trace formula and spectral statistics: beyond the diagonal approximation*, Physical Review Letters 77 (1996).

=== PROBLEM ===
id: pl-bm25-search-engine
type: project
difficulty: 5
category: engineering
title: A BM25 Search Engine Evaluated on a Benchmark
source: Original
url: https://en.wikipedia.org/wiki/Okapi_BM25
tags: information retrieval, inverted index, bm25, evaluation
time: 4 hr
--- statement ---
**Goal.** Build a small search engine with an inverted index and BM25 ranking, and measure its quality on a standard retrieval benchmark against TF-IDF.

**Background.** BM25 scores a document $D$ for a query $Q$ as
$$
\sum_{w \in Q} \operatorname{idf}(w) \cdot \frac{f(w, D)(k_1 + 1)}{f(w, D) + k_1\left(1 - b + b\frac{\abs{D}}{\text{avgdl}}\right)},
$$
with term frequency saturation ($k_1$) and length normalization ($b$). It has been a strong baseline for 30 years. SciFact (part of the BEIR benchmark) has 5,183 scientific abstracts and 300 test claims with relevance judgments.

**Milestones.**
1. Download SciFact (corpus, queries and test relevance judgments) from the BEIR collection on Hugging Face.
2. Tokenize (lowercase, alphanumeric tokens, optional stop words), and build an inverted index mapping each term to a postings list of (document, term frequency). Store document lengths.
3. Implement BM25 with $\operatorname{idf}(w) = \ln\left(1 + \frac{N - n_w + 0.5}{n_w + 0.5}\right)$ and term-at-a-time scoring. Also implement TF-IDF with cosine normalization.
4. Evaluate nDCG@10 and Recall@100 over the 300 test queries. Try $(k_1, b) = (0.9, 0.4)$ and $(1.2, 0.75)$, and Porter stemming.
5. Add a command-line interface that answers a query in under 50 ms and prints the top results with highlighted terms. Save the index to disk and load it on startup.

**Deliverable.** The search engine, a results table, a few example queries with results, and a short analysis of failure cases.

**Stretch goals.** Add query-time pruning (WAND or max-score) and measure the speedup. Re-rank the top 100 BM25 results with a cross-encoder from `sentence-transformers` and measure the gain in nDCG@10.
--- hint ---
nDCG@10: $\text{DCG} = \sum_{i=1}^{10} \frac{\text{rel}_i}{\log_2(i+1)}$, divided by the DCG of the ideal ranking. SciFact judgments are binary and most queries have one relevant document.
--- hint ---
Index the title and the abstract together. Accumulate scores in a dictionary keyed by document and sort only the documents that received a score.
--- solution ---
**Reference approach.** Python dictionaries for the index, `collections.Counter` per document, and a heap or sort for the top results. Indexing 5,183 abstracts takes a few seconds; querying all 300 test claims takes a few seconds in pure Python.

**Expected results.** The vocabulary has about 36,000 terms; documents average about 225 tokens.

| method | nDCG@10 | Recall@100 |
|---|---|---|
| TF-IDF cosine | about 0.63 | about 0.89 |
| BM25, $k_1 = 0.9$, $b = 0.4$ | about 0.66 | about 0.89 |
| BM25, $k_1 = 1.2$, $b = 0.75$ | about 0.665 | about 0.89 |
| BM25 + Porter stemming | about 0.68–0.69 | about 0.93 |

These match the BEIR paper's BM25 result for SciFact (0.665). Stop-word removal hardly changes quality here but makes querying several times faster. Typical failures: claims phrased with different vocabulary from the abstract ("reduces risk" against "lower incidence"), which only semantic models fix, and very common terms that dominate short queries.

**Common pitfalls.** Computing idf with document frequency counted over tokens instead of documents. Forgetting length normalization, which favors long documents. Evaluating on the training queries or with the wrong qrels file. Reporting nDCG with a different cutoff or gain definition than the benchmark.
--- notes ---
- S. Robertson and H. Zaragoza, *The probabilistic relevance framework: BM25 and beyond*, Foundations and Trends in Information Retrieval 3 (2009).
- N. Thakur et al., [BEIR: A heterogeneous benchmark for zero-shot evaluation of information retrieval models](https://arxiv.org/abs/2104.08663), NeurIPS Datasets and Benchmarks 2021. Data on Hugging Face: [BeIR/scifact](https://huggingface.co/datasets/BeIR/scifact) and [BeIR/scifact-qrels](https://huggingface.co/datasets/BeIR/scifact-qrels).
- Wikipedia, [Okapi BM25](https://en.wikipedia.org/wiki/Okapi_BM25).

=== PROBLEM ===
id: pl-chip8-emulator
type: project
difficulty: 5
category: engineering
title: A CHIP-8 Emulator That Passes a Test Suite
source: Original
url: https://github.com/Timendus/chip8-test-suite
tags: emulation, interpreters, low-level programming, testing
time: 5 hr
--- statement ---
**Goal.** Write an emulator for CHIP-8, a 1970s virtual machine, that passes a modern test suite and runs classic games.

**Background.** CHIP-8 has 4 KB of memory, sixteen 8-bit registers `V0`–`VF` (with `VF` used as a flag), a 16-bit index register `I`, a stack for subroutine calls, delay and sound timers that count down at 60 Hz, a $64 \times 32$ monochrome display, and a 16-key hexadecimal keypad. Its 35 instructions are each two bytes. Programs load at address `0x200`.

**Milestones.**
1. Implement the fetch–decode–execute loop and the instructions needed by the IBM logo ROM: `00E0` (clear), `1NNN` (jump), `6XNN` (set), `7XNN` (add), `ANNN` (set I), `DXYN` (draw with XOR and collision flag). Display with Pygame, Tkinter or the terminal. Run `2-ibm-logo.ch8` from the Timendus test suite.
2. Implement the remaining instructions: subroutines, conditional skips, arithmetic and logic `8XY0`–`8XYE` with correct `VF` behavior, `BNNN`, `CXNN` (random), key instructions `EX9E`, `EXA1`, `FX0A`, timers, `FX29` (font), `FX33` (BCD), `FX55` and `FX65`.
3. Pass `3-corax+.ch8` (opcode test) and `4-flags.ch8` (flag test). Write unit tests for at least 10 opcodes.
4. Run `5-quirks.ch8` and make the four classic behaviors configurable: whether `8XY6`/`8XYE` shift `VY` or `VX`, whether `FX55`/`FX65` increment `I`, whether logic ops reset `VF`, and whether sprites clip or wrap at the screen edge.
5. Run the keypad test and a public-domain game (for example Pong or Space Invaders from a CHIP-8 game archive) at about 700 instructions per second with 60 Hz timers.

**Deliverable.** The emulator, its unit tests, screenshots of the passing test ROMs, and a note on the quirks you chose.

**Stretch goals.** Add SUPER-CHIP extensions (high-resolution mode, scrolling) and pass `8-scrolling.ch8`. Add a debugger that single-steps and shows registers.
--- hint ---
Decode by nibbles: `op = mem[pc] << 8 | mem[pc + 1]`, then `x = (op >> 8) & 0xF`, `y = (op >> 4) & 0xF`, `n = op & 0xF`, `nn = op & 0xFF`, `nnn = op & 0xFFF`, and dispatch on the top nibble.
--- hint ---
For `8XY4` (add with carry), compute the result and the carry before writing either register, because `X` may be `F`. The flag write must come last.
--- solution ---
**Reference approach.** A `Chip8` class holding memory as a `bytearray`, registers as a list, and a `step()` method with a `match` on the top nibble; the main loop runs about 11 instructions per 60 Hz frame and decrements timers once per frame. Load the font at `0x050` (any address below `0x200` works).

**Expected results.** With `00E0`, `1NNN`, `6XNN`, `7XNN`, `ANNN` and `DXYN` alone, the IBM logo appears; this is usually reached within the first hour. The Corax+ and flags tests print a grid of check marks or crosses per opcode, which turns debugging into a checklist; most first implementations fail a few flag cases (`VF` written before the result, or the carry of `8XY4` lost when `X = F`) and the BCD or load/store instructions. The quirks test reports which behavior the emulator implements; choose the original COSMAC VIP behavior for old games and the modern behavior for SUPER-CHIP games. A complete emulator is about 300–500 lines of Python.

**Common pitfalls.** Forgetting to advance the program counter (or advancing it twice for skips). Using signed bytes, so `7XNN` does not wrap at 256. Drawing without XOR or without setting the collision flag. Running the timers at the instruction rate instead of 60 Hz. Blocking the whole program in `FX0A` instead of re-executing it until a key is pressed.
--- notes ---
- [Timendus CHIP-8 test suite](https://github.com/Timendus/chip8-test-suite), with ROMs and an explanation of each test.
- T. P. Greene, [Cowgod's CHIP-8 Technical Reference](http://devernay.free.fr/hacks/chip8/C8TECH10.HTM).
- T. van Leeuwen, [Guide to making a CHIP-8 emulator](https://tobiasvl.github.io/blog/write-a-chip-8-emulator/), which explains the quirks.
- Wikipedia, [CHIP-8](https://en.wikipedia.org/wiki/CHIP-8).

=== PROBLEM ===
id: pl-ai-built-web-app-review
type: project
difficulty: 5
category: engineering
title: An AI-Built Web App with a Security and Load Review
source: Original
url: https://owasp.org/www-project-top-ten/
tags: ai-assisted coding, web development, security review, load testing
time: 5 hr
--- statement ---
**Goal.** Build a small multi-user web application with an AI coding assistant in under two hours, then spend the rest of the time on a structured security review, a test suite and a load test, and fix what you find.

**Background.** AI assistants make it fast to produce a working web app, but a working app is not a safe one. This project practices reviewing generated code against an explicit checklist rather than by feel.

**Specification** (give it to the assistant): a link shortener with user accounts.
- Users sign up and log in with email and password; sessions use cookies.
- A logged-in user creates short links (`/abc123` redirects to a target URL), lists their links with click counts, and deletes them.
- Anyone can follow a short link; each visit increments a counter.
- An admin page shows all links. Only users with an admin flag can see it.
- Use Flask or FastAPI with SQLite.

**Milestones.**
1. Generate the app with an AI assistant, keeping a log of prompts, time spent and anything you had to fix by hand to get it running.
2. Write an automated test suite (at least 20 tests) covering the specification, including authorization: user A must not be able to delete or list user B's links, and non-admins must get 403 on the admin page.
3. Review the code against the OWASP Top 10: password storage, session cookie flags, CSRF protection on state-changing requests, SQL injection, open redirects and `javascript:` URLs as targets, stored XSS in link targets shown on the dashboard, rate limiting on login, and secrets in the source. Run `bandit` and `pip-audit`.
4. Load-test the redirect endpoint with Locust and report requests per second and the 95th-percentile latency; check the click counter for lost updates under concurrency.
5. Fix every high and medium issue, add a regression test for each, and rerun the review.

**Deliverable.** The code, the tests, and a review report: a table of findings with severity, evidence, fix and test, plus load-test numbers before and after any fixes, and a paragraph on what the assistant got right and wrong.

**Stretch goals.** Ask a second AI model to do the security review independently and compare its findings with yours. Deploy the app in a container with a non-root user.
--- hint ---
Check authorization at the data layer: every query for a link should filter by the owner's user id, not just hide buttons in the template.
--- hint ---
A click counter written as "read count, add one, write count" loses updates under concurrent requests. Use `UPDATE links SET clicks = clicks + 1 WHERE code = ?`.
--- solution ---
**Reference approach.** Keep the specification fixed and the code small. Use the framework's password hashing (`werkzeug.security` with scrypt or pbkdf2, or `argon2-cffi`), its CSRF support (Flask-WTF) or SameSite cookies plus a token, parameterized SQL, URL validation that allows only `http` and `https` schemes, and template auto-escaping.

**Expected results.** A working first version typically takes 30–90 minutes with an assistant. The review usually finds several real issues; in this specification the most common are missing CSRF protection on the delete and create forms, missing ownership checks on delete (an insecure direct object reference), acceptance of `javascript:` targets, no rate limiting on login, a hard-coded `SECRET_KEY`, and cookies without `Secure` and `HttpOnly` flags. Plaintext passwords and SQL injection are rarer in recent assistant output but must be checked. On a laptop, a Flask development server handles a few hundred redirects per second; a production WSGI server (Gunicorn or Waitress with several workers) handles more, and the lost-update test fails with the read–modify–write counter and passes with the atomic `UPDATE`.

**Common pitfalls.** Treating "the assistant said it is secure" as evidence. Testing authorization only through the UI. Load-testing the development server and reporting the numbers as production capacity. Fixing an issue without adding a test that would catch its return.
--- notes ---
- [OWASP Top 10](https://owasp.org/www-project-top-ten/) and the OWASP Cheat Sheet Series (sessions, CSRF, password storage).
- [Bandit](https://bandit.readthedocs.io/en/latest/) for Python security linting; `pip-audit` for known vulnerabilities in dependencies.
- [Locust](https://locust.io/) for load testing.

=== PROBLEM ===
id: pl-house-prices-regression
type: project
difficulty: 5
category: data-science
title: House Prices with Regularized Linear Models
source: Original
url: https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques
tags: kaggle, regression, ridge, lasso, feature engineering
time: 4 hr
--- statement ---
**Goal.** Predict sale prices in the Kaggle House Prices competition with regularized linear models, handling skew, missing values, outliers and many categorical features, and compare with gradient boosting.

**Background.** The Ames housing data (De Cock, 2011) describe 1,460 training houses with 79 explanatory variables (36 numeric, 43 categorical). The competition metric is the RMSE between the logarithms of predicted and actual prices.

**Milestones.**
1. Download the data from Kaggle (or OpenML dataset 42165, the same training set). Plot the distribution of `SalePrice` and of $\log(\text{SalePrice})$.
2. Fit a two-variable baseline, $\log(\text{SalePrice}) \sim \log(\text{GrLivArea}) + \text{OverallQual}$, and interpret both coefficients.
3. Build a pipeline (imputation, scaling, one-hot encoding with rare categories grouped) and evaluate OLS, ridge and lasso with 5-fold cross-validation on the log scale, choosing the penalty by inner cross-validation.
4. Plot `SalePrice` against `GrLivArea`, find the outliers that De Cock's documentation recommends removing, and rerun milestone 3 without them.
5. Compare with `HistGradientBoostingRegressor`, then submit the best model (or an average of lasso and boosting) to Kaggle.

**Deliverable.** A notebook with the pipeline, a table of cross-validated RMSE, the lasso's 15 largest coefficients with interpretation, and the Kaggle score.

**Stretch goals.** Log-transform skewed numeric features and add a total-area feature; measure the gain honestly. Plot the lasso coefficient path.
--- hint ---
Fill missing values in categorical columns such as `PoolQC`, `Alley` and `GarageType` with a "None" category: in this dataset a missing value usually means the feature is absent, not unknown.
--- hint ---
Two houses have more than 4,000 square feet of living area but sold for under \$300,000 (partial sales); they distort every linear fit.
--- solution ---
**Reference approach.** `ColumnTransformer` with median imputation and scaling for numeric columns and constant imputation plus `OneHotEncoder(handle_unknown="ignore", min_frequency=5)` for categorical ones; `RidgeCV` and `LassoCV` with logarithmic grids of penalties; `KFold(5, shuffle=True)`.

**Expected results.**
- Baseline: $R^2 \approx 0.75$ on the log scale, residual standard deviation about $0.20$. The coefficient on $\log(\text{GrLivArea})$ is about $0.44$ (1% more living area, about 0.44% higher price, holding quality fixed), and each point of `OverallQual` multiplies the price by about $e^{0.17} \approx 1.19$.
- With all features and the outliers kept, ridge and lasso reach a cross-validated RMSE of about $0.144$ (OLS about $0.149$), with large variation between folds.
- Removing the two outliers brings ridge to about $0.114$ and lasso to about $0.112$, with much smaller fold-to-fold variation. Lasso keeps about 100 of about 280 encoded features.
- Gradient boosting gets about $0.124$; averaging it with lasso usually helps slightly.
- Kaggle scores for well-tuned lasso models are typically around $0.12$. The full Ames data are public, so the very top of the leaderboard is not a meaningful target.

**Common pitfalls.** Fitting on prices instead of log prices (the metric is on the log scale, and errors on expensive houses would dominate). Imputing or scaling before splitting. Dropping outliers from the test set (only training data can be cleaned). Interpreting lasso's dropped variables as irrelevant when they are correlated with kept ones.
--- notes ---
- [Kaggle House Prices competition](https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques); the training set is also [OpenML dataset 42165](https://www.openml.org/d/42165).
- D. De Cock, [Ames, Iowa: Alternative to the Boston housing data as an end of semester regression project](https://jse.amstat.org/v19n3/decock.pdf), Journal of Statistics Education 19 (2011), including the outlier advice.
- R. Tibshirani, *Regression shrinkage and selection via the lasso*, JRSS B 58 (1996).

=== PROBLEM ===
id: pl-matrix-factorization-movielens
type: project
difficulty: 5
category: from-scratch
title: Matrix Factorization Recommender on MovieLens
source: Original
url: https://sifter.org/~simon/journal/20061211.html
tags: recommender systems, matrix factorization, sgd, regularization
time: 4 hr
--- statement ---
**Goal.** Build a movie recommender by matrix factorization trained with stochastic gradient descent, and beat strong baselines on MovieLens 100K.

**Background.** MovieLens 100K has 100,000 ratings (1–5 stars) from 943 users on 1,682 movies. Matrix factorization models a rating as $\hat r_{ui} = \mu + b_u + b_i + p_u^\top q_i$, with user and item biases and $k$-dimensional factors, fitted by minimizing squared error plus L2 regularization (Simon Funk's approach in the Netflix Prize).

**Milestones.**
1. Load the predefined split `u1.base` / `u1.test` (80,000 / 20,000 ratings). Report the RMSE of predicting the global mean.
2. Fit the bias-only model $\mu + b_u + b_i$ with regularization (alternating closed-form updates) and report its RMSE.
3. Implement SGD for the full model. Track training and test RMSE per epoch for $k = 10$ and $k = 50$ with regularization $\lambda = 0.05$, and then with $\lambda = 0.1$, for 30–40 epochs at learning rate $0.01$.
4. Explain the training and test curves. Choose $k$, $\lambda$ and the number of epochs on a validation split carved out of `u1.base`, then report the test RMSE once.
5. Show the 10 nearest movies to a few well-known titles by cosine similarity of the item factors $q_i$, and the top recommendations for one user.

**Deliverable.** The implementation (no recommender libraries), learning curves, a table of RMSE for all models, and the qualitative results.

**Stretch goals.** Implement alternating least squares and compare speed and accuracy. Compare with the `surprise` library's `SVD`. Evaluate top-10 ranking quality (precision@10) instead of RMSE and see whether the ranking of models changes.
--- hint ---
SGD update for one rating with error $e = r_{ui} - \hat r_{ui}$: $b_u \leftarrow b_u + \eta(e - \lambda b_u)$, $b_i \leftarrow b_i + \eta(e - \lambda b_i)$, $p_u \leftarrow p_u + \eta(e\,q_i - \lambda p_u)$, $q_i \leftarrow q_i + \eta(e\,p_u - \lambda q_i)$, using the old $p_u$ in the last update.
--- hint ---
Clip predictions to $[1, 5]$ before computing RMSE. Initialize factors with small random values (standard deviation about 0.1), not zeros, or the factors never move.
--- solution ---
**Reference approach.** A pure Python SGD loop over shuffled ratings (about 10–20 seconds per epoch), or vectorized minibatches in NumPy for speed.

**Expected results (`u1` split).**

| model | test RMSE |
|---|---|
| global mean | about 1.15 |
| user + item biases | about 0.96 |
| MF, $k = 10$ or $50$, $\lambda = 0.05$, best epoch | about 0.93 |
| MF, $k = 50$ or $100$, $\lambda = 0.1$, 40 epochs | about 0.923 |

With $\lambda = 0.05$ and $k = 50$, training RMSE keeps falling (to about 0.57 after 30 epochs) while test RMSE bottoms out near epoch 20 at about 0.933 and then rises: overfitting. Stronger regularization ($\lambda = 0.1$) lets larger $k$ help. The `u1` split is somewhat harder than random 80/20 splits (the bias model gets about 0.945 on a random split), so compare with published numbers only on the same split. The item factors place sequels and films of the same genre near each other (for example, the *Star Wars* films cluster together).

**Common pitfalls.** Evaluating on `u1.test` while tuning. Updating $q_i$ with the already-updated $p_u$. Using a learning rate that is too large, which makes the loss diverge after a few epochs. Forgetting that users and movies in the test set may have very few training ratings, where the biases matter most.
--- notes ---
- [MovieLens 100K](https://files.grouplens.org/datasets/movielens/ml-100k.zip) from GroupLens; F. M. Harper and J. A. Konstan, *The MovieLens datasets: history and context*, ACM TiiS 5 (2015).
- S. Funk, [Netflix Update: Try This at Home](https://sifter.org/~simon/journal/20061211.html) (2006).
- Y. Koren, R. Bell and C. Volinsky, *Matrix factorization techniques for recommender systems*, IEEE Computer 42 (2009).
- [Surprise library documentation](https://surprise.readthedocs.io/en/stable/).

=== PROBLEM ===
id: pl-bike-sharing-poisson
type: project
difficulty: 5
category: model-families
title: Poisson and Negative Binomial Regression for Bike Rentals
source: Original
url: https://archive.ics.uci.edu/dataset/275/bike+sharing+dataset
tags: glm, poisson regression, overdispersion, negative binomial
time: 4 hr
--- statement ---
**Goal.** Model hourly bike rental counts with generalized linear models, diagnose overdispersion, and show why a count model beats linear regression for this data.

**Background.** The UCI Bike Sharing dataset has 17,379 hourly records of rentals in Washington, D.C. (Capital Bikeshare, 2011–2012) with weather and calendar variables. Counts are non-negative, skewed and have variance that grows with the mean, which is what Poisson and negative binomial GLMs are for.

**Milestones.**
1. Load `hour.csv` and explore: the distribution of `cnt`, its mean and variance, and how it varies by hour and working day.
2. Fit ordinary least squares with hour, working day, weather, temperature, humidity, wind speed and season. Report $R^2$ and the fraction of negative predictions.
3. Fit a Poisson GLM with log link and the same predictors plus year. Interpret the coefficients of year and heavy weather as rate ratios.
4. Compute the Pearson dispersion statistic $\sum_i \frac{(y_i - \hat\mu_i)^2}{\hat\mu_i} / (n - p)$. Add the hour-by-working-day interaction (commute peaks exist only on working days) and a quadratic in temperature; recompute it.
5. Fit a negative binomial model (estimate the dispersion $\alpha$ by maximum likelihood) and compare log-likelihoods, AIC and the standard errors of a few coefficients with the Poisson fit.
6. Evaluate test RMSE on a random 20% holdout for OLS and the Poisson model with interactions.

**Deliverable.** A notebook with the models, a table comparing them, and a short explanation of overdispersion and its consequences for inference.

**Stretch goals.** Model `casual` and `registered` riders separately and compare their weather sensitivity. Account for serial correlation between consecutive hours, for example with lagged counts or a block bootstrap of the standard errors.
--- hint ---
`statsmodels.formula.api.glm("cnt ~ C(hr) * C(workingday) + ...", data, family=sm.families.Poisson())` fits the model; `result.pearson_chi2 / result.df_resid` gives the dispersion. For the negative binomial with estimated $\alpha$, use `smf.negativebinomial`.
--- hint ---
If the dispersion is $\phi$, Poisson standard errors are too small by a factor of about $\sqrt\phi$.
--- solution ---
**Reference approach.** pandas and statsmodels formulas throughout.

**Expected results.**
- `cnt` has mean about 189 and variance about 32,900, so it is far from Poisson marginally (though much of that is explained by covariates). Rentals peak at 8 a.m. and 5–6 p.m. on working days and in the early afternoon on weekends.
- OLS: $R^2 \approx 0.63$, and about 8.5% of fitted values are negative.
- Poisson, main effects: the year coefficient is about 0.47 (2012 had about 1.6 times the rentals of 2011), and heavy rain or snow (`weathersit = 3`) multiplies the rate by about 0.61. Pearson dispersion about 33.
- With the hour-by-working-day interaction and temperature squared, the dispersion falls to about 12.6, still far above 1.
- Negative binomial: $\alpha \approx 0.27$ for main effects and $0.09$ with the interactions; the log-likelihood improves from about $-164{,}000$ (Poisson with interactions) to about $-85{,}700$, and AIC falls accordingly. Point estimates of rate ratios barely change, but standard errors grow by a factor of about 4 to 7.
- Holdout RMSE: about 54 for the Poisson model with interactions against about 78 for OLS with the same terms (the standard deviation of `cnt` is about 182).

**Common pitfalls.** Comparing $R^2$ of a GLM with OLS without saying which $R^2$. Reporting Poisson standard errors and p-values despite a dispersion of 10 or more. Treating `hr`, `weekday` or `weathersit` as numeric. Using `atemp` and `temp` together (they are almost collinear). Ignoring that consecutive hours are correlated, which makes even the negative binomial standard errors optimistic.
--- notes ---
- H. Fanaee-T and J. Gama, *Event labeling combining ensemble detectors and background knowledge*, Progress in Artificial Intelligence 2 (2014). Data at the [UCI repository](https://archive.ics.uci.edu/dataset/275/bike+sharing+dataset).
- [statsmodels GLM documentation](https://www.statsmodels.org/stable/glm.html).
- A. Agresti, *Foundations of Linear and Generalized Linear Models* (2015), Chapter 7 on count data.

=== PROBLEM ===
id: pl-hmm-dishonest-casino
type: project
difficulty: 5
category: model-families
title: The Dishonest Casino: HMM Decoding and Learning
source: Original
url: https://en.wikipedia.org/wiki/Hidden_Markov_model
tags: hidden markov models, viterbi, forward-backward, baum-welch, em
time: 4 hr
--- statement ---
**Goal.** Implement the forward–backward, Viterbi and Baum–Welch algorithms for a two-state hidden Markov model, and use them to catch a casino that switches between a fair and a loaded die.

**Background.** In the example from Durbin, Eddy, Krogh and Mitchison's *Biological Sequence Analysis*, a casino uses a fair die most of the time but sometimes switches to a loaded die that shows 6 with probability $1/2$ (and each other face with probability $1/10$). It switches from fair to loaded with probability $0.05$ per roll and back with probability $0.10$. You see only the rolls.

**Milestones.**
1. Simulate 10,000 rolls with the hidden states. Report the fraction of rolls made with the loaded die and compare with the stationary probability.
2. Implement the forward–backward algorithm with scaling (or in log space) and compute the log-likelihood and the posterior probability of "loaded" at every roll.
3. Implement Viterbi decoding. Compare the accuracy of Viterbi and of posterior decoding (loaded when the posterior exceeds $1/2$) against the true states, and count how many state switches each produces.
4. Plot a stretch of 300 rolls with the true state, the Viterbi path and the posterior probability.
5. Implement Baum–Welch and learn all parameters from the rolls alone, starting from a vague guess (for example, switching probabilities 0.2 and a loaded die only slightly biased toward 6). Compare the learned parameters and log-likelihood with the true ones.

**Deliverable.** The implementation (no HMM libraries), the plot, a table of decoding accuracy, and the learned parameters.

**Stretch goals.** Measure how the error of the learned parameters shrinks with sequence length (1,000, 10,000, 100,000 rolls). Show that Baum–Welch can converge to a different local optimum from a bad start, such as a symmetric initialization.
--- hint ---
Scaled forward recursion: $\alpha_t \propto (\alpha_{t-1} A) \odot B_{:, x_t}$, normalized to sum to 1, with $\log P(x) = \sum_t \log c_t$ where $c_t$ are the normalizers. The backward pass uses the same $c_t$.
--- hint ---
The Baum–Welch updates are expected counts: $A_{jk} \propto \sum_t \xi_t(j, k)$ and $B_{j, v} \propto \sum_{t : x_t = v} \gamma_t(j)$, where $\gamma$ and $\xi$ are the posterior state and transition probabilities.
--- solution ---
**Reference approach.** NumPy arrays of shape (T, 2), a loop over time for each recursion, and about 80 lines in total.

**Expected results (one simulation of 10,000 rolls).**
- About 32% of rolls use the loaded die; the stationary probability is $0.05/(0.05 + 0.10) = 1/3$.
- Viterbi decoding is about 80% accurate and posterior decoding about 83%. The true path switches about 700 times; Viterbi switches only about 150 times (it merges short excursions into long runs), and posterior decoding about 400 times. Short loaded stretches are nearly undetectable from a few rolls.
- Baum–Welch from the vague start converges in a few hundred iterations to switching probabilities of about 0.04 and 0.10, a loaded-die probability of 6 of about 0.52, and fair-die probabilities near $1/6$; the learned log-likelihood (about $-17{,}453$) is slightly higher than the log-likelihood under the true parameters (about $-17{,}464$), as expected for maximum likelihood on a finite sample.

**Common pitfalls.** Underflow from multiplying 10,000 probabilities without scaling. Off-by-one errors in the transition sums of $\xi$. Judging Viterbi by its likelihood instead of by state accuracy; it maximizes the probability of the whole path, not the number of correct states. Expecting Baum–Welch to label the states the same way as the truth (the labels may swap).
--- notes ---
- R. Durbin, S. Eddy, A. Krogh and G. Mitchison, *Biological Sequence Analysis* (1998), Chapter 3, introduces this example.
- L. R. Rabiner, *A tutorial on hidden Markov models and selected applications in speech recognition*, Proceedings of the IEEE 77 (1989).
- Wikipedia, [Viterbi algorithm](https://en.wikipedia.org/wiki/Viterbi_algorithm) and [Baum–Welch algorithm](https://en.wikipedia.org/wiki/Baum%E2%80%93Welch_algorithm).

=== PROBLEM ===
id: pl-cart-decision-tree
type: project
difficulty: 5
category: from-scratch
title: A CART Decision Tree with Cost-Complexity Pruning
source: Original
url: https://scikit-learn.org/stable/auto_examples/tree/plot_cost_complexity_pruning.html
tags: decision trees, cart, pruning, overfitting
time: 4 hr
--- statement ---
**Goal.** Implement a CART classification tree from scratch, with Gini impurity, depth and leaf-size limits, and cost-complexity pruning, and test it against scikit-learn on a real dataset.

**Background.** CART (Breiman, Friedman, Olshen and Stone, 1984) grows a binary tree greedily, choosing at each node the feature and threshold that most reduce impurity, then prunes it back by minimizing $R(T) + \alpha \abs{T}$, where $R(T)$ is the training error and $\abs{T}$ the number of leaves. The UCI Adult dataset (48,842 people, predict whether income exceeds \$50,000) is a standard test.

**Milestones.**
1. Load Adult from OpenML (`fetch_openml("adult", version=2)`), one-hot encode the categorical columns (about 113 features), and split 70/30 stratified.
2. Implement the split search: for each feature, sort the node's samples once, compute class counts on each side of every threshold with cumulative sums, and pick the threshold with the lowest weighted Gini impurity. Vectorize with NumPy.
3. Grow trees with `max_depth` from 1 to 20 and unlimited, with `min_samples_leaf`. Record training accuracy, test accuracy and the number of leaves. Check your accuracies against `DecisionTreeClassifier` with the same settings.
4. Implement cost-complexity pruning: compute the sequence of weakest-link prunings of the full tree and their $\alpha$ values, then choose $\alpha$ by 5-fold cross-validation on the training set.
5. Print the top three levels of your tree and interpret the first splits.

**Deliverable.** The implementation, a plot of training and test accuracy against depth and against $\alpha$, the chosen tree's size and accuracy, and the printed top of the tree.

**Stretch goals.** Add support for categorical splits without one-hot encoding (sort categories by their positive rate, which is optimal for binary classification). Turn your tree into a random forest by bootstrapping rows and sampling features at each split.
--- hint ---
With classes counted as $(n_0, n_1)$ on the left and $(m_0, m_1)$ on the right, the weighted Gini impurity is $\frac{n}{N}\left(1 - \frac{n_0^2 + n_1^2}{n^2}\right) + \frac{m}{N}\left(1 - \frac{m_0^2 + m_1^2}{m^2}\right)$. Only thresholds between distinct feature values are valid.
--- hint ---
Weakest-link pruning: for each internal node $t$, $g(t) = \frac{R(t) - R(T_t)}{\abs{T_t} - 1}$, where $T_t$ is the subtree below $t$ and $R$ is measured as misclassified training samples divided by $N$. Repeatedly collapse the node with the smallest $g(t)$.
--- solution ---
**Reference approach.** Nodes as small objects or arrays (feature, threshold, children, class counts); recursive growth with sample index arrays. With NumPy cumulative sums per feature, growing a depth-10 tree on about 34,000 rows and 113 features takes on the order of a minute.

**Expected results (scikit-learn on the same split; a correct implementation should match within a few tenths of a point).**

| tree | train acc. | test acc. | leaves |
|---|---|---|---|
| depth 1 | 76.1% | 76.1% | 2 |
| depth 2 | 82.9% | 82.9% | 4 |
| depth 4 | 84.4% | 84.4% | 16 |
| depth 8 | 86.5% | 86.0% | 125 |
| depth 12 | 88.0% | 85.4% | about 500 |
| unlimited | 100% | 81.9% | about 4,900 |
| pruned, $\alpha \approx 10^{-4}$ | | about 86.2% | about 120 |

The majority class is 76.1%, so the depth-1 tree learns nothing beyond the prior. The root split is on "married, civilian spouse"; unmarried people are then split on capital gains above about \$7,000, and married people on education (more than 12 years). The unpruned tree memorizes the training set and loses 4 points of test accuracy; cost-complexity pruning recovers the best depth-limited accuracy with a tree of about 100–300 leaves. Gradient boosting (`HistGradientBoostingClassifier`) gets about 87.2% for comparison.

**Common pitfalls.** Re-sorting at every threshold (quadratic time). Splitting between equal feature values. Computing pruning error on the test set. Comparing with scikit-learn without matching its tie-breaking and `min_samples_leaf`, then hunting for nonexistent bugs.
--- notes ---
- L. Breiman, J. Friedman, R. Olshen and C. Stone, *Classification and Regression Trees* (1984).
- T. Hastie, R. Tibshirani and J. Friedman, *The Elements of Statistical Learning* (2nd ed., 2009), Section 9.2.
- Data: [Adult at the UCI repository](https://archive.ics.uci.edu/dataset/2/adult) and [OpenML dataset 1590](https://www.openml.org/d/1590); scikit-learn's [cost-complexity pruning example](https://scikit-learn.org/stable/auto_examples/tree/plot_cost_complexity_pruning.html).

=== PROBLEM ===
id: pl-mlp-manual-backprop
type: project
difficulty: 5
category: from-scratch
title: A Two-Layer Neural Network with Hand-Derived Gradients
source: Original
url: https://cs231n.github.io/optimization-2/
tags: neural networks, backpropagation, gradient checking, mnist
time: 4 hr
--- statement ---
**Goal.** Implement a fully connected network with one hidden layer in NumPy, derive and code its gradients by hand, verify them numerically, and train it on MNIST to about 98% test accuracy.

**Background.** The network is $x \mapsto \operatorname{softmax}(W_2 \operatorname{ReLU}(W_1 x + b_1) + b_2)$ with cross-entropy loss. Writing the backward pass by hand for a fixed architecture is the step before building a general autograd engine.

**Milestones.**
1. Load MNIST (`fetch_openml("mnist_784")`, first 60,000 images for training, last 10,000 for testing) and scale pixels to $[0, 1]$. Hold out 10,000 training images for validation.
2. Derive, on paper, the gradients of the mean cross-entropy over a minibatch with respect to $W_1, b_1, W_2, b_2$. Show that the gradient with respect to the logits is $(p - y)/B$.
3. Implement the forward and backward passes for a minibatch, vectorized. Check every gradient against centered finite differences on a small network in float64; the relative error should be below $10^{-6}$.
4. Train with minibatch SGD (batch size 64, learning rate 0.1, He initialization, 128 hidden units) for 20 epochs. Plot training loss and training and test accuracy per epoch.
5. Experiments, 10 epochs each: hidden sizes 32 and 512; learning rates 0.01 and 1.0; all weights initialized to zero. Explain each result.
6. Display the first-layer weights of 16 hidden units as $28 \times 28$ images.

**Deliverable.** The derivation, the code (no autograd libraries), the gradient-check report, learning curves, and a table of the experiments.

**Stretch goals.** Add momentum and L2 weight decay; add a second hidden layer and check that your gradient checker still passes. Compare with softmax regression (no hidden layer).
--- hint ---
With $z_1 = XW_1 + b_1$, $a_1 = \max(z_1, 0)$, $z_2 = a_1W_2 + b_2$ and $G_2 = (P - Y)/B$: $\nabla W_2 = a_1^\top G_2$, $\nabla b_2 = \mathbf{1}^\top G_2$, $G_1 = (G_2 W_2^\top) \odot \mathbf{1}[z_1 > 0]$, $\nabla W_1 = X^\top G_1$, $\nabla b_1 = \mathbf{1}^\top G_1$.
--- hint ---
Subtract the row maximum from the logits before exponentiating. For gradient checking, use float64, a step of about $10^{-5}$, and a handful of random entries of each parameter.
--- solution ---
**Reference approach.** About 50 lines of NumPy. Run it single-threaded (`OMP_NUM_THREADS=1`) if small minibatches make multithreaded BLAS slow; 20 epochs then take under a minute on a laptop.

**Expected results.** Test accuracy with 128 hidden units, learning rate 0.1: about 93.8% after 1 epoch, 96.8% after 5, 97.6% after 10 and 97.9% after 20, while training accuracy reaches about 99.6% (mild overfitting).

| variant (10 epochs) | test accuracy |
|---|---|
| 32 hidden units | about 96.6% |
| 128 hidden units | about 97.6% |
| 512 hidden units | about 97.8% |
| learning rate 0.01 | about 93.9% (still improving slowly) |
| learning rate 1.0 | about 97.1% (noisy, but does not diverge here) |
| all-zero initialization | 11.35% |
| softmax regression, no hidden layer | about 92.2% |

With all-zero weights, every gradient reaching $W_1$ and $W_2$ is zero (the hidden activations are zero and so is the signal sent back through $W_2$), so only the biases learn and the network predicts the most frequent digit, 1, which is 11.35% of the test set. Even with nonzero but identical weights, symmetry would keep all hidden units identical. First-layer weights look like blurry stroke detectors.

**Common pitfalls.** Forgetting to divide by the batch size, which makes the effective learning rate depend on it. Taking the ReLU derivative from $a_1$ instead of $z_1$ (the same here, but not for other activations). Gradient checking in float32. Evaluating on the training set only.
--- notes ---
- Stanford CS231n notes, [Backpropagation, intuitions](https://cs231n.github.io/optimization-2/).
- D. E. Rumelhart, G. E. Hinton and R. J. Williams, *Learning representations by back-propagating errors*, Nature 323 (1986).
- K. He, X. Zhang, S. Ren and J. Sun, *Delving deep into rectifiers*, ICCV 2015, for He initialization.
- Data: [MNIST on OpenML](https://www.openml.org/d/554).

=== PROBLEM ===
id: pl-digit-recognizer
type: project
difficulty: 5
category: data-science
title: Digit Recognizer: From Linear Models to a Small CNN
source: Original
url: https://www.kaggle.com/competitions/digit-recognizer
tags: kaggle, mnist, image classification, convolutional networks, error analysis
time: 4 hr
--- statement ---
**Goal.** Compare model families on handwritten digit recognition, from softmax regression to a small convolutional network, analyze the errors, and submit to Kaggle's Digit Recognizer competition.

**Background.** Kaggle's Digit Recognizer uses MNIST: 42,000 labeled $28 \times 28$ grayscale images in `train.csv` (one label column and 784 pixel columns) and 28,000 unlabeled images in `test.csv`. It is the standard first computer-vision benchmark.

**Milestones.**
1. Load the data, plot a few images per class, and hold out a stratified 10% validation set (or use the standard 60,000/10,000 MNIST split from OpenML for comparisons with published numbers).
2. Baselines: softmax (multinomial logistic) regression on scaled pixels; a random forest with 200 trees; 3-nearest neighbors on the first 50 principal components.
3. A small CNN in PyTorch: two $3 \times 3$ convolution layers (32 and 64 channels) each followed by ReLU and $2 \times 2$ max pooling, a dense layer of 128 units with dropout, and a 10-way output. Train with Adam (learning rate $10^{-3}$, batch 128) for 5 epochs on the CPU.
4. Error analysis for the CNN: the confusion matrix, the 20 most confidently wrong validation images, and the most common confusions.
5. Improve with data augmentation (random shifts of up to 2 pixels and rotations up to 10 degrees) and an ensemble of a few CNNs; submit to Kaggle and record the public score.

**Deliverable.** A notebook with a results table (accuracy, training time, number of parameters), the error analysis, and the Kaggle score.

**Stretch goals.** Measure how accuracy depends on training set size (1,000, 5,000, 20,000, 60,000 images) for the random forest and the CNN, and plot both learning curves on log scale.
--- hint ---
Reshape each row to `(1, 28, 28)` and scale to $[0, 1]$ for the CNN. Keep the scaling identical for the test set.
--- hint ---
On a CPU, use batches of 128 and evaluate in chunks of a few thousand images to keep memory low. One epoch of this CNN on 60,000 images takes tens of seconds.
--- solution ---
**Reference approach.** scikit-learn for the baselines, PyTorch with `nn.Sequential` for the CNN, `torchvision.transforms.RandomAffine` for augmentation.

**Expected results (standard 60,000/10,000 split).**

| model | test accuracy | notes |
|---|---|---|
| softmax regression | about 92.2% | 7,850 parameters |
| random forest, 200 trees | about 97.1% | a few seconds with all cores |
| 3-NN on 50 principal components | about 97.6% | slow at prediction time |
| small CNN, 1 epoch | about 98.0% | about 420,000 parameters |
| small CNN, 5 epochs | about 99.0% | about 10–20 s per epoch on a recent CPU |
| CNN with augmentation and an ensemble | about 99.5–99.6% | |

The CNN makes about 100 errors on the 10,000 test images, many of them genuinely ambiguous digits; the most common confusions are between 2 and 7, 4 and 9, 7 and 9, and 8 and 9, each pair accounting for roughly 5 to 10 errors. On Kaggle, scores near 0.99 for one CNN and 0.995–0.997 for augmented ensembles are typical. MNIST's test labels are public, so leaderboard entries at 1.000 are not meaningful.

**Common pitfalls.** Normalizing training and test data differently. Tuning on the test set (use the validation split). Forgetting `model.eval()` at evaluation time, which leaves dropout active and lowers accuracy. Submitting predictions with the wrong `ImageId` column (it starts at 1).
--- notes ---
- [Kaggle Digit Recognizer](https://www.kaggle.com/competitions/digit-recognizer); the full MNIST dataset is [OpenML dataset 554](https://www.openml.org/d/554).
- Y. LeCun, L. Bottou, Y. Bengio and P. Haffner, *Gradient-based learning applied to document recognition*, Proceedings of the IEEE 86 (1998).
- The level-5 project on a two-layer network with hand-derived gradients builds the MLP baseline from scratch.
