Lean 4 formal-proof problems, difficulty 7. Olympiad and Putnam statements at the USAMO P1 / IMO P1 / Putnam A2 level, with full Lean proofs.

=== PROBLEM ===
id: lean-imo-2019-p1
type: math
difficulty: 7
category: formal
title: The Functional Equation of IMO 2019 P1 in Lean
source: IMO 2019, Problem 1
url: https://artofproblemsolving.com/wiki/index.php/2019_IMO_Problems/Problem_1
tags: lean, mathlib, imo, functional equation
time: 1 hr
--- statement ---
Let $\Z$ be the set of integers. Determine all functions $f : \Z \to \Z$ such that, for all integers $a$ and $b$,
$$f(2a) + 2f(b) = f(f(a+b)).$$

The answer is: $f \equiv 0$, or $f(z) = 2z + c$ for some constant $c$. Prove it in Lean.

```lean
import Mathlib

theorem imo2019_p1 (f : ℤ → ℤ) :
    (∀ a b, f (2 * a) + 2 * f b = f (f (a + b))) ↔
      (∀ z, f z = 0) ∨ ∃ c, ∀ z, f z = 2 * z + c := by
  sorry
```

This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Substitute $a = 0$ to get $f(0) + 2f(b) = f(f(b))$. Comparing the equation at $(a, b)$ with the one at $(0, a+b)$ gives $f(2a) + 2f(b) = f(0) + 2f(a+b)$. Now take $b = 0$ and $b = 1$.
--- hint ---
You get $f(a+1) = f(a) + d$ with $d = f(1) - f(0)$, so $f(z) = f(0) + dz$ by induction over $\Z$ (`Int.induction_on z` with three cases: $0$, $i \mapsto i + 1$, $-i \mapsto -i - 1$). Plug the linear form into $f(0) + 2f(b) = f(f(b))$ at $b = 0$ and $b = 1$.
--- hint ---
Those two equations give $d(d - 2) = 0$ and $f(0)(d - 2) = 0$. `linear_combination` proves both, and also the final identities, from the equations as written.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem imo2019_p1 (f : ℤ → ℤ) :
    (∀ a b, f (2 * a) + 2 * f b = f (f (a + b))) ↔
      (∀ z, f z = 0) ∨ ∃ c, ∀ z, f z = 2 * z + c := by
  constructor
  · intro h
    -- a = 0
    have hA : ∀ b, f 0 + 2 * f b = f (f b) := by
      intro b
      have := h 0 b
      rw [mul_zero, zero_add] at this
      exact this
    -- compare (a, b) with (0, a + b)
    have hB : ∀ a b, f (2 * a) + 2 * f b = f 0 + 2 * f (a + b) := by
      intro a b
      have h1 := h a b
      have h2 := hA (a + b)
      linarith
    -- constant differences
    have hstep : ∀ a, f (a + 1) = f a + (f 1 - f 0) := by
      intro a
      have h1 := hB a 0
      have h2 := hB a 1
      rw [add_zero] at h1
      linarith
    -- f is affine
    have hlin : ∀ z, f z = f 0 + (f 1 - f 0) * z := by
      intro z
      refine Int.induction_on z ?_ ?_ ?_
      · ring
      · intro i ih
        have := hstep i
        linarith
      · intro i ih
        have := hstep (-(i : ℤ) - 1)
        rw [sub_add_cancel] at this
        linarith
    -- plug the affine form back in at b = 0 and b = 1
    have e0 := hA 0
    have e1 := hA 1
    rw [hlin (f 0)] at e0
    rw [hlin (f 1)] at e1
    have hd : (f 1 - f 0) * (f 1 - f 0 - 2) = 0 := by linear_combination e0 - e1
    have hc : f 0 * (f 1 - f 0 - 2) = 0 := by linear_combination -e0
    rcases mul_eq_zero.mp hd with h0 | h2
    · left
      have hf0 : f 0 = 0 := by
        rcases mul_eq_zero.mp hc with h | h
        · exact h
        · omega
      intro z
      linear_combination hlin z + z * h0 + hf0
    · right
      exact ⟨f 0, fun z => by linear_combination hlin z + z * h2⟩
  · rintro (h | ⟨c, hc⟩) a b
    · simp [h]
    · simp only [hc]
      ring
