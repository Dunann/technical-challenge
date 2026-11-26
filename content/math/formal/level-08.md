Lean 4 formal-proof problems, difficulty 8. Harder formalizations: Cauchy–Schwarz from scratch, an IMO P4 that needs Fermat's little theorem, and a Putnam A1 whose formal proof needs a divisor or bounded-search argument. Solutions are detailed proof plans with Lean skeletons.

=== PROBLEM ===
id: lean-cauchy-schwarz-finite
type: math
difficulty: 8
category: formal
title: Cauchy–Schwarz for Finite Sums from Scratch
source: Original · classical theorem
url: https://en.wikipedia.org/wiki/Cauchy%E2%80%93Schwarz_inequality
tags: lean, mathlib, inequalities, finite sums
time: 1.5 hr
--- statement ---
Prove the Cauchy–Schwarz inequality for finite sums of real numbers:
$$\Big(\sum_{i \in s} f_i g_i\Big)^2 \le \Big(\sum_{i \in s} f_i^2\Big)\Big(\sum_{i \in s} g_i^2\Big).$$

```lean
import Mathlib

theorem cauchy_schwarz {ι : Type*} (s : Finset ι) (f g : ι → ℝ) :
    (∑ i ∈ s, f i * g i) ^ 2 ≤ (∑ i ∈ s, f i ^ 2) * (∑ i ∈ s, g i ^ 2) := by
  sorry
```

Do not use any library form of Cauchy–Schwarz: `Finset.sum_mul_sq_le_sq_mul_sq`, `Finset.sum_sq_le_sum_mul_sum_of_sq_le_mul`, `sq_sum_le_card_mul_sum_sq`, or inner-product-space results such as `real_inner_mul_inner_self_le` and `norm_inner_le_norm`. Basic big-operator lemmas (`Finset.sum_nonneg`, `Finset.mul_sum`, `Finset.sum_add_distrib`, and so on) are allowed. This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Discriminant argument: for every real $t$, $0 \le \sum_i (f_i t - g_i)^2 = At^2 - 2Bt + C$ with $A = \sum f_i^2$, $B = \sum f_i g_i$, $C = \sum g_i^2$. Prove this quadratic bound first, as a separate `have`.
--- hint ---
To expand the sum, rewrite the right side into a single sum (`Finset.sum_mul`, `Finset.mul_sum`, then `← Finset.sum_sub_distrib` and `← Finset.sum_add_distrib`) and compare termwise with `Finset.sum_congr rfl fun i _ => by ring`.
--- hint ---
Then split on $A = 0$ or $A > 0$. If $A > 0$, put $t = B/A$ and multiply by $A$ (`field_simp` helps with the identity $A(A(B/A)^2 - 2B(B/A) + C) = AC - B^2$). If $A = 0$, every $f_i = 0$ by `Finset.sum_eq_zero_iff_of_nonneg`, so $B = 0$.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). This is a proof plan with a nearly complete skeleton; it has not been machine-checked, and the expansion step in particular may need small fixes.

Plan:

1. **Quadratic bound.** For all $t$: $0 \le At^2 - 2Bt + C$, because it equals $\sum_i (f_i t - g_i)^2$.
2. **Name the sums.** `generalize` the three sums to variables $A, B, C$ so later steps treat them as atoms.
3. **Case $A > 0$.** At $t = B/A$, $A \cdot (\text{quadratic}) = AC - B^2 \ge 0$.
4. **Case $A = 0$.** Each $f_i^2 = 0$, hence $f_i = 0$, hence $B = 0$ and the claim is $0 \le 0$.

