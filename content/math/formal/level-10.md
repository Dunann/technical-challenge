Lean 4 formal-proof problems, difficulty 10. Formalizing nontrivial theorems end to end: Zagier's one-sentence proof of Fermat's two-squares theorem and Erdős's proof of Bertrand's postulate. Solutions are proof plans.

=== PROBLEM ===
id: lean-zagier-two-squares
type: math
difficulty: 10
category: formal
title: Zagier's One-Sentence Proof of Fermat's Two-Squares Theorem
source: Original · D. Zagier, "A one-sentence proof that every prime p ≡ 1 (mod 4) is a sum of two squares" (1990)
url: https://en.wikipedia.org/wiki/Fermat%27s_theorem_on_sums_of_two_squares
tags: lean, mathlib, number theory, involutions, formalization
time: 10 hr
--- statement ---
Prove that every prime $p \equiv 1 \pmod 4$ is a sum of two squares, by formalizing Zagier's involution proof.

```lean
import Mathlib

theorem fermat_two_squares (p : ℕ) (hp : p.Prime) (h4 : p % 4 = 1) :
    ∃ a b : ℕ, a ^ 2 + b ^ 2 = p := by
  sorry
```

Do not use `Nat.Prime.sq_add_sq` or anything else from `Mathlib/NumberTheory/SumTwoSquares.lean`, Gaussian integers (`GaussianInt`), or the fact that $-1$ is a square mod $p$. Mathlib's Archive has a formalization of exactly this proof (`Archive/ZagierTwoSquares.lean`); read it only after you are done. This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib, though a local project is more comfortable for a proof of this size.
--- hint ---
Zagier's sentence: the involution on the finite set $S = \{(x, y, z) \in \N^3 : x^2 + 4yz = p\}$ defined by
$$(x, y, z) \mapsto \begin{cases} (x + 2z,\ z,\ y - x - z) & \text{if } x < y - z, \\ (2y - x,\ y,\ x - y + z) & \text{if } y - z < x < 2y, \\ (x - 2y,\ x - y + z,\ y) & \text{if } x > 2y \end{cases}$$
has exactly one fixed point, so $|S|$ is odd, and the involution $(x, y, z) \mapsto (x, z, y)$ also has a fixed point.
--- hint ---
Check first that the boundary cases $x = y - z$ and $x = 2y$ cannot occur in $S$ when $p$ is prime (they would give $p = (y+z)^2$ or $p = 4y(y+z)$), and that $x, y, z \ge 1$ on $S$. Then the three cases are exhaustive and all subtractions are honest.
--- hint ---
The parity step: an involution on a finite set has a number of fixed points congruent to the size of the set mod 2. Mathlib has a general version for maps with $f^{[p^n]} = \mathrm{id}$: `Equiv.Perm.card_fixedPoints_modEq`; with $p = 2$, $n = 1$ it applies to involutions.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). This is a proof plan; it has not been machine-checked.

Plan:

1. **Setup.** Write $p = 4k + 1$ (`omega` from `h4`). Represent $S$ as a structure or subtype: triples of naturals with `x ^ 2 + 4 * y * z = 4 * k + 1`. Give it a `Fintype` instance, for example as a subtype of `Finset.range (p+1) ×ˢ Finset.range (p+1) ×ˢ Finset.range (p+1)` filtered by the equation, or by an explicit equivalence with such a finset.
2. **Positivity on $S$.** $x \ne 0$ (else $4 \mid p$), $y \ne 0$ and $z \ne 0$ (else $p = x^2$; but then $x \mid p$, so $x = 1$ or $x = p$ by `Nat.Prime.eq_one_or_self_of_dvd`, and both are impossible). Also bounds $x \le k + 1$, $y, z \le k$ if you want explicit finite boxes.
3. **Swap involution** $\sigma(x, y, z) = (x, z, y)$: involutive by `rfl`. A fixed point has $y = z$, so $p = x^2 + (2y)^2$: this gives the final answer with $a = x$, $b = 2y$.
4. **Zagier's involution** $\zeta$, defined by `if x + z < y then ... else if x < 2 * y then ... else ...` (phrase conditions without subtraction).
   - Maps $S$ to $S$: three polynomial identities, each `ring` plus `omega` for the subtraction side conditions; or cast to `ℤ` with `zify` / `push_cast`.
   - Involutive: in each branch, show the image lands in the "inverse" branch (branch 1 goes to branch 3 and vice versa; branch 2 to itself), then compute. Mostly `omega` once the branch conditions are hypotheses (`split_ifs`).
   - Fixed points: only branch 2 can fix a point, and it forces $x = y$; then $x(x + 4z) = p$, so $x = 1$ and $z = k$ by primality. So the unique fixed point is $(1, 1, k)$.
   - The boundary exclusions from the second hint are needed to make the case split exhaustive.
