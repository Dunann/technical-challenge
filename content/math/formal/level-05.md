Lean 4 formal-proof problems, difficulty 5. Cantor's theorem and easy olympiad and Putnam statements taken from miniF2F and PutnamBench.

=== PROBLEM ===
id: lean-cantor-no-surjection
type: math
difficulty: 5
category: formal
title: Cantor's Theorem: No Surjection onto the Power Set
source: Original · classical theorem
url: https://en.wikipedia.org/wiki/Cantor%27s_theorem
tags: lean, mathlib, sets, diagonal argument
time: 15 min
--- statement ---
Prove that for every type $\alpha$, no function $f : \alpha \to \mathcal{P}(\alpha)$ is surjective.

```lean
import Mathlib

theorem cantor_no_surjection {α : Type} (f : α → Set α) :
    ¬ Function.Surjective f := by
  sorry
```

Do not use Mathlib's `Function.cantor_surjective`. This needs Mathlib (for `Set`). You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Use the diagonal set $D = \{x \mid x \notin f(x)\}$. Surjectivity gives some $a$ with $f(a) = D$: `obtain ⟨a, ha⟩ := hf {x | x ∉ f x}`.
--- hint ---
Split on whether $a \in f(a)$ with `by_cases h : a ∈ f a`. Membership in a set-builder set unfolds with `Set.mem_setOf_eq`, and `rw [ha]` or `rw [ha] at h'` moves between `f a` and the set-builder form.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem cantor_no_surjection {α : Type} (f : α → Set α) :
    ¬ Function.Surjective f := by
  intro hf
  obtain ⟨a, ha⟩ := hf {x | x ∉ f x}
  by_cases h : a ∈ f a
  · have h2 := h
    rw [ha] at h2
    simp only [Set.mem_setOf_eq] at h2
    exact h2 h
  · apply h
    rw [ha]
    exact h
```

In the first case `h2 : a ∈ {x | x ∉ f x}` simplifies to `a ∉ f a`, contradicting `h`. In the second case the goal `a ∈ f a` becomes `a ∈ {x | x ∉ f x}` after `rw [ha]`, which is `h` by definition.

Informal proof. Suppose $f$ is onto and let $D = \{x : x \notin f(x)\}$. Pick $a$ with $f(a) = D$. If $a \in f(a) = D$ then $a \notin f(a)$; if $a \notin f(a)$ then $a \in D = f(a)$. Either way we have a contradiction.
--- notes ---
Mathlib's own proof is a one-liner: `iff_not_self <| .of_eq <| congrArg (a ∈ ·) ha`, using that $a \in f(a) \leftrightarrow a \notin f(a)$ is impossible. Try to reproduce it as a term-mode proof.

=== PROBLEM ===
id: lean-imo-1959-p1
type: math
difficulty: 5
category: formal
title: $(21n+4)/(14n+3)$ Is Irreducible (IMO 1959 P1, miniF2F)
source: IMO 1959, Problem 1 · miniF2F formalization
url: https://github.com/yangky11/miniF2F-lean4/blob/main/MiniF2F/Test/imo_1959_p1.lean
tags: lean, mathlib, imo, gcd, minif2f
time: 20 min
--- statement ---
Prove that the fraction $\dfrac{21n+4}{14n+3}$ is irreducible for every natural number $n$.

The miniF2F formalization (its `open` line is omitted; it is not needed):

```lean
import Mathlib

theorem imo_1959_p1 (n : ℕ) (h₀ : 0 < n) :
    Nat.gcd (21 * n + 4) (14 * n + 3) = 1 := by
  sorry
```

This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
On paper: find integers $u, v$ with $u(21n+4) + v(14n+3) = 1$.
--- hint ---
$3(14n+3) - 2(21n+4) = 1$. Mathlib's `IsCoprime a b` is defined as `∃ u v, u * a + v * b = 1`, and `Nat.isCoprime_iff_coprime : IsCoprime (m : ℤ) n ↔ Nat.Coprime m n` converts it back to a statement about `Nat.gcd`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem imo_1959_p1 (n : ℕ) (h₀ : 0 < n) :
    Nat.gcd (21 * n + 4) (14 * n + 3) = 1 := by
  have h : IsCoprime ((21 * n + 4 : ℕ) : ℤ) ((14 * n + 3 : ℕ) : ℤ) :=
    ⟨-2, 3, by push_cast; ring⟩
  exact Nat.isCoprime_iff_coprime.mp h
```

`Nat.Coprime m n` is by definition `Nat.gcd m n = 1`, so `exact` accepts the result. The hypothesis `h₀` is not needed. An alternative proof uses the Euclidean algorithm: $\gcd(21n+4, 14n+3) = \gcd(7n+1, 14n+3) = \gcd(7n+1, 1) = 1$, with `Nat.gcd_comm` and core lemmas such as `Nat.gcd_add_self_right`.

