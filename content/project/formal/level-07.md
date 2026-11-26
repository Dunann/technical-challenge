Formal-methods projects, difficulty 7: an autoformalization faithfulness study, and formalizing several textbook proofs of one theorem.

=== PROBLEM ===
id: leanproj-autoformalization-amc
type: project
difficulty: 7
category: formal
title: How Faithful Is LLM Autoformalization of AMC Problems?
source: Original
url: https://arxiv.org/abs/2205.12615
tags: lean, llm, autoformalization, evaluation
time: 1–2 days
--- statement ---
**Goal.** Measure how often language models translate competition problems into Lean 4 statements that are not only well-typed but faithful to the original, and test whether an automatic check can detect the unfaithful ones.

**Background.** Wu et al. 2022 (https://arxiv.org/abs/2205.12615) found that Codex translated 25.3% of competition problems perfectly into Isabelle/HOL. Current models produce statements that compile far more often, but subtle errors remain: truncated natural-number subtraction and division, missing hypotheses, wrong quantifier scope, and badly encoded answers. Even curated benchmarks contain such errors; the Kimina-Prover team reported at least five misformalized problems in miniF2F-test (https://github.com/MoonshotAI/Kimina-Prover-Preview). Related resources: ProofNet (https://arxiv.org/abs/2302.12433), the Kimina-Autoformalizer-7B model (https://huggingface.co/AI-MO/Kimina-Autoformalizer-7B) and Lean Workbook (https://arxiv.org/abs/2406.03847), a large autoformalized problem set.

**Milestones.**
1. Choose 40 AMC 10/12 problems from 2021–2024 with numeric answers and no figures, and record the official answers from the AoPS wiki.
2. Write gold Lean statements for 10 of them yourself, in miniF2F style (`theorem name (hypotheses) : conclusion := by sorry`, with the answer in the conclusion). From this experience write a faithfulness rubric with three grades (faithful, minor issue, unfaithful) and a list of error types.
3. Ask at least two models (for example a general frontier model and Kimina-Autoformalizer-7B) to formalize all 40 problems. Record the compile rate with `sorry` as the proof.
4. Grade every compiled statement with your rubric, blind to which model produced it. Report the faithfulness rate per model and a table of error types.
5. Build an automatic check: back-translate each Lean statement into English with a model, ask a model judge whether it matches the original problem, and report agreement with your grades (accuracy and Cohen's kappa), including which error types the judge misses.
6. Sanity-check the statements graded faithful: try to disprove each one (by `decide` or `norm_num` on small cases, or a quick attempt with a prover). A disproved statement is certainly unfaithful.

**Deliverable.** The 40 problems with gold or graded statements (a JSON or CSV file plus Lean files), the code, and a 2-page report with the faithfulness table and five instructive unfaithful formalizations.

**Stretch goals.** Measure the effect of few-shot examples from your gold set, or of giving the model the answer; build a round-trip filter that regenerates a statement from the back-translation and asks a prover to show the two statements equivalent.
--- hint ---
Decide in advance how answers are encoded: "the answer is 12" can be `x = 12` in the conclusion, an equality between a set and a finite set of solutions, or an `IsLeast` / `IsGreatest` statement. Many unfaithful formalizations are really answer-encoding mistakes.
--- hint ---
Watch the types. In `ℕ`, `5 - 7 = 0` and `7 / 2 = 3`, so a statement that type-checks with natural-number arithmetic can say something different from the problem. Problems about real numbers formalized over `ℕ` or `ℤ` are a common source of errors.
--- hint ---
Grade blind: shuffle the statements and hide the model names before grading, and grade your own gold statements a second time a day later.
--- solution ---
Reference approach. A Python script sends each problem with a fixed prompt (the problem text, three gold examples from other years, and an instruction to output only a Lean statement ending in `:= by sorry`), extracts the code, and checks it with a Lean REPL or the Kimina Lean Server. Grades go into a spreadsheet with columns for problem, model, compiles, grade and error type. The back-translation judge gets the original problem and the English rendering of the Lean statement and must answer "same" or "different" with a reason.

Expected results (rough; they depend strongly on the models). Strong current models compile most statements, often 80–95%, while small open models without a repair step compile fewer. Faithfulness is noticeably lower than the compile rate, with counting and geometry-flavored problems the worst. Typical errors: the answer stated as a hypothesis instead of in the conclusion; "find all" turned into "show this one works"; truncated `ℕ` arithmetic; off-by-one ranges in `Finset.range` versus `Finset.Icc`; missing positivity or integrality conditions. Model judges usually catch gross errors but miss type-level ones, so agreement with human grades is moderate rather than high.

Common pitfalls: treating your gold statements as correct without checking them (try to prove one or two); contamination, since formalizations of some AMC problems are online; counting a statement as faithful because it compiles; and a rubric that changes halfway through grading.
--- notes ---
Herald (statements dataset at https://huggingface.co/datasets/FrenzyMath/Herald_statements) and Lean Workbook are large autoformalized corpora; sampling 50 of their statements and grading them with your rubric is a quick way to see the error rate of data that provers are trained on.

=== PROBLEM ===
id: leanproj-infinitely-many-primes-four-proofs
type: project
difficulty: 7
category: formal
title: Formalize Four Proofs That There Are Infinitely Many Primes
source: Original · Aigner and Ziegler, Proofs from THE BOOK, Chapter 1
url: https://leanprover-community.github.io/mathematics_in_lean/
tags: lean, mathlib, formalization, number theory, topology
time: 1–2 days
--- statement ---
**Goal.** Formalize four of the six proofs of the infinitude of primes in Chapter 1 of *Proofs from THE BOOK* (Aigner and Ziegler), and compare how long each one is formally and informally.

**Background.** The chapter's proofs: Euclid's; Goldbach's via the pairwise coprime Fermat numbers $F_n = 2^{2^n} + 1$; one via Mersenne numbers and Lagrange's theorem; Euler's analytic proof; Furstenberg's topological proof; and Erdős's counting proof (every $n$ is $a^2 b$ with $b$ squarefree). Mathlib contains some ingredients: `Nat.fermatNumber` (in `Mathlib/NumberTheory/Fermat.lean`) and `Nat.sq_mul_squarefree`. Furstenberg's proof is not in Mathlib. *Mathematics in Lean* (https://leanprover-community.github.io/mathematics_in_lean/) is a good companion for the Mathlib API.

**Milestones.**
1. Fix one target statement for all files, `{p : ℕ | p.Prime}.Infinite`, and prove it by Euclid's argument with `Nat.minFac` (without `Nat.exists_infinite_primes` or `Nat.infinite_setOf_prime`).
2. Fermat numbers: define $F_n$ yourself, prove $\prod_{k<n} F_k = F_n - 2$ by induction, deduce $\gcd(F_m, F_n) = 1$ for $m \ne n$, and show that $n \mapsto$ the least prime factor of $F_n$ is injective; conclude with `Set.infinite_of_injective_forall_mem`. Do not use Mathlib's lemmas about `Nat.fermatNumber`.
3. Erdős: assuming the primes are $p_1, \dots, p_k$, show every $n \le N$ is $a^2 b$ with $a \le \sqrt N$ and $b$ a squarefree product of the $p_i$, so $N \le 2^k \sqrt N$; derive a contradiction at $N = 4^{k+1}$. You may use `Nat.sq_mul_squarefree`.
4. Furstenberg: define the evenly spaced topology on $\Z$ (a set is open if every point has an arithmetic progression around it inside the set) as a `TopologicalSpace ℤ`, prove that every progression $a + b\Z$ ($b \ne 0$) is closed, and conclude from $\Z \setminus \{-1, 1\} = \bigcup_p p\Z$ and finiteness of a union of closed sets that the primes are infinite.
5. Make a table: informal length (lines in the book), formal length (lines of Lean), and the step of each proof that took the longest.

**Deliverable.** A Lean project with one file per proof, no `sorry`, and a short write-up containing the table.

**Stretch goals.** The Mersenne proof: if $p$ is prime and $q$ is a prime factor of $2^p - 1$, then the order of $2$ in `ZMod q` is $p$, so $p \mid q - 1$ and $q > p$ (use `orderOf` and `ZMod.pow_card_sub_one_eq_one`). Or Euler's proof via $\log x \le \sum_{n \le x} \frac1n \le \prod_{p \le x} \frac{1}{1 - 1/p}$.
--- hint ---
For the Fermat numbers, the key identity is $F_n - 2 = (F_{n-1} - 2)F_{n-1}$, because $(2^{2^{n-1}} - 1)(2^{2^{n-1}} + 1) = 2^{2^n} - 1$. It is easier to prove $\prod_{k<n} F_k + 2 = F_n$, which avoids natural-number subtraction.
--- hint ---
For Furstenberg, build the topology directly by giving `IsOpen` and proving `isOpen_univ`, `isOpen_inter` and `isOpen_sUnion`. The only real content is `isOpen_inter`: two progressions around a point contain the progression whose step is the product of the two steps.
--- hint ---
For Erdős's proof, the counting step is an injection from $\{1, \dots, N\}$ into pairs $(a, S)$ with $a \le \sqrt N$ and $S$ a subset of the $k$ primes; `Finset.card_le_card_of_injOn` turns it into the inequality $N \le \sqrt N \cdot 2^k$.
--- solution ---
Reference approach and sizes (rough): Euclid 15–30 lines; Fermat numbers 60–120 lines (most of it the product identity and the coprimality argument: a common prime factor of $F_m$ and $F_n$ with $m < n$ divides $F_n - \prod_{k<n} F_k = 2$, but $F_m$ is odd); Erdős 100–200 lines, dominated by the squarefree decomposition bookkeeping and the cardinality argument; Furstenberg 80–150 lines, dominated by setting up the topology and showing progressions are closed (the complement of $a + b\Z$ is the union of the other $|b| - 1$ residue classes, each open). The Mersenne stretch goal is about 60 lines with Mathlib's `orderOf` API.

Expected findings: Euclid's proof is the only one whose formal length is close to its informal length. Erdős's and Furstenberg's proofs are short on paper because they rely on facts a reader accepts at once (unique squarefree decomposition, basic topology of unions and complements) that need explicit setup in Lean.

Common pitfalls: natural-number subtraction in $F_n - 2$; forgetting that $F_n$ is odd when proving coprimality; proving injectivity of the least-prime-factor map (two different Fermat numbers are coprime and both greater than 1, so their least prime factors differ); in Erdős's proof, mixing `Finset` and `Set` cardinalities; in Furstenberg's proof, the special handling of step $0$ and of the empty set.
--- notes ---
Mathlib's Archive contains Erdős's proof that $\sum_p 1/p$ diverges (`Archive/Wiedijk100Theorems/SumOfPrimeReciprocalsDiverges.lean`), a natural next project after the counting proof here.