```lean
theorem cauchy_schwarz {ι : Type*} (s : Finset ι) (f g : ι → ℝ) :
    (∑ i ∈ s, f i * g i) ^ 2 ≤ (∑ i ∈ s, f i ^ 2) * (∑ i ∈ s, g i ^ 2) := by
  -- Step 1: the quadratic in t is nonnegative
  have quad : ∀ t : ℝ, 0 ≤ (∑ i ∈ s, f i ^ 2) * t ^ 2
      - 2 * (∑ i ∈ s, f i * g i) * t + ∑ i ∈ s, g i ^ 2 := by
    intro t
    have h0 : 0 ≤ ∑ i ∈ s, (f i * t - g i) ^ 2 :=
      Finset.sum_nonneg fun i _ => sq_nonneg _
    have e : ∑ i ∈ s, (f i * t - g i) ^ 2 = (∑ i ∈ s, f i ^ 2) * t ^ 2
        - 2 * (∑ i ∈ s, f i * g i) * t + ∑ i ∈ s, g i ^ 2 := by
      rw [Finset.sum_mul, Finset.mul_sum, Finset.sum_mul,
        ← Finset.sum_sub_distrib, ← Finset.sum_add_distrib]
      exact Finset.sum_congr rfl fun i _ => by ring
    linarith
  -- Step 2: name the sums
  generalize hA : ∑ i ∈ s, f i ^ 2 = A at quad ⊢
  generalize hB : ∑ i ∈ s, f i * g i = B at quad ⊢
  generalize hC : ∑ i ∈ s, g i ^ 2 = C at quad ⊢
  have hA0 : 0 ≤ A := by
    rw [← hA]
    exact Finset.sum_nonneg fun i _ => sq_nonneg (f i)
  rcases hA0.eq_or_lt with h | h
  · -- Step 4: A = 0
    have hf : ∀ i ∈ s, f i = 0 := by
      intro i hi
      have hsum : ∑ j ∈ s, f j ^ 2 = 0 := hA.trans h.symm
      have := (Finset.sum_eq_zero_iff_of_nonneg fun j _ => sq_nonneg (f j)).mp hsum i hi
      simpa using this
    have hB0 : B = 0 := by
      rw [← hB]
      exact Finset.sum_eq_zero fun i hi => by rw [hf i hi, zero_mul]
    rw [hB0, ← h]
    norm_num
  · -- Step 3: A > 0, take t = B / A
    have h1 := quad (B / A)
    have hA' : A ≠ 0 := h.ne'
    have key : A * (A * (B / A) ^ 2 - 2 * B * (B / A) + C) = A * C - B ^ 2 := by
      field_simp
      ring
    nlinarith [mul_nonneg h.le h1]
```

Where it may break: the order of the rewrites in `e` (if a rewrite finds no match, inspect the goal and reorder, or use `simp only [Finset.sum_mul, Finset.mul_sum, ← Finset.sum_sub_distrib, ← Finset.sum_add_distrib]`); and `field_simp` may already close `key`, in which case delete the `ring`.

Informal proof. For all real $t$, $0 \le \sum_i (f_i t - g_i)^2 = At^2 - 2Bt + C$. If $A = 0$ then all $f_i = 0$, so $B = 0$ and the inequality reads $0 \le 0$. If $A > 0$, take $t = B/A$: $0 \le B^2/A - 2B^2/A + C$, so $B^2 \le AC$.
--- notes ---
Other proofs worth formalizing for comparison: Lagrange's identity $AC - B^2 = \tfrac12\sum_{i,j}(f_i g_j - f_j g_i)^2$ (needs `Finset.sum_mul_sum` and `Finset.sum_comm`), or induction on $s$ with `Finset.induction_on`. Mathlib's version, `Finset.sum_mul_sq_le_sq_mul_sq`, holds in linearly ordered commutative semirings such as `ℕ`, not only in `ℝ`; it is proved in `Mathlib/Algebra/Order/BigOperators/Ring/Finset.lean`.

=== PROBLEM ===
id: lean-imo-2005-p4
type: math
difficulty: 8
category: formal
title: Integers Coprime to $2^n + 3^n + 6^n - 1$ (IMO 2005 P4)
source: IMO 2005, Problem 4
url: https://artofproblemsolving.com/wiki/index.php/2005_IMO_Problems/Problem_4
tags: lean, mathlib, imo, number theory, fermat little theorem
time: 2 hr
--- statement ---
Determine all positive integers relatively prime to all the terms of the infinite sequence $a_n = 2^n + 3^n + 6^n - 1$, $n \ge 1$.

