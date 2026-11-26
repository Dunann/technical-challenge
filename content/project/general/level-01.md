Projects, level 1: toy scripts and plots (15–30 minutes each).

=== PROBLEM ===
id: pl-birthday-paradox
type: project
difficulty: 1
category: discovery
title: Simulating the Birthday Paradox
source: Original
url: https://en.wikipedia.org/wiki/Birthday_problem
tags: probability, simulation, monte carlo
time: 20 min
answer: $23$
accept: 23
--- statement ---
**Goal.** Find by simulation the smallest group size $n$ for which the probability that at least two people share a birthday is at least $1/2$, and check it against the exact formula.

**Background.** Assume 365 equally likely birthdays and ignore leap years. Most people guess a number far larger than the true one.

**Milestones.**
1. Write a function that draws $n$ random birthdays and reports whether any two coincide. Estimate the collision probability $P(n)$ from 10,000 trials for each $n = 1, \dots, 80$.
2. Compute the exact value $P(n) = 1 - \prod_{k=0}^{n-1} \frac{365-k}{365}$ and plot it on the same axes as the estimates.
3. Report the smallest $n$ with $P(n) \ge 1/2$ and the smallest $n$ with $P(n) \ge 0.99$.
4. Explain in two or three sentences why the threshold is close to $\sqrt{2 \ln 2 \cdot 365}$.

**Deliverable.** A script, one plot, and the two thresholds with a short explanation.

**Stretch goals.** Estimate the threshold for at least three people sharing a birthday. Repeat the two-person experiment with real birth frequencies, which are not uniform.
--- hint ---
Vectorize with NumPy: draw an integer array of shape (trials, $n$), sort each row, and check whether any two neighbors are equal.
--- hint ---
For the explanation, use $\prod_{k<n} (1 - k/365) \approx \exp\left(-\sum_{k<n} k/365\right) = \exp\left(-\frac{n(n-1)}{730}\right)$.
--- solution ---
**Reference approach.** `rng.integers(0, 365, size=(10000, n))`, sort along axis 1, and test `(np.diff(b, axis=1) == 0).any(axis=1)`. The exact curve is a running product.

**Expected results.** $P(22) \approx 0.476$ and $P(23) \approx 0.507$, so the threshold is $n = 23$. The probability reaches $0.99$ at $n = 57$ ($P(57) \approx 0.990$). With 10,000 trials the simulated curve has standard error about $0.005$ near $P = 1/2$, so it sits on the exact curve.

**Why so small.** There are $\binom{n}{2}$ pairs, each matching with probability $1/365$. Setting $\exp(-n^2/730) = 1/2$ gives $n \approx \sqrt{730 \ln 2} \approx 22.5$. The number of pairs grows quadratically, which is what intuition misses.

**Stretch results.** For three people sharing a birthday the threshold is 88 ($P(87) \approx 0.499$, $P(88) \approx 0.511$); a simulation needs on the order of $10^5$ trials per $n$ to separate 87 from 88. With the FiveThirtyEight US births data (2000–2014), $P(23)$ rises only from $0.5073$ to about $0.508$: non-uniform birthdays always increase the collision probability, but real birthdays are close to uniform, so the threshold stays at 23.

