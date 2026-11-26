Lean 4 formal-proof problems, difficulty 6. Classic theorems with Mathlib (Euclid, the irrationality of the square root of 2, a pigeonhole consequence) and an AIME statement from miniF2F.

=== PROBLEM ===
id: lean-infinitely-many-primes
type: math
difficulty: 6
category: formal
title: Euclid's Theorem in Lean
source: Original · Euclid, Elements IX.20
tags: lean, mathlib, primes, factorial
time: 30 min
--- statement ---
Prove that for every natural number $n$ there is a prime $p \ge n$.

```lean
import Mathlib

theorem my_infinite_primes (n : ℕ) : ∃ p, n ≤ p ∧ Nat.Prime p := by
  sorry
```

Do not use `Nat.exists_infinite_primes`, `Nat.infinite_setOf_prime` or similar library statements of this theorem. This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Consider $n! + 1$ and its smallest prime factor, `(n.factorial + 1).minFac`. Mathlib has `Nat.minFac_prime : n ≠ 1 → (Nat.minFac n).Prime` and `Nat.minFac_dvd`.
--- hint ---
If that prime $p$ were less than $n$, it would divide $n!$ (`Nat.dvd_factorial : 0 < m → m ≤ n → m ∣ n !`) and $n! + 1$, hence $1$ (`Nat.dvd_add_iff_right`), contradicting `Nat.Prime.not_dvd_one`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem my_infinite_primes (n : ℕ) : ∃ p, n ≤ p ∧ Nat.Prime p := by
  have h1 : n.factorial + 1 ≠ 1 := by
    have := Nat.factorial_pos n
    omega
  have hp : (n.factorial + 1).minFac.Prime := Nat.minFac_prime h1
  refine ⟨(n.factorial + 1).minFac, ?_, hp⟩
  by_contra hlt
  push_neg at hlt
  have h2 : (n.factorial + 1).minFac ∣ n.factorial :=
    Nat.dvd_factorial hp.pos hlt.le
  have h3 : (n.factorial + 1).minFac ∣ n.factorial + 1 := Nat.minFac_dvd _
  have h4 : (n.factorial + 1).minFac ∣ 1 := (Nat.dvd_add_iff_right h2).mpr h3
  exact hp.not_dvd_one h4
```

`Nat.dvd_add_iff_right (h : k ∣ m) : k ∣ n ↔ k ∣ m + n` is in core Lean; its `.mpr` direction turns `p ∣ n! + 1` into `p ∣ 1`.

Informal proof. Let $p$ be the least prime factor of $n! + 1 > 1$. If $p < n$ then $p \mid n!$, so $p \mid (n! + 1) - n! = 1$, which is impossible. Hence $p \ge n$.
--- notes ---
Compare with Mathlib's proof in `Mathlib/Data/Nat/Prime/Infinite.lean`, written in term mode with `let` and `have`. A follow-up: show the set of primes is infinite as a `Set.Infinite` statement using `Set.infinite_of_not_bddAbove`.

=== PROBLEM ===
id: lean-sqrt-two-descent
type: math
difficulty: 6
category: formal
title: No Natural Solutions to $p^2 = 2q^2$ by Infinite Descent
source: Original · classical theorem
tags: lean, mathlib, strong induction, irrationality
time: 40 min
--- statement ---
Prove that $p^2 = 2q^2$ has no solution in natural numbers with $q > 0$; equivalently, $\sqrt 2$ is irrational. Use infinite descent (strong induction), not Mathlib's irrationality results.

```lean
import Mathlib

theorem no_sqrt_two (p q : ℕ) (hq : 0 < q) : p ^ 2 ≠ 2 * q ^ 2 := by
  sorry
```

Do not use `irrational_sqrt_two`, `Nat.Prime.irrational_sqrt` or results about multiplicities of prime factors. This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Use strong induction on `p`, generalizing `q`: `induction p using Nat.strong_induction_on generalizing q with | _ p ih => ...`. The hypothesis then reads `∀ m < p, ∀ q, 0 < q → m ^ 2 ≠ 2 * q ^ 2`.
--- hint ---
From $p^2 = 2q^2$ get $2 \mid p$ (`Nat.Prime.dvd_of_dvd_pow Nat.prime_two`), write $p = 2r$ with `obtain ⟨r, rfl⟩`, deduce $q^2 = 2r^2$, and apply the hypothesis to the pair $(q, r)$. You need $r > 0$ and $q < 2r$; both follow by `nlinarith`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem no_sqrt_two (p q : ℕ) (hq : 0 < q) : p ^ 2 ≠ 2 * q ^ 2 := by
  induction p using Nat.strong_induction_on generalizing q with
  | _ p ih =>
    intro h
    have h2 : 2 ∣ p ^ 2 := ⟨q ^ 2, h⟩
    obtain ⟨r, rfl⟩ := Nat.prime_two.dvd_of_dvd_pow h2
    -- now h : (2 * r) ^ 2 = 2 * q ^ 2
    have h' : q ^ 2 = 2 * r ^ 2 := by nlinarith
    have hr : 0 < r := by
      rcases Nat.eq_zero_or_pos r with h0 | h0
      · subst h0
        nlinarith
      · exact h0
    have hlt : q < 2 * r := by nlinarith
    exact ih q hlt r hr h'
```