The answer is $k = 1$. Prove it in Lean:

```lean
import Mathlib

namespace Imo2005P4

def a (n : ℕ) : ℤ := 2 ^ n + 3 ^ n + 6 ^ n - 1

theorem imo2005_p4 (k : ℕ) (hk : 0 < k) :
    (∀ n : ℕ, 1 ≤ n → IsCoprime (a n) k) ↔ k = 1 := by
  sorry

end Imo2005P4
```

This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
On paper: every prime divides some $a_n$. For $p = 2$ and $p = 3$, check small $n$. For $p \ge 5$, compute $6a_{p-2}$ modulo $p$ using Fermat's little theorem.
--- hint ---
$6a_{p-2} = 3 \cdot 2^{p-1} + 2 \cdot 3^{p-1} + 6^{p-1} - 6 \equiv 3 + 2 + 1 - 6 = 0 \pmod p$. In Lean, Fermat's little theorem over $\Z$ is `Int.ModEq.pow_card_sub_one_eq_one : Nat.Prime p → IsCoprime n p → n ^ (p - 1) ≡ 1 [ZMOD p]`.
--- hint ---
For the main theorem, assume $k \ne 1$, let $p$ = `k.minFac` (prime by `Nat.minFac_prime`), and show $p$ divides no $a_n$ with $n \ge 1$ (a common prime factor contradicts `IsCoprime`). Then split into $p = 2$, $p = 3$, $p \ge 5$.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). This is a proof plan with a skeleton; it has not been machine-checked. Mathlib's Archive file `Archive/Imo/Imo2005Q4.lean` contains a complete proof along these lines; compare with it after your attempt.

Plan:

1. **Key lemma.** For a prime $p \ne 2, 3$: $p \mid a(p-2)$.
   - Write $p - 1 = (p - 2) + 1$ (true since $p \ge 2$; `omega`).
   - `ring` proves $6 \cdot a(p-2) = 3 \cdot 2^{p-1} + 2 \cdot 3^{p-1} + 6^{p-1} - 6$ after rewriting the exponents with `pow_succ`.
   - Each of $2, 3, 6$ is coprime to $p$; apply `Int.ModEq.pow_card_sub_one_eq_one` to each power and combine the congruences (`Int.ModEq.add`, `Int.ModEq.mul_left`, or `gcongr`) to get $6 \cdot a(p-2) \equiv 0 \pmod p$.
   - Cancel the 6: since $p$ is prime and $p \nmid 6$, $p \mid 6x$ implies $p \mid x$ (use `Prime.dvd_or_dvd` with `Nat.prime_iff_prime_int.mp hp`, or `Int.ModEq.cancel_left_div_gcd`).
2. **Small primes.** $a_1 = 10$ is even and $a_2 = 48$ is divisible by 3; `decide` or `norm_num [a]` checks both.
3. **Main theorem.** The direction $k = 1 \Rightarrow$ coprime is `isCoprime_one_right` (after `Nat.cast_one`). For the other direction, with $p$ = `k.minFac`:
   - $p \mid k$, so `IsCoprime (a n) k` gives `IsCoprime (a n) p` (`IsCoprime.of_isCoprime_of_dvd_right`).
   - A prime that divides $a_n$ cannot be coprime to it, so $p \nmid a_n$ for all $n \ge 1$ (`Prime.coprime_iff_not_dvd`).
   - Contradiction from step 2 if $p \in \{2, 3\}$, and from step 1 with $n = p - 2 \ge 3$ otherwise.

