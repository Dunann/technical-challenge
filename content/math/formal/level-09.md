Lean 4 formal-proof problems, difficulty 9. Multi-hour formalizations: Vieta jumping (IMO 1988 P6) and the Erdős–Szekeres theorem. Solutions are proof plans with Lean skeletons.

=== PROBLEM ===
id: lean-imo-1988-p6
type: math
difficulty: 9
category: formal
title: Vieta Jumping in Lean (IMO 1988 P6)
source: IMO 1988, Problem 6 · Compfiles formalization
url: https://artofproblemsolving.com/wiki/index.php/1988_IMO_Problems/Problem_6
tags: lean, mathlib, imo, vieta jumping, strong induction
time: 4 hr
--- statement ---
Let $a$ and $b$ be positive integers such that $ab + 1$ divides $a^2 + b^2$. Show that $\dfrac{a^2 + b^2}{ab + 1}$ is the square of an integer.

The Compfiles formalization (it also allows $a = 0$ or $b = 0$, where the claim is trivial):

```lean
import Mathlib

theorem imo1988_p6 {a b : ℕ} (h : a * b + 1 ∣ a ^ 2 + b ^ 2) :
    ∃ d, d ^ 2 = (a ^ 2 + b ^ 2) / (a * b + 1) := by
  sorry
```

Do not import Mathlib's Archive solution (`Archive/Imo/Imo1988Q6.lean`) or its lemma `constant_descent_vieta_jumping`. This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Fix the quotient $k$. Then $x^2 + y^2 = k(xy + 1)$ is a quadratic in $x$; if $(x, y)$ is a solution, so is $(ky - x, y)$. The plan is a descent on $x + y$.
--- hint ---
Formulate the descent as a separate lemma, for fixed $k$: `∀ s x y : ℕ, x + y = s → x ^ 2 + y ^ 2 = k * (x * y + 1) → ∃ d, d ^ 2 = k`, proved by `induction s using Nat.strong_induction_on`. Inside, use Mathlib's `wlog hxy : y ≤ x` to assume $y \le x$.
--- hint ---
If $y = 0$ then $k = x^2$. Otherwise let $x' = ky - x$ (an integer). Show $x' x = y^2 - k$, then $x' \ge 0$ (if $x' \le -1$, the right side $k(x'y+1)$ is $\le 0$) and $x' < y \le x$ (since $x x' = y^2 - k < y^2 \le xy$). Then $(x', y)$ is a solution with smaller sum. Do this step in `ℤ` and convert back with `Int.toNat`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). This is a proof plan with a skeleton; it has not been machine-checked.

Plan:

