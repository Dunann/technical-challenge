Formal-methods projects, difficulty 9: a fully verified balanced search tree.

=== PROBLEM ===
id: leanproj-verified-red-black-tree
type: project
difficulty: 9
category: formal
title: A Verified Red-Black Tree in Lean 4
source: Original · after Okasaki (1999) and Germane and Might (2014)
url: https://github.com/leanprover-community/batteries
tags: lean, verification, data structures, red-black trees, functional programming
time: 1 week
--- statement ---
**Goal.** Implement Okasaki-style red-black trees in Lean 4 with lookup, insertion and deletion, and prove that they keep keys ordered, stay balanced, have logarithmic height, and behave exactly like finite sets.

**Background.** Okasaki's insertion ("Red-black trees in a functional setting", Journal of Functional Programming, 1999) needs only a four-case `balance` function. Deletion is much harder; see Kahrs, "Red-black trees with types" (JFP 2001) and Germane and Might, "Deletion: The curse of the red-black tree" (JFP 2014). The Batteries library (https://github.com/leanprover-community/batteries, directory `Batteries/Data/RBMap`) contains a verified red-black tree, and core Lean ships verified ordered maps (`Std.TreeMap`, weight-balanced); study them after your own attempt.

**Milestones.**
1. Define `Color`, `Tree` (`leaf` or `node c l k r` with `k : Nat`), `member`, `insert` (via `balance`, then blacken the root) and in-order `toList`. Test against a sorted-list model on random inputs with `#eval`.
2. Ordering: define `Ordered t` (keys in the left subtree are smaller than the root key, which is smaller than keys in the right subtree, recursively) and prove that `insert` preserves it. Prove `Ordered t ↔ (toList t).Pairwise (· < ·)`.
3. Functional correctness: for ordered `t`, `member x (insert y t) = (x == y || member x t)`, and `toList (insert y t)` is the ordered insertion of `y` into `toList t`.
4. Balance: define the red-black invariant (no red node has a red child; all root-to-leaf paths contain the same number of black nodes), indexed by color and black height, and prove that `insert` preserves it. You will need a weaker invariant for the intermediate tree before the root is blackened.
5. Height: prove `height t ≤ 2 * Nat.log2 (size t + 1) + 2` for every tree satisfying the invariant.
6. Deletion, in the style of Kahrs or Germane and Might, with ordering, correctness and balance preserved.

**Deliverable.** A Lean project without `sorry`; a README listing the main theorems with their exact statements; and a benchmark (compiled with `lake build`, not `#eval`) of $10^5$ random insertions and lookups against a sorted-list implementation and against `Std.TreeMap`.

**Stretch goals.** Generalize keys to any type with a lawful total order; add `fold` and prove its relation to `toList`; package the tree as a verified finite-set interface with union and intersection.
--- hint ---
Write `balance` by pattern matching on Okasaki's four red-red shapes in the same order as the paper, with a final catch-all case. The proofs then follow the same case split: `unfold balance` (or `simp only [balance]`) followed by `split` and `simp_all` handles most cases.
--- hint ---
State the balance invariant as an inductive predicate such as `RB : Tree → Color → Nat → Prop` (the tree, its root color, its black height) and prove insertion by induction on that predicate, not on the tree. The intermediate result of inserting into a black-rooted tree is "red-black except possibly a red root with a red child".
--- hint ---
For the height bound, prove two lemmas by induction on the invariant: $\mathrm{size}(t) + 1 \ge 2^{\mathrm{bh}(t)}$ and $\mathrm{height}(t) \le 2\,\mathrm{bh}(t) + 1$. For deletion, first do "delete the minimum"; the same rebalancing lemmas reappear.
--- solution ---
Reference approach. Insertion follows Okasaki exactly; `balance` takes the color, left subtree, key and right subtree and matches the four cases where a black node has a red child with a red child. Ordering is easiest to prove with bounds: define `Bounded lo hi t` (all keys strictly between optional bounds) and show `balance` and `insert` preserve it; derive `Ordered` from it. Correctness of `member` is a case analysis on `compare x k` mirroring the definition. The balance invariant is an inductive predicate with constructors for `leaf` (black, height 0), red nodes (two black children of equal height), and black nodes (any-colored children of equal height $h$, giving height $h + 1$), plus an "infrared" variant for the intermediate tree.

Expected size and effort (rough): definitions and tests 100 lines; ordering and correctness for insertion 200–300 lines; balance for insertion 150–250 lines; height bound 50–100 lines; deletion as much as everything else combined. Most of the time goes into the many cases of `balance` and of deletion's rebalancing, which is why a disciplined case split (and good simp lemmas for `balance`) pays off. Benchmarks: the compiled tree should be one to two orders of magnitude faster than the list model at $10^5$ elements and within a small constant factor of `Std.TreeMap`.

Common pitfalls: case explosions from `split` on nested matches (introduce helper lemmas for each `balance` case); stating correctness without the ordering hypothesis (it is false for unordered trees); termination of deletion helpers (use structural recursion or `termination_by` on size); and benchmarking with `#eval`, which is interpreted and misleading.
--- notes ---
Germane and Might's paper is short and readable, and gives a deletion algorithm designed to be easy to reason about. Tobias Nipkow's *Functional Data Structures and Algorithms* (Isabelle-based, freely available online) has verified red-black trees and many other structures, and is a good model for the structure of the proofs.