```lean
theorem key {p : ℕ} (hp : p.Prime) (hp2 : p ≠ 2) (hp3 : p ≠ 3) :
    (p : ℤ) ∣ a (p - 2) := by
  sorry -- step 1

theorem imo2005_p4 (k : ℕ) (hk : 0 < k) :
    (∀ n : ℕ, 1 ≤ n → IsCoprime (a n) k) ↔ k = 1 := by
  constructor
  · intro h
    by_contra hk1
    have hp : k.minFac.Prime := Nat.minFac_prime hk1
    have hpk : (k.minFac : ℤ) ∣ k := Int.natCast_dvd_natCast.mpr (Nat.minFac_dvd k)
    have hnd : ∀ n, 1 ≤ n → ¬ (k.minFac : ℤ) ∣ a n := by
      intro n hn hdvd
      have hcop : IsCoprime (a n) k.minFac :=
        (h n hn).of_isCoprime_of_dvd_right hpk
      sorry -- a prime dividing a n is not coprime to it
    by_cases hp2 : k.minFac = 2
    · exact hnd 1 le_rfl (by rw [hp2]; norm_num [a])
    by_cases hp3 : k.minFac = 3
    · exact hnd 2 (by norm_num) (by rw [hp3]; norm_num [a])
    exact hnd (k.minFac - 2) (by have := hp.two_le; omega) (key hp hp2 hp3)
  · rintro rfl n _
    simpa using isCoprime_one_right
```

In the last `exact`, $p \ge 2$, $p \ne 2$ and $p \ne 3$ give $p \ge 4$, so $p - 2 \ge 1$ (`omega` handles this).

Informal proof. $k = 1$ works. Conversely, every prime $p$ divides some $a_n$: $2 \mid a_1 = 10$, $3 \mid a_2 = 48$, and for $p \ge 5$, by Fermat $6a_{p-2} = 3 \cdot 2^{p-1} + 2 \cdot 3^{p-1} + 6^{p-1} - 6 \equiv 3 + 2 + 1 - 6 = 0$, so $p \mid a_{p-2}$ since $\gcd(6, p) = 1$. Hence any $k > 1$ shares its smallest prime factor with some term.
--- notes ---
Compfiles (https://github.com/dwrensha/compfiles) states this problem with `ℕ+` and a solution set; translating between such statement styles is a useful exercise in its own right.

=== PROBLEM ===
id: lean-putnam-2018-a1
type: math
difficulty: 8
category: formal
title: Unit Fractions Summing to $3/2018$ (Putnam 2018 A1)
source: Putnam 2018 A1 · PutnamBench formalization
url: https://github.com/trishullab/PutnamBench/blob/main/lean4/src/putnam_2018_a1.lean
tags: lean, mathlib, putnam, diophantine equations, interval_cases
time: 2 hr
--- statement ---
Find all ordered pairs $(a,b)$ of positive integers for which $\frac{1}{a} + \frac{1}{b} = \frac{3}{2018}$.

PutnamBench leaves the answer set as `sorry`. Here it is filled in with the six solutions, and the task is to prove the characterization:

```lean
import Mathlib

abbrev putnam_2018_a1_solution : Set (ℤ × ℤ) :=
  {⟨673, 1358114⟩, ⟨674, 340033⟩, ⟨1009, 2018⟩,
   ⟨2018, 1009⟩, ⟨340033, 674⟩, ⟨1358114, 673⟩}

theorem putnam_2018_a1 (a b : ℤ) (h : 0 < a ∧ 0 < b) :
    ((1 : ℚ) / a + (1 : ℚ) / b = (3 : ℚ) / 2018) ↔
      (⟨a, b⟩ ∈ putnam_2018_a1_solution) := by
  sorry
```

This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
On paper: clear denominators to $2018(a+b) = 3ab$, then factor as $(3a - 2018)(3b - 2018) = 2018^2 = 2^2 \cdot 1009^2$.
--- hint ---
Both factors are positive (if $3a \le 2018$ then $3ab \le 2018b < 2018(a+b)$). If $a \le b$, the smaller factor is at most $2018$, so $673 \le a \le 1345$; that range is small enough for `interval_cases a` followed by `omega` on each case.
--- hint ---
The easy direction (each listed pair is a solution) is `simp only [Set.mem_insert_iff, Set.mem_singleton_iff, Prod.mk.injEq]`, a six-way `rcases`, and `norm_num`. For the hard direction, get the integer equation from the rational one with `field_simp` and `exact_mod_cast`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). This is a proof plan with a skeleton; it has not been machine-checked.

Plan:

