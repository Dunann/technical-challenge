Lean 4 formal-proof problems, difficulty 4. List lemmas that need an auxiliary lemma or a generalized induction hypothesis, first Mathlib sums, and an easy Putnam statement from PutnamBench.

=== PROBLEM ===
id: lean-list-reverse-involutive
type: math
difficulty: 4
category: formal
title: Reversing a List Twice Gives It Back
source: Original
tags: lean, induction, lists, auxiliary lemma
time: 15 min
--- statement ---
Define list reversal by $\operatorname{rev}([\,]) = [\,]$ and $\operatorname{rev}(x :: xs) = \operatorname{rev}(xs) \mathbin{++} [x]$, and prove that reversal is an involution.

```lean
namespace Warmup

def rev {α : Type} : List α → List α
  | [] => []
  | x :: xs => rev xs ++ [x]

theorem rev_rev {α : Type} (xs : List α) : rev (rev xs) = xs := by
  sorry

end Warmup
```

You may use core lemmas about `++` (such as `List.append_assoc`) but not the library's `List.reverse`. No Mathlib is needed. You can try it in the web editor at https://live.lean-lang.org, which also has Mathlib.
--- hint ---
A direct induction gets stuck at `rev (rev xs ++ [x])`. You need a lemma that says how `rev` interacts with `++`.
--- hint ---
Prove `rev (xs ++ ys) = rev ys ++ rev xs` by induction on `xs` first. With it, the step case of `rev_rev` is `rev [x] ++ rev (rev xs) = [x] ++ xs`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025; core Lean suffices). Not machine-checked, so small fixes may be needed.

```lean
theorem rev_append {α : Type} (xs ys : List α) :
    rev (xs ++ ys) = rev ys ++ rev xs := by
  induction xs with
  | nil => simp [rev]
  | cons x xs ih => simp [rev, ih]

theorem rev_rev {α : Type} (xs : List α) : rev (rev xs) = xs := by
  induction xs with
  | nil => rfl
  | cons x xs ih => simp [rev, rev_append, ih]
```

In `rev_append`, `simp` uses `List.nil_append`, `List.append_nil`, `List.cons_append` and `List.append_assoc`, all simp lemmas in core.

Informal proof. First, $\operatorname{rev}(xs \mathbin{++} ys) = \operatorname{rev}(ys) \mathbin{++} \operatorname{rev}(xs)$ by induction on $xs$: the base case is $\operatorname{rev}(ys) = \operatorname{rev}(ys) \mathbin{++} [\,]$, and the step is $\operatorname{rev}(xs \mathbin{++} ys) \mathbin{++} [x] = \operatorname{rev}(ys) \mathbin{++} (\operatorname{rev}(xs) \mathbin{++} [x])$ by associativity. Then $\operatorname{rev}(\operatorname{rev}(x :: xs)) = \operatorname{rev}(\operatorname{rev}(xs) \mathbin{++} [x]) = \operatorname{rev}[x] \mathbin{++} \operatorname{rev}(\operatorname{rev}(xs)) = [x] \mathbin{++} xs = x :: xs$.
--- notes ---
Finding the right auxiliary lemma is the main skill this exercises; the same pattern appears in almost every nontrivial induction proof. The library facts are `List.reverse_append` and `List.reverse_reverse`.

=== PROBLEM ===
id: lean-foldl-foldr-sum
type: math
difficulty: 4
category: formal
title: Left and Right Folds Give the Same Sum
source: Original
tags: lean, induction, lists, generalizing
time: 15 min
--- statement ---
Prove that summing a list of natural numbers with a left fold gives the same result as with a right fold.

```lean
theorem sum_foldl_eq_foldr (xs : List Nat) :
    xs.foldl (· + ·) 0 = xs.foldr (· + ·) 0 := by
  sorry
```

Do not use library lemmas that relate `foldl` and `foldr` or `List.sum` directly; the unfolding lemmas `List.foldl_cons`, `List.foldr_cons` and their `nil` versions are fine. No Mathlib is needed. You can try it in the web editor at https://live.lean-lang.org, which also has Mathlib.
--- hint ---
Induction on `xs` with the statement as given fails: after one step, the left fold has accumulator `0 + x`, not `0`.
--- hint ---
Prove a stronger statement with an arbitrary accumulator: `xs.foldl (· + ·) acc = acc + xs.foldr (· + ·) 0`, by `induction xs generalizing acc`. Then specialize to `acc = 0`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025; core Lean suffices). Not machine-checked, so small fixes may be needed.

```lean
theorem foldl_add (xs : List Nat) (acc : Nat) :
    xs.foldl (· + ·) acc = acc + xs.foldr (· + ·) 0 := by
  induction xs generalizing acc with
  | nil => simp
  | cons x xs ih =>
    simp only [List.foldl_cons, List.foldr_cons, ih]
    omega

theorem sum_foldl_eq_foldr (xs : List Nat) :
    xs.foldl (· + ·) 0 = xs.foldr (· + ·) 0 := by
  have h := foldl_add xs 0
  omega
```

In the `cons` case the goal after `simp only` is `acc + x + F = acc + (x + F)` where `F` is the right fold of `xs`; `omega` treats `F` as an atom. Without `generalizing acc` the induction hypothesis would only be about accumulator `acc`, and the step needs it at `acc + x`.

