Lean 4 formal-proof problems, difficulty 3. Core Lean: commutativity on a custom natural-number type, list map lemmas, and an existence proof with omega.

=== PROBLEM ===
id: lean-mynat-add-comm
type: math
difficulty: 3
category: formal
title: Natural Number Game: Commutativity of Addition
source: Original · Natural Number Game style
url: https://adam.math.hhu.de/#/g/leanprover-community/nng4
tags: lean, induction, natural numbers
time: 10 min
--- statement ---
With natural numbers and addition defined from scratch (addition recurses on the second argument), prove that addition is commutative. You will need to state and prove helper lemmas yourself.

```lean
inductive MyNat where
  | zero : MyNat
  | succ : MyNat → MyNat

namespace MyNat

def add : MyNat → MyNat → MyNat
  | m, zero => m
  | m, succ n => succ (add m n)

theorem add_comm (m n : MyNat) : add m n = add n m := by
  sorry

end MyNat
```

No Mathlib is needed. You can try it in the web editor at https://live.lean-lang.org, which also has Mathlib.
--- hint ---
Induct on `n`. The base case needs $0 + m = m$, which is not true by definition; prove it first as a separate lemma (by induction on `m`).
--- hint ---
The step case needs $\operatorname{succ}(n) + m = \operatorname{succ}(n + m)$, again a lemma proved by induction on the second argument.
--- solution ---
Written for Lean 4 + Mathlib (late 2025; core Lean suffices). Not machine-checked, so small fixes may be needed. Put the two helper lemmas before `add_comm`, inside the namespace.

```lean
theorem zero_add (n : MyNat) : add zero n = n := by
  induction n with
  | zero => rfl
  | succ n ih =>
    show succ (add zero n) = succ n
    rw [ih]

theorem succ_add (m n : MyNat) : add (succ m) n = succ (add m n) := by
  induction n with
  | zero => rfl
  | succ n ih =>
    show succ (add (succ m) n) = succ (succ (add m n))
    rw [ih]

theorem add_comm (m n : MyNat) : add m n = add n m := by
  induction n with
  | zero =>
    show m = add zero m
    rw [zero_add]
  | succ n ih =>
    show succ (add m n) = add (succ n) m
    rw [ih, succ_add]
```

Informal proof. Two lemmas, each by induction on the second argument: $0 + n = n$, and $\operatorname{succ}(m) + n = \operatorname{succ}(m + n)$ (both sides equal $\operatorname{succ}(m)$ at $n = 0$, and the step applies the definition and the hypothesis). Then induct on $n$ in $m + n = n + m$: at $n = 0$ the left side is $m$ by definition and the right side is $m$ by the first lemma; in the step, $m + \operatorname{succ}(n) = \operatorname{succ}(m + n) = \operatorname{succ}(n + m) = \operatorname{succ}(n) + m$ by the definition, the hypothesis, and the second lemma.
--- notes ---
Inside `namespace MyNat`, the name `zero_add` refers to `MyNat.zero_add` even if Mathlib's general `zero_add` is also in scope.

=== PROBLEM ===
id: lean-list-map-lemmas
type: math
difficulty: 3
category: formal
title: Map Distributes over Append and Fuses
source: Original
tags: lean, induction, lists, functional programming
time: 10 min
--- statement ---
Define `map` on lists yourself and prove two standard laws: map distributes over append, and two maps fuse into one.

```lean
namespace Warmup

def mymap {α β : Type} (f : α → β) : List α → List β
  | [] => []
  | x :: xs => f x :: mymap f xs

theorem mymap_append {α β : Type} (f : α → β) (xs ys : List α) :
    mymap f (xs ++ ys) = mymap f xs ++ mymap f ys := by
  sorry

theorem mymap_mymap {α β γ : Type} (f : β → γ) (g : α → β) (xs : List α) :
    mymap f (mymap g xs) = mymap (fun x => f (g x)) xs := by
  sorry

end Warmup
```

No Mathlib is needed. You can try it in the web editor at https://live.lean-lang.org, which also has Mathlib.
--- hint ---
Both proofs are by induction on `xs`.
--- hint ---
In each case `simp [mymap]` unfolds the definition, and core simp lemmas such as `List.cons_append` handle `(x :: xs) ++ ys`. Pass the induction hypothesis to `simp` as well.
--- solution ---
Written for Lean 4 + Mathlib (late 2025; core Lean suffices). Not machine-checked, so small fixes may be needed.

