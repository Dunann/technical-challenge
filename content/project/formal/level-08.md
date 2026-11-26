Formal-methods projects, difficulty 8: an LLM-guided proof search engine, and a controlled comparison of open AI provers.

=== PROBLEM ===
id: leanproj-best-first-tactic-search
type: project
difficulty: 8
category: formal
title: LLM-Guided Best-First Tactic Search over a Lean REPL
source: Original · in the style of GPT-f, ReProver and BFS-Prover
url: https://arxiv.org/abs/2306.15626
tags: lean, llm, theorem proving, search, minif2f
time: 3–4 days
--- statement ---
**Goal.** Build a prover that searches over Lean proof states: a language model proposes tactics, Lean runs them, and a best-first search expands the most promising states. Evaluate it on miniF2F and compare it with whole-proof sampling at equal compute.

**Background.** This is the design of GPT-f (Polu and Sutskever 2020, https://arxiv.org/abs/2009.03393), ReProver in LeanDojo (Yang et al. 2023, https://arxiv.org/abs/2306.15626) and BFS-Prover (https://arxiv.org/abs/2502.03438). To drive Lean one tactic at a time, use Pantograph (https://github.com/leanprover/Pantograph) through its Python client PyPantograph (https://github.com/stanford-centaur/PyPantograph), or LeanDojo (https://github.com/lean-dojo/LeanDojo). Tactic generators: LeanDojo's small ByT5 model (https://huggingface.co/kaiyuy/leandojo-lean4-tacgen-byt5-small) runs on a laptop GPU; BFS-Prover-V2-7B (https://huggingface.co/ByteDance-Seed/BFS-Prover-V2-7B) is much stronger but needs a large GPU. Problems: miniF2F in Lean 4 (https://github.com/yangky11/miniF2F-lean4).

**Milestones.**
1. Environment wrapper: start a proof from a theorem statement, apply a tactic string to a chosen goal state, and return the new goal states, "proof complete", or an error, with a hard timeout per tactic. Test it by replaying three known proofs step by step.
2. Policy: given a pretty-printed goal state, return $k = 8$ candidate tactics with log-probabilities (beam search or temperature sampling).
3. Best-first search: a priority queue of states ordered by cumulative log-probability; expand the best state, deduplicate states by their full pretty-printed goals, and stop at a complete proof, an expansion budget (for example 100, 300 and 600 expansions), or a wall-clock limit. Reconstruct the tactic script and re-check it with the Lean compiler from scratch.
4. Evaluate on at least 100 miniF2F-test problems: pass rate as a function of the expansion budget, and time per problem.
5. Baseline at equal compute: whole-proof sampling with a comparable model, with compute measured in model forward tokens or GPU-seconds. Put both curves on one plot.
6. One ablation: length-normalized scores, a different $k$, or a penalty on the number of open goals.

**Deliverable.** Code, a plot of pass rate against budget for search and for sampling, a table of solved problems by source, and a 2-page analysis including three proofs found by search but not by sampling (or an explanation of why there are none).

**Stretch goals.** Add a value function (a small model trained to predict whether a state is provable) to the priority; add premise retrieval in the style of ReProver; run on a subset of PutnamBench (https://github.com/trishullab/PutnamBench).
--- hint ---
Most of the engineering goes into milestone 1. Tactics can hang (`decide`, `simp` loops, `nlinarith`), so enforce timeouts outside Lean and restart the server process when it stops responding. Make the wrapper solid before adding any model.
--- hint ---
Deduplicate on the complete goal state (all goals with their hypotheses), not just the first goal. Many different tactics (`simp`, `norm_num`, `ring_nf`) lead to the same state, and without deduplication the search wastes most of its budget.
--- hint ---
Re-check every found proof by writing it into a file and compiling it with `lake env lean`. Interactive environments sometimes accept steps (or recover from errors) in ways the compiler does not.
--- solution ---
Reference approach: Python, one PyPantograph (or LeanDojo) server per worker process, the policy served by vLLM or Hugging Face `generate`, `heapq` for the frontier, and a per-problem limit such as 600 expansions or 10 minutes. The priority of a state is the sum of the log-probabilities of the tactics on its path; ties are broken by fewer open goals. Each expansion queries the model once for $k$ tactics and runs them in Lean; failed tactics are discarded, and new states already seen are skipped.

Expected results (rough). With LeanDojo's small ByT5 tactic generator and a few hundred expansions, expect roughly 20–30% of miniF2F-test; the LeanDojo paper reports about a quarter of miniF2F for ReProver. Strong 7B tactic models with large budgets do much better: BFS-Prover reports 72.9% on miniF2F-test. Pass rate grows roughly with the logarithm of the budget. Against whole-proof sampling, search tends to win when the policy is a step-level model and loses to dedicated whole-proof models with long chains of thought; the comparison is only meaningful at matched compute and with the same base model.

Common pitfalls: counting proofs that succeed only because the environment recovered from an error or accepted `sorry`; letting `decide` or `native_decide` consume the whole time budget; memory growth in long-running Lean servers (restart them periodically); a Mathlib version different from the one the tactic model was trained on, which produces many unknown-identifier failures; and scores that favor short tactics like `simp` repeatedly (deduplication and goal-count tie-breaking help).
--- notes ---
InternLM2.5-StepProver (https://arxiv.org/abs/2410.15700) adds a learned critic to this kind of search, and HyperTree Proof Search (https://arxiv.org/abs/2205.11491) replaces best-first search with an AlphaZero-like tree search over AND-OR goal structure.

=== PROBLEM ===
id: leanproj-compare-open-provers
type: project
difficulty: 8
category: formal
title: Compare Open AI Provers on One Fixed Problem Set
source: Original
url: https://github.com/Goedel-LM/Goedel-Prover-V2
tags: lean, llm, theorem proving, evaluation, benchmarks
time: 2–4 days
--- statement ---
**Goal.** Run three open-weight Lean 4 provers on the same problems, with the same verifier and the same sample budget, and find out where they agree, where they differ, and how much their reported numbers depend on the evaluation setup.

**Background.** Recent open provers generate a long chain of thought followed by a complete Lean proof: DeepSeek-Prover-V2-7B (https://huggingface.co/deepseek-ai/DeepSeek-Prover-V2-7B, paper https://arxiv.org/abs/2504.21801), Kimina-Prover-Distill-8B (https://huggingface.co/AI-MO/Kimina-Prover-Distill-8B; the Kimina-Prover Preview paper is https://arxiv.org/abs/2504.11354) and Goedel-Prover-V2-8B (https://huggingface.co/Goedel-LM/Goedel-Prover-V2-8B, paper https://arxiv.org/abs/2508.03613). Each paper uses its own prompt, Lean and Mathlib versions and verifier, so reported numbers are not directly comparable. The Kimina Lean Server (https://github.com/project-numina/kimina-lean-server) is a convenient common verifier.

**Milestones.**
1. Fix a set of 100 problems: 60 from miniF2F-test (https://github.com/yangky11/miniF2F-lean4), 20 from PutnamBench (https://github.com/trishullab/PutnamBench; choose easier ones, for example A1/B1 problems), and 20 that you formalize yourself from competitions held after the models were released, as a contamination check.
2. Serve each model with vLLM (or similar) and reproduce its recommended prompt and output format from its model card. Confirm on 5 problems that outputs parse and check.
3. Generate 32 samples per problem per model with each model's recommended sampling settings and a fixed maximum output length; log tokens generated and wall-clock time.
4. Verify every proof with one fixed Lean and Mathlib version. Reject `sorry`, `admit` and nonstandard axioms; decide whether `native_decide` is allowed and say so.
5. Report pass@1, pass@8 and pass@32 per model and per subset (unbiased estimator), the overlap of solved problems, and pass rate against tokens spent.
6. Study 10 problems solved by exactly one model: is the difference the mathematical idea, knowledge of the Lean library, or luck (a low per-sample success rate)?

**Deliverable.** Scripts, compressed raw outputs, a results table and plots, and a 2-page report stating the exact versions of the models, Lean and Mathlib.

**Stretch goals.** Add a self-correction round for Goedel-Prover-V2, which was trained to revise proofs from Lean error messages; run a larger model (such as https://huggingface.co/Goedel-LM/Goedel-Prover-V2-32B) on the 20 hardest problems.
--- hint ---
These models write very long outputs. Set a generous maximum length (for example 16k–32k tokens), and count how often outputs are cut off; truncation silently lowers pass rates and differs between models.
--- hint ---
Use each model's expected file header (`import Mathlib` and the `open` lines from its training prompts), and record it. A model trained with `open BigOperators Real Nat Topology` can fail on statements written without those namespaces.
--- hint ---
For your own 20 problems, make sure each statement is true and faithful (prove it yourself or at least test small cases), so that a bad statement is not counted as a model failure.
--- solution ---
Reference approach: one vLLM server per model on one or two large GPUs; a driver script that writes all samples to JSONL; a verification pass through the Kimina Lean Server with a per-proof time limit (60–120 seconds) and caching by the hash of statement plus proof; an analysis notebook that computes pass@k with the unbiased estimator, overlap tables and token statistics.

Expected results (rough). Reported miniF2F-test pass@32: Goedel-Prover-V2-8B 84.6% (its README), with the larger Goedel-Prover-V2-32B at 88.0%; DeepSeek-Prover-V2-671B reports 88.9% at a much larger budget, and its 7B model is weaker; Kimina-Prover Preview reports above 80% with its 72B model at large budgets, and the distilled models are lower. In a careful common setup you should land within several points of the reported numbers on miniF2F if the Lean and Mathlib versions match, much lower on PutnamBench (Goedel-Prover-V2-32B solves 43 of about 660 PutnamBench problems at pass@32 according to its README, though an easier subset will score higher), and lower again on fresh problems if there is contamination. Overlap is usually large on easy problems and small on hard ones, where single solves are often luck.

Common pitfalls: Mathlib version drift (renamed lemmas cause spurious failures for models trained on older versions); inconsistent extraction of the final proof from the output; truncated generations; GPU memory with long contexts and many samples (batch carefully); comparing pass@k computed with different estimators or different numbers of samples.
--- notes ---
PutnamBench keeps a public leaderboard (linked from https://github.com/trishullab/PutnamBench), a useful reference for how compute budgets are reported.
