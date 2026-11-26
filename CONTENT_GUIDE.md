# Content guide

The site draws random problems from Markdown files in `content/`. This guide defines the file format, the difficulty scale and the quality bar. Every problem must follow it.

## Who the problems are for

The target solver is strong: top-500 Putnam, a Jane Street quant intern, with MIT coursework in algorithms (6.1220), theory of computation (18.404), linear algebra (18.06), probability (18.600), statistics (18.650), NLP (6.4610) and deep learning (6.7960). Difficulty labels and time estimates are calibrated to this person.

## Types and categories

Every problem has one `type` and one `category` allowed for that type.

| type | category | what it is |
|---|---|---|
| math | `arithmetic` | Mental math and quick calculation. |
| math | `brainteaser` | Logic puzzles, quant-interview puzzles, probability puzzles, Jane Street puzzles. |
| math | `competition` | MATHCOUNTS, AMC 8/10/12, AIME, HMMT, PUMaC, ARML, BMT, CHMMC, USA(J)MO, IMO and its shortlist, Putnam, Miklós Schweitzer, other national olympiads. |
| math | `computational` | Project Euler–style problems: math that needs a program to finish (number theory, counting, search, dynamic programming). |
| math | `formal` | Proofs written in Lean 4, with or without AI help. |
| math | `course` | Review problems from university math courses (18.06, 18.600, 18.650 and similar) and the mathematics of model families (Poisson processes, GLMs, Markov chains, population genetics). |
| cs | `exercise` | Short coding drills: write a function, trace code, bit tricks. |
| cs | `competitive` | LeetCode, Codeforces, USACO, AtCoder, CSES, ICPC, IOI. |
| cs | `course` | Review problems from CS and ML courses: algorithms (6.1210, 6.1220), theory of computation (18.404), NLP (6.4610), deep learning (6.7960), machine learning. |
| project | `from-scratch` | Build X by hand: neural networks, autograd, gradient-boosted trees, transformers, LLM post-training or RL pipelines. |
| project | `data-science` | Kaggle-style tasks and reviews of regression and other statistical methods on real data. |
| project | `model-families` | Hands-on work with a model family: genetic algorithms, Poisson and other GLMs, HMMs, Gaussian processes, diffusion, state-space models. |
| project | `discovery` | Small experiments that lead to a discovery: simulate, plot, conjecture, then explain. |
| project | `engineering` | Tools and systems: web scrapers, search engines, interpreters, simulators, small apps built with or without AI help. |
| project | `formal` | Formal-methods projects: AI-assisted theorem proving pipelines, formalizing a theorem in Lean, verified programs. |

## Difficulty scale

| level | meaning |
|---|---|
| 1 | Arithmetic, trivial brainteasers and coding exercises. |
| 2 | Same as 1 but a bit more difficult. |
| 3 | AMC-level math, LeetCode easy, simple projects that lead to small discoveries. |
| 4 | Same as 3 but a bit more difficult. |
| 5 | AIME-level math, LeetCode easy–medium, simple ML / CS / AI-assisted coding / math projects or technical challenges. |
| 6 | Same as 5 but a bit more difficult. |
| 7 | USA(J)MO / Putnam level, LeetCode medium–hard: about 1 hour for a strong solver. |
| 8 | Same as 7 but more difficult. |
| 9 | Very difficult math problems taking multiple hours; implementing complex ideas from CS or AI/ML. |
| 10 | Same as 9 but more difficult. |

Calibration by type (these are guides, use judgment):