**Common pitfalls.** Computing $365!/(365-n)!$ directly overflows floating point; multiply the factors one at a time or work with logarithms. Forgetting that $P(1) = 0$ and starting the product at the wrong index shifts the curve by one.
--- notes ---
- Wikipedia, [Birthday problem](https://en.wikipedia.org/wiki/Birthday_problem), including the generalization to $k$ coincident birthdays.
- MathWorld, [Birthday Problem](https://mathworld.wolfram.com/BirthdayProblem.html), with the sequence 23, 88, 187, ... of thresholds for 2, 3, 4, ... coincident birthdays (Diaconis and Mosteller, 1989).
- Real birth counts: [FiveThirtyEight births data](https://github.com/fivethirtyeight/data/tree/master/births).
- The same calculation explains hash collisions: with $m$ buckets, a collision becomes likely after about $\sqrt{m}$ insertions.

=== PROBLEM ===
id: pl-buffon-needle
type: project
difficulty: 1
category: discovery
title: Estimating Pi with Buffon's Needle
source: Original
url: https://en.wikipedia.org/wiki/Buffon%27s_needle_problem
tags: probability, monte carlo, convergence
time: 25 min
--- statement ---
**Goal.** Estimate $\pi$ by simulating Buffon's needle and measure how fast the error shrinks with the number of throws.

**Background.** A needle of length $\ell$ is dropped at random on a floor ruled with parallel lines a distance $t \ge \ell$ apart. It crosses a line with probability $\frac{2\ell}{\pi t}$, so counting crossings gives an estimate of $\pi$.

**Milestones.**
1. Simulate $N$ throws with $\ell = t = 1$: the distance $x$ from the needle's center to the nearest line is uniform on $[0, 1/2]$, the acute angle $\theta$ with the lines is uniform on $[0, \pi/2]$, and the needle crosses when $x \le \frac{1}{2}\sin\theta$. Compute $\hat\pi = 2N / \text{(crossings)}$.
2. For $N = 10^2, 10^3, \dots, 10^7$, repeat the estimate 100 times and record the root-mean-square error.
3. Plot RMS error against $N$ on log-log axes and fit the slope.
4. Use the delta method to predict the standard deviation of $\hat\pi$ as $c/\sqrt{N}$ and compare $c$ with your measurements.

**Deliverable.** A script, the log-log plot, the fitted slope, and the predicted and measured constant $c$.

**Stretch goals.** Sampling $\theta$ uniformly on $[0, \pi/2]$ uses $\pi$ itself. Remove that circularity by sampling a random direction without $\pi$. Then look up Lazzarini's 1901 result ($\hat\pi = 355/113$ from 3,408 throws) and judge how plausible it is.
--- hint ---
The crossing indicator is a Bernoulli variable with $p = 2/\pi$. The estimate is $\hat\pi = 2/\hat p$, a smooth function of a sample mean.
--- hint ---
For a direction without $\pi$: draw points uniformly in the square $[-1, 1]^2$, keep those inside the unit disk, and normalize. Then $\sin\theta = \abs{y}/\sqrt{x^2+y^2}$.
--- solution ---
**Reference approach.** Vectorized NumPy: draw `x` and `theta` arrays, count `x <= 0.5 * np.sin(theta)`, and divide. For $N = 10^7$ draw in chunks of $10^6$ to limit memory.

**Expected results.** The log-log slope is $-1/2$. The delta method gives
$$
\operatorname{sd}(\hat\pi) \approx \abs{\frac{d}{dp}\frac{2}{p}} \sqrt{\frac{p(1-p)}{N}} = \frac{\pi^2}{2}\sqrt{\frac{\frac{2}{\pi}\left(1-\frac{2}{\pi}\right)}{N}} \approx \frac{2.37}{\sqrt{N}},
$$
so about $0.024$ at $N = 10^4$ and $0.0024$ at $N = 10^6$. The measured RMS errors should match these within a few percent. Each extra decimal digit of $\pi$ costs 100 times more throws.

**Lazzarini.** With $\ell/t = 5/6$, 3,408 throws and 1,808 crossings give $\hat\pi = \frac{2 \cdot (5/6) \cdot 3408}{1808} = \frac{355}{113}$, correct to 7 digits, although the standard deviation at that $N$ is about $0.05$. Achievable estimates near $\pi$ are spaced about $0.0017$ apart, and among $N \le 5000$ only multiples of 213 allow an error below $3 \times 10^{-7}$; $3408 = 16 \cdot 213$. Even for that $N$, exactly 1,808 crossings has probability about $1.4\%$. The likely explanation is that he stopped when the ratio hit $355/113$, or chose the numbers after the fact.

**Common pitfalls.** Sampling $x$ on $[0, 1]$ instead of $[0, 1/2]$ (the distance to the *nearest* line). Using the needle's endpoint instead of its center. Reporting a single run's error instead of an average over repetitions, which makes the slope noisy.
--- notes ---
- Wikipedia, [Buffon's needle problem](https://en.wikipedia.org/wiki/Buffon%27s_needle_problem), including Lazzarini's experiment.
- Wikipedia, [Delta method](https://en.wikipedia.org/wiki/Delta_method).
- L. Badger, *Lazzarini's lucky approximation of $\pi$*, Mathematics Magazine 67 (1994).
- Variation: Buffon's noodle. A bent needle of total length $\ell$ has the same expected number of crossings, $\frac{2\ell}{\pi t}$, by linearity of expectation.

=== PROBLEM ===
id: pl-collatz-stopping-times
type: project
difficulty: 1
category: discovery
title: Collatz Stopping Times and Their Growth
source: Original
url: https://en.wikipedia.org/wiki/Collatz_conjecture
tags: number theory, simulation, collatz, memoization
time: 25 min
--- statement ---
**Goal.** Compute the Collatz stopping time of every $n < 10^6$, find the record holders, and find how the typical stopping time grows with $n$.

**Background.** The Collatz map sends $n$ to $n/2$ if $n$ is even and to $3n+1$ if $n$ is odd. The total stopping time of $n$ is the number of steps to reach 1. Nobody has proved that every $n$ reaches 1, but every $n$ ever tested does.

**Milestones.**
1. Write a function for the total stopping time. Add a cache so that the computation for all $n < 10^6$ takes seconds.
2. Scatter-plot stopping time against $n$ for $n < 10^4$ with a logarithmic $x$-axis, and describe what you see.
3. List the record holders below $10^6$: the values of $n$ whose stopping time is larger than that of every smaller number.
4. For $N = 10^3, 10^4, 10^5, 10^6$, compute the mean stopping time over $N/2 \le n < N$. Plot it against $\ln N$ and fit a line.
5. Explain the slope with a heuristic: treat each odd step as followed by an even step and assume parities are independent fair coin flips.

**Deliverable.** The plot, the record table, the fitted slope, and the heuristic constant.

**Stretch goals.** Plot the largest value reached along the trajectory of each $n$ (for $n = 27$ it is 9232). Compare the distribution of stopping times for $n$ near $10^6$ with a normal distribution.
--- hint ---
Memoize with a dictionary: walk forward until you hit a number already in the cache, then fill in the cache backward along the path.
--- hint ---
Use the shortcut map $T(n) = (3n+1)/2$ for odd $n$. If each $T$-step multiplies $n$ by $3/2$ or $1/2$ with equal probability, the average change in $\ln n$ per step is $\frac{1}{2}\ln\frac{3}{4}$.
--- solution ---
**Reference approach.** A dictionary cache with backward fill handles all $n < 10^6$ in a few seconds in Python. Intermediate values exceed $10^6$, so cache them as well or keep a separate dictionary.

**Expected results.**
- $n = 27$ takes 111 steps and climbs to 9232.
- Record holders begin 2, 3, 6, 7, 9, 18, 25, 27, 54, 73, 97, ...; the largest below $10^4$ is 6171 (261 steps), below $10^5$ is 77031 (350 steps), and below $10^6$ is 837799 (524 steps).
- The scatter plot shows a band of points rising linearly in $\ln n$, with visible horizontal streaks (many nearby numbers merge into the same trajectory).
- Mean stopping time over $[N/2, N)$: about 67, 92, 115 and 139 for $N = 10^3, \dots, 10^6$. The slope against $\ln N$ is about $10.4$.

**Heuristic.** Under the coin-flip model the shortcut map needs about $\ln n / \left(\frac{1}{2}\ln\frac{4}{3}\right) = 6.95 \ln n$ steps. Half of them are odd steps, which count as two ordinary steps, so the ordinary count is $1.5 \times 6.95 \ln n = \frac{3}{\ln(4/3)} \ln n \approx 10.43 \ln n$, matching the measured slope.

**Common pitfalls.** Off-by-one in the definition (counting the starting number as a step, or defining the time of 1 as 1). Recursion without memoization overflows Python's stack or runs for minutes. Fitting the mean against $N$ rather than $\ln N$.
--- notes ---
- Wikipedia, [Collatz conjecture](https://en.wikipedia.org/wiki/Collatz_conjecture).
- OEIS [A006577](https://oeis.org/A006577) (number of steps) and [A006877](https://oeis.org/A006877) (record holders).
- Project Euler Problem 14 asks for the record holder below one million.
- J. C. Lagarias, *The $3x+1$ problem and its generalizations*, American Mathematical Monthly 92 (1985), explains the probabilistic heuristic.

=== PROBLEM ===
id: pl-ulam-spiral
type: project
difficulty: 1
category: discovery
title: Diagonal Lines in the Ulam Spiral
source: Original
url: https://en.wikipedia.org/wiki/Ulam_spiral
tags: primes, visualization, quadratic polynomials
time: 30 min
--- statement ---
**Goal.** Plot the primes on the Ulam spiral, observe the diagonal lines, and explain why they appear.

**Background.** Write $1, 2, 3, \dots$ in a square spiral starting from the center and mark the primes. Stanisław Ulam noticed in 1963 that the primes cluster on diagonal lines.

**Milestones.**
1. Write a function that returns the grid coordinates of $1, 2, \dots, N^2$ on a square spiral ($N = 201$). Check the first ten positions by hand.
2. Sieve the primes up to $N^2$ and draw them as dark pixels.
3. Show that the numbers along any diagonal ray from the center satisfy a quadratic $4k^2 + bk + c$, and list the four rays through the center.
4. Count the primes among the first 199 terms of each of those four rays and explain the differences.
5. Restart the spiral at 41 instead of 1. Check that the full diagonal through the center is prime for 40 consecutive values and identify the polynomial.

**Deliverable.** The spiral image, the four ray polynomials with their prime counts, and a paragraph explaining the lines.

**Stretch goals.** Compute the prime density of every diagonal line in the image (not only those through the center) and plot a histogram. Compare the best lines with the Hardy–Littlewood constant for the corresponding polynomial.
--- hint ---
Walk the spiral with steps of lengths 1, 1, 2, 2, 3, 3, ..., turning left after each run.
--- hint ---
Going one square further out along a diagonal adds 8 to the step length, so the second difference is 8. A quadratic whose values are always even, or always divisible by 3, cannot be prime-rich.
--- solution ---
**Reference approach.** Generate coordinates by walking runs of lengths 1, 1, 2, 2, 3, 3, ..., store primes in a boolean array from a sieve, and display with `plt.imshow`.

**Expected results.**
- With the spiral starting at 1, the four rays through the center are $4k^2 - 2k + 1$, $4k^2 + 1$, $4k^2 + 2k + 1$ and $(2k+1)^2$ (which ray is which depends on the orientation).
- Among the first 199 terms ($k = 1, \dots, 199$): $4k^2 + 1$ has 56 primes, $4k^2 - 2k + 1$ has 48, $4k^2 + 2k + 1$ has 43, and the odd squares have none.
- Starting at 41, the diagonal through the center reads 41, 43, 47, 53, 61, 71, ...; these are Euler's polynomial $n^2 + n + 41$ for $n = 0, 1, 2, \dots$, alternating between the two halves of the diagonal. All 40 values for $n = 0, \dots, 39$ are prime; $n = 40$ gives $41^2$.

**Explanation.** Every diagonal line is a quadratic in the step count. Whether a quadratic is prime-rich depends on how often it is divisible by small primes: $(2k+1)^2$ is never prime, quadratics that are always even have no primes, and quadratics like $n^2 + n + 41$ have no roots modulo 2, 3, 5, ..., 37, so they avoid all small factors. The density of primes on a quadratic is predicted by the Hardy–Littlewood Conjecture F, which assigns each polynomial a constant measuring this effect. The lines are the visible consequence of these constants varying from line to line.

**Common pitfalls.** An off-by-one in the run lengths produces a spiral that overlaps itself; check that all $N^2$ coordinates are distinct. Plotting with `imshow` flips the $y$-axis, which changes which ray is which but not the picture's structure.
--- notes ---
- Wikipedia, [Ulam spiral](https://en.wikipedia.org/wiki/Ulam_spiral) and [Prime-generating polynomial](https://en.wikipedia.org/wiki/Prime-generating_polynomial).
- MathWorld, [Prime-Generating Polynomial](https://mathworld.wolfram.com/Prime-GeneratingPolynomial.html).
- M. L. Stein, S. M. Ulam and M. B. Wells, *A visual display of some properties of the distribution of primes*, American Mathematical Monthly 71 (1964).

=== PROBLEM ===
id: pl-quotes-scraper
type: project
difficulty: 1
category: engineering
title: Scraping Quotes to Scrape
source: Original
url: https://quotes.toscrape.com/
tags: web scraping, beautifulsoup, requests, csv
time: 25 min
--- statement ---
**Goal.** Scrape every quote from [quotes.toscrape.com](https://quotes.toscrape.com/), a site built for scraping practice, and summarize the result.

**Background.** Most scraping jobs have the same shape: fetch a page, parse the HTML, extract fields, follow the "next" link, and store the records. This site is a safe place to practice it.

**Milestones.**
1. Fetch page 1 with `requests` and parse each quote's text, author and tags with Beautiful Soup.
2. Follow the "Next" link until there is none, without hard-coding the number of pages.
3. Save all quotes to a UTF-8 CSV file with columns `text`, `author`, `tags`.
4. Print the number of quotes, the number of distinct authors and tags, the five most-quoted authors and the ten most common tags.
5. Scrape politely: check `robots.txt`, send a descriptive User-Agent, and wait between requests.

**Deliverable.** The script, the CSV file and the printed summary.

**Stretch goals.** Follow each author's "(about)" link and add birth dates; find the earliest-born author. Scrape the infinite-scroll version at `/scroll` by finding the JSON endpoint it calls.
--- hint ---
Each quote is a `div.quote` containing `span.text`, `small.author` and several `a.tag` elements. The next-page link is `li.next a`.
--- hint ---
For the infinite-scroll page, open the browser's developer tools, look at the Network tab while scrolling, and request the JSON URL directly.
--- solution ---
**Reference approach.** A loop starting at `/page/1/` that parses with `BeautifulSoup(html, "html.parser")`, appends dictionaries to a list, reads the `href` of `li.next a`, and stops when it is missing. Write with `csv.DictWriter`, joining tags with a semicolon. Use `collections.Counter` for the summary.

**Expected results.** 10 pages, 100 quotes, 50 distinct authors and 137 distinct tags. Top authors: Albert Einstein (10), J.K. Rowling (9), Marilyn Monroe (7), Dr. Seuss (6), Mark Twain (6). Top tags: love (14), inspirational (13), life (13), humor (12), books (11), reading (7). Three quotes have no tags. `robots.txt` returns 404, so there are no restrictions.

**Stretch.** The `/scroll` page loads `/api/quotes?page=1`, `?page=2`, ..., which return JSON with a `has_next` field; this is simpler and more robust than parsing HTML.

**Common pitfalls.** Hard-coding 10 pages. Writing the CSV without `encoding="utf-8"` on Windows, which breaks the curly quotation marks and accented names. Building absolute URLs by string concatenation instead of `urllib.parse.urljoin`. Treating a 404 on `robots.txt` as an error.
--- notes ---
- [Quotes to Scrape](https://quotes.toscrape.com/) and its sister site [Books to Scrape](https://books.toscrape.com/).
- [Beautiful Soup documentation](https://www.crummy.com/software/BeautifulSoup/bs4/doc/) and [Requests documentation](https://requests.readthedocs.io/en/latest/).
- On real sites, read the terms of service and `robots.txt` before scraping, and prefer an official API when one exists.

=== PROBLEM ===
id: pl-dice-roller-cli
type: project
difficulty: 1
category: engineering
title: A Dice-Notation Roller for the Command Line
source: Original
url: https://en.wikipedia.org/wiki/Dice_notation
tags: cli, parsing, regex, probability
time: 30 min
--- statement ---
**Goal.** Write a command-line tool that rolls dice written in standard notation, such as `roll 3d6+2`, and can print the exact distribution of the total.

**Background.** In dice notation, `NdM` means rolling $N$ dice with $M$ faces and adding them; terms can be combined with `+` and `-`, as in `2d8+1d4-1`.

**Milestones.**
1. Parse expressions made of terms `NdM` and integer constants joined by `+` or `-`. Reject malformed input (`3d`, `d0`, `2d6++1`) with a clear error message and a non-zero exit code.
2. Roll the dice and print each die and the total. Add a `--seed` option for reproducible rolls.
3. Add a `--stats` option that computes the exact distribution of the total by convolving the single-die distributions, then prints the mean, the standard deviation and a text histogram.
4. Write tests: for `3d6` the distribution has mean $10.5$, variance $8.75$, and modes 10 and 11 with probability $27/216$ each.

**Deliverable.** The script with `argparse` help text, and passing tests.

**Stretch goals.** Support "keep highest" notation such as `4d6kh3` (roll four dice and keep the three highest), with exact statistics by enumeration.
--- hint ---
One regular expression can split the expression into signed terms: `([+-]?)(\d*)d(\d+)|([+-]?)(\d+)`. Check that the matches cover the whole string, or malformed input slips through.
--- hint ---
Represent a distribution as a dictionary from total to probability, or as a NumPy array indexed by total; `np.convolve` adds independent dice.
--- solution ---
**Reference approach.** Strip spaces, match the expression with `re.fullmatch` against a pattern for the whole expression, then iterate over terms with `re.finditer`. Use `random.Random(seed)` so tests are reproducible. For `--stats`, start from the distribution of a constant and convolve once per die; use `fractions.Fraction` if you want exact probabilities.

**Expected results.**
- `3d6`: totals 3 to 18 with counts 1, 3, 6, 10, 15, 21, 25, 27, 27, 25, 21, 15, 10, 6, 3, 1 out of 216; mean $10.5$, variance $3 \cdot \frac{35}{12} = 8.75$, standard deviation about $2.96$.
- `4d6kh3`: mean $\frac{15869}{1296} \approx 12.24$, mode 13 with probability $\frac{172}{1296} \approx 13.3\%$.

**Common pitfalls.** Accepting `d6` (often meaning `1d6`) but not documenting it. Allowing a zero-faced or zero-count die. Using `re.findall` alone, which silently ignores characters that match no term. Seeding the global `random` module in the library code, which makes tests depend on each other.
--- notes ---
- Wikipedia, [Dice notation](https://en.wikipedia.org/wiki/Dice_notation).
- Python [argparse documentation](https://docs.python.org/3/library/argparse.html).
- The distribution of $N$ dice approaches a normal distribution quickly; comparing `10d6` with a normal curve is a good illustration of the central limit theorem.

=== PROBLEM ===
id: pl-anscombe-quartet
type: project
difficulty: 1
category: data-science
title: Same Statistics, Different Data: Anscombe's Quartet
source: Original
url: https://en.wikipedia.org/wiki/Anscombe%27s_quartet
tags: regression, visualization, summary statistics
time: 20 min
--- statement ---
**Goal.** Show that four small datasets with nearly identical summary statistics and regression lines look completely different when plotted.

**Background.** Francis Anscombe built the quartet in 1973 to argue that one should always plot data before fitting a model. Seaborn ships it as a sample dataset.

**Milestones.**
1. Load the data with `seaborn.load_dataset("anscombe")`.
2. For each of the four datasets compute the mean and sample variance of $x$ and $y$, the correlation, the least-squares line and $R^2$. Put them in one table.
3. Draw a $2 \times 2$ grid of scatter plots with the fitted line on each.
4. For each dataset, write one sentence saying what the regression line misses and what model would be appropriate.

**Deliverable.** The table, the figure and four sentences.

**Stretch goals.** Repeat with the Datasaurus Dozen, thirteen datasets with the same summary statistics as a scatter plot of a dinosaur.
--- hint ---
`np.polyfit(x, y, 1)` returns the slope first, then the intercept. Use `ddof=1` for sample variances.
--- solution ---
**Reference approach.** Group by the `dataset` column, compute the statistics with NumPy, and plot with `sns.lmplot(data=df, x="x", y="y", col="dataset", col_wrap=2, ci=None)` or a manual Matplotlib grid.

**Expected results.** All four datasets have mean $x = 9$, variance $x = 11$, mean $y \approx 7.50$, variance $y \approx 4.12$ to $4.13$, correlation $r \approx 0.816$, regression line $y \approx 3.00 + 0.500x$ and $R^2 \approx 0.67$.

- **I:** a noisy linear relation; the line is appropriate.
- **II:** a smooth concave curve with no noise; a quadratic fits exactly and the linear fit is wrong.
- **III:** ten points on an exact line, $y \approx 4.01 + 0.345x$, plus one outlier at $(13, 12.74)$ that tilts the fit; use a robust fit or investigate the outlier.
- **IV:** ten points with $x = 8$ and one point at $(19, 12.5)$; that single point determines the slope, so the data say nothing about a linear trend.

**Common pitfalls.** Using population variance ($ddof = 0$), which gives 10 instead of 11 for $x$. Reading the identical $R^2$ values as evidence that the four models are equally good.
--- notes ---
- F. J. Anscombe, *Graphs in statistical analysis*, The American Statistician 27 (1973).
- Wikipedia, [Anscombe's quartet](https://en.wikipedia.org/wiki/Anscombe%27s_quartet).
- J. Matejka and G. Fitzmaurice, [Same Stats, Different Graphs](https://www.research.autodesk.com/publications/same-stats-different-graphs/) (CHI 2017), the Datasaurus Dozen; the data are also in the R package [datasauRus](https://cran.r-project.org/package=datasauRus).
- [seaborn.load_dataset](https://seaborn.pydata.org/generated/seaborn.load_dataset.html).

=== PROBLEM ===
id: pl-iris-two-rules
type: project
difficulty: 1
category: data-science
title: Classifying Iris Flowers with Two Hand-Made Rules
source: Original
url: https://archive.ics.uci.edu/dataset/53/iris
tags: exploratory data analysis, classification, iris, decision tree
time: 25 min
--- statement ---
**Goal.** Explore the Iris dataset visually and build a classifier from two threshold rules that you choose by looking at the plots.

**Background.** Iris has 150 flowers from three species (setosa, versicolor, virginica) with four measurements each: sepal length and width, petal length and width.

**Milestones.**
1. Load the data with `sklearn.datasets.load_iris` and draw a pair plot colored by species.
2. Find a feature and threshold that separate setosa from the other two species perfectly. Report the gap.
3. Among versicolor and virginica, find the single feature and threshold with the highest accuracy.
4. Combine the two rules into a classifier and report its accuracy and confusion matrix on all 150 flowers.
5. Fit `DecisionTreeClassifier(max_depth=2)` and compare its rules and accuracy with yours. Estimate the tree's accuracy with 10-fold cross-validation.

**Deliverable.** The pair plot, your two rules, the confusion matrix, and a comparison with the depth-2 tree.

**Stretch goals.** Plot the decision regions of your classifier in the petal length–petal width plane.
--- hint ---
In the pair plot, look at the petal measurements; one species stands apart.
--- hint ---
For the second rule, try every observed value of each feature as a threshold and keep the best.
--- solution ---
**Reference approach.** `sns.pairplot(df, hue="species")`, then brute-force thresholds with NumPy.

**Expected results.**
- Setosa has petal length at most 1.9 cm; the other species have at least 3.0 cm. Any threshold in between, such as 2.5 cm, separates them perfectly (petal width at 0.8 cm also works).
- For versicolor against virginica, petal width $\ge 1.8$ cm is the best single rule, with 94% accuracy on those 100 flowers; petal length $\ge 4.9$ cm gives 93%.
- The combined classifier (petal length $< 2.5$: setosa; otherwise petal width $< 1.75$: versicolor; otherwise virginica) gets 144 of 150 right, 96%.
- The depth-2 tree finds petal width $\le 0.80$ and petal width $\le 1.75$, also 96% on the training data. Its 10-fold cross-validated accuracy is about 95%.

**Common pitfalls.** Reporting training accuracy as if it were test accuracy; the difference here is small but the habit matters. Choosing thresholds on all data and then cross-validating only the final model leaks information.
--- notes ---
- [Iris dataset at the UCI repository](https://archive.ics.uci.edu/dataset/53/iris). The UCI copy has two known transcription errors that scikit-learn's copy fixes.
- [sklearn.datasets.load_iris](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_iris.html), [DecisionTreeClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html), [seaborn.pairplot](https://seaborn.pydata.org/generated/seaborn.pairplot.html).
- R. A. Fisher, *The use of multiple measurements in taxonomic problems*, Annals of Eugenics 7 (1936).

=== PROBLEM ===
id: pl-knn-iris-from-scratch
type: project
difficulty: 1
category: from-scratch
title: k-Nearest Neighbors from Scratch on Iris
source: Original
url: https://en.wikipedia.org/wiki/K-nearest_neighbors_algorithm
tags: knn, classification, cross-validation, numpy
time: 25 min
--- statement ---
**Goal.** Implement a $k$-nearest-neighbor classifier in NumPy and study how leave-one-out accuracy on Iris depends on $k$ and on feature scaling.

**Background.** $k$-NN predicts the majority label among the $k$ training points closest to the query. It has no training step, so leave-one-out cross-validation is cheap: compute all pairwise distances once.

**Milestones.**
1. Compute the $150 \times 150$ matrix of Euclidean distances with NumPy broadcasting (no Python loops over pairs).
2. Implement leave-one-out prediction for any $k$: exclude the point itself, take the $k$ nearest, and vote.
3. Plot leave-one-out accuracy for $k = 1, \dots, 60$.
4. Repeat with standardized features (zero mean, unit variance) and compare.
5. Check a few values of $k$ against `sklearn.neighbors.KNeighborsClassifier` with `LeaveOneOut`.

**Deliverable.** The implementation (under 30 lines), the accuracy plot with both curves, and a short explanation of the trends.

**Stretch goals.** Add distance-weighted voting and compare.
--- hint ---
Use $\norm{a - b}^2 = \norm{a}^2 + \norm{b}^2 - 2a^\top b$, or `X[:, None, :] - X[None, :, :]`. Set the diagonal to infinity to exclude each point from its own neighbors.
--- hint ---
Ties in the vote matter for even $k$. Decide on a rule (for example, the label of the nearest neighbor among the tied classes) and use the same rule when comparing with scikit-learn.
--- solution ---
**Reference approach.** `D = cdist(X, X)` or broadcasting, `np.fill_diagonal(D, np.inf)`, `order = np.argsort(D, axis=1)`, then `np.bincount(y[order[i, :k]], minlength=3).argmax()` for each $i$.

**Expected results (raw features).** Leave-one-out accuracy is 96% at $k = 1$ and $k = 3$, about 96.7% for $k = 5$ to $9$, about 97.3% at $k = 11$ to $15$, and around 98% near $k = 21$. It falls for large $k$: about 94.7% at $k = 31$ and 92% at $k = 51$, because neighborhoods start to include the other species. scikit-learn gives the same numbers for odd $k$.

**Standardized features.** Accuracy drops slightly (about 94.7% at $k = 1$ and $k = 5$). The petal measurements carry most of the signal and have the largest spread; standardizing shrinks them and gives the noisier sepal width as much weight. Standardization is usually the right default, but it is not automatically better.

**Common pitfalls.** Forgetting to exclude the query point, which gives 100% accuracy at $k = 1$. Standardizing with statistics computed on all data inside a cross-validation loop (a small leak; negligible here but wrong in general). Overreading differences of one or two flowers (0.7% each).
--- notes ---
- Wikipedia, [k-nearest neighbors algorithm](https://en.wikipedia.org/wiki/K-nearest_neighbors_algorithm).
- [KNeighborsClassifier](https://scikit-learn.org/stable/modules/generated/sklearn.neighbors.KNeighborsClassifier.html).
- T. Cover and P. Hart, *Nearest neighbor pattern classification*, IEEE Transactions on Information Theory 13 (1967): the asymptotic 1-NN error is at most twice the Bayes error.

=== PROBLEM ===
id: pl-least-squares-old-faithful
type: project
difficulty: 1
category: from-scratch
title: Fitting a Least-Squares Line to Old Faithful
source: Original
url: https://stat.ethz.ch/R-manual/R-devel/library/datasets/html/faithful.html
tags: linear regression, least squares, residuals
time: 20 min
--- statement ---
**Goal.** Fit a straight line by least squares using only the closed-form formulas, check it against library routines, and look at the residuals.

**Background.** The Old Faithful geyser dataset records 272 eruptions: the eruption duration and the waiting time until the next eruption, both in minutes. Seaborn ships it as `geyser`.

**Milestones.**
1. Load the data with `seaborn.load_dataset("geyser")` (columns `duration` and `waiting`).
2. Compute the slope $\hat\beta_1 = S_{xy}/S_{xx}$ and intercept $\hat\beta_0 = \bar y - \hat\beta_1 \bar x$ for predicting waiting time from duration, using only sums.
3. Compute $R^2$ and the residual standard error $\sqrt{\text{RSS}/(n-2)}$.
4. Check your numbers against `np.polyfit` and `np.linalg.lstsq`.
5. Plot the data with the line, and the residuals against duration. Describe what the residual plot shows.

**Deliverable.** A short script, the two plots, and the fitted equation with $R^2$.

**Stretch goals.** Fit the line separately to short and long eruptions (split at 3 minutes) and compare the slopes with the overall slope.
--- hint ---
$S_{xy} = \sum (x_i - \bar x)(y_i - \bar y)$ and $S_{xx} = \sum (x_i - \bar x)^2$.
--- solution ---
**Reference approach.** About ten lines of NumPy. For `lstsq`, build the design matrix `np.column_stack([np.ones(n), x])`.

**Expected results.** $\text{waiting} \approx 33.47 + 10.73 \times \text{duration}$, $R^2 \approx 0.811$, residual standard error about $5.9$ minutes. All three methods agree to many digits.

**Residuals.** The data form two clusters (short eruptions near 2 minutes, long ones near 4.5 minutes). The line mostly connects the two cluster centers; within each cluster the relation is weaker. The residuals show no strong curvature, so the linear fit is a fair summary, but the overall $R^2$ is driven by the gap between clusters.

**Common pitfalls.** Swapping $x$ and $y$: regressing duration on waiting gives a different line (the two regression lines coincide only when $\abs{r} = 1$). Using `np.polyfit` output in the wrong order (slope first).
--- notes ---
- R documentation for [faithful](https://stat.ethz.ch/R-manual/R-devel/library/datasets/html/faithful.html); the seaborn copy is [geyser.csv](https://github.com/mwaskom/seaborn-data/blob/master/geyser.csv).
- [numpy.linalg.lstsq](https://numpy.org/doc/stable/reference/generated/numpy.linalg.lstsq.html).
- A. Azzalini and A. W. Bowman, *A look at some data on the Old Faithful geyser*, Applied Statistics 39 (1990).

=== PROBLEM ===
id: pl-weather-markov-chain
type: project
difficulty: 1
category: model-families
title: The Long-Run Weather of a Markov Chain
source: Original
url: https://en.wikipedia.org/wiki/Markov_chain
tags: markov chains, stationary distribution, eigenvectors, simulation
time: 20 min
answer: $\frac{21}{46}$
accept: 21/46 | 0.4565 | 0.457 | 0.45652
--- statement ---
**Goal.** Find the long-run fraction of sunny days in a three-state weather model in three ways and see how fast the chain forgets its starting state.

**Background.** Tomorrow's weather depends only on today's. With states Sunny, Cloudy and Rainy (in that order), the transition matrix is
$$
P = \begin{pmatrix} 0.7 & 0.2 & 0.1 \\ 0.3 & 0.4 & 0.3 \\ 0.2 & 0.3 & 0.5 \end{pmatrix},
$$
where row $i$ gives the probabilities of tomorrow's states given today's state $i$.

**Milestones.**
1. Simulate 100,000 days starting from Rainy and report the fraction of days in each state.
2. Compute $P^n$ for $n = 1, 2, 5, 10, 20$ and watch the rows converge.
3. Find the stationary distribution $\pi$ exactly by solving $\pi P = \pi$, $\sum_i \pi_i = 1$ (with fractions or SymPy).
4. Compute the eigenvalues of $P$. Plot $\max_i \abs{(P^n)_{i,\text{Sunny}} - \pi_\text{Sunny}}$ against $n$ on a log scale and relate the slope to the second-largest eigenvalue.

**Deliverable.** The simulated, matrix-power and exact answers, and the convergence plot with its explanation. Report the long-run fraction of sunny days as an exact fraction.

**Stretch goals.** Compute the expected number of days from a rainy day until the next sunny day by solving a linear system, and check it by simulation.
--- hint ---
The stationary distribution is a left eigenvector of $P$ with eigenvalue 1: an eigenvector of $P^\top$.
--- hint ---
The error after $n$ steps is dominated by $\abs{\lambda_2}^n$, where $\lambda_2$ is the eigenvalue of second-largest modulus.
--- solution ---
**Reference approach.** Simulation with `rng.choice(3, p=P[state])` in a loop (or precomputed uniforms and cumulative rows), `np.linalg.matrix_power` for the powers, and `sympy.Matrix` or `fractions.Fraction` with a hand-solved system for the exact answer.

**Expected results.** The stationary distribution is
$$
\pi = \left(\tfrac{21}{46}, \tfrac{13}{46}, \tfrac{12}{46}\right) \approx (0.4565, 0.2826, 0.2609).
$$
The simulation lands within about $0.005$ of these values. The rows of $P^{10}$ agree with $\pi$ to about three decimal places. The eigenvalues are $1$ and $\frac{3 \pm \sqrt{3}}{10} \approx 0.473, 0.127$, so the error shrinks by a factor of about $0.473$ per day; the log-scale plot is a line with slope $\ln 0.473 \approx -0.75$.

**Stretch.** With $h_s$ the expected days to reach Sunny from state $s$: $h_C = 1 + 0.4 h_C + 0.3 h_R$ and $h_R = 1 + 0.3 h_C + 0.5 h_R$, giving $h_C = \frac{80}{21} \approx 3.81$ and $h_R = \frac{90}{21} = \frac{30}{7} \approx 4.29$ days.

**Common pitfalls.** Taking a right eigenvector of $P$ (which is the all-ones vector) instead of a left one. Forgetting to normalize the eigenvector to sum to 1, or taking the real part too late when NumPy returns complex numbers.

The answer is $\frac{21}{46}$.
--- notes ---
- Wikipedia, [Markov chain](https://en.wikipedia.org/wiki/Markov_chain) and [Stationary distribution](https://en.wikipedia.org/wiki/Stationary_distribution).
- [numpy.linalg.eig](https://numpy.org/doc/stable/reference/generated/numpy.linalg.eig.html).
- D. A. Levin and Y. Peres, *Markov Chains and Mixing Times* (2nd ed., 2017), Chapter 12, relates mixing to the spectral gap.

=== PROBLEM ===
id: pl-horse-kicks-poisson
type: project
difficulty: 1
category: model-families
title: Prussian Horse Kicks and the Poisson Distribution
source: Original
url: https://vincentarelbundock.github.io/Rdatasets/doc/vcd/VonBort.html
tags: poisson distribution, goodness of fit, count data
time: 25 min
--- statement ---
**Goal.** Fit a Poisson distribution to Bortkiewicz's famous data on soldiers killed by horse kicks and test whether it fits.

**Background.** In 1898 Ladislaus Bortkiewicz recorded deaths from horse kicks in Prussian army corps over 20 years (1875–1894). For the 10 corps usually analyzed, the 200 corps-years had the following numbers of deaths:

| deaths per corps-year | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| number of corps-years | 109 | 65 | 22 | 3 | 1 |

**Milestones.**
1. Estimate the Poisson rate $\lambda$ by maximum likelihood.
2. Compute the expected number of corps-years with $0, 1, 2, 3, \ge 4$ deaths and put them next to the observed counts.
3. Run a chi-square goodness-of-fit test. Merge sparse cells so every expected count is at least about 5, and use the right degrees of freedom.
4. Compute the sample variance and the dispersion index (variance divided by mean) and say what it suggests.

**Deliverable.** A table of observed and expected counts, the test statistic with its p-value, and a two-sentence conclusion.

**Stretch goals.** The full data (all 14 corps) are available as `VonBort` in the R package vcd. Fit a Poisson regression of deaths on corps and test whether the corps have different rates.
--- hint ---
The Poisson MLE is the sample mean. Estimating $\lambda$ from the data costs one degree of freedom.
--- hint ---
After merging the cells with 3 or more deaths you have 4 cells, so the test has $4 - 1 - 1 = 2$ degrees of freedom.
--- solution ---
**Reference approach.** Compute $\hat\lambda$ from the table, use `scipy.stats.poisson.pmf` for expected counts, and compute the chi-square statistic directly (or call `scipy.stats.chisquare` with `ddof=1`).

**Expected results.** $\hat\lambda = 122/200 = 0.61$. Expected counts are about $108.7, 66.3, 20.2, 4.1, 0.6$ for $0, 1, 2, 3, 4$ deaths. Merging 3 and 4 gives observed 4 against expected $4.8$; the chi-square statistic is about $0.32$ on 2 degrees of freedom, $p \approx 0.85$. The sample variance is about $0.61$ (dispersion index about $1.00$). The Poisson model fits remarkably well: rare, independent events in many units produce Poisson counts.

**Stretch.** `VonBort` has 280 corps-years and 196 deaths (mean $0.70$). A Poisson GLM with a corps factor reduces the deviance by about 26 on 13 degrees of freedom, $p \approx 0.016$: the full data show real differences between corps (corps XI and XIV had 25 and 24 deaths, corps VIII had 7). This is partly why the 10-corps subset is the one usually quoted.

**Common pitfalls.** Using 3 degrees of freedom (forgetting the estimated parameter). Keeping cells with expected counts below 1, which makes the chi-square approximation unreliable. Treating a high p-value as proof that the model is right rather than as a lack of evidence against it.
--- notes ---
- L. von Bortkiewicz, *Das Gesetz der kleinen Zahlen* (1898).
- Data: [HorseKicks.csv](https://vincentarelbundock.github.io/Rdatasets/csv/vcd/HorseKicks.csv) (the table above) and [VonBort.csv](https://vincentarelbundock.github.io/Rdatasets/csv/vcd/VonBort.csv) (all corps and years), from the Rdatasets collection; documentation at [VonBort](https://vincentarelbundock.github.io/Rdatasets/doc/vcd/VonBort.html).
- [scipy.stats.chisquare](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.chisquare.html).