```lean
theorem mymap_append {α β : Type} (f : α → β) (xs ys : List α) :
    mymap f (xs ++ ys) = mymap f xs ++ mymap f ys := by
  induction xs with
  | nil => simp [mymap]
  | cons x xs ih => simp [mymap, ih]

theorem mymap_mymap {α β γ : Type} (f : β → γ) (g : α → β) (xs : List α) :
    mymap f (mymap g xs) = mymap (fun x => f (g x)) xs := by
  induction xs with
  | nil => rfl
  | cons x xs ih => simp [mymap, ih]
```

Informal proof. For append: if $xs$ is empty both sides are $\operatorname{map} f\, ys$; otherwise $\operatorname{map} f\,((x :: xs) \mathbin{++} ys) = f x :: \operatorname{map} f\,(xs \mathbin{++} ys) = f x :: (\operatorname{map} f\, xs \mathbin{++} \operatorname{map} f\, ys)$ by the hypothesis, which is $\operatorname{map} f\,(x :: xs) \mathbin{++} \operatorname{map} f\, ys$. For fusion: the head of the left side is $f(g\,x)$ and the tails agree by the hypothesis.
--- notes ---
The library versions are `List.map_append` and `List.map_map`. Laws like these are what a compiler uses to justify fusing loops.

=== PROBLEM ===
id: lean-postage-stamps
type: math
difficulty: 3
category: formal
title: Every Amount from 8 Up Uses 3- and 5-Cent Stamps
source: Original
tags: lean, omega, existential, number theory
time: 10 min
--- statement ---
Prove that every integer amount $n \ge 8$ can be paid exactly with 3-cent and 5-cent stamps, that is, $n = 3a + 5b$ for some natural numbers $a, b$.

```lean
theorem stamps (n : Nat) (h : 8 ≤ n) : ∃ a b : Nat, n = 3 * a + 5 * b := by
  sorry
```

No Mathlib is needed. You can try it in the web editor at https://live.lean-lang.org, which also has Mathlib.
--- hint ---
`omega` cannot prove an existential statement by itself, but it can verify a candidate witness. Split on $n \bmod 3$ and give $a$ and $b$ explicitly.
--- hint ---
If $n \equiv 0$, use $b = 0$. If $n \equiv 1 \pmod 3$, then $n \ge 10$ and $n - 10$ is a multiple of 3. If $n \equiv 2$, then $n - 5$ is a multiple of 3. The case split itself can be produced with `rcases (by omega : n % 3 = 0 ∨ n % 3 = 1 ∨ n % 3 = 2) with h3 | h3 | h3`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025; core Lean suffices). Not machine-checked, so small fixes may be needed.

```lean
theorem stamps (n : Nat) (h : 8 ≤ n) : ∃ a b : Nat, n = 3 * a + 5 * b := by
  rcases (by omega : n % 3 = 0 ∨ n % 3 = 1 ∨ n % 3 = 2) with h3 | h3 | h3
  · exact ⟨n / 3, 0, by omega⟩
  · exact ⟨(n - 10) / 3, 2, by omega⟩
  · exact ⟨(n - 5) / 3, 1, by omega⟩
```

Each `by omega` proves an identity such as `n = 3 * ((n - 10) / 3) + 5 * 2` from `h3` and `h`; `omega` understands truncated subtraction and division by a numeral.

Informal proof. If $3 \mid n$, take $a = n/3$, $b = 0$. If $n \equiv 1 \pmod 3$ then $n \ge 10$ (since $n \ge 8$ and $8, 9 \not\equiv 1$), and $n = 3 \cdot \frac{n-10}{3} + 5 \cdot 2$. If $n \equiv 2 \pmod 3$ then $n = 3 \cdot \frac{n - 5}{3} + 5 \cdot 1$.
--- notes ---
The bound is sharp: 7 is not representable. In general the largest non-representable amount for coprime $p, q$ is $pq - p - q$ (Sylvester's Frobenius number).