1. **Reduce to the quotient.** From `h` obtain `k` with `a ^ 2 + b ^ 2 = (a * b + 1) * k`. Then `(a ^ 2 + b ^ 2) / (a * b + 1) = k` by `Nat.mul_div_cancel_left _ (Nat.succ_pos _)`, so it suffices to show $k$ is a square.
2. **Descent lemma** for fixed $k$, by strong induction on $s = x + y$:
   - `wlog hxy : y ≤ x` (the other case follows by swapping $x$ and $y$, using `add_comm` and `mul_comm`).
   - **Case $y = 0$:** the equation is $x^2 = k$; take $d = x$.
   - **Case $y \ge 1$:** then $k \ge 1$ (if $k = 0$ then $x^2 + y^2 = 0$). Work in `ℤ` (`zify` or `push_cast` on the equation). Let $x' = ky - x$.
     - The pair $(x', y)$ is a solution: $x'^2 + y^2 = k(x'y + 1)$. This is `linear_combination` of the original equation (expand $(ky - x)^2$).
     - $x x' = y^2 - k$: again a `linear_combination`.
     - $x' \ge 0$: by contradiction; if $x' \le -1$ then $x'y + 1 \le 1 - y \le 0$, so $k(x'y + 1) \le 0 < x'^2 + y^2$. `nlinarith` with the products of the hypotheses.
     - $x' < x$: from $x x' = y^2 - k < y^2 \le xy$, so $x' < y \le x$ (`nlinarith`).
     - Apply the induction hypothesis to $s' = x'.\mathrm{toNat} + y < s$, using `Int.toNat_of_nonneg` to move the solution back to `ℕ`.
3. **Finish:** apply the descent lemma to $(a, b)$ and $s = a + b$.

```lean
theorem descent (k : ℕ) :
    ∀ s x y : ℕ, x + y = s → x ^ 2 + y ^ 2 = k * (x * y + 1) → ∃ d, d ^ 2 = k := by
  intro s
  induction s using Nat.strong_induction_on with
  | _ s ih =>
    intro x y hs hxy
    sorry -- step 2

theorem imo1988_p6 {a b : ℕ} (h : a * b + 1 ∣ a ^ 2 + b ^ 2) :
    ∃ d, d ^ 2 = (a ^ 2 + b ^ 2) / (a * b + 1) := by
  obtain ⟨k, hk⟩ := h
  rw [hk, Nat.mul_div_cancel_left _ (Nat.succ_pos (a * b))]
  exact descent k (a + b) a b rfl (by rw [hk]; ring)
```

The last line needs `a ^ 2 + b ^ 2 = k * (a * b + 1)` from `hk : a ^ 2 + b ^ 2 = (a * b + 1) * k`; `rw [hk]; ring` or `by linarith [hk]` gives it.

Informal proof. Let $k = \frac{a^2+b^2}{ab+1}$ and suppose $k$ is not a square. Among all pairs $(x, y)$ of nonnegative integers with $x^2 + y^2 = k(xy+1)$, choose one with $x + y$ minimal and $x \ge y$. If $y = 0$ then $k = x^2$, a contradiction. Otherwise $x' = ky - x$ is the other root of $X^2 - kyX + (y^2 - k) = 0$, so $x' = (y^2 - k)/x$. If $x' < 0$ then $x'y + 1 \le 0$ and $x'^2 + y^2 = k(x'y + 1) \le 0$, impossible; if $x' = 0$ then $k = y^2$, impossible; so $x' > 0$, and $x' = (y^2 - k)/x < y^2/x \le y \le x$. Then $(x', y)$ has a smaller sum, contradicting minimality. (The Lean plan runs the same descent positively: it keeps $x' = 0$ as a valid smaller solution and stops at $y = 0$.)
--- notes ---
This problem is famous because few of the strongest contestants solved it in 1988, and it popularized Vieta jumping. Mathlib's Archive proves it through an abstract lemma, `constant_descent_vieta_jumping`, that handles all problems of this shape; after your proof, read it to see how the descent is packaged once and reused.

=== PROBLEM ===
id: lean-erdos-szekeres
type: math
difficulty: 9
category: formal
title: Formalize the Erdős–Szekeres Theorem
source: Original · Erdős and Szekeres (1935), Seidenberg's proof (1959)
url: https://en.wikipedia.org/wiki/Erd%C5%91s%E2%80%93Szekeres_theorem
tags: lean, mathlib, combinatorics, pigeonhole, sequences
time: 5 hr
--- statement ---
Prove that every sequence of more than $rs$ distinct real numbers has an increasing subsequence of length $r + 1$ or a decreasing subsequence of length $s + 1$.

A subsequence is modeled as a finite set of indices on which the sequence is strictly monotone:

```lean
import Mathlib

theorem erdos_szekeres' {n r s : ℕ} (f : Fin n → ℝ) (hf : Function.Injective f)
    (hn : r * s < n) :
    (∃ t : Finset (Fin n), r < t.card ∧ StrictMonoOn f t) ∨
      ∃ t : Finset (Fin n), s < t.card ∧ StrictAntiOn f t := by
  sorry
```

Mathlib's library does not contain this theorem; its Archive does (`Archive/Wiedijk100Theorems/AscendingDescendingSequences.lean`), so do not copy from there until you are done. This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Seidenberg's labeling: for each index $i$ let $\operatorname{inc}(i)$ be the length of the longest increasing subsequence ending at $i$ and $\operatorname{dec}(i)$ the length of the longest decreasing one ending at $i$. The map $i \mapsto (\operatorname{inc}(i), \operatorname{dec}(i))$ is injective.
--- hint ---
Define $\operatorname{inc}(i)$ as the maximum of `t.card` over the finite set of `t : Finset (Fin n)` with `i ∈ t`, every element of `t` at most `i`, and `StrictMonoOn f t`. A `Finset.filter` on `Finset.univ.powerset` gives that set; it is nonempty because `{i}` belongs to it.
--- hint ---
If neither conclusion holds, every label lies in $[1, r] \times [1, s]$, which has $rs < n$ elements; `Finset.card_le_card_of_injOn` then gives a contradiction.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). This is a proof plan; it has not been machine-checked.

