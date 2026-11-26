Projects, level 2: small scripts with one idea (30–60 minutes each).

=== PROBLEM ===
id: pl-coupon-collector
type: project
difficulty: 2
category: discovery
title: How Long to Collect Every Coupon
source: Original
url: https://en.wikipedia.org/wiki/Coupon_collector%27s_problem
tags: probability, simulation, harmonic numbers, extreme values
time: 45 min
--- statement ---
**Goal.** Simulate the coupon collector's problem, find the formula for the expected number of draws, and find the shape of the distribution.

**Background.** Each cereal box contains one of $n$ equally likely coupons. Let $T_n$ be the number of boxes needed to collect all $n$.

**Milestones.**
1. Simulate $T_n$ 20,000 times for $n = 10, 50, 100, 365$ and record the mean, standard deviation and median.
2. Plot the mean against $n$ and guess its form. Check your guess against $n \ln n$ and $n H_n$, where $H_n = 1 + \frac{1}{2} + \dots + \frac{1}{n}$.
3. Prove the formula for $\E[T_n]$ by splitting the process into stages: stage $k$ starts when you have $k - 1$ distinct coupons.
4. Derive $\Var(T_n)$ the same way and compare with the simulation.
5. Plot a histogram of $(T_n - n \ln n)/n$ for $n = 365$ and identify the limiting distribution.

**Deliverable.** A table of simulated and exact means and standard deviations, the proof, and the histogram with the limiting density drawn over it.

**Stretch goals.** How many boxes are needed on average to collect two full sets? How does the answer change if coupon $i$ appears with probability proportional to $1/i$?
--- hint ---
Stage $k$ lasts a geometric number of draws with success probability $\frac{n-k+1}{n}$, and the stages are independent.
--- hint ---
For the limit, compute $P(T_n \le n \ln n + cn)$ by treating each coupon's absence as roughly independent: each coupon is missing after $m$ draws with probability $(1 - 1/n)^m \approx e^{-m/n}$.
--- solution ---
**Reference approach.** Simulate with a set or a boolean array and a counter; for $n = 365$ and 20,000 repetitions this takes a few seconds in NumPy if you draw in batches.

**Exact results.** By linearity, $\E[T_n] = \sum_{k=1}^{n} \frac{n}{n-k+1} = n H_n \approx n \ln n + \gamma n + \frac12$, with $\gamma \approx 0.5772$. Independence of stages gives $\Var(T_n) = \sum_{k=1}^{n} \frac{1-p_k}{p_k^2}$ with $p_k = \frac{n-k+1}{n}$, which equals $n^2 \sum_{j=1}^n \frac{1}{j^2} - n H_n < \frac{\pi^2}{6} n^2$.

| $n$ | $\E[T_n]$ | $\operatorname{sd}(T_n)$ |
|---|---|---|
| 10 | 29.3 | 11.2 |
| 50 | 225.0 | 62.0 |
| 100 | 518.7 | 125.8 |
| 365 | 2364.6 | 465.2 |

The simulation matches to within about 1%. The distribution is skewed to the right: for $n = 50$ the median is about 214, below the mean of 225.

**Limit.** $P(T_n \le n\ln n + cn) \to e^{-e^{-c}}$, the Gumbel distribution, which has mean $\gamma$ and standard deviation $\pi/\sqrt{6} \approx 1.28$. The histogram for $n = 365$ fits it well.