5. **Parity.** `Equiv.Perm.card_fixedPoints_modEq` takes a plain function `f : α → α` with `f^[p ^ n] = id`; for an involution, `f^[2 ^ 1] = id` follows from `funext` and involutivity. Apply it to both $\sigma$ and $\zeta$: $|S| \equiv |\mathrm{Fix}\,\zeta| = 1$ and $|S| \equiv |\mathrm{Fix}\,\sigma| \pmod 2$. Hence $\mathrm{Fix}\,\sigma$ has odd size, so it is nonempty (`Fintype.card_pos_iff`).
6. **Conclude** with step 3.

Where the effort goes: getting the involution's definition right so that `omega` can discharge every branch condition (this is most of the Archive file), and the bookkeeping around `Fintype` and fixed-point sets. Budget time for refactoring the definition of $S$ once you see which form the parity lemma wants.

Informal proof. On $S$, both maps are involutions. Zagier's map has the unique fixed point $(1, 1, k)$: a fixed point must be in the middle branch with $x = y$, so $x(x + 4z) = p$ forces $x = 1$, $z = k$. Pairing the non-fixed points shows $|S|$ is odd. The swap $(x, y, z) \mapsto (x, z, y)$ then cannot pair up all of $S$, so it has a fixed point $(x, y, y)$, and $p = x^2 + 4y^2 = x^2 + (2y)^2$.
--- notes ---
Zagier's paper appeared in the American Mathematical Monthly 97 (1990), p. 144. The proof is a favorite formalization benchmark because the informal version is one sentence while the formal version needs a few hundred lines; it is entry 20 in Freek Wiedijk's list of 100 theorems.

=== PROBLEM ===
id: lean-bertrand-postulate
type: math
difficulty: 10
category: formal
title: Bertrand's Postulate from Central Binomial Coefficients
source: Original · Erdős's proof (1932)
url: https://en.wikipedia.org/wiki/Bertrand%27s_postulate
tags: lean, mathlib, number theory, primes, binomial coefficients, formalization
time: 15 hr
--- statement ---
Prove Bertrand's postulate: for every $n \ge 1$ there is a prime $p$ with $n < p \le 2n$.

```lean
import Mathlib

theorem my_bertrand (n : ℕ) (hn : n ≠ 0) : ∃ p, Nat.Prime p ∧ n < p ∧ p ≤ 2 * n := by
  sorry
```

Rules: do not use anything from `Mathlib/NumberTheory/Bertrand.lean` (`Nat.bertrand`, `Nat.exists_prime_lt_and_le_two_mul`, `Bertrand.real_main_inequality`, and so on) and do not use `primorial_le_four_pow`; prove the primorial bound yourself. You may use Mathlib's general facts about `Nat.centralBinom`, `Nat.factorization` (Legendre's formula and its consequences) and real analysis. This needs Mathlib. A local Lean project is recommended for a proof of this size, though https://live.lean-lang.org (which has Mathlib) works for experiments.
--- hint ---
Erdős's argument: if there is no prime in $(n, 2n]$, then every prime factor of $\binom{2n}{n}$ is at most $\frac{2n}{3}$ (for $n \ge 3$), each prime power dividing $\binom{2n}{n}$ is at most $2n$, and primes above $\sqrt{2n}$ divide it at most once.
--- hint ---
This gives $\binom{2n}{n} \le (2n)^{\sqrt{2n}} \cdot \prod_{p \le 2n/3} p \le (2n)^{\sqrt{2n}} \cdot 4^{2n/3}$, while $\binom{2n}{n} \ge \frac{4^n}{2n+1}$ (Mathlib has bounds of this type, such as `Nat.four_pow_lt_mul_centralBinom`). The two bounds contradict each other for large $n$; small $n$ are handled by an explicit chain of primes.
--- hint ---
Primorial bound $\prod_{p \le m} p \le 4^m$: strong induction on $m$. For odd $m = 2j + 1$, the primes in $(j + 1, 2j + 1]$ all divide $\binom{2j+1}{j}$, which is at most $4^j$.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). This is a proof plan; it has not been machine-checked. Mathlib's own proof (`Mathlib/NumberTheory/Bertrand.lean`, together with `Mathlib/NumberTheory/Primorial.lean`) follows the same outline and is the reference to compare with afterwards.

