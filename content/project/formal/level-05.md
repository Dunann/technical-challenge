Formal-methods projects, difficulty 5: a first verified program and a first set of custom tactics in Lean 4.

=== PROBLEM ===
id: leanproj-verified-insertion-sort
type: project
difficulty: 5
category: formal
title: Verified Insertion Sort in Lean 4
source: Original
url: https://lean-lang.org/functional_programming_in_lean/
tags: lean, verification, sorting, lists, permutations
time: 3–5 hr
--- statement ---
**Goal.** Implement insertion sort on `List Nat` in Lean 4 and prove that it always returns a sorted permutation of its input.

**Background.** In Lean, programs and proofs live in the same language: you write a function, run it with `#eval`, and prove theorems about it. Core Lean has `List.Perm` (written `l₁ ~ l₂`) and `List.Pairwise`; "sorted" can be stated as `l.Pairwise (· ≤ ·)`. Mathlib has its own `List.insertionSort` (in `Mathlib/Data/List/Sort.lean`) and core Lean has a verified `List.mergeSort`; write your own and use those only for comparison. Background reading: *Functional Programming in Lean* (https://lean-lang.org/functional_programming_in_lean/) and *Theorem Proving in Lean 4* (https://lean-lang.org/theorem_proving_in_lean4/). Everything runs in the web editor https://live.lean-lang.org, or locally after installing Lean with `elan`.

**Milestones.**
1. Define `ins : Nat → List Nat → List Nat` (insert into a sorted list) and `isort : List Nat → List Nat`. Test them with `#eval` on at least five lists, including the empty list and lists with duplicates.
2. Prove `ins x l ~ x :: l` and then `isort l ~ l`.
3. Prove that `ins` preserves sortedness, `l.Pairwise (· ≤ ·) → (ins x l).Pairwise (· ≤ ·)`, and then `(isort l).Pairwise (· ≤ ·)`.
4. Prove uniqueness: if `l₁ ~ l₂` and both are sorted, then `l₁ = l₂`. Conclude `isort l = l.mergeSort` for core's `List.mergeSort` (you may cite core's `List.mergeSort_perm` and `List.pairwise_mergeSort` about the right side).
5. Generalize from `Nat` to an arbitrary type with a decidable linear order (`[LinearOrder α]` from Mathlib) and note which proofs needed changes.

**Deliverable.** A Lean file (or small Lake project) with no `sorry`, plus a half-page note on which lemma was hardest and why.

**Stretch goals.** Implement merge sort yourself; it is not structurally recursive, so prove termination with `termination_by` and then prove the same two properties. Or count comparisons and prove that insertion sort uses at most $n(n-1)/2$ of them.
--- hint ---
For the permutation lemma, induct on `l` and split on `x ≤ y` with `split` (after `simp only [ins]`) or `by_cases`. The core facts you need are `List.Perm.cons`, `List.Perm.swap` and `List.Perm.trans`.
--- hint ---
For sortedness, `List.pairwise_cons` turns `(a :: l).Pairwise R` into `(∀ b ∈ l, R a b) ∧ l.Pairwise R`. You will need to know which elements are in `ins x l`; get that from the permutation lemma with `List.Perm.mem_iff` instead of proving a separate membership lemma.
--- hint ---
For uniqueness, induct on `l₁` and show the two heads are equal: each head is at most every element of its list, and the lists have the same elements. Mathlib has a lemma of exactly this form in `Mathlib/Data/List/Sort.lean` (its name has changed between versions); read it after you try.
--- solution ---
Reference approach. The code below was written for Lean 4 + Mathlib (late 2025) and has not been machine-checked, so small fixes may be needed.

```lean
def ins (x : Nat) : List Nat → List Nat
  | [] => [x]
  | y :: ys => if x ≤ y then x :: y :: ys else y :: ins x ys

def isort : List Nat → List Nat
  | [] => []
  | x :: xs => ins x (isort xs)

theorem ins_perm (x : Nat) (l : List Nat) : (ins x l).Perm (x :: l) := by
  induction l with
  | nil => simp [ins]
  | cons y ys ih =>
    simp only [ins]
    split
    · exact List.Perm.refl _
    · exact (ih.cons y).trans (List.Perm.swap x y ys)

theorem isort_perm (l : List Nat) : (isort l).Perm l := by
  induction l with
  | nil => simp [isort]
  | cons x xs ih => exact (ins_perm x (isort xs)).trans (ih.cons x)
```

Here `List.Perm.swap x y ys : y :: x :: ys ~ x :: y :: ys`. Sortedness of `ins` is by induction on `l` with the hypothesis `l.Pairwise (· ≤ ·)`: in the branch `¬ x ≤ y`, the new head `y` must be at most every element of `ins x ys`; by `List.Perm.mem_iff` those elements are `x` (and `y < x`, so `y ≤ x` by `omega`) and the elements of `ys` (covered by the hypothesis). Then `isort` is sorted by induction.

Expected size: 60–120 lines for milestones 1–4. Milestone 3 is usually the hardest, because the induction hypothesis has to be applied to `ys` while the claim is about the head `y`. Milestone 5 mostly replaces `omega` with order lemmas such as `le_of_lt` and `not_le.mp`.

