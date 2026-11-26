Lean 4 formal-proof problems, difficulty 2. Core Lean warm-ups: induction on a custom natural-number type, simple list lemmas, and one-tactic goals.

=== PROBLEM ===
id: lean-mynat-zero-add-assoc
type: math
difficulty: 2
category: formal
title: Natural Number Game Warm-Up: `zero_add` and `add_assoc`
source: Original · Natural Number Game style
url: https://adam.math.hhu.de/#/g/leanprover-community/nng4
tags: lean, induction, natural numbers
time: 5 min
--- statement ---
Define the natural numbers from scratch and addition by recursion on the second argument:
$m + 0 = m$ and $m + \operatorname{succ}(n) = \operatorname{succ}(m + n)$. Prove that $0 + n = n$ and that addition is associative.

```lean
inductive MyNat where
  | zero : MyNat
  | succ : MyNat → MyNat

namespace MyNat

def add : MyNat → MyNat → MyNat
  | m, zero => m
  | m, succ n => succ (add m n)

theorem zero_add (n : MyNat) : add zero n = n := by
  sorry

theorem add_assoc (a b c : MyNat) : add (add a b) c = add a (add b c) := by
  sorry

end MyNat
```

Replace each `sorry` with a proof. No Mathlib is needed (the file needs no imports). You can try it in the web editor at https://live.lean-lang.org, which also has Mathlib.
--- hint ---
`add` recurses on its second argument, so do induction on the second argument: `n` in `zero_add` and `c` in `add_assoc`. The syntax is `induction n with | zero => ... | succ n ih => ...`.
--- hint ---
The base cases hold by computation, so `rfl` closes them. In the step case, `add zero (succ n)` is by definition `succ (add zero n)`; the tactic `show succ (add zero n) = succ n` changes the goal to that form, and then `rw [ih]` finishes.
--- solution ---
Written for Lean 4 + Mathlib (late 2025; this one needs only core Lean). Not machine-checked, so small fixes may be needed.

```lean
theorem zero_add (n : MyNat) : add zero n = n := by
  induction n with
  | zero => rfl
  | succ n ih =>
    show succ (add zero n) = succ n
    rw [ih]

theorem add_assoc (a b c : MyNat) : add (add a b) c = add a (add b c) := by
  induction c with
  | zero => rfl
  | succ c ih =>
    show succ (add (add a b) c) = succ (add a (add b c))
    rw [ih]
```

`simp [add, ih]` also closes both step cases: it unfolds `add` on `succ` and then rewrites with the induction hypothesis.

Informal proof. For `zero_add`, induct on $n$: $0 + 0 = 0$ by the first defining equation, and $0 + \operatorname{succ}(n) = \operatorname{succ}(0 + n) = \operatorname{succ}(n)$ by the second equation and the induction hypothesis. For associativity, induct on $c$: both sides equal $a + b$ when $c = 0$, and $(a+b) + \operatorname{succ}(c) = \operatorname{succ}((a+b)+c) = \operatorname{succ}(a+(b+c)) = a + \operatorname{succ}(b + c) = a + (b + \operatorname{succ}(c))$.
--- notes ---
The Natural Number Game (linked above) builds all of Peano arithmetic this way in a guided browser game. It is the standard first contact with Lean 4 tactics.

=== PROBLEM ===
id: lean-tactic-warmups
type: math
difficulty: 2
category: formal
title: Six One-Tactic Warm-Ups
source: Original
tags: lean, decide, omega, logic
time: 5 min
--- statement ---
Each goal below can be closed by a single tactic or a single term. Find one for each.

```lean
example : 2 ^ 10 = 1024 := by sorry

example : 123456 * 654321 % 7 = 5 := by sorry

example (a b : Nat) (h₁ : a + 3 ≤ b) (h₂ : b < 10) : a < 7 := by sorry

example (x : Int) (h : 3 * x + 2 = 17) : x = 5 := by sorry

example (p q : Prop) (hp : p) (hq : q) : (p ∧ q) ∧ (q ∨ ¬p) := by sorry

example (n : Nat) : n % 2 = 0 ∨ n % 2 = 1 := by sorry
```