```

Notes on the steps. The `linarith` calls in `hlin` work because `linarith` normalizes products such as `(f 1 - f 0) * (↑i + 1)` into monomials and treats each monomial as an atom. In Mathlib, `Int.induction_on` is the default induction principle for `ℤ`, so `induction z with | zero => ... | succ i ih => ... | pred i ih => ...` also works. The `linear_combination` coefficients can be checked by hand: for example $e_0 - e_1$ expands to $f_1^2 - 2f_0f_1 + f_0^2 - 2f_1 + 2f_0 = (f_1 - f_0)(f_1 - f_0 - 2)$.

Informal proof. Setting $a = 0$: $f(0) + 2f(b) = f(f(b))$ (A). Applying (A) to $b = a + b$ and comparing: $f(2a) + 2f(b) = f(0) + 2f(a+b)$ (B). Subtracting (B) at $b = 0$ from (B) at $b = 1$: $f(a + 1) - f(a) = f(1) - f(0) = d$, so $f(z) = c + dz$ with $c = f(0)$. In (A): $c + 2(c + db) = c + d(c + db)$ for all $b$, i.e. $2c = dc$ and $2d = d^2$. So $d = 0$ (then $c = 0$ and $f \equiv 0$) or $d = 2$ (then $f(z) = 2z + c$ for any $c$). Both families satisfy the equation: $4a + c + 2(2b + c) = 2(2(a+b) + c) + c$.
--- notes ---
miniF2F has this problem as `imo_2019_p1`, with the right side written `∀ z, f z = 0 ∨ ∃ c, ∀ z, f z = 2 * z + c`. The `∀ z` there scopes over the whole disjunction; the statement is still equivalent to the intended one, because the second disjunct does not depend on `z`, but it is a good example of how quantifier scope can silently change a formalization. Mathlib's Archive has a proof in `Archive/Imo/Imo2019Q1.lean`.

=== PROBLEM ===
id: lean-putnam-2000-a2
type: math
difficulty: 7
category: formal
title: Three Consecutive Sums of Two Squares (Putnam 2000 A2)
source: Putnam 2000 A2 · PutnamBench formalization
url: https://github.com/trishullab/PutnamBench/blob/main/lean4/src/putnam_2000_a2.lean
tags: lean, mathlib, putnam, sums of squares, existential
time: 1 hr
--- statement ---
Prove that there exist infinitely many integers $n$ such that $n, n+1, n+2$ are each the sum of the squares of two integers.

The PutnamBench formalization, in which the six square roots are packaged as a function `i : Fin 6 → ℕ`:

```lean
import Mathlib

theorem putnam_2000_a2 :
    ∀ n : ℕ,
      ∃ N : ℤ,
        ∃ i : Fin 6 → ℕ,
          N > n ∧
          N = (i 0)^2 + (i 1)^2 ∧
          N + 1 = (i 2)^2 + (i 3)^2 ∧
          N + 2 = (i 4)^2 + (i 5)^2 := by
  sorry
```

This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Look for $N$ such that $N + 1$ is a perfect square, so that $N + 1 = m^2 + 0^2$ and $N + 2 = m^2 + 1^2$. Then you only need $N = m^2 - 1$ to be a sum of two squares.
--- hint ---
Try $m = 2k^2 + 1$: then $m^2 - 1 = 4k^4 + 4k^2 = (2k^2)^2 + (2k)^2$. In Lean, give the six values as a vector `![a, b, c, d, e, f]`; `simp` evaluates entries such as `![a, b, c, d, e, f] 4`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem putnam_2000_a2 :
    ∀ n : ℕ,
      ∃ N : ℤ,
        ∃ i : Fin 6 → ℕ,
          N > n ∧
          N = (i 0)^2 + (i 1)^2 ∧
          N + 1 = (i 2)^2 + (i 3)^2 ∧
          N + 2 = (i 4)^2 + (i 5)^2 := by
  intro n
  -- k = n + 1 and N = (2k^2)^2 + (2k)^2
  refine ⟨(2 * ((n : ℤ) + 1) ^ 2) ^ 2 + (2 * ((n : ℤ) + 1)) ^ 2,
    ![2 * (n + 1) ^ 2, 2 * (n + 1), 2 * (n + 1) ^ 2 + 1, 0, 2 * (n + 1) ^ 2 + 1, 1],
    ?_, ?_, ?_, ?_⟩
  · have h1 : 2 * (n + 1) ≤ (2 * (n + 1)) ^ 2 := Nat.le_self_pow (by norm_num) _
    have h2 : (n : ℤ) < 2 * ((n : ℤ) + 1) := by omega
    have h3 : (2 * (n + 1) : ℤ) ≤ (2 * ((n : ℤ) + 1)) ^ 2 := by exact_mod_cast h1
    have h4 : (0 : ℤ) ≤ (2 * ((n : ℤ) + 1) ^ 2) ^ 2 := by positivity
    linarith
  · simp <;> ring
  · simp <;> ring
  · simp <;> ring
```

`Nat.le_self_pow (hn : n ≠ 0) (m : ℕ) : m ≤ m ^ n` is in core Lean. The pattern `simp <;> ring` runs `ring` only if `simp` leaves a goal, so it is safe whether or not `simp` already closes the equation. If your Mathlib version's `simp` does not evaluate `![...] 4`, state the values explicitly with `show`, for example `show _ + 2 = ((2 * (n + 1) ^ 2 + 1 : ℕ) : ℤ) ^ 2 + ((1 : ℕ) : ℤ) ^ 2`, then `push_cast; ring`.