**Common pitfalls.** Confusing $\ln$ with $\log_{10}$ when comparing to $n \ln n$. Comparing the simulated mean to $n \ln n$ alone, which is off by about $0.58n$, and concluding the formula is wrong.
--- notes ---
- Wikipedia, [Coupon collector's problem](https://en.wikipedia.org/wiki/Coupon_collector%27s_problem) and [Gumbel distribution](https://en.wikipedia.org/wiki/Gumbel_distribution).
- P. Erdős and A. Rényi, *On a classical problem of probability theory* (1961), proved the Gumbel limit.
- For two full sets, the expected number of boxes is $n(\ln n + \ln\ln n + \gamma + o(1))$ (Newman and Shepp, 1960).

=== PROBLEM ===
id: pl-secretary-problem
type: project
difficulty: 2
category: discovery
title: The Secretary Problem and the 37% Rule
source: Original
url: https://en.wikipedia.org/wiki/Secretary_problem
tags: optimal stopping, probability, simulation
time: 45 min
--- statement ---
**Goal.** Find by simulation the best cutoff for the classic secretary problem and explain why the optimal fraction and the success probability both approach $1/e$.

**Background.** $n$ candidates arrive in random order. After each interview you know only how the candidate ranks among those seen so far, and you must hire or reject on the spot. You win only if you hire the best of all $n$. The cutoff strategy rejects the first $k$ candidates and then hires the first one better than all of them.

**Milestones.**
1. Simulate the cutoff strategy for $n = 100$ and every $k$ from 0 to 99, with 100,000 random orders, and plot the success probability against $k$.
2. Derive the exact success probability $P_n(k)$ of the cutoff strategy and plot it over the simulation.
3. Find the optimal $k$ and success probability for $n = 10, 100, 1000$.
4. Show that $P_n(k) \to -x \ln x$ when $k/n \to x$, and maximize it.

**Deliverable.** The plot, a table of optimal cutoffs, and the derivation.

**Stretch goals.** Change the goal to minimizing the expected rank of the person hired (rank 1 is best). The optimal strategy is no longer a single cutoff; compute it by backward induction for $n = 100$.
--- hint ---
Condition on the position $i$ of the best candidate. With cutoff $k$ you hire them exactly when $i > k$ and the best of the first $i - 1$ candidates lies among the first $k$.
--- hint ---
That gives $P_n(k) = \frac{k}{n}\sum_{i=k+1}^{n} \frac{1}{i-1}$, a Riemann sum for $x \int_x^1 \frac{dt}{t}$.
--- solution ---
**Reference approach.** For simulation, a random permutation per trial (or a matrix of uniforms), the running maximum of the first $k$, and a vectorized search for the first later value above it.

**Expected results.**

| $n$ | optimal $k$ | success probability |
|---|---|---|
| 10 | 3 | 0.399 |
| 100 | 37 | 0.371 |
| 1000 | 368 | 0.368 |

The curve is flat near its maximum: any $k$ between about 30 and 45 gives at least 0.36 for $n = 100$. With 100,000 trials the simulation's standard error is about $0.0015$.

**Limit.** $P_n(k) = \frac{k}{n}\sum_{i=k+1}^{n}\frac{1}{i-1} \to x \ln\frac{1}{x}$. Setting the derivative $-\ln x - 1$ to zero gives $x = 1/e$ and success probability $1/e \approx 0.368$.

**Stretch.** For minimizing expected rank, the optimal rule accepts a candidate whose relative rank is at most a threshold that grows as the interviews go on. Chow, Moriguti, Robbins and Samuels (1964) showed that the minimal expected rank tends to about $3.87$ as $n \to \infty$.

**Common pitfalls.** Off-by-one between "reject the first $k$" and "reject the first $k-1$" (which shifts the optimal $k$ from 37 to 38 for $n = 100$). Forgetting that if no later candidate beats the first $k$, you hire no one (or the last one); either way that trial is a loss.
--- notes ---
- Wikipedia, [Secretary problem](https://en.wikipedia.org/wiki/Secretary_problem).
- T. S. Ferguson, *Who solved the secretary problem?*, Statistical Science 4 (1989).
- Y. S. Chow, S. Moriguti, H. Robbins and S. M. Samuels, *Optimal selection based on relative rank*, Israel Journal of Mathematics 2 (1964).

=== PROBLEM ===
id: pl-ball-volume-dimensions
type: project
difficulty: 2
category: discovery
title: Where the Volume of the Unit Ball Peaks
source: Original
url: https://en.wikipedia.org/wiki/Volume_of_an_n-ball
tags: geometry, monte carlo, high dimensions
time: 40 min
answer: $5$
accept: 5
--- statement ---
**Goal.** Estimate the volume of the unit ball in $d$ dimensions by Monte Carlo, see where the method breaks down, and find the dimension in which the volume is largest.

**Background.** The fraction of the cube $[-1, 1]^d$ inside the unit ball, times $2^d$, is the ball's volume. In low dimensions this is the textbook Monte Carlo example. In high dimensions something goes wrong.

**Milestones.**
1. Estimate the volume of the unit ball for $d = 1, \dots, 20$ with $10^6$ uniform points in the cube. Record how many points land inside.
2. Compare with the exact formula $V_d = \frac{\pi^{d/2}}{\Gamma(d/2 + 1)}$.
3. Plot the relative error of the Monte Carlo estimate against $d$ and explain the failure.
4. Find the dimension $d$ that maximizes $V_d$ and explain why the volume eventually goes to 0.
5. Estimate $V_{20}$ another way that does not fail: sample points from a Gaussian with standard deviation $1/\sqrt{d}$ per coordinate and reweight by its density (importance sampling).

**Deliverable.** The table of estimates and exact values, the error plot, and the dimension of maximal volume with an explanation.

**Stretch goals.** Show that for a ball of radius $r$ the maximizing dimension changes with $r$, so "5" is an artifact of the unit radius.
--- hint ---
The relative standard error of a hit-or-miss estimate with hit probability $p$ and $N$ samples is $\sqrt{(1-p)/(Np)}$.
--- hint ---
$V_d = \frac{2\pi}{d} V_{d-2}$, so the volume grows while $d < 2\pi$ and shrinks afterwards (in steps of two).
--- solution ---
**Reference approach.** `x = rng.uniform(-1, 1, (N, d))`, count `(x**2).sum(1) <= 1`, multiply the fraction by $2^d$. Use `scipy.special.gamma` for the exact value.

**Expected results.** $V_2 = \pi$, $V_3 \approx 4.189$, $V_4 \approx 4.935$, $V_5 = \frac{8\pi^2}{15} \approx 5.264$, $V_6 = \frac{\pi^3}{6} \approx 5.168$, $V_{10} \approx 2.550$, $V_{20} \approx 0.0258$. The maximum is at $d = 5$.

The fraction of the cube inside the ball is $V_d/2^d$: about $0.16$ at $d = 5$, $0.0025$ at $d = 10$, $1.2 \times 10^{-5}$ at $d = 15$ and $2.5 \times 10^{-8}$ at $d = 20$. With $10^6$ points you expect about 2,500 hits at $d = 10$ (1–2% error), about 12 at $d = 15$ (30% error), and almost always 0 or 1 at $d = 20$, so the estimate is useless. Almost all the volume of a high-dimensional cube lies in its corners.

**Why the volume goes to 0.** The recursion $V_d = \frac{2\pi}{d} V_{d-2}$ multiplies by less than 1 once $d > 2\pi$, so $V_d$ increases up to $d = 5$ or $6$ and then decreases; comparing $V_5$ and $V_6$ shows the peak is at 5. Intuitively, a point in the ball has all $d$ coordinates small, and the typical squared norm of a random point in the cube is $d/3$, far beyond 1.

**Reweighting.** If $X$ has density $\phi$, then $V_d = \E\left[\mathbf{1}\{\norm{X} \le 1\}/\phi(X)\right]$. With $\phi$ Gaussian with per-coordinate standard deviation $1/\sqrt{d}$, about half the samples land in the ball, and $10^6$ samples estimate $V_{20}$ with a relative standard error of about $0.2\%$. A standard Gaussian would fail as badly as the cube, since $\norm{X}^2 \approx d$.

**Common pitfalls.** Reading the zero estimates at $d = 20$ as evidence that the volume is 0. Using float32, which loses accuracy in the comparison for large $d$ (not an issue at $d = 20$, but a habit to avoid).

The answer is $d = 5$.
--- notes ---
- Wikipedia, [Volume of an n-ball](https://en.wikipedia.org/wiki/Volume_of_an_n-ball) and [Curse of dimensionality](https://en.wikipedia.org/wiki/Curse_of_dimensionality).
- The sum of the even-dimensional volumes is $\sum_{k \ge 0} V_{2k} = \sum_k \frac{\pi^k}{k!} = e^\pi$.

=== PROBLEM ===
id: pl-books-scraper
type: project
difficulty: 2
category: engineering
title: Scraping a Book Catalogue: Do Ratings Predict Price?
source: Original
url: https://books.toscrape.com/
tags: web scraping, beautifulsoup, pandas, encoding
time: 50 min
--- statement ---
**Goal.** Scrape the whole catalogue of [books.toscrape.com](https://books.toscrape.com/), a site built for scraping practice, and test whether higher-rated books cost more.

**Background.** The site lists 1,000 fictional book entries over 50 pages, with a title, a price in pounds, a star rating and an availability flag on each listing card.

**Milestones.**
1. Scrape every listing page by following the "next" link. For each book store the title, price (as a number), star rating (1 to 5) and the URL of its detail page.
2. Save the data to CSV and check: 1,000 rows, no missing values, no duplicated URLs.
3. Summarize the prices (min, max, mean, standard deviation) and plot a histogram.
4. Compute the mean and median price by star rating and the correlation between price and rating. State your conclusion about the relation.
5. Use a single `requests.Session`, a User-Agent header, and a short delay between requests.

**Deliverable.** The script, the CSV, the summary table by rating, and a one-paragraph conclusion.

**Stretch goals.** Visit every detail page to collect the category, UPC and number of copies in stock; report the five largest categories. Cache pages on disk so a rerun makes no requests.
--- hint ---
The star rating is encoded as a CSS class, as in `<p class="star-rating Three">`. The full title is in the `title` attribute of the link, not in the visible (truncated) text.
--- hint ---
The server does not declare a character set, so `requests` decodes the page as ISO-8859-1 and the pound sign comes out as `Â£`. Decode `response.content` as UTF-8 or set `response.encoding = "utf-8"`.
--- solution ---
**Reference approach.** Start at `https://books.toscrape.com/catalogue/page-1.html`, select `article.product_pod`, read `h3 a["title"]`, `p.price_color`, and the second class of `p.star-rating`, resolve links with `urllib.parse.urljoin`, and follow `li.next a`. Map `One` ... `Five` to integers and strip the currency sign before converting the price.

**Expected results.** 50 pages and 1,000 books, all listed "In stock". Prices run from £10.00 to £59.99 with mean about £35.07 and standard deviation about £14.45, which is what a uniform distribution on $[10, 60]$ gives ($50/\sqrt{12} \approx 14.43$); the histogram is flat. By rating:

| stars | books | mean price |
|---|---|---|
| 1 | 226 | £34.56 |
| 2 | 196 | £34.81 |
| 3 | 203 | £34.69 |
| 4 | 179 | £36.09 |
| 5 | 196 | £35.37 |

The correlation between price and rating is about $0.03$. Prices and ratings are independent: the site's data were generated at random, a useful reminder that a pipeline can be correct while the data carry no signal.

**Stretch.** The sidebar lists 50 categories. Detail pages show availability as "In stock (22 available)", so the stock count needs a regular expression.

**Common pitfalls.** The `Â£` encoding problem. Building next-page URLs by string concatenation, which breaks because the home page links to `catalogue/page-2.html` while later pages link to `page-3.html` relative to `/catalogue/`. Parsing the truncated visible title. Converting prices with `float("£51.77")`.
--- notes ---
- [Books to Scrape](https://books.toscrape.com/) and [Quotes to Scrape](https://quotes.toscrape.com/).
- [Beautiful Soup documentation](https://www.crummy.com/software/BeautifulSoup/bs4/doc/).
- [Requests documentation](https://requests.readthedocs.io/en/latest/), section on encodings.

=== PROBLEM ===
id: pl-markov-text-generator
type: project
difficulty: 2
category: engineering
title: A Word-Level Markov Chain Text Generator
source: Original
url: https://en.wikipedia.org/wiki/Markov_chain
tags: markov chains, text generation, n-grams, nlp
time: 50 min
--- statement ---
**Goal.** Build a word-level Markov chain text generator, train it on a novel, and measure how much of its output is copied verbatim as the order grows.

**Background.** An order-$k$ Markov text model picks the next word at random among the words that followed the previous $k$ words somewhere in the training text. It was one of the first language models (Shannon, 1948).

**Milestones.**
1. Download a public-domain novel, for example *Pride and Prejudice* from Project Gutenberg, or use `nltk.corpus.gutenberg` (which includes Austen's *Emma*). Strip the license header and footer and split on whitespace.
2. Build a dictionary from each $k$-tuple of words to the list of words that follow it, for $k = 1, 2, 3, 4$.
3. Generate 20,000 words for each $k$, starting from a random state and restarting at a random state if you reach a dead end.
4. For each $k$, report the number of states, the fraction of states with only one distinct successor, and the fraction of generated 8-word sequences that appear verbatim in the source.
5. Print a 30-word sample for each order and describe its quality.

**Deliverable.** The generator as a command-line script (`--order`, `--words`, `--seed`, input file), a table of the statistics in milestone 4, and the samples.

**Stretch goals.** Switch to character-level models and find the order at which the output becomes mostly real English words. Estimate the per-word perplexity of each order on a held-out chapter, with add-one smoothing.
--- hint ---
Keep duplicates in the successor lists: sampling uniformly from a list with repeats samples in proportion to the observed counts.
--- hint ---
To measure copying, put every 8-word tuple of the source in a set and look up each 8-word window of the output.
--- solution ---
**Reference approach.** `collections.defaultdict(list)` keyed by tuples, `random.Random(seed).choice` for sampling. Building all four models for a 160,000-word novel takes a few seconds.

**Expected results.** For *Emma* (about 158,000 whitespace tokens, 17,000 distinct):

| order | states | states with one successor | 8-grams copied from source |
|---|---|---|---|
| 1 | about 17,400 | about 62% | about 0% |
| 2 | about 83,000 | about 82% | about 8% |
| 3 | about 137,000 | about 94% | about 65% |
| 4 | about 154,000 | about 99% | about 95% |

Order 1 is word salad with plausible word pairs. Order 2 is locally grammatical and globally incoherent. From order 3 on, most states have a single successor, so the generator mostly recites the book. Other novels of similar length give similar numbers. This is the basic tradeoff of $n$-gram models: longer contexts give fluency but the counts become too sparse to generalize, which is what smoothing and, later, neural language models address.

**Common pitfalls.** Leaving the Gutenberg license text in the training data. Storing successor counts in a `Counter` and then sampling uniformly over distinct successors, which ignores frequencies. Measuring copying with $n$-grams of length $k+1$ or less, which are copied by construction.
--- notes ---
- C. E. Shannon, *A mathematical theory of communication*, Bell System Technical Journal 27 (1948), section 3, generates text from letter and word approximations of English.
- [Pride and Prejudice on Project Gutenberg](https://www.gutenberg.org/ebooks/1342); [NLTK corpus guide](https://www.nltk.org/book/ch02.html).
- Jurafsky and Martin, *Speech and Language Processing*, Chapter 3 (n-gram language models).

=== PROBLEM ===
id: pl-game-of-life
type: project
difficulty: 2
category: engineering
title: Conway's Game of Life on a Torus
source: Original
url: https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life
tags: cellular automata, numpy, simulation, animation
time: 50 min
--- statement ---
**Goal.** Implement the Game of Life with NumPy on a wrap-around grid, check it on known patterns, and measure what a random start settles into.

**Background.** Each cell of a grid is alive or dead. A live cell with 2 or 3 live neighbors (out of 8) survives, a dead cell with exactly 3 live neighbors becomes alive, and every other cell dies or stays dead.

**Milestones.**
1. Write a vectorized `step(grid)` that counts neighbors with `np.roll` (or `scipy.signal.convolve2d` with wrap-around boundaries). No Python loops over cells.
2. Test it: a blinker has period 2, a block never changes, and a glider reproduces itself shifted one cell diagonally every 4 generations.
3. On a $256 \times 256$ torus, check that a glider returns to its starting position after the expected number of generations.
4. Start from a random grid with each cell alive with probability $1/2$. Plot the density of live cells over 20,000 generations, for four random seeds.
5. Animate a run with Matplotlib's `FuncAnimation` or print frames to the terminal.

**Deliverable.** The code, the passing pattern tests, the density plot, and the final density and approximate settling time for each seed.

**Stretch goals.** Detect when the grid has become periodic by hashing recent states. Measure how the final density depends on the starting density.
--- hint ---
The neighbor count is the sum of the eight shifted copies `np.roll(np.roll(g, i, 0), j, 1)` for $(i, j) \ne (0, 0)$. The new grid is `(n == 3) | (g & (n == 2))`.
--- hint ---
A glider moves one cell diagonally per 4 generations, so on an $L \times L$ torus it returns after $4L$ generations.
--- solution ---
**Reference approach.** The `np.roll` version runs a $256 \times 256$ grid at a few thousand generations per second, so 20,000 generations take well under a minute per seed.

**Expected results.** A glider on a $256 \times 256$ torus returns to its exact starting cells after 1,024 generations. From a 50% random start, the density falls to about $0.09$ by generation 100 and about $0.04$ by generation 1,000, then settles at about $0.028$ to $0.030$ within a few thousand generations. What remains is "ash": blocks, blinkers, beehives and other still lifes and oscillators, plus a few gliders circulating forever on the torus.

**Common pitfalls.** Updating the grid in place, so that some cells see next-generation neighbors. Using `uint8` and computing `g & (n == 2)` with mixed types, or summing booleans in a type that overflows. Forgetting that boundaries wrap, which makes the pattern tests fail near the edges.
--- notes ---
- Wikipedia, [Conway's Game of Life](https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life).
- [LifeWiki: Glider](https://conwaylife.com/wiki/Glider), with a large catalogue of patterns.
- M. Gardner, *Mathematical Games: The fantastic combinations of John Conway's new solitaire game "life"*, Scientific American 223 (October 1970).

=== PROBLEM ===
id: pl-titanic-baselines
type: project
difficulty: 2
category: data-science
title: Titanic Survival Rates and Rule-Based Baselines
source: Original
url: https://www.kaggle.com/competitions/titanic
tags: kaggle, titanic, exploratory data analysis, baselines
time: 45 min
--- statement ---
**Goal.** Explore who survived the Titanic, build hand-written prediction rules, and submit one to Kaggle's Titanic competition.

**Background.** The Kaggle "Titanic: Machine Learning from Disaster" competition gives 891 passengers with known survival (`train.csv`) and 418 without (`test.csv`). Before any model, simple rules set the baseline that a model must beat.

**Milestones.**
1. Download the data from the competition page and load `train.csv` with pandas. List the columns with missing values and how many.
2. Compute survival rates overall, by sex, by passenger class, by sex and class together, and for children under 10 by sex.
3. Evaluate on the training data: predict that everyone dies; the gender rule (women survive, men die); and two refinements of the gender rule that you choose from the tables.
4. Submit the gender rule's predictions for `test.csv` and record the public score.
5. Explain why a refinement that helps on the training data may not help on the leaderboard.

**Deliverable.** A notebook with the survival tables, the accuracy of each rule on the training data, and the Kaggle score.

**Stretch goals.** Estimate each rule's out-of-sample accuracy by choosing the refinement inside a cross-validation loop.
--- hint ---
`df.groupby(["Sex", "Pclass"]).Survived.mean().unstack()` gives the sex-by-class table in one line.
--- hint ---
Look at women in third class and at boys. Both groups break the gender rule.
--- solution ---
**Reference approach.** pandas group-bys and boolean rules; the submission is a CSV with columns `PassengerId` and `Survived`.

**Expected results.**
- Missing values: `Age` 177, `Cabin` 687, `Embarked` 2.
- Survival: overall 38.4%; women 74.2% (233 of 314), men 18.9% (109 of 577); first class 63.0%, second 47.3%, third 24.2%.
- Sex by class: women 96.8%, 92.1%, 50.0% and men 36.9%, 15.7%, 13.5% in first, second and third class.
- Children under 10: boys 59.4% (19 of 32), girls 63.3%.
- Rules on the training data: everyone dies 61.6%; gender rule 78.7%; gender rule plus "boys under 10 survive" 79.3%; gender rule except that third-class women with fare above 20 die about 80.8%.
- The gender rule scores 0.76555 on the public leaderboard. Refinements usually move the score by at most a percentage point or two in either direction.

**Why refinements may not transfer.** Each refinement was chosen after looking at the training data, so its training accuracy is optimistic, and the groups involved are small (32 boys, 144 third-class women), so the estimated survival rates are noisy. The test set has only 418 passengers, so one percentage point is about four passengers and leaderboard differences of that size are mostly noise.

**Common pitfalls.** Reporting training accuracy as expected test accuracy. Submitting a file with the wrong row count or with `Survived` as floats. Treating missing ages as 0 when computing the child rule.
--- notes ---
- [Kaggle Titanic competition](https://www.kaggle.com/competitions/titanic) and its [data page](https://www.kaggle.com/competitions/titanic/data). The training set is also available without a Kaggle account as seaborn's [titanic.csv](https://raw.githubusercontent.com/mwaskom/seaborn-data/master/titanic.csv) (lower-case column names).
- Next step: the level-4 project on a full Titanic modeling pipeline.

=== PROBLEM ===
id: pl-bootstrap-tips
type: project
difficulty: 2
category: data-science
title: Bootstrap Confidence Intervals for Restaurant Tips
source: Original
url: https://en.wikipedia.org/wiki/Bootstrapping_(statistics)
tags: bootstrap, confidence intervals, median, resampling
time: 45 min
--- statement ---
**Goal.** Write a bootstrap from scratch to put confidence intervals on the mean and median tip percentage in a real dataset, and compare with the classical $t$-interval.

**Background.** The bootstrap estimates the sampling distribution of a statistic by resampling the data with replacement. It needs no formula for the standard error, which makes it useful for statistics like the median.

**Milestones.**
1. Load seaborn's `tips` dataset (244 restaurant bills) and compute the tip percentage $100 \cdot \text{tip}/\text{total\_bill}$. Plot its histogram and note any outliers.
2. Compute the 95% $t$-interval for the mean tip percentage.
3. Write a bootstrap function (10,000 resamples) and compute 95% percentile intervals for the mean and for the median.
4. Compare the bootstrap interval for the mean with the $t$-interval. Remove the two largest tip percentages and recompute both intervals for the mean; compare how much each statistic moves.
5. Use the bootstrap to compare smokers and non-smokers: a 95% interval for the difference in median tip percentage.

**Deliverable.** A table of intervals and a short paragraph on what the bootstrap adds.

**Stretch goals.** Compare your percentile interval for the median with the BCa interval from `scipy.stats.bootstrap`. Plot the bootstrap distribution of the median and explain why it looks jagged.
--- hint ---
`rng.choice(x, size=(B, n), replace=True)` draws all resamples at once; then take `np.median(..., axis=1)`.
--- hint ---
The median of a resample must be one of the data values (or the average of two), so its bootstrap distribution takes only a few hundred distinct values.
--- solution ---
**Reference approach.** Vectorized resampling with NumPy; `scipy.stats.t.ppf(0.975, n - 1)` for the $t$-interval.

**Expected results.**
- Tip percentage: mean about $16.08\%$, median about $15.48\%$, standard deviation about $6.1$; maximum about $71\%$ (a \$7.25 bill with a \$5.15 tip), second largest about $41.7\%$.
- $t$-interval for the mean: about $[15.31, 16.85]$. Bootstrap percentile interval for the mean: about $[15.36, 16.88]$. They agree closely because $n = 244$ is large.
- Bootstrap interval for the median: about $[14.96, 16.11]$, narrower than the interval for the mean (bootstrap standard errors about $0.29$ against $0.39$) because the median ignores the long right tail.
- Without the two largest values the mean drops to about $15.75\%$ and its $t$-interval to about $[15.15, 16.34]$; the median barely moves.
- Smokers against non-smokers: median tip percentages about $15.4\%$ and $15.6\%$; the 95% interval for the difference is about $[-1.6, 1.9]$ percentage points, so the data show no difference in medians.
- BCa for the median gives about $[14.96, 16.11]$, the same as the percentile interval here.

**Common pitfalls.** Resampling the two groups jointly instead of separately for the two-sample comparison. Using too few resamples (100) for a 95% interval, which makes the endpoints noisy. Reading the bootstrap interval as a statement about individual tips rather than about the population median.
--- notes ---
- B. Efron and R. Tibshirani, *An Introduction to the Bootstrap* (1993).
- [scipy.stats.bootstrap](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html).
- Data: seaborn's [tips.csv](https://github.com/mwaskom/seaborn-data/blob/master/tips.csv), from Bryant and Smith, *Practical Data Analysis: Case Studies in Business Statistics* (1995).

=== PROBLEM ===
id: pl-perceptron-margin
type: project
difficulty: 2
category: from-scratch
title: The Perceptron and Its Mistake Bound
source: Original
url: https://en.wikipedia.org/wiki/Perceptron
tags: perceptron, linear classifiers, margin, online learning
time: 50 min
--- statement ---
**Goal.** Implement the perceptron and test Novikoff's bound on the number of mistakes against experiments with controlled margins.

**Background.** The perceptron keeps a weight vector $w$, and on each misclassified example $(x, y)$ with $y \in \{-1, +1\}$ it updates $w \leftarrow w + yx$. If some unit vector $w^*$ satisfies $y\, w^{*\top} x \ge \gamma$ for every example and $\norm{x} \le R$, the perceptron makes at most $(R/\gamma)^2$ mistakes in total (Novikoff, 1962).

**Milestones.**
1. Generate 1,000 points uniformly in the unit disk, label them by the sign of $w^{*\top} x$ for a random unit vector $w^*$, and discard points with $\abs{w^{*\top} x} < \gamma$, so the margin is at least $\gamma$.
2. Implement the perceptron without a bias term, cycling through the data in random order until an epoch has no mistakes. Count all mistakes.
3. For $\gamma = 0.2, 0.1, 0.05, 0.02, 0.01, 0.005$, average the number of mistakes over 30 datasets and compare with $(R/\gamma)^2$ on a log-log plot.
4. Prove the bound in a few lines.
5. Repeat milestone 3 in 10 and 100 dimensions (points uniform on the unit sphere) and compare.

**Deliverable.** The implementation, the log-log plot with the bound, the proof, and a paragraph on how loose the bound is.

**Stretch goals.** Add a bias term by appending a constant feature, and check what happens to $R$ and to the bound.
--- hint ---
For the proof, track $w^{*\top} w$ (it grows by at least $\gamma$ per mistake) and $\norm{w}^2$ (it grows by at most $R^2$ per mistake), then use Cauchy–Schwarz.
--- hint ---
To sample uniformly on a sphere in $d$ dimensions, normalize standard Gaussian vectors.
--- solution ---
**Reference approach.** About 15 lines of NumPy. Measure $R$ and the actual margin $\min_i \abs{w^{*\top} x_i}$ from the data rather than assuming them.

**Proof.** After $M$ mistakes, $w^{*\top} w \ge M\gamma$ and $\norm{w}^2 \le MR^2$ (each update adds $2y\,w^\top x + \norm{x}^2 \le R^2$, since $y\,w^\top x \le 0$ on a mistake). Cauchy–Schwarz gives $M\gamma \le \norm{w} \le \sqrt{M}R$, so $M \le R^2/\gamma^2$.

**Expected results (2D).** Average mistakes are about 2, 7, 8, 15, 22 and 28 for $\gamma = 0.2$ down to $0.005$, while the bound goes from 25 to about 30,000. The perceptron usually converges within one or two epochs. In two dimensions the bound is loose by orders of magnitude: the mistakes grow far more slowly than $1/\gamma^2$.

**Higher dimensions.** With $\gamma = 0.01$, the average is about 36 mistakes in 2D, about 500 in 10D, and about 640 in 100D (bound 10,000). The bound does not depend on dimension, but random data in high dimensions come much closer to it, because the weight vector has many directions in which to be wrong.

**Common pitfalls.** Using `y * (w @ x) < 0` instead of `<= 0`, so the zero initial vector never updates. Forgetting that the bound counts mistakes, not epochs. Generating labels with a bias and then fitting without one.
--- notes ---
- Wikipedia, [Perceptron](https://en.wikipedia.org/wiki/Perceptron).
- F. Rosenblatt, *The perceptron: a probabilistic model for information storage and organization in the brain*, Psychological Review 65 (1958).
- A. B. J. Novikoff, *On convergence proofs for perceptrons*, Symposium on the Mathematical Theory of Automata (1962).

=== PROBLEM ===
id: pl-gd-vs-normal-equations
type: project
difficulty: 2
category: from-scratch
title: Gradient Descent Versus the Normal Equations
source: Original
url: https://scikit-learn.org/stable/modules/generated/sklearn.datasets.fetch_california_housing.html
tags: linear regression, gradient descent, conditioning, feature scaling
time: 50 min
--- statement ---
**Goal.** Fit linear regression on a real dataset both by solving the normal equations and by gradient descent, and find out why gradient descent on raw features barely moves.

**Background.** Least squares minimizes $\frac{1}{n}\norm{X\beta - y}^2$. The minimizer solves $X^\top X \beta = X^\top y$. Gradient descent with step size $1/L$, where $L$ is the largest eigenvalue of $\frac{1}{n}X^\top X$, converges at a rate set by the condition number $\kappa$ of that matrix.

**Milestones.**
1. Load the California housing data with `sklearn.datasets.fetch_california_housing` (20,640 districts, 8 features, target in units of \$100,000). Add an intercept column.
2. Solve the normal equations with `np.linalg.solve` (or `lstsq`) and report the training MSE and $R^2$.
3. Implement batch gradient descent with step size $1/L$. Run it on the raw features for up to 200,000 iterations and record the excess MSE over the optimum at 100, 1,000, 10,000 and 100,000 iterations.
4. Standardize the features (not the intercept) and repeat. Count the iterations needed to get within a relative $10^{-6}$ of the optimal MSE.
5. Compute $\kappa$ in both cases and connect it to what you saw.

**Deliverable.** A short report with both fits, the convergence plot (excess MSE against iterations, log scale) for raw and standardized features, and the two condition numbers.

**Stretch goals.** Replace batch gradient descent by stochastic gradient descent with minibatches of 32 and compare wall-clock time to reach the same accuracy.
--- hint ---
On a quadratic, the error along the eigenvector with eigenvalue $\lambda$ shrinks by a factor $1 - \lambda/L$ per step. The smallest eigenvalue sets the pace.
--- hint ---
Look at the scales of the raw features: `Population` is in the thousands, `AveBedrms` is about 1.
--- solution ---
**Reference approach.** `beta = np.linalg.solve(A.T @ A, A.T @ y)`; gradient `A.T @ (A @ b - y) / n`; $L$ from `np.linalg.eigvalsh(A.T @ A / n).max()`.

**Expected results.** The optimal training MSE is about $0.524$ ($R^2 \approx 0.606$). On raw features $\kappa \approx 6 \times 10^{10}$: after 100,000 iterations the excess MSE is still about $0.65$, and after 200,000 about $0.53$, so gradient descent has not even halved the gap to the optimum. After standardizing, $\kappa \approx 44$ and gradient descent reaches relative accuracy $10^{-6}$ in about 220 iterations. The coefficients from the two methods then agree to several digits.

**Explanation.** With step $1/L$ the slowest error component decays like $(1 - 1/\kappa)^t$, so you need on the order of $\kappa$ iterations. The large-scale `Population` feature makes $L$ huge, so the step is tiny for every other direction. Standardizing equalizes the scales and brings $\kappa$ down by nine orders of magnitude.

**Common pitfalls.** Standardizing the intercept column (it has zero variance). Choosing a step size by trial and error on raw features and seeing divergence, then concluding the code is wrong. Comparing coefficients between raw and standardized fits without converting back to original units.
--- notes ---
- [fetch_california_housing](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.fetch_california_housing.html); data from R. K. Pace and R. Barry, *Sparse spatial autoregressions*, Statistics and Probability Letters 33 (1997).
- Wikipedia, [Gradient descent](https://en.wikipedia.org/wiki/Gradient_descent) and [Condition number](https://en.wikipedia.org/wiki/Condition_number).
- S. Boyd and L. Vandenberghe, *Convex Optimization* (2004), Section 9.3, analyzes gradient descent on quadratics.

=== PROBLEM ===
id: pl-weasel-program
type: project
difficulty: 2
category: model-families
title: Dawkins's Weasel Program and Mutation Rates
source: Original
url: https://en.wikipedia.org/wiki/Weasel_program
tags: evolutionary algorithms, genetic algorithms, mutation, selection
time: 45 min
--- statement ---
**Goal.** Implement Richard Dawkins's "weasel" program and find how the mutation rate and population size affect how fast it reaches the target.

**Background.** In *The Blind Watchmaker* (1986), Dawkins evolved the phrase `METHINKS IT IS LIKE A WEASEL` (28 characters over an alphabet of 26 capital letters and the space) from a random string. Each generation makes copies of the current string with random mutations and keeps the copy closest to the target. It shows how cumulative selection beats pure chance.

**Milestones.**
1. Implement the program: start from a random string; each generation, make $N = 100$ copies of the current string, replace each character independently with probability $\mu$ by a uniformly random character, and keep the copy with the most correct characters. Stop when the target is reached.
2. Run 40 trials for each $\mu \in \{0.01, 0.02, 0.04, 0.05, 0.1, 0.2\}$ (stop a trial at 3,000 generations) and report the median number of generations and the number of failures.
3. Explain the failures at high $\mu$.
4. Add elitism (the parent competes with its copies) and rerun $\mu = 0.2$.
5. With $\mu = 0.04$, vary $N \in \{10, 30, 100, 300, 1000\}$ and report generations and total string evaluations.

**Deliverable.** A table of results, a plot of the best score per generation for a few settings, and an explanation of the optimal mutation rate.

**Stretch goals.** Compare with pure random search, which needs on average $27^{28}$ tries. Then replace the target-distance fitness by a deceptive one and see whether the algorithm still works.
--- hint ---
A copy that is identical to the parent exists in a generation with probability $1 - \left(1 - (1-\mu)^{28}\right)^{N}$. When this is close to 1, elitism changes nothing.
--- hint ---
Near the target, a mutation is much more likely to destroy a correct character than to fix a wrong one.
--- solution ---
**Reference approach.** Represent strings as NumPy arrays of byte codes; one generation is a masked random replacement on an $N \times 28$ array and an `argmax` of matches.

**Expected results ($N = 100$).** Median generations to reach the target: about 135 for $\mu = 0.01$, 85 for $0.02$, 70–80 for $0.04$ and $0.05$, and about 115 for $0.1$. With $\mu = 0.2$ and no elitism every trial fails: the score hovers around 19 of 28 correct and never exceeds about 22. With elitism, $\mu = 0.2$ succeeds after a median of about 750 generations. For $\mu \le 0.1$, elitism makes no difference, because some copy is almost always an exact duplicate of the parent.

**Population size ($\mu = 0.04$).** Median generations: about 820 for $N = 10$ (some trials time out), 210 for $N = 30$, 75 for $N = 100$, 40 for $N = 300$, and 27 for $N = 1000$. Total evaluations are smallest around $N = 30$ to $100$ (6,000 to 8,000), far below $27^{28} \approx 1.2 \times 10^{40}$ for random search.

**Explanation.** With $k$ characters still wrong, a copy improves when it fixes one of them (probability about $k\mu/27$, since the new character must be the right one) without breaking any of the $28 - k$ correct ones (probability about $(1-\mu)^{28-k}$). Small $\mu$ makes fixes rare; large $\mu$ breaks correct characters faster than selection can keep them, giving a mutation–selection balance below the target. The best rates are about one mutation per string per generation, $\mu \approx 0.04$ to $0.05$.

**Common pitfalls.** Mutating a character to a random character that can equal the old one (fine, but then the effective rate is $\frac{26}{27}\mu$; be consistent). Letting the parent survive implicitly by keeping it when no copy is better, which is elitism in disguise.
--- notes ---
- Wikipedia, [Weasel program](https://en.wikipedia.org/wiki/Weasel_program).
- R. Dawkins, *The Blind Watchmaker* (1986), Chapter 3.
- The weasel program is a $(1, \lambda)$ evolution strategy; with elitism it becomes $(1 + \lambda)$. See H.-G. Beyer and H.-P. Schwefel, *Evolution strategies: a comprehensive introduction*, Natural Computing 1 (2002).

=== PROBLEM ===
id: pl-nile-exponential-smoothing
type: project
difficulty: 2
category: model-families
title: Simple Exponential Smoothing of the Nile's Flow
source: Original
url: https://vincentarelbundock.github.io/Rdatasets/doc/datasets/Nile.html
tags: time series, exponential smoothing, forecasting, state space
time: 45 min
--- statement ---
**Goal.** Implement simple exponential smoothing by hand, choose its smoothing parameter on the annual flow of the Nile, and compare it with naive forecasts.

**Background.** Simple exponential smoothing forecasts the next value by the level $\ell_t = \ell_{t-1} + \alpha(y_t - \ell_{t-1})$, a weighted average of past observations with weights decaying like $(1-\alpha)^j$. The Nile dataset gives the annual flow at Aswan, 1871–1970 (100 values, in $10^8$ cubic meters).

**Milestones.**
1. Load `Nile.csv` from the Rdatasets collection and plot the series.
2. Implement the recursion with $\ell_1 = y_1$ and compute one-step-ahead forecast errors for $t = 2, \dots, 100$.
3. Plot the root-mean-square forecast error against $\alpha \in (0, 1]$ and find the best $\alpha$ with `scipy.optimize.minimize_scalar`.
4. Compare the best model's RMSE with two baselines: last value ($\alpha = 1$) and the overall mean.
5. Check your $\alpha$ against `statsmodels.tsa.holtwinters.SimpleExpSmoothing`.

**Deliverable.** The code, the RMSE curve, a table comparing the three forecasters, and a plot of the smoothed level over the data.

**Stretch goals.** Simple exponential smoothing is the optimal forecaster for the local level model $y_t = \mu_t + \varepsilon_t$, $\mu_{t+1} = \mu_t + \eta_t$. Fit that model by maximum likelihood (for example with `statsmodels`' `UnobservedComponents`) and compare the implied $\alpha$ with yours.
--- hint ---
Use the RMSE of one-step-ahead forecasts on the same data as the objective. Optimizing in-sample is standard for a single parameter on 100 points.
--- hint ---
Plot the data with a horizontal line at the mean of the first 28 years and another at the mean of the rest.
--- solution ---
**Reference approach.** A 10-line loop for the recursion, a grid of $\alpha$ values for the plot, and bounded scalar minimization.

**Expected results.** The RMSE curve is flat near its minimum at $\alpha \approx 0.25$ with RMSE about 143.5. The last-value forecast has RMSE about 167, and the overall mean about 168. statsmodels with an estimated initial level gives $\alpha \approx 0.246$. The final level is about 805.

The series has a visible drop around 1899: the mean is about 1,098 for 1871–1898 and about 850 afterwards. The mean forecast does badly because it ignores the shift; the last-value forecast does badly because it chases noise. Smoothing with $\alpha \approx 0.25$ averages over about $1/\alpha \approx 4$ years.

**Stretch.** For the local level model the steady-state Kalman gain gives $\alpha = \frac{-q + \sqrt{q^2 + 4q}}{2}$ with $q = \sigma_\eta^2/\sigma_\varepsilon^2$. Maximum likelihood on the Nile gives $q \approx 0.1$ (level variance about 1,470 and observation variance about 15,100), so $\alpha \approx 0.27$, close to the value found by minimizing the RMSE.

**Common pitfalls.** Including the first observation's error (which is zero when $\ell_1 = y_1$) and dividing by 100 instead of 99. Comparing an in-sample RMSE with an out-of-sample one.
--- notes ---
- Data: [Nile.csv](https://vincentarelbundock.github.io/Rdatasets/csv/datasets/Nile.csv), documentation at [Nile](https://vincentarelbundock.github.io/Rdatasets/doc/datasets/Nile.html).
- R. J. Hyndman and G. Athanasopoulos, *Forecasting: Principles and Practice* (3rd ed.), [Simple exponential smoothing](https://otexts.com/fpp3/ses.html).
- [statsmodels SimpleExpSmoothing](https://www.statsmodels.org/stable/generated/statsmodels.tsa.holtwinters.SimpleExpSmoothing.html).
- J. Durbin and S. J. Koopman, *Time Series Analysis by State Space Methods* (2nd ed., 2012), use the Nile data as their running example.
