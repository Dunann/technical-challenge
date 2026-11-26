Projects, level 4: experiments or tools with a few parts (2–3 hours each).

=== PROBLEM ===
id: pl-feigenbaum-constant
type: project
difficulty: 4
category: discovery
title: Computing the Feigenbaum Constant from the Logistic Map
source: Original
url: https://en.wikipedia.org/wiki/Feigenbaum_constants
tags: dynamical systems, period doubling, newton's method, universality
time: 2.5 hr
--- statement ---
**Goal.** Compute Feigenbaum's constant $\delta$ to at least 7 significant digits from the period-doubling cascade of the logistic map, and check that the same constant appears for a different map.

**Background.** For $f_r(x) = r x(1-x)$, stable cycles of period $2^n$ appear at parameters $r_1 < r_2 < \dots \to r_\infty \approx 3.5699$. The gaps shrink geometrically, $\frac{r_n - r_{n-1}}{r_{n+1} - r_n} \to \delta$, and $\delta$ is the same for every smooth one-hump map with a quadratic maximum. Locating bifurcation points directly is ill-conditioned; the superstable parameters $R_n$, where $x = 1/2$ lies on the $2^n$-cycle, are much easier to find and have the same ratio limit.

**Milestones.**
1. Estimate $r_1, r_2, r_3, r_4$ from a bifurcation diagram (or from the known values $r_1 = 3$, $r_2 = 1 + \sqrt6$) and compute the first two ratio estimates of $\delta$. Note how slowly this approach improves.
2. Define $g_n(r) = f_r^{2^n}(1/2) - 1/2$. Show that $R_n$ is a root of $g_n$, with $R_0 = 2$ and $R_1 = 1 + \sqrt5$.
3. Compute $R_n$ for $n = 2, \dots, 13$ by Newton's method, computing $g_n$ and $g_n'$ together by iterating $x \mapsto f_r(x)$ and $x' \mapsto x(1-x) + r(1-2x)x'$. Start each Newton search at $R_{n-1} + (R_{n-1} - R_{n-2})/\delta_{n-1}$.
4. Tabulate $\delta_n = \frac{R_{n-1} - R_{n-2}}{R_n - R_{n-1}}$ and report $\delta$ to as many digits as your data justify. Estimate $r_\infty$.
5. Repeat for the sine map $x \mapsto r\sin(\pi x)$ and compare the ratios.

**Deliverable.** A table of $R_n$ and $\delta_n$, your estimate of $\delta$ and $r_\infty$, and the comparison with the sine map.

**Stretch goals.** Compute the second Feigenbaum constant $\alpha$ from the ratios of the distances $d_n = f_{R_n}^{2^{n-1}}(1/2) - 1/2$. Explain where double precision runs out and use `mpmath` to push further.
--- hint ---
The gaps $R_n - R_{n-1}$ shrink by a factor of about 4.67 each time, so a good initial guess from the previous two values lands Newton's method within its basin.
--- hint ---
The cost of evaluating $g_n$ is $2^n$ iterations, so $n = 13$ needs 8,192 steps per evaluation: cheap. The limit is precision: by $n = 13$ the gap $R_n - R_{n-1}$ is about $10^{-8}$, and the Newton step must be resolved well below that.
--- solution ---
**Reference approach.** About 25 lines. For each $n$, a few Newton iterations converge quadratically; stop when the step is below $10^{-14}$ in double precision.

**Expected results.**

| $n$ | $R_n$ | $\delta_n$ |
|---|---|---|
| 1 | 3.2360680 | |
| 2 | 3.4985617 | 4.7089 |
| 3 | 3.5546409 | 4.6808 |
| 4 | 3.5666674 | 4.6630 |
| 5 | 3.5692435 | 4.6684 |
| 6 | 3.5697953 | 4.6690 |
| 8 | 3.5699388 | 4.66919 |
| 10 | 3.5699454 | 4.669201 |
| 13 | 3.5699457 | 4.6692016 |

So $\delta \approx 4.6692016$ (the known value is $4.669201609\ldots$), and $r_\infty \approx 3.5699457$. From the bifurcation points directly, $\frac{r_2 - r_1}{r_3 - r_2} \approx 4.75$ and the next ratio about $4.66$: two digits at best. The sine map gives different $R_n$ but ratios converging to the same $4.6692$, which is the point of universality. The second constant is $\alpha \approx 2.5029$ (the ratios $d_n/d_{n+1}$ approach $-2.5029$).