Informal proof. Any common divisor $d$ of $21n+4$ and $14n+3$ divides $3(14n+3) - 2(21n+4) = 1$, so $d = 1$.
--- notes ---
miniF2F (https://github.com/openai/miniF2F, Lean 4 port at https://github.com/yangky11/miniF2F-lean4) has 488 competition statements split into valid and test halves. Mathlib's Archive also contains a proof, `Archive/Imo/Imo1959Q1.lean`, worth comparing after you finish.

=== PROBLEM ===
id: lean-imo-1964-p1b
type: math
difficulty: 5
category: formal
title: $7$ Never Divides $2^n + 1$ (IMO 1964 P1b, miniF2F)
source: IMO 1964, Problem 1(b) · miniF2F formalization
url: https://github.com/yangky11/miniF2F-lean4/blob/main/MiniF2F/Valid/imo_1964_p1_2.lean
tags: lean, mathlib, imo, modular arithmetic, minif2f
time: 20 min
--- statement ---
Prove that there is no positive integer $n$ for which $2^n + 1$ is divisible by $7$. The miniF2F version allows every natural number $n$:

```lean
import Mathlib

theorem imo_1964_p1_2 (n : ℕ) : ¬ 7 ∣ 2 ^ n + 1 := by
  sorry
```

This needs Mathlib (core Lean is also enough if you use `Nat.pow_succ`). You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Powers of 2 modulo 7 cycle through $1, 2, 4$. First prove, by induction on $m$, that `2 ^ m % 7 = 1 ∨ 2 ^ m % 7 = 2 ∨ 2 ^ m % 7 = 4`.
--- hint ---
In the induction step, rewrite `2 ^ (k + 1)` as `2 ^ k * 2` with `pow_succ`; then `omega` finishes, treating `2 ^ k` as an atom. For the final step, `omega` also understands `¬ 7 ∣ x + 1`.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem imo_1964_p1_2 (n : ℕ) : ¬ 7 ∣ 2 ^ n + 1 := by
  have key : ∀ m : ℕ, 2 ^ m % 7 = 1 ∨ 2 ^ m % 7 = 2 ∨ 2 ^ m % 7 = 4 := by
    intro m
    induction m with
    | zero => decide
    | succ k ih =>
      rw [pow_succ]
      omega
  have := key n
  omega
```

The helper is stated for a fresh variable `m` so that the induction does not drag the hypothesis about `n` along.

Informal proof. By induction $2^m \bmod 7 \in \{1, 2, 4\}$: it is $1$ at $m = 0$, and doubling maps $1 \mapsto 2$, $2 \mapsto 4$, $4 \mapsto 8 \equiv 1$. Hence $2^n + 1 \bmod 7 \in \{2, 3, 5\}$, never $0$.
--- notes ---
Part (a) of the same problem asks for all $n$ with $7 \mid 2^n - 1$ (answer: $3 \mid n$). A good follow-up exercise is to formalize it as `∀ n, 7 ∣ 2 ^ n - 1 ↔ 3 ∣ n`; the natural-number subtraction needs a little care.

=== PROBLEM ===
id: lean-putnam-2008-a1
type: math
difficulty: 5
category: formal
title: A Cocycle Is a Coboundary (Putnam 2008 A1)
source: Putnam 2008 A1 · PutnamBench formalization
url: https://github.com/trishullab/PutnamBench/blob/main/lean4/src/putnam_2008_a1.lean
tags: lean, mathlib, putnam, functional equation
time: 15 min
--- statement ---
Let $f : \R^2 \to \R$ be a function such that $f(x,y) + f(y,z) + f(z,x) = 0$ for all real numbers $x$, $y$, and $z$. Prove that there exists a function $g : \R \to \R$ such that $f(x,y) = g(x) - g(y)$ for all real numbers $x$ and $y$.

The PutnamBench formalization:

```lean
import Mathlib

theorem putnam_2008_a1
    (f : ℝ → ℝ → ℝ)
    (hf : ∀ x y z : ℝ, f x y + f y z + f z x = 0) :
    ∃ g : ℝ → ℝ, ∀ x y : ℝ, f x y = g x - g y := by
  sorry
```

This needs Mathlib. You can try it in the web editor at https://live.lean-lang.org, which has Mathlib.
--- hint ---
Guess $g$ by fixing one argument of $f$ at $0$.
--- hint ---
With $g(x) = f(x, 0)$, the instances `hf x y 0`, `hf 0 0 0` and `hf x 0 0` are three linear equations from which `linarith` derives the goal. Use `show f x y = f x 0 - f y 0` first so that `linarith` sees the beta-reduced goal.
--- solution ---
Written for Lean 4 + Mathlib (late 2025). Not machine-checked, so small fixes may be needed.

```lean
theorem putnam_2008_a1
    (f : ℝ → ℝ → ℝ)
    (hf : ∀ x y z : ℝ, f x y + f y z + f z x = 0) :
    ∃ g : ℝ → ℝ, ∀ x y : ℝ, f x y = g x - g y := by
  refine ⟨fun x => f x 0, fun x y => ?_⟩
  show f x y = f x 0 - f y 0
  have h1 := hf x y 0
  have h2 := hf 0 0 0
  have h3 := hf x 0 0
  linarith
```

Informal proof. Setting $x = y = z = 0$ gives $f(0,0) = 0$. Setting $y = z = 0$ gives $f(x,0) + f(0,x) = 0$. Setting $z = 0$ gives $f(x,y) = -f(y,0) - f(0,x) = f(x,0) - f(y,0)$. So $g(x) = f(x, 0)$ works.
--- notes ---
The proof is short once $g$ is guessed; finding the witness is the whole problem, both for humans and for AI provers. In cohomological language, a 2-cocycle with this symmetry is a coboundary.