Plan (Seidenberg's proof):

1. **Definitions.** For `i : Fin n`, let `incSets i` be `Finset.univ.powerset.filter (fun t => i ∈ t ∧ (∀ j ∈ t, j ≤ i) ∧ StrictMonoOn f t)`, and `inc i := (incSets i).sup Finset.card` (or `Finset.max'` of the image of `Finset.card`). Define `decSets` and `dec` the same way with `StrictAntiOn`. Use `classical` for decidability.
2. **Basic facts.**
   - `{i} ∈ incSets i`, so `1 ≤ inc i` (`Finset.le_sup`).
   - There is `t ∈ incSets i` with `t.card = inc i` (`Finset.exists_mem_eq_sup` for a nonempty finset).
3. **Extension lemma.** If `i < j` and `f i < f j`, then `inc i < inc j`: take an optimal `t` for `i`, then `insert j t ∈ incSets j` (every element of `t` is at most `i < j`, and `f` increases along it since `f k ≤ f i < f j` for `k ∈ t`), and its card is `t.card + 1` because `j ∉ t`. Similarly `f i > f j` gives `dec i < dec j`.
4. **Injectivity of labels.** For `i ≠ j`, assume `i < j` (`lt_or_gt_of_ne`). By injectivity `f i ≠ f j`, so one of the two extension lemmas applies and the labels differ.
5. **Bounds.** If `r < inc i` for some `i`, the optimal `t` is the increasing witness; so in the negated situation `inc i ≤ r` and `dec i ≤ s` for all `i`.
6. **Pigeonhole.** The labels map `Finset.univ` injectively into `Finset.Icc 1 r ×ˢ Finset.Icc 1 s`, whose card is `r * s` (`Finset.card_product`, `Nat.card_Icc`). So `n ≤ r * s` (`Finset.card_le_card_of_injOn`, and `Finset.card_univ`, `Fintype.card_fin`), contradicting `hn`.

Skeleton of the top level:

```lean
theorem erdos_szekeres' {n r s : ℕ} (f : Fin n → ℝ) (hf : Function.Injective f)
    (hn : r * s < n) :
    (∃ t : Finset (Fin n), r < t.card ∧ StrictMonoOn f t) ∨
      ∃ t : Finset (Fin n), s < t.card ∧ StrictAntiOn f t := by
  classical
  by_contra hcon
  push_neg at hcon
  obtain ⟨hinc, hdec⟩ := hcon
  -- hinc : ∀ t, r < t.card → ¬StrictMonoOn f ↑t, and hdec likewise
  -- define inc, dec; prove steps 2 to 6
  sorry
```

Where the effort goes: steps 1 and 3. Working with `StrictMonoOn f ↑(insert j t)` needs `Finset.coe_insert` and `Set.mem_insert_iff`; the cleanest route is to prove a small lemma "if `StrictMonoOn f t`, every element of `t` is below `j`, and `f k < f j` for all `k ∈ t`, then `StrictMonoOn f (insert j t)`" once and use it twice (its antitone twin for `dec`).

Informal proof. Label each index $i$ with $(\operatorname{inc}(i), \operatorname{dec}(i))$. For $i < j$, if $f(i) < f(j)$ then appending $j$ to a longest increasing subsequence ending at $i$ shows $\operatorname{inc}(j) > \operatorname{inc}(i)$; if $f(i) > f(j)$ then $\operatorname{dec}(j) > \operatorname{dec}(i)$. So the $n$ labels are distinct. If there were no increasing subsequence of length $r+1$ and no decreasing one of length $s+1$, all labels would lie in $\{1, \dots, r\} \times \{1, \dots, s\}$, so $n \le rs$.
--- notes ---
The bound is sharp: concatenate $r$ decreasing blocks of length $s$, each block lying entirely above the previous one. The result has $rs$ terms, its longest increasing subsequence has length $r$ (one term per block) and its longest decreasing subsequence has length $s$. Formalizing that construction is a good companion exercise.