**Common pitfalls.** Newton's method jumping to a superstable parameter of a different period because of a poor starting point; check that the found $R_n$ lies between $R_{n-1}$ and $R_{n-1} + (R_{n-1} - R_{n-2})$. Computing $g_n'$ by finite differences, which loses half the digits. Quoting more digits than the convergence of $\delta_n$ supports.
--- notes ---
- Wikipedia, [Feigenbaum constants](https://en.wikipedia.org/wiki/Feigenbaum_constants).
- M. J. Feigenbaum, *Quantitative universality for a class of nonlinear transformations*, Journal of Statistical Physics 19 (1978).
- K. Briggs, *A precise calculation of the Feigenbaum constants*, Mathematics of Computation 57 (1991), computes $\delta$ and $\alpha$ to high precision with a related method.

=== PROBLEM ===
id: pl-giant-component
type: project
difficulty: 4
category: discovery
title: The Birth of the Giant Component in Random Graphs
source: Original
url: https://en.wikipedia.org/wiki/Giant_component
tags: random graphs, phase transitions, branching processes, erdos-renyi
time: 2.5 hr
--- statement ---
**Goal.** Watch a giant connected component appear in Erdős–Rényi random graphs as the average degree crosses 1, measure its size, and derive the formula that predicts it.

**Background.** In $G(n, p)$ with $p = c/n$, each pair of the $n$ vertices is joined independently with probability $p$, so the average degree is about $c$. Erdős and Rényi (1960) found a phase transition at $c = 1$.

**Milestones.**
1. Generate $G(n, c/n)$ for $n = 10^5$ efficiently (sample the edges directly, not all $\binom{n}{2}$ pairs) and compute component sizes with union-find or `scipy.sparse.csgraph.connected_components`.
2. For $c \in \{0.5, 0.8, 1.0, 1.2, 1.5, 2, 3\}$, average over 5 graphs the size of the largest and second-largest components.
3. Plot the fraction of vertices in the largest component against $c$ for $n = 10^3, 10^4, 10^5$ on one figure.
4. Derive, from a branching-process argument, that the giant component's fraction $s$ solves $s = 1 - e^{-cs}$, and compare with your simulations.
5. At $c = 1$ and at $c = 0.5$, measure how the largest component grows with $n$ (for $n = 10^4, 10^5, 10^6$) and identify the growth rates.

**Deliverable.** The plot with the theoretical curve, a table of simulation against theory, and the scaling at $c = 1$ and $c = 0.5$.

**Stretch goals.** Show that the second-largest component is largest near $c = 1$. Repeat for random graphs with a power-law degree distribution (configuration model) and find the threshold $\E[k^2]/\E[k] = 2$.
--- hint ---
Draw the number of edges $m \sim \text{Binomial}\left(\binom{n}{2}, p\right)$ (or simply $\text{Poisson}(cn/2)$), then draw $m$ random pairs; for large $n$ the few self-loops and repeated pairs do not matter.
--- hint ---
A vertex is outside the giant component when all its neighbors are. The number of neighbors is approximately Poisson($c$), so $1 - s = \E[(1-s)^K] = e^{-cs}$.
--- solution ---
**Reference approach.** NumPy to sample edges, a `scipy.sparse.coo_matrix` adjacency, `connected_components(directed=False)`, and `np.bincount` for sizes. A graph with $n = 10^6$ takes about a second.

**Expected results ($n = 10^5$).**

| $c$ | largest / $n$ | theory $s$ | second largest |
|---|---|---|---|
| 0.5 | 0.0003 | 0 | about 23 |
| 0.8 | 0.0012 | 0 | about 100 |
| 1.0 | 0.012 | 0 | several hundred |
| 1.2 | 0.315 | 0.314 | about 120 |
| 1.5 | 0.585 | 0.583 | about 40 |
| 2.0 | 0.795 | 0.797 | about 14 |
| 3.0 | 0.941 | 0.940 | about 6 |

The curves for different $n$ sharpen around $c = 1$. At $c = 1$, the largest component grows like $n^{2/3}$ (about 560, 2,100 and 10,400 vertices for $n = 10^4, 10^5, 10^6$, against $n^{2/3} = 464, 2154, 10^4$), with large fluctuations. At $c = 0.5$ it grows only logarithmically (about 17, 30 and 38), consistent with the theory $\frac{\ln n - \frac52 \ln\ln n}{c - 1 - \ln c}$. The second-largest component peaks near $c = 1$, a signature of the critical point.

**Common pitfalls.** Building a dense $n \times n$ matrix. Using the average over all components instead of the largest. Expecting the theoretical $s(c)$ to match closely for $c$ near 1, where finite-size effects are largest.
--- notes ---
- P. Erdős and A. Rényi, *On the evolution of random graphs* (1960).
- Wikipedia, [Erdős–Rényi model](https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93R%C3%A9nyi_model) and [Giant component](https://en.wikipedia.org/wiki/Giant_component).
- [scipy.sparse.csgraph.connected_components](https://docs.scipy.org/doc/scipy/reference/generated/scipy.sparse.csgraph.connected_components.html); NetworkX also has [fast_gnp_random_graph](https://networkx.org/documentation/stable/reference/generated/networkx.generators.random_graphs.fast_gnp_random_graph.html).
- R. van der Hofstad, *Random Graphs and Complex Networks*, Volume 1 (2017), Chapter 4.

=== PROBLEM ===
id: pl-self-avoiding-walks
type: project
difficulty: 4
category: discovery
title: Self-Avoiding Walks and the Connective Constant
source: Original
url: https://en.wikipedia.org/wiki/Self-avoiding_walk
tags: combinatorics, enumeration, backtracking, statistical physics
time: 2.5 hr
--- statement ---
**Goal.** Count self-avoiding walks on the square lattice exactly up to length 18 or more, estimate the connective constant $\mu$ and the size exponent $\nu$, and explain why the naive estimates converge slowly.

**Background.** A self-avoiding walk of length $n$ is a path of $n$ steps on $\Z^2$ that never revisits a site. The number $c_n$ grows like $A\mu^n n^{\gamma - 1}$, where $\mu \approx 2.638$ has no known closed form and $\gamma = 43/32$ is predicted by theory. The mean squared end-to-end distance grows like $n^{2\nu}$ with $\nu = 3/4$. These walks model polymer chains.

**Milestones.**
1. Write a depth-first enumeration with a set (or array) of visited sites. Use symmetry to fix the first step and multiply by 4. Check $c_1, \dots, c_6 = 4, 12, 36, 100, 284, 780$.
2. Push the enumeration to $n = 18$ (or further, with optimizations) and record the running time per length.
3. Estimate $\mu$ by the ratios $c_n/c_{n-1}$, by $c_n^{1/n}$, and by the corrected ratios $\frac{c_n/c_{n-1}}{1 + (\gamma - 1)/n}$. Plot all three against $1/n$.
4. During the enumeration, accumulate the mean squared end-to-end distance $\langle R_n^2\rangle$, and estimate $\nu$ from local slopes of $\log\langle R_n^2\rangle$ against $\log n$.
5. Explain the even–odd oscillation in the ratios.

**Deliverable.** The table of $c_n$ and $\langle R_n^2 \rangle$, the three estimates of $\mu$ with plots, and the estimate of $\nu$.

**Stretch goals.** On the hexagonal (honeycomb) lattice, $\mu = \sqrt{2 + \sqrt2}$ exactly (Duminil-Copin and Smirnov, 2010). Enumerate walks there and test your estimator against the exact value.
--- hint ---
Fix the first step to the right and multiply counts by 4. A further factor of 2 is possible by fixing the first turn upward and handling the straight walks separately.
--- hint ---
The square lattice is bipartite, which produces a singularity of the generating function at $-1/\mu$ and an oscillation of period 2 in the ratios. Averaging consecutive ratios cancels most of it.
--- solution ---
**Reference approach.** A recursive DFS in Python reaches $n = 18$ in about 10–15 seconds after the 4-fold symmetry reduction (the count grows by about 2.7 per step, so each extra length costs that factor). Plain C or Numba gets to $n = 22$–24 in minutes.

**Expected results.** $c_n$ for $n = 1, \dots, 18$: 4, 12, 36, 100, 284, 780, 2172, 5916, 16268, 44100, 120292, 324932, 881500, 2374444, 6416596, 17245332, 46466676, 124658732.

Estimates of $\mu$ at $n = 18$: plain ratio $c_{18}/c_{17} \approx 2.683$, $c_{18}^{1/18} \approx 2.817$ (very slow, because of the $A n^{\gamma-1}$ prefactor), corrected ratios $2.641$ at $n = 17$ and $2.633$ at $n = 18$, whose average $2.637$ is within about $0.002$ of the best known value $\mu = 2.63815853\ldots$.

$\langle R_n^2\rangle$ is about 26.2 at $n = 10$ and 56.7 at $n = 17$. The local exponent $\nu$ creeps up from about 0.70 at small $n$ to about 0.73 at $n = 17$, approaching the predicted $3/4$. Compare $\nu = 1/2$ for a simple random walk: self-avoidance makes the walk swell.

**Common pitfalls.** Forgetting to remove a site from the visited set when backtracking. Python's recursion limit is not an issue at these depths, but storing whole walks in lists is slow; keep only the current position and the visited set. Fitting $c_n^{1/n}$ and reporting about 2.8 as the answer.
--- notes ---
- Wikipedia, [Self-avoiding walk](https://en.wikipedia.org/wiki/Self-avoiding_walk) and [Connective constant](https://en.wikipedia.org/wiki/Connective_constant).
- OEIS [A001411](https://oeis.org/A001411), number of $n$-step self-avoiding walks on the square lattice.
- N. Madras and G. Slade, *The Self-Avoiding Walk* (1993).
- H. Duminil-Copin and S. Smirnov, [The connective constant of the honeycomb lattice equals $\sqrt{2+\sqrt2}$](https://arxiv.org/abs/1007.0575), Annals of Mathematics 175 (2012).

=== PROBLEM ===
id: pl-spelling-corrector
type: project
difficulty: 4
category: engineering
title: A Probabilistic Spelling Corrector
source: Original · after Peter Norvig, How to Write a Spelling Corrector
url: https://norvig.com/spell-correct.html
tags: nlp, edit distance, noisy channel, language models
time: 2.5 hr
--- statement ---
**Goal.** Build a spelling corrector from a text corpus, measure its accuracy on two standard test sets, and improve it with a better error model.

**Background.** The noisy-channel view picks the correction $c$ that maximizes $P(c)\,P(w \mid c)$ for an observed word $w$: a language model $P(c)$ times an error model $P(w \mid c)$. Peter Norvig's 2007 essay builds a working version in about 20 lines.

**Milestones.**
1. Build word counts from Norvig's corpus `big.txt` (about 1.1 million words) and implement a corrector that prefers the word itself if known, then known words at edit distance 1, then at edit distance 2, choosing the most frequent candidate. (Write it yourself before reading the essay's code.)
2. Evaluate on `spell-testset1.txt` (270 misspellings) and `spell-testset2.txt` (400 misspellings): accuracy, the fraction of targets missing from the vocabulary, and words per second.
3. Classify 30 of the failures: target word unknown, right candidate present but lower probability, or correction needs more than two edits.
4. Improve the error model: weight candidates by edit type (for example, make transpositions and doubled-letter errors cheap) or learn edit probabilities from the test set 1 failures. Report accuracy on test set 2 only, to avoid tuning on the test data.
5. Speed it up: precompute deletions of every vocabulary word (the "symmetric delete" idea) and compare speed.

**Deliverable.** The corrector as a small library with a command-line interface, the accuracy table before and after your changes, and the failure analysis.

**Stretch goals.** Use context: with bigram counts from `big.txt`, correct words inside sentences and measure how often context changes the answer.
--- hint ---
A word of length $\ell$ has $54\ell + 25$ edits at distance 1 (deletes, transposes, replaces, inserts), many of them duplicates. Distance 2 is the set of edits of edits, tens of thousands of strings, so filter by the vocabulary early.
--- hint ---
For speed, map every string obtained by deleting up to two characters from a vocabulary word back to that word. A misspelling's own deletions then find candidates by dictionary lookup.
--- solution ---
**Reference approach.** `collections.Counter` over `re.findall(r"\w+", text.lower())`, set comprehensions for edits, and `max(candidates, key=P)`.

**Expected results.** The vocabulary has about 32,000 word types from 1.1 million tokens. The baseline gets 75% of test set 1 right (6% of targets unknown) and 68% of test set 2 (11% unknown), at about 40–50 words per second in pure Python, dominated by distance-2 candidates. These match Norvig's published numbers.

Failures split roughly into three groups: unknown targets (an upper bound on what any change to the error model can fix), candidates where a more frequent word at the same distance wins (`futher` → `father` instead of `further`, `ther` → `the` instead of `there`) or a word at a smaller distance wins (`adres` → `acres` instead of `address`), and errors outside distance 2. A weighted error model typically gains a few points on test set 2. The symmetric delete method speeds lookups up by two to three orders of magnitude at the cost of a larger index.

**Common pitfalls.** Tuning on the test set you report. Lowercasing the test data but not the corpus (or the reverse). Counting a correction as wrong when the target itself is not a word in the vocabulary, without reporting that separately.
--- notes ---
- P. Norvig, [How to Write a Spelling Corrector](https://norvig.com/spell-correct.html), with the data files [big.txt](https://norvig.com/big.txt), `spell-testset1.txt` and `spell-testset2.txt` on the same site.
- M. D. Kernighan, K. W. Church and W. A. Gale, *A spelling correction program based on a noisy channel model*, COLING 1990.
- Jurafsky and Martin, *Speech and Language Processing*, appendix on spelling correction and the noisy channel.

=== PROBLEM ===
id: pl-sudoku-solver
type: project
difficulty: 4
category: engineering
title: A Sudoku Solver with Constraint Propagation
source: Original · after Peter Norvig, Solving Every Sudoku Puzzle
url: https://norvig.com/sudoku.html
tags: constraint satisfaction, backtracking, search, heuristics
time: 2.5 hr
--- statement ---
**Goal.** Write a Sudoku solver that combines constraint propagation with depth-first search, and measure how much each idea contributes on puzzle sets of increasing difficulty.

**Background.** Plain backtracking solves easy puzzles but can take millions of steps on hard ones. Two propagation rules do most of the work: if a cell has one possible value, remove it from its peers; if a unit (row, column or box) has only one place for a value, put it there. Search with the minimum-remaining-values heuristic handles the rest.

**Milestones.**
1. Implement plain backtracking (fill empty cells in reading order, try 1–9, check row, column and box) with a node counter and a node limit.
2. Implement constraint propagation with the two rules, then depth-first search that branches on a cell with the fewest remaining candidates.
3. Download Norvig's puzzle files `easy50.txt`, `top95.txt` and `hardest.txt`. For each set and each solver, report the number solved, mean and maximum time, and mean and maximum number of search nodes. Cap plain backtracking at 2 million nodes per puzzle.
4. Count how many puzzles propagation alone solves, with no branching.
5. Validate every solution independently (each row, column and box is a permutation of 1–9, and the givens are unchanged).

**Deliverable.** The solver, a results table, and a paragraph explaining which idea matters most.

**Stretch goals.** Generate random puzzles with a unique solution. Implement Knuth's Algorithm X with dancing links for exact cover and compare.
--- hint ---
Represent the state as a mapping from each of the 81 cells to the string of its remaining digits. Copy the state before each branch so that backtracking needs no undo.
--- hint ---
Propagation is recursive: eliminating a digit may leave a cell with one value or a unit with one place, which triggers further eliminations. Return failure as soon as a cell has no candidates.
--- solution ---
**Reference approach.** Norvig-style dictionaries of candidate strings, `assign` and `eliminate` functions that call each other, and recursive search with the minimum-remaining-values choice.

**Expected results (pure Python, a recent laptop).**
- Propagation plus search: `easy50` averages under 2 ms per puzzle with about 40 of the 50 solved by propagation alone and the rest with a handful of nodes; `top95` averages about 5–10 ms (maximum about 35 ms) with about 65 search nodes on average and at most a few hundred; none of `top95` is solved by propagation alone. `hardest.txt` (11 puzzles) averages a few milliseconds.
- Plain backtracking: `easy50` puzzles need a median of a few thousand nodes (all solved, at most a few hundred thousand). On `top95`, many puzzles hit the 2-million-node cap: in the first 30, about 12 do, and the median of the others is over 100,000 nodes.

The minimum-remaining-values heuristic and propagation together cut the search tree by four or more orders of magnitude on hard puzzles; propagation does most of the work on easy ones.

**Common pitfalls.** Modifying the state in place and then backtracking without restoring it. Branching on the first empty cell instead of the most constrained one, which brings back the exponential blowup. Not validating solutions, which hides propagation bugs that produce wrong but complete grids.
--- notes ---
- P. Norvig, [Solving Every Sudoku Puzzle](https://norvig.com/sudoku.html), with the puzzle files [top95.txt](https://norvig.com/top95.txt), `easy50.txt` and `hardest.txt` on the same site.
- D. E. Knuth, [Dancing links](https://arxiv.org/abs/cs/0011047) (2000).
- S. Russell and P. Norvig, *Artificial Intelligence: A Modern Approach* (4th ed., 2020), Chapter 6 on constraint satisfaction.

=== PROBLEM ===
id: pl-titanic-pipeline
type: project
difficulty: 4
category: data-science
title: A Full Titanic Modeling Pipeline with Honest Validation
source: Original
url: https://www.kaggle.com/competitions/titanic
tags: kaggle, feature engineering, cross-validation, scikit-learn
time: 3 hr
--- statement ---
**Goal.** Build a complete scikit-learn pipeline for the Kaggle Titanic competition, engineer features, compare models with cross-validation, and submit.

**Background.** Titanic is the standard first Kaggle competition: 891 labeled passengers, 418 to predict, and a public leaderboard. The challenge is not the model but honest validation on a small dataset.

**Milestones.**
1. Build a `ColumnTransformer` pipeline: median imputation and scaling for numeric columns, most-frequent imputation and one-hot encoding for categorical ones. All preprocessing must happen inside cross-validation folds.
2. Baseline: logistic regression on `Pclass`, `Sex`, `Age`, `SibSp`, `Parch`, `Fare`, `Embarked`. Report 10-fold stratified cross-validated accuracy with its standard deviation.
3. Feature engineering: extract the title from `Name` (Mr, Mrs, Miss, Master, and a "Rare" group), family size `SibSp + Parch + 1`, and whether a cabin is recorded. Report the gain for logistic regression.
4. Compare logistic regression, a random forest (default and with `max_depth` around 6) and gradient boosting (`HistGradientBoostingClassifier`) with the same folds. Report training accuracy as well, to show overfitting.
5. Submit the two best models to Kaggle and compare their public scores with their cross-validation estimates.

**Deliverable.** A notebook with the pipeline, a results table, the Kaggle scores, and a paragraph on the gap between cross-validation and leaderboard.

**Stretch goals.** Group passengers by ticket number or surname and add a "family survival" feature, computed without leaking labels across folds.
--- hint ---
`df.Name.str.extract(r",\s*([^\.]+)\.")` pulls out the title. Map `Mlle` and `Ms` to `Miss`, `Mme` to `Mrs`, and the rest of the rare titles to one group.
--- hint ---
Use one `StratifiedKFold(10, shuffle=True, random_state=0)` object for every model so that differences are not due to different splits. A standard deviation across folds of about 3–4 points means differences under 1 point are noise.
--- solution ---
**Reference approach.** `make_pipeline(ColumnTransformer([...]), model)` and `cross_val_score` with a fixed fold object; for submission, refit on all 891 rows.

**Expected results (10-fold CV accuracy, standard deviation about 3–4 points).**

| model | features | CV accuracy |
|---|---|---|
| gender rule | Sex | 78.7% (no fitting) |
| logistic regression | basic | about 79.6% |
| logistic regression | + title, family size | about 82.5% |
| logistic regression | + cabin recorded | about 82.8% |
| random forest, default | basic | about 81.6% |
| random forest, default | engineered | about 81.0% (training accuracy about 98%) |
| random forest, depth 6 | engineered | about 83.2% |
| gradient boosting, depth 3 | engineered | about 83.3% |

Title is the most useful engineered feature: it separates boys (`Master`, 57.5% survival) from men (`Mr`, 15.7%) and fills in information when age is missing. Family size has a non-monotone effect (small families did best; singles and families of 5 or more did worse). Public leaderboard scores for these models are typically about 0.77–0.79, a few points below cross-validation. The test set is small (418 passengers), and choices made while looking at cross-validation results (features, depth) carry some optimism.

**Common pitfalls.** Imputing age or fitting encoders on the full training set before cross-validation (a leak). Selecting features or hyperparameters by repeated leaderboard submissions, which overfits the public part of the test set. Treating `Pclass` as only numeric or only categorical without trying both. Reading 0.5-point differences in CV accuracy as real.
--- notes ---
- [Kaggle Titanic competition](https://www.kaggle.com/competitions/titanic). A copy of `train.csv` with all columns is in the [datasciencedojo datasets repository](https://github.com/datasciencedojo/datasets/blob/master/titanic.csv).
- scikit-learn, [ColumnTransformer](https://scikit-learn.org/stable/modules/generated/sklearn.compose.ColumnTransformer.html) and the user guide on pipelines.
- The level-2 project on Titanic baselines covers the exploratory part.

=== PROBLEM ===
id: pl-bootstrap-coverage
type: project
difficulty: 4
category: data-science
title: Do Bootstrap Confidence Intervals Cover? A Simulation Study
source: Original
url: https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html
tags: bootstrap, coverage, confidence intervals, simulation study
time: 2.5 hr
--- statement ---
**Goal.** Measure by simulation how often nominal 95% confidence intervals for a mean actually contain the true mean, for skewed data and small samples, comparing the $t$-interval with three bootstrap intervals.

**Background.** The bootstrap is often presented as a fix for non-normal data. Whether it delivers the promised coverage is an empirical question that a simulation study can answer.

**Milestones.**
1. Data model: samples of size $n$ from a lognormal distribution with $\mu = 0$, $\sigma = 1$ (true mean $e^{1/2} \approx 1.6487$, strongly right-skewed).
2. Implement four 95% intervals for the mean: the $t$-interval, the bootstrap percentile interval, the BCa interval (bias-corrected and accelerated, with the jackknife for the acceleration), and the bootstrap-$t$ interval. Use 2,000 bootstrap resamples.
3. For $n = 10, 20, 50, 100, 200$, simulate 2,000 datasets and record each interval's coverage and median length. Report Monte Carlo standard errors.
4. Repeat for normal data with $n = 10$.
5. Summarize which interval to use when, with the evidence.

**Deliverable.** A coverage table, a plot of coverage against $n$ for the four methods with a line at 95%, and a half-page recommendation.

**Stretch goals.** Repeat for the median and for the correlation coefficient. Check your BCa implementation against `scipy.stats.bootstrap(method="BCa")`.
--- hint ---
With 2,000 simulated datasets, the standard error of an estimated coverage near 0.9 is $\sqrt{0.9 \cdot 0.1/2000} \approx 0.007$.
--- hint ---
Bootstrap-$t$: for each resample compute $t^* = (\bar x^* - \bar x)/\widehat{\text{se}}^*$, then the interval is $[\bar x - t^*_{0.975}\widehat{\text{se}}, \bar x - t^*_{0.025}\widehat{\text{se}}]$. Note the reversal of the quantiles.
--- solution ---
**Reference approach.** Vectorize the bootstrap within each dataset (`rng.choice(x, (B, n))`). The whole study runs in a few minutes.

**Expected results (lognormal, coverage of nominal 95% intervals, Monte Carlo standard error about 0.5–0.8 points).**

| $n$ | $t$ | percentile | BCa | bootstrap-$t$ |
|---|---|---|---|---|
| 10 | 84.6% | 81.2% | 83.7% | 90.7% |
| 20 | 88.3% | 86.8% | 88.4% | 92.2% |
| 50 | 90.5% | 90.4% | 90.8% | 93.3% |
| 100 | 92.8% | 92.7% | 92.7% | |
| 200 | 92.4% | 92.6% | 92.9% | |

All intervals undercover for skewed data at small $n$, and the percentile interval is the worst, not the best. BCa only slightly improves on $t$ here. Bootstrap-$t$ comes closest to 95% but its intervals are longer and occasionally very long. For normal data with $n = 10$, the $t$-interval covers 94.8% while the percentile and BCa intervals cover only about 90%: the bootstrap's plug-in variance ignores the small-sample correction that the $t$ distribution provides. Misses are almost all on one side: for the $t$-interval at $n = 10$, the true mean lies above the interval about 15% of the time and below it about 0.1% of the time, because large values are underrepresented in small skewed samples.

**Common pitfalls.** Using too few simulations to distinguish 93% from 95%. Recomputing the "true" parameter from the simulated data. Implementing BCa with the wrong sign of the acceleration. Concluding that the bootstrap "fixes" non-normality.
--- notes ---
- B. Efron, *Better bootstrap confidence intervals*, Journal of the American Statistical Association 82 (1987).
- T. J. DiCiccio and B. Efron, *Bootstrap confidence intervals*, Statistical Science 11 (1996).
- T. Hesterberg, *What teachers should know about the bootstrap*, The American Statistician 69 (2015), discusses exactly this undercoverage.
- [scipy.stats.bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html).

=== PROBLEM ===
id: pl-naive-bayes-spam
type: project
difficulty: 4
category: from-scratch
title: A Naive Bayes Spam Filter for Text Messages
source: Original
url: https://archive.ics.uci.edu/dataset/228/sms+spam+collection
tags: naive bayes, text classification, smoothing, precision and recall
time: 2 hr
--- statement ---
**Goal.** Implement multinomial naive Bayes from scratch, train it to filter SMS spam, and evaluate it with the right metrics.

**Background.** Naive Bayes assumes words are independent given the class and scores a message by $\log P(c) + \sum_w \log P(w \mid c)$. With add-one (Laplace) smoothing it is a strong, fast baseline for text classification. The UCI SMS Spam Collection has 5,574 English text messages labeled `ham` or `spam`.

**Milestones.**
1. Load the data (tab-separated: label, message). Report the class balance and the number of exact duplicate messages.
2. Tokenize (lowercase, keep letters, digits and apostrophes) and split 75/25, stratified by label.
3. Implement training (word counts per class, document counts per class) and prediction in log space with add-$\alpha$ smoothing. No scikit-learn in the model.
4. Report accuracy, the confusion matrix, precision and recall for spam. Compare with the majority-class baseline.
5. Check your predictions against `sklearn.naive_bayes.MultinomialNB` with `CountVectorizer` using the same tokenizer. Then try the Bernoulli variant.
6. List the 15 words with the highest log-likelihood ratio $\log\frac{P(w \mid \text{spam})}{P(w \mid \text{ham})}$ among words seen at least 20 times.

**Deliverable.** The implementation, the evaluation table, the top spam words, and a paragraph on which error type matters more for a spam filter.

**Stretch goals.** Plot the precision–recall curve by varying the decision threshold on the log-odds, and pick a threshold that keeps false positives (ham marked as spam) below 0.1%. Deduplicate before splitting and see whether the accuracy changes.
--- hint ---
Products of hundreds of small probabilities underflow; sum logarithms instead. Ignore words never seen in training (or give them only the smoothing mass; be consistent with scikit-learn when comparing).
--- hint ---
With 13% spam, a classifier that always says "ham" gets 87% accuracy, so accuracy alone says little.
--- solution ---
**Reference approach.** Two `Counter` objects, a vocabulary set, and a scoring function; about 30 lines.

**Expected results.** 5,574 messages, 747 spam (13.4%), and only 5,171 distinct messages (several hundred duplicates). With a stratified 75/25 split (`random_state=0`), the from-scratch multinomial model with $\alpha = 1$ gets about 98.3% accuracy against 86.6% for the majority class: 4 ham messages flagged as spam and 19 spam messages missed out of 187, so spam precision about 98% and recall about 90%. It matches scikit-learn's `MultinomialNB` exactly. The Bernoulli variant is slightly worse (about 97.4%, with more spam missed). The top spam words are tokens like `claim`, `prize`, `150p`, `won`, `tone`, `www`, `guaranteed`, `awarded`, `ringtone` and long digit strings.

For a spam filter, false positives (losing a real message) are usually worse than false negatives, so the threshold should be moved toward fewer positives even at some cost in recall.

**Common pitfalls.** Multiplying probabilities instead of adding logs. Smoothing with the vocabulary of the test set. Reporting accuracy only. Splitting without stratification. Ignoring duplicates, which leak between training and test sets and inflate accuracy slightly.
--- notes ---
- T. A. Almeida, J. M. G. Hidalgo and A. Yamakami, *Contributions to the study of SMS spam filtering: new collection and results*, ACM DocEng 2011. Data at the [UCI repository](https://archive.ics.uci.edu/dataset/228/sms+spam+collection).
- C. D. Manning, P. Raghavan and H. Schütze, *Introduction to Information Retrieval* (2008), Chapter 13.
- Wikipedia, [Naive Bayes spam filtering](https://en.wikipedia.org/wiki/Naive_Bayes_spam_filtering).

=== PROBLEM ===
id: pl-pca-eigenfaces
type: project
difficulty: 4
category: from-scratch
title: Eigenfaces: PCA from Scratch on Face Images
source: Original
url: https://en.wikipedia.org/wiki/Eigenface
tags: pca, svd, dimensionality reduction, face recognition
time: 2.5 hr
--- statement ---
**Goal.** Implement principal component analysis with the SVD, apply it to face images, and use it for compression and nearest-neighbor face recognition.

**Background.** The Olivetti faces dataset has 400 grayscale images of 40 people (10 each), $64 \times 64$ pixels. PCA finds orthogonal directions of maximal variance; on faces these "eigenfaces" look like ghostly faces (Turk and Pentland, 1991).

**Milestones.**
1. Load the data with `sklearn.datasets.fetch_olivetti_faces` and split 300/100, stratified by person.
2. Implement PCA: center the training images and compute the SVD of the $300 \times 4096$ data matrix. Do not form the $4096 \times 4096$ covariance matrix. Explain why the SVD gives the principal components.
3. Plot the mean face and the first 16 eigenfaces, and the cumulative explained variance. Report how many components explain 90% and 95% of the variance.
4. Reconstruct test faces from $k = 10, 50, 150$ components and report the root-mean-square pixel error.
5. Classify test faces by 1-nearest neighbor in the PCA space for $k = 5, 10, 20, 40, 80, 150$, and compare with 1-NN on raw pixels.
6. Compute the distance from the face space ($k = 50$) for test faces, for a uniform-noise image and for a test face with its pixels shuffled. Explain how this could detect non-faces.

**Deliverable.** The figures, a table of accuracy against $k$, and short explanations.

**Stretch goals.** Compare with Fisherfaces (PCA followed by linear discriminant analysis). Check that your components match `sklearn.decomposition.PCA` up to sign.
--- hint ---
If $A = U\Sigma V^\top$ is the centered data matrix, then $\frac{1}{n}A^\top A = V\frac{\Sigma^2}{n}V^\top$: the rows of $V^\top$ are the eigenvectors of the covariance matrix, and $\sigma_i^2/\sum_j \sigma_j^2$ is the fraction of variance explained.
--- hint ---
Project test images with the training mean and training components only.
--- solution ---
**Reference approach.** `np.linalg.svd(A, full_matrices=False)` on the centered training matrix takes a fraction of a second. Reshape rows of $V^\top$ to $64 \times 64$ to display.

**Expected results.** The first component explains about 23% of the variance, the first 10 about 65%, 50 about 88%; 90% needs about 60 components and 95% about 110. Reconstruction RMSE (pixel values in $[0, 1]$): about 0.084 with 10 components, 0.059 with 50 and 0.047 with 150. The first eigenfaces capture lighting direction and overall face shape; later ones capture finer features such as glasses and expressions.

1-NN accuracy on the 100 test faces (expect a few points of variation between splits): about 75% with 5 components, 88% with 10, 91% with 20 to 40, and 93% with 80 or more, equal to 1-NN on raw pixels (93%). PCA gives the same accuracy with 50 times fewer numbers per face.

The distance from face space is about 3.7 on average for test faces, about 12.6 for a shuffled face and about 18 for uniform noise, so a threshold separates faces from non-faces easily.

**Common pitfalls.** Forming the $4096 \times 4096$ covariance matrix (slow, and wasteful when $n < d$). Centering the test data with its own mean. Forgetting that eigenvectors have arbitrary signs when comparing with a library. Computing explained variance from singular values instead of their squares.
--- notes ---
- M. Turk and A. Pentland, *Eigenfaces for recognition*, Journal of Cognitive Neuroscience 3 (1991).
- [fetch_olivetti_faces](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.fetch_olivetti_faces.html); the images were taken at AT&T Laboratories Cambridge, 1992–1994.
- Wikipedia, [Eigenface](https://en.wikipedia.org/wiki/Eigenface).
- P. N. Belhumeur, J. P. Hespanha and D. J. Kriegman, *Eigenfaces vs. Fisherfaces*, IEEE PAMI 19 (1997).

=== PROBLEM ===
id: pl-adaboost-stumps
type: project
difficulty: 4
category: from-scratch
title: AdaBoost with Decision Stumps from Scratch
source: Original
url: https://en.wikipedia.org/wiki/AdaBoost
tags: boosting, adaboost, decision stumps, ensemble methods
time: 2.5 hr
--- statement ---
**Goal.** Implement decision stumps and AdaBoost from scratch and observe a famous puzzle: test accuracy keeps improving after the training error reaches zero.

**Background.** A decision stump thresholds a single feature. AdaBoost (Freund and Schapire, 1997) trains a sequence of stumps on reweighted data, increasing the weights of misclassified points, and combines them by a weighted vote. Each stump alone is weak; the vote can be strong.

**Milestones.**
1. Implement a weighted decision stump: for every feature, sort once, and use cumulative sums of weights to evaluate every threshold and both polarities in $O(n)$ after sorting.
2. Implement AdaBoost: stump weight $\alpha_t = \frac12\ln\frac{1 - \varepsilon_t}{\varepsilon_t}$, weight update $w_i \leftarrow w_i e^{-\alpha_t y_i h_t(x_i)}$, then normalize.
3. On `load_breast_cancer` (569 tumors, 30 features, labels in $\{-1, +1\}$), run 5-fold stratified cross-validation for $T = 1, 5, 10, 50, 100, 200, 400$ rounds, recording training and test accuracy.
4. Plot both against $T$. Find where the training error reaches zero and describe what the test accuracy does afterwards.
5. Plot the distribution of normalized margins $y_i \sum_t \alpha_t h_t(x_i) / \sum_t \alpha_t$ on the training set after 10, 50 and 400 rounds, and use it to explain milestone 4.
6. Compare with `sklearn.ensemble.AdaBoostClassifier`.

**Deliverable.** The implementation, the accuracy plot, the margin plot, and an explanation.

**Stretch goals.** Prove that the training error is at most $\prod_t 2\sqrt{\varepsilon_t(1 - \varepsilon_t)}$. Add 10% label noise to the training set and see how AdaBoost reacts.
--- hint ---
For polarity $+1$ (predict $+1$ above the threshold), the weighted error at a threshold is the weight of positive points below it plus the weight of negative points above it. Cumulative sums give both for every threshold at once.
--- hint ---
Once every training point is correctly classified, AdaBoost keeps concentrating weight on the points with the smallest margins, which keeps increasing those margins.
--- solution ---
**Reference approach.** A stump search vectorized per feature with `np.argsort` and `np.cumsum`; 400 rounds on 455 training points take a few seconds.

**Expected results (5-fold CV).**

| $T$ | training accuracy | test accuracy |
|---|---|---|
| 1 | about 93% | about 90% |
| 5 | about 96% | about 93.5% |
| 10 | about 97.6% | about 94.7% |
| 50 | 100% | about 97.2% |
| 100 | 100% | about 98.1% |
| 200 | 100% | about 98.1% |
| 400 | 100% | about 97.9% |

The first stump splits on "worst radius" near 16.8. Training error reaches zero within about 50 rounds, yet test accuracy keeps rising for another 50 or more and then stays flat rather than overfitting. The margin distribution explains it: between 50 and 400 rounds the smallest training margins keep growing, and generalization bounds for voting classifiers depend on the margin distribution, not on the number of rounds (Schapire, Freund, Bartlett and Lee, 1998). scikit-learn's `AdaBoostClassifier` with 200 stumps gets about 97.5% on the same folds.

**Common pitfalls.** Letting $\varepsilon_t$ reach 0 (a perfect stump), which makes $\alpha_t$ infinite; clip it. Evaluating thresholds only at data values instead of between them. Recomputing sorts in every round instead of once per feature. Forgetting to normalize weights, which leads to underflow after many rounds.
--- notes ---
- Y. Freund and R. E. Schapire, *A decision-theoretic generalization of on-line learning and an application to boosting*, Journal of Computer and System Sciences 55 (1997).
- R. E. Schapire, Y. Freund, P. Bartlett and W. S. Lee, *Boosting the margin: a new explanation for the effectiveness of voting methods*, Annals of Statistics 26 (1998).
- Wikipedia, [AdaBoost](https://en.wikipedia.org/wiki/AdaBoost); scikit-learn [AdaBoostClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.ensemble.AdaBoostClassifier.html).

=== PROBLEM ===
id: pl-holt-winters-airline
type: project
difficulty: 4
category: model-families
title: Holt–Winters Forecasting of Airline Passengers
source: Original
url: https://otexts.com/fpp3/holt-winters.html
tags: time series, exponential smoothing, seasonality, forecasting
time: 2.5 hr
--- statement ---
**Goal.** Implement Holt–Winters exponential smoothing with trend and seasonality, forecast two years of airline passengers, and compare additive and multiplicative seasonality with a seasonal naive baseline.

**Background.** The Box–Jenkins airline series gives monthly international airline passengers (thousands) from January 1949 to December 1960, 144 months. It has a trend and a seasonal pattern whose amplitude grows with the level. Holt–Winters keeps three smoothed states, the level $\ell_t$, trend $b_t$ and seasonal term $s_t$, with smoothing parameters $\alpha, \beta, \gamma$.

**Milestones.**
1. Load `AirPassengers.csv` from the Rdatasets collection. Train on 1949–1958 (120 months) and test on 1959–1960 (24 months).
2. Seasonal naive baseline: forecast each test month by the same month of 1958. Report RMSE and MAPE.
3. Implement additive Holt–Winters yourself: the three update equations, a simple initialization from the first two years, and parameter fitting by minimizing the one-step-ahead squared error with `scipy.optimize.minimize` (bounds $[0, 1]$). Forecast 24 months ahead.
4. Fit additive, multiplicative and damped multiplicative models with `statsmodels.tsa.holtwinters.ExponentialSmoothing`, and an additive model on the log series. Compare test RMSE and MAPE.
5. Plot the training data, test data and the forecasts on one figure, and explain which seasonal form fits this series and why.

**Deliverable.** The implementation, a results table, the forecast plot, and a short discussion.

**Stretch goals.** Produce 80% and 95% prediction intervals by simulation from the fitted model, and check their empirical coverage on the test period. Compare with a SARIMA$(0,1,1)(0,1,1)_{12}$ model on the log series (the original "airline model").
--- hint ---
Additive recursions: $\ell_t = \alpha(y_t - s_{t-m}) + (1-\alpha)(\ell_{t-1} + b_{t-1})$, $b_t = \beta(\ell_t - \ell_{t-1}) + (1-\beta)b_{t-1}$, $s_t = \gamma(y_t - \ell_{t-1} - b_{t-1}) + (1-\gamma)s_{t-m}$, with forecast $\hat y_{t+h} = \ell_t + h b_t + s_{t+h-m}$ for $h \le m$.
--- hint ---
If the seasonal swings grow with the level, either use multiplicative seasonality or model the logarithm with additive seasonality.
--- solution ---
**Reference approach.** A loop over 120 months for the recursions, SSE as the objective, L-BFGS-B with bounds; statsmodels for the other variants with `initialization_method="estimated"`.

**Expected results (test period 1959–1960, mean about 452 thousand passengers).**

| model | RMSE | MAPE |
|---|---|---|
| seasonal naive | about 77 | about 15.5% |
| additive Holt–Winters | about 36 | about 6.6% |
| multiplicative Holt–Winters | about 32 | about 6.4% |
| damped multiplicative | about 41 | about 8% |
| additive on log scale | about 37 | about 6.7% |

Exact values depend on the initialization and optimizer, so a hand-written additive model should land within a few units of statsmodels. The multiplicative model (or the log transform) fits best because the seasonal amplitude is proportional to the level: the July–August peak is about 21 above the annual mean in 1949 and about 146 above it in 1960. Damping the trend hurts here because growth continued through 1960. The fitted trend smoothing parameter is near 0, meaning a nearly constant slope.

**Common pitfalls.** Fitting on the whole series and evaluating on the last two years (leakage). Misaligning the seasonal index by one month. Comparing AIC between models fitted to $y$ and to $\log y$. Reporting MAPE on a series that can be near zero (not a problem here, but a habit to check).
--- notes ---
- Data: [AirPassengers.csv](https://vincentarelbundock.github.io/Rdatasets/csv/datasets/AirPassengers.csv) (Box, Jenkins and Reinsel, *Time Series Analysis*, Series G).
- R. J. Hyndman and G. Athanasopoulos, *Forecasting: Principles and Practice* (3rd ed.), [Holt–Winters' seasonal method](https://otexts.com/fpp3/holt-winters.html).
- [statsmodels ExponentialSmoothing](https://www.statsmodels.org/stable/generated/statsmodels.tsa.holtwinters.ExponentialSmoothing.html).
- P. R. Winters, *Forecasting sales by exponentially weighted moving averages*, Management Science 6 (1960).

=== PROBLEM ===
id: pl-ga-tsp-berlin52
type: project
difficulty: 4
category: model-families
title: A Genetic Algorithm for the Traveling Salesman Problem
source: Original
url: https://comopt.ifi.uni-heidelberg.de/software/TSPLIB95/
tags: genetic algorithms, tsp, local search, combinatorial optimization
time: 3 hr
--- statement ---
**Goal.** Solve the TSPLIB instance `berlin52` with a genetic algorithm, compare it with 2-opt local search, and find out what makes the combination work.

**Background.** `berlin52` has 52 locations in Berlin with Euclidean distances rounded to the nearest integer (TSPLIB type `EUC_2D`). Its optimal tour has length 7542. Genetic algorithms for permutations need special crossover operators, such as order crossover (OX), that always produce valid tours.

**Milestones.**
1. Parse `berlin52.tsp` and build the distance matrix with TSPLIB rounding, $d_{ij} = \lfloor \sqrt{(x_i - x_j)^2 + (y_i - y_j)^2} + 0.5 \rfloor$. Check your tour-length function on the identity permutation and on a known optimal tour if you can find one.
2. Implement 2-opt local search (reverse a segment whenever that shortens the tour, until no improving move exists). Run it from 100 random tours and report the best and median lengths.
3. Implement a genetic algorithm: population 200, tournament selection of size 3, order crossover, segment-reversal mutation with probability $p_m$, and elitism of 2. Run 1,000 generations for $p_m \in \{0, 0.2, 0.5\}$ with 3 seeds each, and plot best length against generation.
4. Implement a memetic algorithm: the same GA with population 30, but every child is improved by 2-opt before joining the population. Record how many generations it takes to reach 7542.
5. Compare all methods by solution quality and running time.

**Deliverable.** The code, a results table (gap to optimum, time), convergence plots, and an explanation of why the memetic algorithm wins.

**Stretch goals.** Add the Or-opt move (moving a segment of 1–3 cities elsewhere) to the local search. Try a larger instance such as `pr152` and see whether the conclusions hold.
--- hint ---
Order crossover: copy a random slice from parent 1 into the child at the same positions, then fill the remaining positions, starting after the slice and wrapping around, with the missing cities in the order they appear in parent 2.
--- hint ---
The change in length from reversing the segment between positions $i$ and $j$ is $d(a, c) + d(b, d) - d(a, b) - d(c, d)$, where $a, b$ and $c, d$ are the two edges removed. Computing it costs $O(1)$; do not recompute the whole tour length.
--- solution ---
**Reference approach.** NumPy for the distance matrix, plain Python loops for 2-opt with $O(1)$ move evaluation, and permutations stored as NumPy arrays.

**Expected results.**

| method | typical tour length | gap to 7542 |
|---|---|---|
| random tour | about 29,900 | about 300% |
| 2-opt, one random start | median about 8,270 | about 10% |
| 2-opt, best of 100 starts | about 7,860 | about 4% |
| GA, $p_m = 0$, 1,000 generations | about 8,200–8,700 | 9–15% |
| GA, $p_m = 0.2$ or $0.5$, 1,000 generations | about 9,000–10,200 | 20–35% |
| GA, population 300, $p_m = 0.05$, 3,000 generations | about 7,600 | about 1% |
| memetic (population 30, 2-opt on every child) | 7,542 | 0%, within 0–3 generations |

The plain GA improves slowly: OX preserves relative order but breaks many good edges, and a high mutation rate destroys more structure than selection can repair. 2-opt alone gets stuck in local optima about 10% above optimal. The memetic combination reaches the optimum in about a second because crossover recombines locally optimal tours, which share most of their edges with the optimal tour, and 2-opt cleans up the damage crossover does.

**Common pitfalls.** Using unrounded Euclidean distances and then comparing with 7542. Crossover operators that produce invalid permutations (check with `sorted(tour) == list(range(n))`). Recomputing full tour lengths inside 2-opt, which makes it 50 times slower. Comparing a GA and a local search at different computation budgets.
--- notes ---
- TSPLIB: G. Reinelt, *TSPLIB, a traveling salesman problem library*, ORSA Journal on Computing 3 (1991); files at the [TSPLIB95 site](https://comopt.ifi.uni-heidelberg.de/software/TSPLIB95/) and in the [mastqe/tsplib mirror on GitHub](https://github.com/mastqe/tsplib).
- P. Larrañaga et al., *Genetic algorithms for the travelling salesman problem: a review of representations and operators*, Artificial Intelligence Review 13 (1999).
- Wikipedia, [2-opt](https://en.wikipedia.org/wiki/2-opt) and [Travelling salesman problem](https://en.wikipedia.org/wiki/Travelling_salesman_problem).