The `nlinarith` calls: `h'` is linear in the monomials $q^2, r^2$; in the case $r = 0$, `h` says $0 = 2q^2$, which contradicts $q > 0$ once `nlinarith` multiplies `hq` by itself; for `hlt`, assuming $q \ge 2r$ gives $q^2 \ge 4r^2 > 2r^2$, using the product of $q - 2r \ge 0$ with $r > 0$.

Informal proof. Suppose $p^2 = 2q^2$ with $q > 0$ and $p$ minimal. Then $p$ is even, $p = 2r$, so $q^2 = 2r^2$; here $r > 0$ (else $q = 0$) and $q < p$ (since $q^2 = p^2/2 < p^2$). So $(q, r)$ is a smaller solution, a contradiction.
--- notes ---
Stretch goal: derive `Irrational (Real.sqrt 2)` from this lemma. You need to turn a rational $a/b$ with $(a/b)^2 = 2$ into natural numbers, for example with `Rat.num` and `Rat.den` and some casting lemmas.

=== PROBLEM ===
id: lean-block-sum-divisible
type: math
difficulty: 6
category: formal
title: Some Block of $n$ Integers Has Sum Divisible by $n$
source: Original · classical pigeonhole argument
tags: lean, mathlib, pigeonhole, finite sums, divisibility
time: 45 min
--- statement ---
Prove that among any integers $a_0, a_1, \dots, a_{n-1}$ there is a nonempty block of consecutive terms $a_i, a_{i+1}, \dots, a_{j-1}$ (with $0 \le i < j \le n$) whose sum is divisible by $n$.

```lean
import Mathlib

theorem block_sum_dvd (n : ℕ) (hn : 0 < n) (a : ℕ → ℤ) :
    ∃ i j, i < j ∧ j ≤ n ∧ (n : ℤ) ∣ ∑ k ∈ Finset.Ico i j, a k := by
  sorry
```

This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Look at the $n + 1$ prefix sums $S_m = \sum_{k < m} a_k$ for $m = 0, \dots, n$ and their remainders mod $n$. Mathlib's finite pigeonhole principle is `Finset.exists_ne_map_eq_of_card_lt_of_maps_to (hc : t.card < s.card) (hf : Set.MapsTo f s t) : ∃ x ∈ s, ∃ y ∈ s, x ≠ y ∧ f x = f y`.
--- hint ---
Take `s = Finset.range (n + 1)`, `t = Finset.Ico (0 : ℤ) n` and `f m = S m % n`. Equal remainders give `Int.ModEq`, and `Int.ModEq.dvd : a ≡ b [ZMOD n] → n ∣ b - a`. Finally `Finset.sum_Ico_eq_sub` rewrites a block sum as a difference of prefix sums.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem block_sum_dvd (n : ℕ) (hn : 0 < n) (a : ℕ → ℤ) :
    ∃ i j, i < j ∧ j ≤ n ∧ (n : ℤ) ∣ ∑ k ∈ Finset.Ico i j, a k := by
  -- remainders of the prefix sums S m = ∑ k < m, a k, for m = 0, ..., n
  have hmaps : ∀ m ∈ Finset.range (n + 1),
      (∑ k ∈ Finset.range m, a k) % (n : ℤ) ∈ Finset.Ico (0 : ℤ) n := by
    intro m _
    rw [Finset.mem_Ico]
    exact ⟨Int.emod_nonneg _ (by omega), Int.emod_lt_of_pos _ (by omega)⟩
  have hcard : (Finset.Ico (0 : ℤ) n).card < (Finset.range (n + 1)).card := by
    simp
  obtain ⟨x, hx, y, hy, hxy, hS⟩ := Finset.exists_ne_map_eq_of_card_lt_of_maps_to
    (f := fun m => (∑ k ∈ Finset.range m, a k) % (n : ℤ)) hcard hmaps
  have hx' := Finset.mem_range.mp hx
  have hy' := Finset.mem_range.mp hy
  rcases Nat.lt_or_gt_of_ne hxy with h | h
  · refine ⟨x, y, h, by omega, ?_⟩
    rw [Finset.sum_Ico_eq_sub _ h.le]
    exact Int.ModEq.dvd hS
  · refine ⟨y, x, h, by omega, ?_⟩
    rw [Finset.sum_Ico_eq_sub _ h.le]
    exact Int.ModEq.dvd hS.symm