Common pitfalls: trying to prove sortedness without first proving the permutation or membership lemma; writing `isort` with `foldr` and then fighting the unfolding (pattern matching gives cleaner equation lemmas); `simp` rewriting `Perm` goals into unexpected forms (prefer `simp only` with named lemmas); and forgetting that `if x ≤ y` needs a `Decidable` instance in the generic version.
--- notes ---
Compare your proofs with Mathlib's `List.perm_insertionSort` and the sortedness lemmas next to it. The same exercise in a verifier with automation (Dafny, F*, Why3) is a useful contrast: much less proof text, but less visibility into why a step holds.

=== PROBLEM ===
id: leanproj-custom-tactics
type: project
difficulty: 5
category: formal
title: Write Your Own Lean 4 Tactics
source: Original
url: https://leanprover-community.github.io/lean4-metaprogramming-book/
tags: lean, metaprogramming, tactics, macros
time: 4–5 hr
--- statement ---
**Goal.** Learn Lean 4 metaprogramming by writing four small tactics and one command, each with tests.

**Background.** Lean 4 tactics are ordinary Lean programs that run in the `TacticM` monad; simple ones can be macros that expand to existing tactics. The book *Metaprogramming in Lean 4* (https://leanprover-community.github.io/lean4-metaprogramming-book/) covers `Expr`, `MetaM`, `TacticM`, `elab` and `macro`. Mathlib's `Mathlib/Tactic` directory (https://github.com/leanprover-community/mathlib4) contains hundreds of real examples.

**Milestones.**
1. A macro `crush` that tries `rfl`, `assumption`, `decide`, `omega` and `simp_all` in that order. Write five test `example`s, including one where it must fail (check this with `fail_if_success crush`).
2. An elaborated tactic `my_assumption`, written from scratch without calling `assumption`: iterate over the local context, skip implementation-detail hypotheses, find one whose type is definitionally equal to the goal (`isDefEq`), and close the goal with it. Give a clear error message when none matches.
3. A tactic `split_ands` that repeatedly replaces every hypothesis of the form `A ∧ B` by two hypotheses `A` and `B`, including nested conjunctions. Test it on a hypothesis `h : (P ∧ Q) ∧ (R ∧ S)`.
4. A tactic `show_goals` that logs the number of open goals and pretty-prints each one, without changing the proof state.
5. A command `#count_decls Nat.Prime` that counts the declarations in the environment whose names start with the given prefix and prints the count and the first ten names.

**Deliverable.** A Lake project with `Tactics.lean` and `Tests.lean`; the tests use `#guard_msgs` to pin the expected output of the logging tactic and the command. A README with a few lines on each tactic.

**Stretch goals.** A toy `ring`: a tactic that proves equalities of polynomials with natural-number coefficients by normalizing both sides to a sorted list of monomials, with a proof-producing (not just checking) implementation. Or a `norm_num` extension that evaluates a function of your own on numerals.
--- hint ---
Start each elaborated tactic from `elab "name" : tactic => withMainContext do ...`. Without `withMainContext`, the hypotheses of the goal are not visible to your code.
--- hint ---
To call an existing tactic from your own, use `evalTactic (← `(tactic| simp))`. To close a goal with a term, assign the goal's metavariable: `(← getMainGoal).assign e` followed by `replaceMainGoal []`. For `split_ands`, calling `cases` on each conjunction hypothesis through `evalTactic` is the simplest approach; loop until no hypothesis is a conjunction.
--- hint ---
`#guard_msgs in` placed before a command checks that the messages it produces match the doc comment immediately above. It is the standard way to test `logInfo` output.
--- solution ---
Reference approach. The code below was written for Lean 4 + Mathlib (late 2025) and has not been machine-checked, so small fixes may be needed.

```lean
import Lean
open Lean Elab Tactic Meta

macro "crush" : tactic =>
  `(tactic| first | rfl | assumption | decide | omega | simp_all)

elab "my_assumption" : tactic => withMainContext do
  let goalType ← getMainTarget
  for decl in ← getLCtx do
    if decl.isImplementationDetail then continue
    if ← isDefEq decl.type goalType then
      (← getMainGoal).assign decl.toExpr
      replaceMainGoal []
      return
  throwError "my_assumption: no hypothesis matches the goal {goalType}"

elab "show_goals" : tactic => do
  let goals ← getGoals
  logInfo m!"{goals.length} goal(s)"
  for g in goals do
    logInfo m!"{g}"
```

For `split_ands`, loop: find a local hypothesis whose type (after `whnfR`) is an application of `And`, run `cases` on it (`evalTactic` with the hypothesis name as an identifier, built with `mkIdent decl.userName`, or `MVarId.cases` in `MetaM`), and repeat until none is left. For `#count_decls`, define syntax with `syntax "#count_decls " ident : command` and an `elab_rules : command` (or `elab "#count_decls " id:ident : command => ...`) that reads `(← getEnv).constants`, folds over it with `fold` or `toList`, filters by `id.getId.isPrefixOf name`, and logs the result.

Expected time: `crush` and `show_goals` 15 minutes each, `my_assumption` 30–60 minutes, `split_ands` 1–2 hours, the command about 1 hour.

Common pitfalls: forgetting `withMainContext`; `isDefEq` assigning metavariables in the goal as a side effect (wrap the check in `withNewMCtxDepth` if you want a pure test); macro hygiene (names introduced inside a quotation are not visible to the user unless created with `mkIdent`); `#guard_msgs` being sensitive to exact whitespace; and `decide` inside `first` taking a long time to fail on large goals.
--- notes ---
Good next steps are reading the source of a small Mathlib tactic, such as `Mathlib/Tactic/Basic.lean` or `Mathlib/Tactic/Use.lean`, and the chapters on `simp` extensions in the metaprogramming book.