No Mathlib is needed. You can try it in the web editor at https://live.lean-lang.org, which also has Mathlib.
--- hint ---
Closed statements about specific numbers can be checked by computation: try `decide` or `rfl`.
--- hint ---
`omega` is a complete decision procedure for linear arithmetic over `Nat` and `Int`, including `%` and `/` by numerals. For the logic goal, build the proof term with anonymous constructors `⟨_, _⟩` and `Or.inl`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025; core Lean suffices). Not machine-checked, so small fixes may be needed.

```lean
example : 2 ^ 10 = 1024 := by decide

example : 123456 * 654321 % 7 = 5 := by decide

example (a b : Nat) (h₁ : a + 3 ≤ b) (h₂ : b < 10) : a < 7 := by omega

example (x : Int) (h : 3 * x + 2 = 17) : x = 5 := by omega

example (p q : Prop) (hp : p) (hq : q) : (p ∧ q) ∧ (q ∨ ¬p) :=
  ⟨⟨hp, hq⟩, Or.inl hq⟩

example (n : Nat) : n % 2 = 0 ∨ n % 2 = 1 := by omega
```

`rfl` and `norm_num` (Mathlib) also work for the first two. Informally: $2^{10} = 1024$; $123456 = 7 \cdot 17636 + 4$ and $654321 = 7 \cdot 93474 + 3$, so the product is $\equiv 4 \cdot 3 = 12 \equiv 5 \pmod 7$; $a + 3 \le b \le 9$ gives $a \le 6$; $3x = 15$ gives $x = 5$; and every remainder mod 2 is 0 or 1.
--- notes ---
`decide` asks Lean's kernel to evaluate a `Decidable` instance, so it works only for closed, small computations. `omega` handles variables but only linear arithmetic; a product of two variables is treated as an opaque atom.

=== PROBLEM ===
id: lean-list-length-append
type: math
difficulty: 2
category: formal
title: Length of an Append, by Induction
source: Original
tags: lean, induction, lists
time: 5 min
--- statement ---
Define list length and list append yourself and prove that the length of $xs \mathbin{++} ys$ is the sum of the lengths.

```lean
namespace Warmup

def len {α : Type} : List α → Nat
  | [] => 0
  | _ :: xs => len xs + 1

def app {α : Type} : List α → List α → List α
  | [], ys => ys
  | x :: xs, ys => x :: app xs ys

theorem len_app {α : Type} (xs ys : List α) :
    len (app xs ys) = len xs + len ys := by
  sorry

end Warmup
```

No Mathlib is needed. You can try it in the web editor at https://live.lean-lang.org, which also has Mathlib.
--- hint ---
`app` recurses on its first argument, so induct on `xs`: `induction xs with | nil => ... | cons x xs ih => ...`.
--- hint ---
In the `cons` case, `simp only [len, app, ih]` unfolds the definitions and uses the induction hypothesis. What remains is a rearrangement of sums, which `omega` proves.
--- solution ---
Written for Lean 4 + Mathlib (late 2025; core Lean suffices). Not machine-checked, so small fixes may be needed.

```lean
theorem len_app {α : Type} (xs ys : List α) :
    len (app xs ys) = len xs + len ys := by
  induction xs with
  | nil => simp [len, app]
  | cons x xs ih =>
    simp only [len, app, ih]
    omega
```

After `simp only`, the `cons` goal is `len xs + len ys + 1 = len xs + 1 + len ys`, which `omega` closes by treating `len xs` and `len ys` as atoms.

Informal proof. Induct on $xs$. For the empty list, $\operatorname{app}([\,], ys) = ys$ and $\operatorname{len}([\,]) = 0$. For $x :: xs$, $\operatorname{len}(\operatorname{app}(x :: xs, ys)) = \operatorname{len}(\operatorname{app}(xs, ys)) + 1 = \operatorname{len}(xs) + \operatorname{len}(ys) + 1$, which equals $\operatorname{len}(x :: xs) + \operatorname{len}(ys)$.
--- notes ---
The library versions are `List.length` and `List.append`, and the lemma is `List.length_append`, which `simp` uses automatically.