```

`hcard` reduces by `simp` (using `Int.card_Ico` and `Finset.card_range`) to $n < n + 1$. `hS` says the two remainders are equal, which is the definition of `Int.ModEq`. If `exact Int.ModEq.dvd hS` does not unify because of an unreduced lambda in `hS`, add `simp only at hS` first.

Informal proof. The $n + 1$ prefix sums $S_0 = 0, S_1, \dots, S_n$ take at most $n$ remainders mod $n$, so $S_x \equiv S_y$ for some $x < y$. Then $n \mid S_y - S_x = a_x + \dots + a_{y-1}$.
--- notes ---
The bound is sharp: with $a_k = 1$ for all $k$ and only $n - 1$ terms, no block sum is divisible by $n$. The Erdős–Ginzburg–Ziv theorem (any $2n - 1$ integers contain $n$ whose sum is divisible by $n$) is a much harder relative; Mathlib has it as `ZMod.erdos_ginzburg_ziv`.

=== PROBLEM ===
id: lean-aime-1984-p1
type: math
difficulty: 6
category: formal
title: Even-Indexed Terms of a Progression (AIME 1984 P1, miniF2F)
source: AIME 1984, Problem 1 · miniF2F formalization
url: https://github.com/yangky11/miniF2F-lean4/blob/main/MiniF2F/Test/aime_1984_p1.lean
tags: lean, mathlib, aime, finite sums, minif2f
time: 30 min
--- statement ---
Find the value of $a_2+a_4+a_6+a_8+\cdots+a_{98}$ if $a_1$, $a_2$, $a_3\ldots$ is an arithmetic progression with common difference 1, and $a_1+a_2+a_3+\cdots+a_{98}=137$.

The miniF2F formalization states the answer, $93$, and asks for a proof:

```lean
import Mathlib

theorem aime_1984_p1 (u : ℕ → ℚ)
    (h₀ : ∀ n, u (n + 1) = u n + 1)
    (h₁ : ∑ k ∈ Finset.range 98, u k.succ = 137) :
    ∑ k ∈ Finset.range 49, u (2 * k.succ) = 93 := by
  sorry
```

This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
First prove the closed form $u_n = u_0 + n$ by induction. To use it as a rewrite rule without looping (the rule `u n = u 0 + n` matches its own right side), name the constant first: `obtain ⟨c, hc⟩ : ∃ c, u 0 = c := ⟨u 0, rfl⟩`, then prove `∀ n, u n = c + n`.
--- hint ---
Rewrite both sums with the closed form (`simp only [hu] at h₁ ⊢`), expand them with `Finset.sum_range_succ`, evaluate the numerals with `norm_num`, and finish with `linarith`: both the hypothesis and the goal are linear in $c$.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem aime_1984_p1 (u : ℕ → ℚ)
    (h₀ : ∀ n, u (n + 1) = u n + 1)
    (h₁ : ∑ k ∈ Finset.range 98, u k.succ = 137) :
    ∑ k ∈ Finset.range 49, u (2 * k.succ) = 93 := by
  obtain ⟨c, hc⟩ : ∃ c, u 0 = c := ⟨u 0, rfl⟩
  have hu : ∀ n : ℕ, u n = c + n := by
    intro n
    induction n with
    | zero => simp [hc]
    | succ n ih =>
      rw [h₀ n, ih]
      push_cast
      ring
  simp only [hu] at h₁ ⊢
  simp only [Finset.sum_range_succ, Finset.sum_range_zero] at h₁ ⊢
  norm_num at h₁ ⊢
  linarith
```

After expansion, `h₁` says $98c + 4851 = 137$ (as a long sum) and the goal is $49c + 2450 = 93$, so the goal is $\tfrac12$ of `h₁` plus a constant, which `linarith` finds.

Informal proof. With $a_n = a_1 + (n - 1)$, the given sum is $98a_1 + \frac{97 \cdot 98}{2} = 98a_1 + 4753 = 137$. The even-indexed sum is $\sum_{k=1}^{49}(a_1 + 2k - 1) = 49a_1 + 49^2 = 49a_1 + 2401$. Since $49 a_1 = \frac{137 - 4753}{2} = -2308$, the answer is $-2308 + 2401 = 93$. (Quicker: the odd-indexed sum is the even-indexed sum minus 49, so $2E - 49 = 137$ and $E = 93$.)
--- notes ---
Expanding a 98-term sum is heavy-handed but reliable. A cleaner proof avoids expansion: after rewriting with the closed form, split the sums with `Finset.sum_add_distrib`, evaluate constant sums with `Finset.sum_const` and `Finset.card_range`, and use Gauss's formula `Finset.sum_range_id_mul_two`. It is a good exercise in Mathlib's big-operator API.