1. **Clear denominators.** With `(a : ℚ) ≠ 0` and `(b : ℚ) ≠ 0` in context, `field_simp at hab` turns the hypothesis into a polynomial equation over `ℚ`; `linarith` puts it in the form `2018 * (a + b) = 3 * a * b` and `exact_mod_cast` moves it to `ℤ`.
2. **Factor.** `linear_combination (-3) * key` proves $(3a - 2018)(3b - 2018) = 2018^2$.
3. **Positivity of the factors.** `nlinarith` proves $2018 < 3a$ (multiply $2018 - 3a \ge 0$ by $b > 0$) and likewise $2018 < 3b$.
4. **Bound.** Split on $a \le b$. Then $d = 3a - 2018 \le e = 3b - 2018$ and $d^2 \le de = 2018^2$, so $d \le 2018$ and $a \le 1345$ (`nlinarith`). Symmetrically $b \le 1345$ when $b \le a$.
5. **Search.** In the case $a \le b$: `interval_cases a` produces 673 goals; in each, `key` is linear in $b$, and `omega` either derives a contradiction or computes $b$. Prove the six-way disjunction `a = 673 ∧ b = 1358114 ∨ ...` this way, then finish with `simp` on the set membership.
6. **Converse.** Each of the six pairs satisfies the equation by `norm_num`.

```lean
theorem putnam_2018_a1 (a b : ℤ) (h : 0 < a ∧ 0 < b) :
    ((1 : ℚ) / a + (1 : ℚ) / b = (3 : ℚ) / 2018) ↔
      (⟨a, b⟩ ∈ putnam_2018_a1_solution) := by
  obtain ⟨ha, hb⟩ := h
  constructor
  · intro hab
    have ha' : (a : ℚ) ≠ 0 := by exact_mod_cast ha.ne'
    have hb' : (b : ℚ) ≠ 0 := by exact_mod_cast hb.ne'
    have key : 2018 * (a + b) = 3 * a * b := by
      field_simp at hab
      have hq : (2018 * (a + b) : ℚ) = 3 * a * b := by linarith
      exact_mod_cast hq
    have ha3 : 2018 < 3 * a := by nlinarith
    have hb3 : 2018 < 3 * b := by nlinarith
    have hprod : (3 * a - 2018) * (3 * b - 2018) = 2018 ^ 2 := by
      linear_combination (-3) * key
    sorry -- steps 4 and 5
  · intro hmem
    simp only [Set.mem_insert_iff, Set.mem_singleton_iff, Prod.mk.injEq] at hmem
    rcases hmem with ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ | ⟨rfl, rfl⟩ |
      ⟨rfl, rfl⟩ <;> norm_num
```

The shape of `hab` after `field_simp` varies between Mathlib versions (for example `2018 * (b + a) = 3 * (a * b)`); `linarith` absorbs the difference as long as the equation is linear in the monomials $a$, $b$, $ab$. A more conceptual alternative to the 673-case search: show $d \mid 2^2 \cdot 1009^2$, decompose the divisor with `exists_dvd_and_dvd_of_dvd_mul` and `Nat.dvd_prime_pow` (after `norm_num` proves `Nat.Prime 1009`), and check the nine cases, keeping those with $d \equiv 1 \pmod 3$.

Informal proof. The equation is $2018(a+b) = 3ab$, i.e. $(3a - 2018)(3b - 2018) = 2018^2 = 2^2 \cdot 1009^2$. Both factors exceed $-2018$, so they cannot both be negative (their product would be less than $2018^2$); hence both are positive divisors of $2018^2$, each $\equiv -2018 \equiv 1 \pmod 3$. Since $1009 \equiv 1$ and $2 \equiv 2 \pmod 3$, the divisors $\equiv 1$ are $1, 4, 1009, 4036, 1009^2, 4 \cdot 1009^2$, whose cofactors are also $\equiv 1$. They give $(a, b) = (673, 1358114), (674, 340033), (1009, 2018)$ and the three swaps.
--- notes ---
The 673-case search is cheap for `omega`, but it is a good example of a proof that is easy for a machine and unpleasant for a human. Compare it with the divisor argument and decide which you would rather maintain.
