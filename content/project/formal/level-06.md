Formal-methods projects, difficulty 6: a first AI-prover evaluation harness, and verified algorithms in Dafny.

=== PROBLEM ===
id: leanproj-llm-prover-pass-at-k
type: project
difficulty: 6
category: formal
title: Measure pass@k of an LLM Prover on miniF2F
source: Original
url: https://github.com/yangky11/miniF2F-lean4
tags: lean, llm, theorem proving, evaluation, minif2f
time: 6–8 hr
--- statement ---
**Goal.** Build a small harness that asks a language model for complete Lean 4 proofs of miniF2F problems, checks them with Lean, and measures pass@k with and without an error-feedback repair loop.

**Background.** In whole-proof generation, the model writes an entire proof, Lean checks it, and you repeat. miniF2F (Zheng et al. 2021, https://arxiv.org/abs/2109.00110) is the standard benchmark of 488 competition statements (244 valid, 244 test); the Lean 4 port is https://github.com/yangky11/miniF2F-lean4. To check proofs from Python, use the Lean REPL (https://github.com/leanprover-community/repl) or the Kimina Lean Server (https://github.com/project-numina/kimina-lean-server), which runs many REPL workers in parallel. pass@k should be estimated with the unbiased estimator of Chen et al. 2021 (https://arxiv.org/abs/2107.03374) from $n \ge k$ samples per problem.

**Milestones.**
1. Set up a Lean 4 + Mathlib project at the toolchain version pinned by miniF2F-lean4, connect your checker, and confirm that one known proof checks and one broken proof fails, each in a few seconds after warm-up.
2. Pick 50 problems from the miniF2F **valid** split, stratified by source (`mathd_*`, `amc*`, `aime_*`, `imo_*`, `induction_*`).
3. Write the harness: prompt (statement plus instructions) → extract the final ```lean block → reject anything containing `sorry`, `admit` or new `axiom` declarations → check with a time limit → store the result and the first error message.
4. Run $n = 16$ samples per problem with one model (an API model, or a local prover such as DeepSeek-Prover-V1.5-RL, https://huggingface.co/deepseek-ai/DeepSeek-Prover-V1.5-RL) and report pass@1, pass@4 and pass@16 overall and per source.
5. Add a repair loop: on failure, send back the proof and the first Lean error, up to 2 rounds. Compare with plain resampling at the same total number of model calls.
6. Classify 30 failures by hand: syntax or unknown identifier, tactic that does not apply, correct idea but unfinished goal, timeout, or wrong idea.

**Deliverable.** Code, a results table (pass@k by source and method), and a one-page analysis with one example of each failure type.

**Stretch goals.** Add retrieval of Mathlib lemma names (for example, search the Mathlib source with ripgrep for identifiers appearing in the statement and put the hits in the prompt) and measure whether unknown-identifier errors drop. Formalize 20 fresh problems yourself and compare pass rates, as a contamination check.
--- hint ---
Do not build Mathlib from source; in your project run `lake exe cache get` to download prebuilt files. Each REPL process imports Mathlib once (several seconds and a few GB of RAM), so keep processes alive and reuse them.
--- hint ---
The unbiased estimator for one problem with $c$ correct out of $n$ samples is $1 - \binom{n-c}{k} / \binom{n}{k}$; average it over problems. Do not compute pass@1 from the first sample only.
--- hint ---
Check accepted proofs a second time by compiling a standalone file with `lake env lean`, and print `#print axioms` for the theorem: only `propext`, `Classical.choice` and `Quot.sound` should appear.
--- solution ---
Reference approach: a Python script with `asyncio`; the model is called through its API or a local vLLM server; proofs are sent to a Kimina Lean Server (or a pool of REPL processes) with a 60-second limit. The prompt contains the miniF2F header (imports and `open` lines), the theorem statement, and an instruction to output one complete proof in a single code block. Results go to a JSONL file with one line per sample.

Expected results. Numbers vary a lot by model, so treat these as rough guides. DeepSeek-Prover-V1.5-RL reports about 50% pass@32 on miniF2F-test with whole-proof generation, and current dedicated provers report far more (Goedel-Prover-V2-8B: 84.6% pass@32). General chat models range widely. In every case `mathd_*` problems are much easier than `amc*`, `aime_*` and `imo_*`, and pass@k grows roughly linearly in $\log k$ over this range. The repair loop helps most on near misses (unknown identifiers, one wrong tactic); at equal budget it gains a few points over resampling, or nothing, depending on the model.

Common pitfalls: a Lean or Mathlib version different from the model's training data, which causes spurious unknown-identifier failures (for example `∑ x in s` versus `∑ x ∈ s`, or renamed lemmas); counting proofs that contain `sorry` (Lean reports it only as a warning); time limits too short for heavy `nlinarith` or `norm_num` calls; extracting the wrong code block from a long answer; and evaluating on miniF2F-test with a model whose training data may include its published proofs.
--- notes ---
PutnamBench (https://github.com/trishullab/PutnamBench) is a much harder set to try the same harness on. For the history of the approach, see GPT-f (https://arxiv.org/abs/2009.03393).

=== PROBLEM ===
id: leanproj-dafny-verified-algorithms
type: project
difficulty: 6
category: formal
title: Verified Search, Sort and a Ring-Buffer Queue in Dafny
source: Original
url: https://dafny.org
tags: dafny, verification, loop invariants, smt
time: 6–8 hr
--- statement ---
**Goal.** Write and verify classic algorithms and a small data structure in Dafny, a verifier in which an SMT solver checks your specifications automatically, and compare the experience with Lean.

**Background.** Dafny (https://dafny.org, source at https://github.com/dafny-lang/dafny) lets you annotate methods with `requires` and `ensures` clauses, loops with `invariant` and `decreases` clauses, and classes with ghost state; the verifier (built on Z3) either proves the annotations or points at the one it cannot prove. The VS Code extension bundles everything needed. The tutorial and reference manual on dafny.org are enough background.

**Milestones.**
1. `Max` of a non-empty integer array, with postconditions that the result occurs in the array and is at least every element.
2. Binary search on a sorted array: require sortedness; ensure that a returned index `i ≥ 0` satisfies `a[i] == key` and that a returned `-1` means `key` does not occur. Supply the loop invariants.
3. In-place insertion sort with postconditions "sorted" and `multiset(a[..]) == old(multiset(a[..]))`.
4. A bounded FIFO queue class backed by a ring buffer, with a ghost field `contents: seq<int>` and a `Valid()` predicate; verify `Enqueue`, `Dequeue` and `Size` against the ghost model.
5. Prove one of the same properties in Lean 4 (for example the queue's behavior with a list-based model, or binary search on `Array Nat`), and write down what was easier and harder in each system.

**Deliverable.** `.dfy` files that verify with `dafny verify` and contain no `assume` statements or `{:verify false}` attributes, the Lean file, and a one-page comparison.

**Stretch goals.** Verify merge sort; verify a binary heap with the heap invariant; compile the queue to another language with `dafny build` and test it against random operation sequences.
--- hint ---
When verification fails, insert `assert` statements to locate the failing step; every assertion that verifies becomes a fact the solver can use later.
--- hint ---
Binary search needs three invariants: the bounds `0 <= lo <= hi <= a.Length`, everything left of `lo` is less than `key`, and everything from `hi` on is greater than `key`; plus `decreases hi - lo`.
--- hint ---
For the ring buffer, let `Valid()` say that `contents == seq(count, k requires 0 <= k < count => buf[(head + k) % buf.Length])` together with the bounds on `head` and `count`. Require `Valid()` in every method and ensure it afterwards.
--- solution ---
Reference approach. Binary search keeps the half-open interval `[lo, hi)` that may contain `key`, with the invariants from the second hint; the midpoint `lo + (hi - lo) / 2` is fine (Dafny's `int` is unbounded). Insertion sort uses an outer invariant "the prefix `a[..i]` is sorted" and multiset preservation, and an inner loop that shifts elements right while describing three regions (the sorted part before the hole, the hole, and the shifted part, which is greater than the element being inserted). The queue stores `buf: array<int>`, `head`, `count`, and the ghost `contents`; each method updates the ghost sequence alongside the concrete fields (`contents := contents + [x]` in `Enqueue`, `contents := contents[1..]` in `Dequeue`).

Expected effort: `Max` about 15 minutes, binary search 30–60 minutes, insertion sort 1–2 hours (the multiset invariant usually needs a helper `assert` about `a[..]` after each swap or shift), the queue 2–3 hours, the Lean counterpart 1–2 hours.

Common pitfalls: missing `modifies` clauses; `old(...)` in the wrong place; quantifier trigger warnings and solver timeouts (split large invariants and add helper lemmas); confusing the array `a` with the sequence snapshot `a[..]`; and forgetting `reads` clauses on predicates over heap objects. In the comparison, most people find that Dafny automates arithmetic and quantifier reasoning very well but gives opaque failures, while Lean needs more explicit steps but makes every step visible and checkable.
--- notes ---
Other verifiers worth trying on the same algorithms: Why3 (https://www.why3.org), F* (https://fstar-lang.org) and Verus for Rust (https://github.com/verus-lang/verus).