| level | math | cs | project | time (math, cs) | time (project) |
|---|---|---|---|---|---|
| 1 | Mental arithmetic, trivial puzzles, MATHCOUNTS school round | FizzBuzz-type drills, CF 800 | Toy script or plot | 1–3 min | 15–30 min |
| 2 | AMC 8 #1–15, MATHCOUNTS chapter | Easy LeetCode, CF 800–900, USACO Bronze (easy) | Small script with one idea | 2–5 min | 30–60 min |
| 3 | AMC 8 #16–25, AMC 10 #1–15, AMC 12 #1–10 | LeetCode easy, CF 1000–1100, USACO Bronze | Simple experiment with a small discovery | 5–10 min | 1–2 hr |
| 4 | AMC 10 #16–22, AMC 12 #11–18 | LeetCode easy–medium, CF 1200–1300, USACO Bronze (hard) | Experiment or tool with a few parts | 10–15 min | 2–3 hr |
| 5 | AMC 10/12 #23–25, AIME #1–5, HMMT February (easy) | LeetCode medium, CF 1400–1500, USACO Silver | Simple ML / CS / math project | 15–30 min | 3–5 hr |
| 6 | AIME #6–10, HMMT February (middle) | LeetCode medium, CF 1600–1800, USACO Silver (hard) / Gold (easy) | Solid weekend-afternoon project | 30–45 min | 5–8 hr |
| 7 | AIME #11–15, USAJMO/USAMO P1/P4, IMO P1/P4, Putnam A1/B1/A2/B2 | LeetCode hard, CF 1900–2100, USACO Gold | Build a real component (e.g. MLP + autograd from scratch) | ~1 hr | ~1 day |
| 8 | USAMO P2/P5, IMO P2/P5, Putnam A3/B3/A4/B4 | Tough LeetCode hard, CF 2200–2400, USACO Platinum | Multi-part system (e.g. GPT from scratch, GBT from scratch) | 1–2 hr | 2–4 days |
| 9 | USAMO P3/P6, IMO P3/P6, Putnam A5/B5/A6/B6 | CF 2500–2800, IOI, ICPC World Finals | Complex CS / AI idea end to end (e.g. RL post-training pipeline) | 2–5 hr | ~1 week |
| 10 | Hardest IMO P3/P6 and Putnam A6/B6, Miklós Schweitzer | CF 2900+, hardest IOI problems | Reproduce a research result, large multi-component system | 5+ hr | 2+ weeks |

## File format

Each file holds any number of problems. Text before the first `=== PROBLEM ===` line is a file header and is ignored.

A problem is a `=== PROBLEM ===` line, then `key: value` metadata lines, then sections. A section starts with a line `--- name ---` and runs until the next section or problem marker.

```
=== PROBLEM ===
id: aime-2019-i-p5
type: math
difficulty: 5
category: competition
title: A Random Walk to the Axes
source: AIME I 2019, Problem 5
url: https://artofproblemsolving.com/wiki/index.php/2019_AIME_I_Problems/Problem_5
tags: probability, recursion
time: 20 min
answer: $252$
accept: 252
--- statement ---
A moving particle starts at the point $(4,4)$ and moves until it hits one of the coordinate axes for the first time. When the particle is at the point $(a,b)$, it moves at random to one of the points $(a-1,b)$, $(a,b-1)$, or $(a-1,b-1)$, each with probability $\tfrac{1}{3}$, independently of its previous moves. The probability that it will hit the coordinate axes at $(0,0)$ is $\tfrac{m}{3^n}$, where $m$ and $n$ are positive integers such that $m$ is not divisible by $3$. Find $m + n$.
--- hint ---
Let $P(a,b)$ be the probability of reaching $(0,0)$ from $(a,b)$. Write a recurrence.
--- hint ---
Fill in a table of $P(a,b)$ for $0 \le a, b \le 4$, starting from the axes.
--- solution ---
$P(a,b) = \tfrac{1}{3}\big(P(a-1,b) + P(a,b-1) + P(a-1,b-1)\big)$ with $P(0,0) = 1$ and $P(a,0) = P(0,b) = 0$ for $a, b > 0$. Filling the table gives $P(4,4) = \tfrac{245}{2187} = \tfrac{245}{3^7}$, so $m + n = 245 + 7 = 252$.
```

### Metadata