Informal proof. Show by induction on $xs$ that $\operatorname{foldl}(+, a, xs) = a + \operatorname{foldr}(+, 0, xs)$ for every $a$. For the empty list both sides are $a$. For $x :: xs$, $\operatorname{foldl}(+, a, x :: xs) = \operatorname{foldl}(+, a + x, xs) = (a + x) + \operatorname{foldr}(+, 0, xs)$ by the hypothesis at $a + x$, which equals $a + (x + \operatorname{foldr}(+, 0, xs)) = a + \operatorname{foldr}(+, 0, x :: xs)$. Take $a = 0$.
--- notes ---
Generalizing the induction hypothesis (here, the accumulator) is the standard fix whenever a recursive function carries extra state. The same idea proves that a tail-recursive function agrees with its naive version.

=== PROBLEM ===
id: lean-sums-odd-and-cubes
type: math
difficulty: 4
category: formal
title: Sums of Odd Numbers and of Cubes with Finset.sum
source: Original
tags: lean, mathlib, induction, finite sums
time: 15 min
--- statement ---
Prove $\sum_{i=0}^{n-1} (2i + 1) = n^2$ and Nicomachus's identity in the form $4\sum_{i=0}^{n} i^3 = \big(n(n+1)\big)^2$, using Mathlib's `Finset.sum`.

```lean
import Mathlib

theorem sum_odd (n : ℕ) : ∑ i ∈ Finset.range n, (2 * i + 1) = n ^ 2 := by
  sorry

theorem sum_cubes (n : ℕ) :
    4 * ∑ i ∈ Finset.range (n + 1), i ^ 3 = (n * (n + 1)) ^ 2 := by
  sorry
```

This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Induct on `n`. The key rewrite is `Finset.sum_range_succ : ∑ x ∈ range (n + 1), f x = ∑ x ∈ range n, f x + f n`.
--- hint ---
After rewriting with `Finset.sum_range_succ` and the induction hypothesis, what remains is a polynomial identity: `ring` proves it. For the cubes, the factor 4 sits outside the sum, so it is easier to finish with `linarith` (or `nlinarith`) using the induction hypothesis than to rewrite with it.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem sum_odd (n : ℕ) : ∑ i ∈ Finset.range n, (2 * i + 1) = n ^ 2 := by
  induction n with
  | zero => simp
  | succ n ih =>
    rw [Finset.sum_range_succ, ih]
    ring

theorem sum_cubes (n : ℕ) :
    4 * ∑ i ∈ Finset.range (n + 1), i ^ 3 = (n * (n + 1)) ^ 2 := by
  induction n with
  | zero => simp
  | succ n ih =>
    rw [Finset.sum_range_succ]
    linarith
```

In `sum_cubes`, after `rw [Finset.sum_range_succ]` the goal is `4 * (S + (n + 1) ^ 3) = ((n + 1) * (n + 1 + 1)) ^ 2` with `ih : 4 * S = (n * (n + 1)) ^ 2`, where `S` is the sum up to $n$. `linarith` normalizes both sides as polynomials (treating `S` as an atom) and finds the linear combination.

Informal proof. Odd numbers: $n^2 + (2n + 1) = (n+1)^2$. Cubes: $4\big(S_n + (n+1)^3\big) = n^2(n+1)^2 + 4(n+1)^3 = (n+1)^2(n^2 + 4n + 4) = \big((n+1)(n+2)\big)^2$.
--- notes ---
`∑ i ∈ Finset.range n, f i` is the current Mathlib notation; older code writes `∑ i in Finset.range n, f i`. The library has `Finset.sum_range_id_mul_two` for the arithmetic series.

=== PROBLEM ===
id: lean-putnam-1988-b1
type: math
difficulty: 4
category: formal
title: Composites as $xy + xz + yz + 1$ (Putnam 1988 B1)
source: Putnam 1988 B1 · PutnamBench formalization
url: https://github.com/trishullab/PutnamBench/blob/main/lean4/src/putnam_1988_b1.lean
tags: lean, mathlib, putnam, existential
time: 10 min
--- statement ---
A composite (positive integer) is a product $ab$ with $a$ and $b$ not necessarily distinct integers in $\{2, 3, 4, \dots\}$. Show that every composite is expressible as $xy + xz + yz + 1$, with $x, y, z$ positive integers.

The PutnamBench formalization:

```lean
import Mathlib

theorem putnam_1988_b1
    : ∀ a ≥ 2, ∀ b ≥ 2, ∃ x y z : ℤ, x > 0 ∧ y > 0 ∧ z > 0 ∧
      a * b = x * y + x * z + y * z + 1 := by
  sorry
```

This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Find the witnesses on paper first. Try making one of $x, y, z$ equal to 1.
--- hint ---
With $z = 1$, the expression is $xy + x + y + 1 = (x+1)(y+1)$. Then give the witnesses with `refine ⟨_, _, _, ?_, ?_, ?_, ?_⟩` and close the goals with `omega`, `norm_num` and `ring`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem putnam_1988_b1
    : ∀ a ≥ 2, ∀ b ≥ 2, ∃ x y z : ℤ, x > 0 ∧ y > 0 ∧ z > 0 ∧
      a * b = x * y + x * z + y * z + 1 := by
  intro a ha b hb
  exact ⟨a - 1, b - 1, 1, by omega, by omega, by norm_num, by ring⟩
```

Informal proof. Take $x = a - 1 \ge 1$, $y = b - 1 \ge 1$, $z = 1$. Then $xy + xz + yz + 1 = (a-1)(b-1) + (a-1) + (b-1) + 1 = ab$.
--- notes ---
PutnamBench (https://github.com/trishullab/PutnamBench) formalizes Putnam problems from 1962 on in Lean 4 and is a standard benchmark for AI theorem provers. Easy problems like this one are solved by most current provers; the hard ones remain open.
