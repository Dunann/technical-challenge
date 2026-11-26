Formal-methods projects, difficulty 10: reproducing a research result in AI-assisted theorem proving.

=== PROBLEM ===
id: leanproj-expert-iteration
type: project
difficulty: 10
category: formal
title: Reproduce Expert Iteration for a Small Lean Prover
source: Original · after Polu et al. (2022), DeepSeek-Prover and Goedel-Prover
url: https://arxiv.org/abs/2202.01344
tags: lean, llm, theorem proving, expert iteration, fine-tuning, reinforcement learning
time: 2–3 weeks
--- statement ---
**Goal.** Reproduce, at small scale, the expert-iteration loop behind modern AI provers: sample proofs for a large pool of formal statements, keep the ones Lean verifies, fine-tune on them, and repeat. Measure how much each round improves a held-out benchmark, and whether the gain beats simply sampling more.

**Background.** Expert iteration for formal theorem proving was introduced by Polu et al., "Formal Mathematics Statement Curriculum Learning" (https://arxiv.org/abs/2202.01344), and is central to DeepSeek-Prover (https://arxiv.org/abs/2405.14333) and Goedel-Prover (https://arxiv.org/abs/2502.07640). A ready statement pool is Lean Workbook (https://huggingface.co/datasets/internlm/Lean-Workbook, about 57k formal-informal pairs; paper https://arxiv.org/abs/2406.03847). A reasonable starting model is DeepSeek-Prover-V1.5-SFT or -RL (https://huggingface.co/deepseek-ai/DeepSeek-Prover-V1.5-RL), or a small open code model first fine-tuned on a few thousand verified proofs. Verification at scale: Kimina Lean Server (https://github.com/project-numina/kimina-lean-server). Held-out evaluation: miniF2F-valid (https://github.com/yangky11/miniF2F-lean4).

**Milestones.**
1. Infrastructure: a sampling service (for example vLLM) and a verification service that checks at least a few thousand proofs per hour; measure both throughputs and the cost of one round.
2. Data: take 20k statements from Lean Workbook, drop those that do not compile with `sorry`, and remove near-duplicates of miniF2F statements (normalize whitespace and variable names, then compare, or use n-gram overlap); report how many you removed.
3. Baseline: evaluate the starting model on miniF2F-valid (pass@32) and on a held-out slice of 1k pool statements.
4. Round 1: sample 8–16 proofs per pool statement, verify, keep up to two distinct verified proofs per solved statement, fine-tune (full or LoRA), and re-evaluate.
5. Rounds 2–4: repeat, sampling mainly on still-unsolved statements and replaying earlier data. Plot the pool solve rate and miniF2F-valid pass@32 per round.
6. Controls: give the starting model the same total sampling compute without fine-tuning and compare final miniF2F-valid numbers; and measure the effect of one design choice (keeping the shortest proof, deduplicating proofs, or ordering statements by difficulty).

**Deliverable.** Training and evaluation code, checkpoints or adapters, per-round metrics and plots, and a 4–6 page report covering compute used, gain per round, the controls, and failure modes.

**Stretch goals.** Add self-correction data (failed proof, Lean error, fixed proof); add a reinforcement-learning stage with the verifier as reward (for example GRPO) after the last round; evaluate the final model on a PutnamBench subset (https://github.com/trishullab/PutnamBench).
--- hint ---
The verifier is usually the bottleneck. Run many Lean workers in parallel, set a strict per-proof time limit, cache results by a hash of statement and proof, and verify in batches while the next batch is being sampled.
--- hint ---
Be strict about what counts as a proof: reject `sorry`, `admit`, new `axiom` declarations, `native_decide` (unless you decide to allow it and say so) and changes to `maxHeartbeats`; check the axioms of each accepted theorem with `#print axioms`.
--- hint ---
Expect diminishing returns, with most of the gain in the first one or two rounds. Keep the evaluation set strictly separate, including near-duplicates, and fix the evaluation prompt and sampling settings across rounds.
--- solution ---
Reference approach. Each round is a pipeline: sample (vLLM, temperature around 1.0, 8–16 samples per statement, maximum length set by the model's typical proof length), verify (Kimina Lean Server, 60-second limit), select (up to two distinct verified proofs per statement, preferring shorter ones), train (LoRA or full fine-tuning for one or two epochs on the accumulated data, with a replay of the original training data to avoid forgetting), evaluate (miniF2F-valid pass@32 with fixed settings). Track every number in a table keyed by round.

Expected results (rough). Sampling cost per round: 20k statements times 16 samples times about 1k tokens is roughly $3 \times 10^8$ generated tokens, feasible in a day or two on one or two modern GPUs for a 7B model; verification of about 300k proofs needs tens of CPU cores for a similar time. The pool solve rate should rise each round, fastest at first. On miniF2F-valid, expect gains of a few points in the first round and smaller ones after; whether the iterated model beats the compute-matched sampling control is the main question, and the published results (Polu et al. report steady improvement over several rounds) suggest it should, but by less than the raw per-round numbers imply.

Common pitfalls: contamination between Lean Workbook and miniF2F (both contain AMC/AIME-style problems; some pool statements are false or trivial); collapse toward a few proof styles (for example very long `nlinarith` hint lists) that solve easy statements but do not generalize; accepting proofs under a longer time limit than evaluation uses; changing the evaluation setup between rounds; and comparing models that used different amounts of compute.
--- notes ---
A cheaper variant that still shows the effect: a 1–2B model, a 5k-statement pool and two rounds. The main conclusions (diminishing returns, the importance of deduplication and of a compute-matched control) usually appear already at that scale.