| key | required | notes |
|---|---|---|
| `id` | yes | Unique across all files. Lowercase letters, digits, single hyphens. See id patterns below. |
| `type` | yes | `math`, `cs` or `project`. |
| `difficulty` | yes | Integer 1–10. |
| `category` | yes | One of the categories for the type (table above). |
| `title` | yes | Short and descriptive, at most about 60 characters. Not "Problem 5". Inline Markdown and math allowed. |
| `source` | no | Where it comes from: `AIME I 2019, Problem 5`, `LeetCode 42`, `Codeforces 1352C`, `MIT 18.404 style · Sipser Exercise 1.6`, `Original`. |
| `url` | no | Link to the original problem or an authoritative page (AoPS wiki, judge page, paper). One URL. |
| `tags` | no | Comma-separated, lowercase: `number theory, invariants`. |
| `time` | no | Estimated time for the target solver: `20 min`, `1 hr`, `2–4 days`. |
| `answer` | no | Short final answer as inline Markdown: `$252$`, `$\frac{3}{8}$`, `(C) $12$`, `$n = 2^k$ for $k \ge 0$`. Omit for proofs and open-ended projects. |
| `accept` | no | Inputs the answer checker accepts, separated by a vertical bar (see below). Numbers are compared numerically (fractions and decimals work). Give `accept` whenever the answer is a number or a short exact string. |

In files, `accept` alternatives are separated by a plain vertical bar: `accept: 3/8 | 0.375` or `accept: C | 12`.

How the answer checker compares (src/lib/answer.ts):

- Case, spaces, `$` signs and LaTeX spacing are ignored; `(C)` equals `C`.
- Numbers and simple expressions are evaluated and compared numerically: `3/8`, `0.375`, `\frac{3}{8}`, `2sqrt(3)`, `\sqrt{12}`, `pi/4`, `3.2e10`. The letter `e` is not Euler's number (it would clash with choice E).
- A typed decimal with at least two places matches a non-integer answer it rounds correctly (`2.236` for √5). Integer answers must be exact.
- An `accept` value in scientific notation is treated as approximate: anything that rounds to it matches (`3.2e10` accepts `3.22e10`).
- Tuples are compared element by element: `(3/35, 6/35)` accepts `(6/70, 12/70)`.
- Anything else is compared as an exact normalized string, so list the common spellings.
- The validator checks that a plain-number `answer` is matched by its own `accept` list.

### Sections

| section | required | notes |
|---|---|---|
| `--- statement ---` | exactly one | The problem. |
| `--- hint ---` | 0 or more (aim for 2–3) | Progressive: the first nudges, the last nearly gives the key idea. Never reveal the final answer. |
| `--- solution ---` | 0 or 1 (strongly encouraged) | Complete but concise. For proofs, a rigorous proof sketch with every key step. For computations, end with the final answer. A proof problem that ends in a single number may also have `answer` and `accept`. |
| `--- notes ---` | 0 or 1 | Extra material: references, further reading, variations, stretch goals. |

### Math, code and other formatting