Informal proof. For every $k \ge 1$ let $N = 4k^4 + 4k^2$. Then $N = (2k^2)^2 + (2k)^2$, $N + 1 = (2k^2 + 1)^2 + 0^2$ and $N + 2 = (2k^2+1)^2 + 1^2$. Since $N \ge 4k^2 > k$, taking $k = n + 1$ gives such an $N > n$ for every $n$, so there are infinitely many.
--- notes ---
The formal difficulty is mostly bookkeeping: casts between `ℕ` and `ℤ`, and evaluating the vector entries. Packaging witnesses as `Fin 6 → ℕ` is a PutnamBench convention that keeps statements uniform; you could restate the problem with six separate existentials and compare how the proof changes.

=== PROBLEM ===
id: lean-usamo-1978-p1
type: math
difficulty: 7
category: formal
title: Maximum of $e$ Given Sum and Sum of Squares (USAMO 1978 P1)
source: USAMO 1978, Problem 1
url: https://artofproblemsolving.com/wiki/index.php/1978_USAMO_Problems/Problem_1
tags: lean, mathlib, usamo, inequalities, nlinarith
time: 45 min
--- statement ---
Given that $a,b,c,d,e$ are real numbers such that
$$a+b+c+d+e=8, \qquad a^2+b^2+c^2+d^2+e^2=16,$$
determine the maximum value of $e$.

The answer is $\frac{16}{5}$. Formalize "maximum" with Mathlib's `IsGreatest S x` (which means $x \in S$ and $x$ is an upper bound of $S$) and prove it:

```lean
import Mathlib

theorem usamo_1978_p1 :
    IsGreatest {e : ℝ | ∃ a b c d : ℝ, a + b + c + d + e = 8 ∧
      a ^ 2 + b ^ 2 + c ^ 2 + d ^ 2 + e ^ 2 = 16} (16 / 5) := by
  sorry
```

This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
`constructor` splits the goal. For membership, find $a = b = c = d$ that attain $e = \frac{16}{5}$ and check with `norm_num`.
--- hint ---
For the bound, the informal proof is Cauchy–Schwarz: $(8 - e)^2 = (a+b+c+d)^2 \le 4(a^2+b^2+c^2+d^2) = 4(16 - e^2)$. In Lean, eliminate $d$ with `have hd : d = 8 - e - a - b - c := by linarith` and `subst hd`.
--- hint ---
Cauchy–Schwarz for four numbers is the identity $4\sum x_i^2 - (\sum x_i)^2 = \sum_{i<j}(x_i - x_j)^2$. Give `nlinarith` the six squares $(x_i - x_j)^2 \ge 0$ (written in terms of $a, b, c, e$ after the substitution) together with `sq_nonneg (5 * e - 16)`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem usamo_1978_p1 :
    IsGreatest {e : ℝ | ∃ a b c d : ℝ, a + b + c + d + e = 8 ∧
      a ^ 2 + b ^ 2 + c ^ 2 + d ^ 2 + e ^ 2 = 16} (16 / 5) := by
  constructor
  · exact ⟨6 / 5, 6 / 5, 6 / 5, 6 / 5, by norm_num, by norm_num⟩
  · rintro e ⟨a, b, c, d, h1, h2⟩
    have hd : d = 8 - e - a - b - c := by linarith
    subst hd
    nlinarith [sq_nonneg (a - b), sq_nonneg (a - c), sq_nonneg (b - c),
      sq_nonneg (2 * a + b + c + e - 8), sq_nonneg (a + 2 * b + c + e - 8),
      sq_nonneg (a + b + 2 * c + e - 8), sq_nonneg (5 * e - 16)]
```

The last three squares are $(a - d)^2$, $(b - d)^2$, $(c - d)^2$ with $d = 8 - e - a - b - c$. Their sum with the first three equals $4(a^2+b^2+c^2+d^2) - (8-e)^2 = 4(16 - e^2) - (8 - e)^2 = 16e - 5e^2$ by `h2`. If $e > \frac{16}{5}$, then $5e^2 - 16e = \frac15(5e-16)^2 + \frac{16}{5}(5e - 16) > 0$, a contradiction; this is a linear combination of the hint terms, the hypothesis and the negated goal, which is exactly what `nlinarith` searches for.

Informal proof. By Cauchy–Schwarz, $(8-e)^2 = (a+b+c+d)^2 \le 4(a^2+b^2+c^2+d^2) = 4(16 - e^2)$, so $5e^2 - 16e \le 0$ and $0 \le e \le \frac{16}{5}$. Equality holds for $a = b = c = d = \frac65$, $e = \frac{16}{5}$: the sum is $\frac{24}{5} + \frac{16}{5} = 8$ and the sum of squares is $\frac{144}{25} + \frac{256}{25} = 16$.
--- notes ---
`nlinarith` succeeds here only because the right square terms are supplied; finding such certificates automatically is a sum-of-squares problem. The `polyrith` tactic (which calls an external Gröbner-basis service) and the SOS approach are worth reading about.