Plan:

1. **Primorial bound.** Define `primorial m := ∏ p ∈ Finset.filter Nat.Prime (Finset.range (m + 1)), p` and prove `primorial m ≤ 4 ^ m` by strong induction. Even $m > 2$ reduces to $m - 1$. For $m = 2j + 1$: $\prod_{j+1 < p \le 2j+1} p$ divides $\binom{2j+1}{j}$ (each such prime divides the numerator $(2j+1)!$ but not $j!\,(j+1)!$), and $\binom{2j+1}{j} \le 4^j$ because it appears twice in $\sum_k \binom{2j+1}{k} = 2^{2j+1}$.
2. **Factorization facts for $\binom{2n}{n}$** (from Mathlib's factorization API, `Mathlib/Data/Nat/Choose/Factorization.lean`):
   - $p^{v_p} \le 2n$ for every prime $p$ (`Nat.pow_factorization_choose_le`).
   - $v_p \le 1$ when $p^2 > 2n$ (`Nat.factorization_choose_le_one`).
   - $v_p = 0$ when $\frac{2n}{3} < p \le n$ and $n \ge 3$ (`Nat.factorization_centralBinom_of_two_mul_self_lt_three_mul`).
   - $v_p = 0$ when $p > 2n$.
3. **Upper bound under the assumption "no prime in $(n, 2n]$".** Write $\binom{2n}{n} = \prod_{p \le 2n/3} p^{v_p}$ (`Nat.prod_pow_factorization_centralBinom` and the facts above). Split the product at $\sqrt{2n}$: the small primes contribute at most $(2n)^{\sqrt{2n}}$, the others at most their primorial, so $\binom{2n}{n} \le (2n)^{\sqrt{2n}} \cdot 4^{2n/3}$.
4. **Lower bound.** $4^n < n \binom{2n}{n}$ for $n \ge 4$ (`Nat.four_pow_lt_mul_centralBinom`).
5. **Analytic contradiction for $n \ge 512$.** Combine: $4^n < n (2n)^{\sqrt{2n}} 4^{2n/3}$, i.e. $4^{n/3} < n(2n)^{\sqrt{2n}}$. Prove the reverse inequality for real $x \ge 512$ after taking logarithms, for example by showing that $g(x) = \frac{x}{3}\log 4 - \log x - \sqrt{2x}\log(2x)$ is positive at $512$ and increasing for $x \ge 512$ (compute $g'$ with Mathlib's `deriv` lemmas, or compare $g$ at $x$ and at $512$ with elementary bounds on $\log$ and $\sqrt{\ }$). This is the most tedious part. Mathlib's `Bertrand.real_main_inequality` states exactly this inequality; read its proof only after trying.
6. **Small $n$ (Landau's trick).** In the list $2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 521$, each prime is less than twice the previous one. For $1 \le n < 512$, the first prime in the list that exceeds $n$ is at most $2n$. `norm_num` proves primality of each, and a chain of case splits (`rcases lt_or_ge n 317`, and so on) with `omega` handles the comparisons.
7. **Combine** steps 3 to 6.

Informal proof. Suppose no prime lies in $(n, 2n]$ with $n \ge 512$. The prime factors of $\binom{2n}{n}$ are then at most $\frac{2n}{3}$; those above $\sqrt{2n}$ appear to the first power, and every prime power factor is at most $2n$. Hence $\frac{4^n}{n} < \binom{2n}{n} \le (2n)^{\sqrt{2n}}\, 4^{2n/3}$, which fails for $n \ge 512$. For smaller $n$, the explicit chain of primes $2, 3, 5, 7, 13, 23, 43, 83, 163, 317, 521$ supplies a prime in $(n, 2n]$.
--- notes ---
Chebyshev first proved the postulate in 1852; Erdős's 1932 proof is the one in Proofs from THE BOOK. In Mathlib the proof is split between `Mathlib/NumberTheory/Primorial.lean` and `Mathlib/NumberTheory/Bertrand.lean`; reading the statement list of those files is a good way to decide which lemmas to build first.