- Inline math `$...$`, display math `$$...$$` on its own lines. Do not use `\(`, `\)`, `\[`, `\]`.
- A literal dollar sign (money) is `\$` outside math: `costs \$5`. Inside math, `$\$5$` also works.
- Math is rendered with KaTeX. Use `\begin{aligned}`, `\begin{cases}`, `\begin{pmatrix}`, `\begin{array}`. Not supported: `align` / `align*` outside `$$` (use `aligned` inside `$$`), `\newcommand` per problem, `\label`, `\ref`, TikZ, `\usepackage`.
- Macros available everywhere: `\R \N \Z \Q \C \E \Var \Cov \argmax \argmin`, and `\floor{x} \ceil{x} \abs{x} \norm{x}`.
- Code goes in fenced blocks with a language tag (` ```python `, ` ```cpp `, ` ```lean `). Never indented code blocks.
- GFM tables and lists are fine. Indent nested list items by three spaces under a numbered item. No images: choose problems whose statement fully determines any figure, or describe the figure precisely in words.
- Never put a line that is exactly `=== PROBLEM ===` or `--- statement ---` (or another section name) inside a problem's text.

### Id patterns

| source | pattern | example |
|---|---|---|
| AMC | `amc8-YEAR-pN`, `amc10a-YEAR-pN`, `amc12b-YEAR-pN` | `amc10a-2021-p12` |
| AIME | `aime-YEAR-i-pN` / `aime-YEAR-ii-pN` (`aime-YEAR-pN` before 2000) | `aime-2019-i-p5` |
| Olympiads | `usamo-YEAR-pN`, `usajmo-YEAR-pN`, `imo-YEAR-pN`, `isl-YEAR-a3` | `usamo-2015-p2` |
| Putnam | `putnam-YEAR-a1` … `putnam-YEAR-b6` | `putnam-2014-b4` |
| HMMT and others | `hmmt-feb-YEAR-algebra-pN`, `pumac-YEAR-...` | `hmmt-feb-2019-guts-p20` |
| LeetCode | `lc-NUMBER-slug` | `lc-42-trapping-rain-water` |
| Codeforces | `cf-CONTEST+INDEX` | `cf-1352c` |
| USACO | `usaco-YEARMONTH-DIVISION-pN` | `usaco-2019dec-bronze-p1` |
| AtCoder | `atcoder-abc150-d` | |
| Project Euler | `pe-N` | `pe-31` |
| CSES | `cses-NUMBER-slug` | `cses-1068-weird-algorithm` |
| Older contests | `ajhsme-YEAR-pN`, `ahsme-YEAR-pN`, `tstst-YEAR-pN`, `schweitzer-YEAR-pN` | `tstst-2018-p8` |
| Puzzles | `jane-street-slug` | `jane-street-robot-javelin` |
| Problems on two contests | use the contest whose level fits the calibration; name both in `source` | |
| Original or course problems | `<your assigned prefix>-<short-slug>` | `mc-gram-schmidt-qr` |

## Quality bar

- **Accuracy over quantity.** A wrong answer or a misquoted problem is worse than a missing problem. Verify every answer: recompute it (write and run a short Python script whenever the problem is computational), check an authoritative source (AoPS wiki, official solutions, the judge's editorial), or both. Drop any problem you cannot verify.
- **Competition math:** quote the statement as officially written, converted to LaTeX. Include the answer choices for AMC problems (on one display line using `\textbf{(A) }\ 10 \qquad \textbf{(B) }\ 11 \qquad ...`). Cite the source and link the AoPS wiki page. Prefer problems that need no figure.
- **Competitive programming:** paraphrase in your own words (do not copy LeetCode or Codeforces text) but keep everything needed: task, input/output format, constraints, a small example in a fenced block. Link the original page so the solver can submit there. Solution: key idea, algorithm, complexity, then a short reference implementation (Python, or C++ when Python would be too slow).
- **Project Euler:** give answers only for problems 1–100. Project Euler asks solvers not to publish answers beyond that; for later problems, link the problem and omit `answer`.
- **Course problems:** write problems in the style of the course's problem sets and exams, or adapt well-known textbook exercises and cite them (Strang, Sipser, CLRS / Kleinberg–Tardos, Rigollet's 18.650 notes, Jurafsky–Martin, Goodfellow et al., Bishop).
- **Original problems:** encouraged in every category (aim for 15–25% of what you write), marked `source: Original`. Originals need the same verification: prove the answer or compute it with code.
- **Projects:** the statement has bold-labeled parts: **Goal**, **Background** (short), **Milestones** (numbered, each checkable), **Deliverable**, and optionally **Stretch goals**. Name concrete public datasets, libraries and papers with links. Hints are practical pointers. The solution is a reference approach: design choices, expected results with rough numbers ("a 2-layer MLP should reach about 97–98% test accuracy on MNIST"), and common pitfalls.
- **Style:** standard English, plain and precise. No emoji, no hype ("Let's dive in"), no exclamation marks. Titles in title case.

## Validating

Run the validator on your files and fix every error before finishing:

```
npm run validate -- content/math/your-file.md content/math/another-file.md
```

Running `npm run validate` with no arguments checks everything and prints a table of problem counts by type and difficulty.
