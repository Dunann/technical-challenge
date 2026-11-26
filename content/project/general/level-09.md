Projects, difficulty 9: a complex CS or AI idea implemented end to end (about a week of focused work for the target solver).

=== PROBLEM ===
id: ph-sft-dpo-pipeline
type: project
difficulty: 9
category: from-scratch
title: Post-Train a Small LLM with SFT and DPO
source: Original
url: https://arxiv.org/abs/2305.18290
tags: llm, post-training, dpo, sft, alignment, evaluation
time: 1 week
--- statement ---
**Goal.** Turn a small base language model into a chat model yourself: supervised fine-tuning (SFT) on instruction data, then direct preference optimization (DPO) on preference pairs, with your own training loops and losses, and an evaluation that shows what each stage changed.

**Background.** Modern post-training starts with SFT on demonstrations formatted with a chat template, then optimizes preferences. DPO (Rafailov et al., 2023) skips the reward model and reinforcement learning: for a prompt $x$ with preferred response $y_w$ and rejected response $y_l$, it minimizes
$$
-\log\sigma\Big(\beta\Big[\log\frac{\pi_\theta(y_w \mid x)}{\pi_{\text{ref}}(y_w \mid x)} - \log\frac{\pi_\theta(y_l \mid x)}{\pi_{\text{ref}}(y_l \mid x)}\Big]\Big),
$$
where $\pi_{\text{ref}}$ is the frozen SFT model. SmolLM2 (Allal et al., 2025) publishes both base and instruct checkpoints and the data used to post-train them, so your result can be compared with the official one. Compute: one GPU with 16–24 GB (a free Colab or Kaggle T4 or P100 works for the 360M model with care); about a day of total GPU time.

**Milestones.**

1. Load `HuggingFaceTB/SmolLM2-360M` (base). Write the chat template, tokenization with a loss mask that covers only assistant turns, and sequence packing or length-grouped batching.
2. Write the SFT loop yourself (AdamW, warmup and cosine decay, gradient accumulation, mixed precision, gradient checkpointing if needed) and train on a subset of [smol-smoltalk](https://huggingface.co/datasets/HuggingFaceTB/smol-smoltalk) (for example 100,000–300,000 conversations). Hold out 1,000 conversations and track validation loss.
3. Implement DPO: compute summed log-probabilities of chosen and rejected responses under the policy and the frozen reference (precompute the reference log-probabilities once), and the loss above. Train on [UltraFeedback binarized](https://huggingface.co/datasets/HuggingFaceH4/ultrafeedback_binarized) with $\beta = 0.1$ for one epoch.
4. Log DPO diagnostics on a held-out preference split: implicit reward accuracy (fraction of pairs with chosen reward above rejected), reward margin, and the chosen and rejected log-probabilities over training.
5. Evaluate base, SFT, SFT + DPO and the official `SmolLM2-360M-Instruct` on: IFEval (with `lm-evaluation-harness` or `lighteval`), a small GSM8K run, and a pairwise comparison judged by a stronger open model on 200 held-out prompts, with positions swapped to remove order bias.
6. Ablate one thing: $\beta \in \{0.01, 0.1, 0.5\}$, or DPO on SFT outputs versus on the base model, and report the effect on reward accuracy, response length and judge win rate.

**Deliverable.** The training code, the evaluation table for all four models, DPO training curves, examples of responses before and after DPO, and a discussion of length bias in your judge results.

**Stretch goals.**

- Implement a variant such as IPO, SimPO or KTO and compare with DPO on the same data.
- Generate your own preference pairs: sample several responses per prompt from your SFT model, score them with an open reward model, and run DPO on the best and worst (on-policy DPO).
--- hint ---
Compute the response log-probability as the sum of token log-probabilities over response tokens only, with the logits shifted by one position. Run chosen and rejected sequences in the same forward pass by concatenating them along the batch dimension, which halves the overhead.
--- hint ---
In a healthy DPO run, reward accuracy on held-out pairs climbs above 0.6 within the first few hundred steps and the margin grows. Both chosen and rejected log-probabilities usually decrease, with rejected decreasing faster; if both collapse quickly, $\beta$ is too small or the learning rate (typically around $5 \times 10^{-7}$ to $10^{-6}$ for full fine-tuning) is too large.
--- hint ---
LLM judges prefer longer answers. Report average response length next to every win rate, and consider a length-controlled comparison (for example only counting pairs whose lengths differ by less than 20%).
--- solution ---
**Reference approach.** SFT: learning rate around $10^{-5}$ to $3 \times 10^{-5}$ for full fine-tuning of a 360M model, 1–2 epochs over the subset, context of 2,048 tokens with packing, effective batch of about 64–128 sequences. DPO: reference model frozen in bf16 (or its log-probabilities cached), $\beta = 0.1$, learning rate around $5 \times 10^{-7}$ to $10^{-6}$, effective batch of 32–64 pairs, one epoch over the roughly 61,000 training pairs. Evaluate with greedy decoding and a fixed maximum length.

**Checkpoints.**

- The base model does not follow instructions; after SFT it answers in chat format, and validation loss on held-out conversations falls steadily in the first epoch.
- DPO implicit reward accuracy on held-out UltraFeedback pairs typically reaches roughly 0.6–0.7 for a model of this size.
- The SmolLM2 model card reports IFEval (average of prompt and instruction accuracy) of 41.0 for `SmolLM2-360M-Instruct` and 31.6 for `Qwen2.5-0.5B-Instruct`. A one-week reimplementation with a data subset usually lands somewhat below the official model; DPO typically adds a few points of IFEval and a clear gain in judge win rate over SFT alone.
- DPO responses are longer on average than SFT responses; part of the judge win rate is due to length.
- GSM8K stays low for models of this size (the model card lists 7.43 for SmolLM2-360M-Instruct, 5-shot); do not expect DPO on general chat data to improve it.

**Common pitfalls.**

- Training on prompt tokens in SFT, or including the prompt in the DPO log-probabilities, which changes the objective.
- A tokenizer or chat template mismatch between training and evaluation, which can cost many points on IFEval.
- Comparing against the official instruct model with different decoding settings.
- Forgetting to put the reference model in evaluation mode, so dropout changes its log-probabilities.
--- notes ---
- Rafailov et al. (2023), [Direct Preference Optimization: Your Language Model is Secretly a Reward Model](https://arxiv.org/abs/2305.18290).
- Allal et al. (2025), [SmolLM2: When Smol Goes Big](https://arxiv.org/abs/2502.02737), and the [SmolLM2-360M-Instruct model card](https://huggingface.co/HuggingFaceTB/SmolLM2-360M-Instruct).
- Tunstall et al. (2023), [Zephyr: Direct Distillation of LM Alignment](https://arxiv.org/abs/2310.16944), the recipe behind UltraFeedback binarized.
- Zhou et al. (2023), [Instruction-Following Evaluation for Large Language Models](https://arxiv.org/abs/2311.07911) (IFEval).
- Hugging Face [TRL](https://github.com/huggingface/trl) as a reference implementation of the SFT and DPO trainers.

=== PROBLEM ===
id: ph-grpo-gsm8k
type: project
difficulty: 9
category: from-scratch
title: Reinforcement Learning with Verifiable Rewards on GSM8K
source: Original
url: https://arxiv.org/abs/2402.03300
tags: llm, reinforcement learning, grpo, reasoning, math
time: 1 week
--- statement ---
**Goal.** Implement group relative policy optimization (GRPO) from scratch and use it to improve a small instruction model's accuracy on grade-school math word problems, with rewards computed by checking answers, and measure carefully what the training changed.

**Background.** In reinforcement learning with verifiable rewards, a model samples answers, a program checks them, and the policy is updated to make correct answers more likely. GRPO (Shao et al., 2024) samples a group of $G$ completions per prompt, uses the group-normalized reward $\hat{A}_i = (r_i - \operatorname{mean}(r))/\operatorname{std}(r)$ as the advantage of every token of completion $i$, and optimizes a PPO-style clipped objective with an optional KL penalty to a reference model, with no value network. DeepSeek-R1 used it to train long reasoning. Compute: one GPU with 24 GB or more (RTX 3090 or 4090, or a rented A100) for 1–2 days of training; a 16 GB GPU works with LoRA and smaller groups.

**Milestones.**

1. Evaluate `Qwen/Qwen2.5-0.5B-Instruct` (or the 1.5B model if you have the memory) zero-shot on the [GSM8K](https://huggingface.co/datasets/openai/gsm8k) test set with a fixed prompt that asks for reasoning followed by a final answer in a fixed format. Report accuracy and the format-compliance rate separately, with greedy decoding and with sampling at temperature 1.
2. Write the reward function: exact numeric match of the extracted final answer with the reference (after removing commas and units), plus an optional small format reward. Test it on 50 hand-made cases.
3. Implement rollouts: for each prompt in a batch, sample $G = 8$ to 16 completions with a fast generator (vLLM or your own batched sampler), and compute token log-probabilities under the current policy, the rollout policy and the reference policy.
4. Implement the GRPO loss with ratio clipping, group-normalized advantages and a KL estimator ($\frac{\pi_{\text{ref}}}{\pi_\theta} - \log\frac{\pi_{\text{ref}}}{\pi_\theta} - 1$ per token), and train on the GSM8K training set for a few hundred steps. Plot reward, KL, response length and the fraction of groups with all-correct or all-wrong answers (which give zero gradient).
5. Evaluate checkpoints on the test set with the same prompt and extraction as the baseline. Report accuracy, format compliance and pass@$k$ for $k = 1, 8, 32$ before and after training.
6. Ablate one design choice: no KL penalty versus $\beta = 0.04$; normalizing by group standard deviation versus not (as in Dr. GRPO); or per-sequence versus per-token loss averaging. Report the effect on accuracy and response length.

**Deliverable.** The GRPO implementation, training curves, an evaluation table (accuracy, format compliance, pass@$k$, mean length) for the baseline and trained models, and an analysis of how much of the gain is format, how much is reasoning, and whether pass@32 changed.

**Stretch goals.**

- Run the same pipeline on a harder verifiable task (MATH problems, or the Countdown arithmetic game) and look for growth in response length and self-verification behavior.
- Compare GRPO with rejection-sampling fine-tuning (sample, keep correct answers, run SFT on them) at matched compute.
--- hint ---
Most early reward gains come from format: the model learns to put the answer where your extractor finds it. Track format compliance separately from accuracy on well-formatted answers, so you know which one improved.
--- hint ---
Generation dominates the cost. Use vLLM (or a KV-cached batched sampler) for rollouts and sync the policy weights into it every step or every few steps; take one to four gradient steps per batch of rollouts so the rollout policy and the trained policy stay close.
--- hint ---
Groups in which all completions get the same reward give zero advantage and contribute nothing. If most groups are all-correct or all-wrong, increase $G$, raise the sampling temperature, or filter the prompts to those the model solves between 10% and 90% of the time.
--- solution ---
**Reference approach.** Each step: sample 32–64 prompts, generate $G = 8$–16 completions each (temperature about 1.0, maximum 512 new tokens), compute rewards, compute advantages per group, then run one or two passes of minibatch updates with the clipped surrogate (clip range 0.2), KL coefficient 0.0–0.04, learning rate about $10^{-6}$ for full fine-tuning (or about $10^{-5}$ for LoRA) with AdamW. Evaluate every 25–50 steps on a fixed subset of the test set, and on the full test set at the end.

**Checkpoints.**

- The Qwen2.5 technical report lists GSM8K accuracy of 49.6% for `Qwen2.5-0.5B-Instruct` and 73.2% for `Qwen2.5-1.5B-Instruct`. With your own zero-shot prompt and strict answer extraction, the baseline may be noticeably lower, partly because of format failures.
- Mean training reward rises quickly in the first 50–100 steps (format) and then slowly. On the test set, GRPO typically adds several to about 15 points of accuracy over the same model with the same prompt and extraction; large gains for the 0.5B model are mostly format and consistency.
- pass@1 improves much more than pass@32: training mostly sharpens the distribution toward answers the model could already sample, a pattern reported in several 2025 analyses of RL with verifiable rewards.
- Response length on GSM8K usually changes modestly; without a KL penalty, length and entropy drift more and runs are less stable.

**Common pitfalls.**

- Evaluating the trained model with a different prompt, temperature or extractor than the baseline.
- A reward function that accepts wrong answers (for example matching the first number in the response) and gets exploited.
- Stale log-probabilities from the rollout engine computed with a different numerical precision than the trainer, which biases the ratio; recompute them with the trainer's model.
- Training on the GSM8K test set or tuning on it.
--- notes ---
- Shao et al. (2024), [DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models](https://arxiv.org/abs/2402.03300), which introduced GRPO.
- DeepSeek-AI (2025), [DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://arxiv.org/abs/2501.12948).
- Liu et al. (2025), [Understanding R1-Zero-Like Training: A Critical Perspective](https://arxiv.org/abs/2503.20783) (Dr. GRPO).
- Yue et al. (2025), [Does Reinforcement Learning Really Incentivize Reasoning Capacity in LLMs Beyond the Base Model?](https://arxiv.org/abs/2504.13837), on pass@$k$.
- Cobbe et al. (2021), [Training Verifiers to Solve Math Word Problems](https://arxiv.org/abs/2110.14168) (GSM8K); Qwen Team (2024), [Qwen2.5 Technical Report](https://arxiv.org/abs/2412.15115).
- [TRL's GRPO trainer](https://github.com/huggingface/trl) and [Open R1](https://github.com/huggingface/open-r1) as references.

=== PROBLEM ===
id: ph-alphazero-connect4
type: project
difficulty: 9
category: from-scratch
title: AlphaZero for Connect Four, Checked Against a Perfect Solver
source: Original
url: https://arxiv.org/abs/1712.01815
tags: reinforcement learning, mcts, self-play, games, alphazero
time: 1 week
--- statement ---
**Goal.** Implement AlphaZero (self-play, Monte Carlo tree search guided by a policy–value network, and training on the search results) for Connect Four, and measure its play against the exact game-theoretic values from a perfect solver.

**Background.** AlphaZero (Silver et al., 2017) learns a game from the rules alone. Each move is chosen by MCTS with the PUCT rule, using the network's policy as a prior and its value instead of rollouts. The visit counts of the search become training targets for the policy, and the game result becomes the target for the value. Connect Four is solved (the first player wins by starting in the center column), and Pascal Pons's solver gives the exact value of every position, so you can measure how close your agent gets to perfect play. Compute: one consumer GPU plus several CPU cores, for a few days of self-play.

**Milestones.**

1. Implement the game with bitboards, a fast legal-move and win check, and plain MCTS with random rollouts as a baseline player.
2. Build the policy–value network: a small residual CNN over a 2-channel 6 × 7 board encoding, with a policy head (7 logits) and a value head ($\tanh$).
3. Implement MCTS with PUCT selection, Dirichlet noise at the root, temperature-based move selection for the first moves, and batched network evaluation (virtual loss or many games in parallel).
4. Implement the self-play and training loop with a replay buffer of recent games, left–right mirror augmentation, and checkpoint evaluation against the previous best and against the rollout MCTS baseline.
5. Build [Pascal Pons's solver](https://github.com/PascalPons/connect4) and use its test sets (positions labeled with exact scores) to measure, for each checkpoint, the fraction of positions where the raw policy's top move, and the move after 200 MCTS simulations, is value-preserving (never turns a win into a draw or loss, or a draw into a loss).
6. Play the final agent against the solver from the start position as first player (it should win) and as second player (it should not lose more often than perfect play requires), and report results with a few hundred simulations per move.

**Deliverable.** The implementation, curves of test-set move accuracy and Elo against the baseline over training time, the matches against the solver, and an analysis of which positions the agent still gets wrong.

**Stretch goals.**

- Add the improvements from KataGo that help small budgets (playout cap randomization, auxiliary targets) and compare training efficiency.
- Apply the same code to 8 × 8 Othello and evaluate against a classical engine such as Edax.
--- hint ---
The value head predicts the result from the point of view of the player to move. When backing up values through the tree, flip the sign at every level, and store each node's statistics from the point of view of the player who made the move into it.
--- hint ---
Self-play speed decides how far you get. Run many games at once (hundreds) and gather leaf positions from all of them into one batch for the network; a single game at a time leaves the GPU idle.
--- hint ---
Pons's test sets are grouped by game stage and difficulty (from `Test_L3_R1`, end positions, to `Test_L1_R3`, early positions that are hard to solve). An agent typically gets the late positions right first; the early, hard positions are the real test.
--- solution ---
**Reference approach.** A network of 5–10 residual blocks with 64–128 channels is plenty. Self-play with 200–800 simulations per move, $c_{\text{puct}}$ around 1.5–4, Dirichlet $\alpha \approx 1$ (the number of legal moves is small) with weight 0.25, temperature 1 for the first 10–15 moves and then greedy. Train on a sliding window of the most recent few hundred thousand positions with cross-entropy on the visit distribution plus mean squared error on the outcome and weight decay. Keep the latest network as the self-play network (as AlphaZero did) or gate on a win rate above 55% (as AlphaGo Zero did).

**Checkpoints.**

- Within hours, the agent beats rollout MCTS with thousands of simulations nearly every game.
- Accuracy on the late-game test sets approaches 100% early in training; accuracy on early-game positions keeps improving for days. With MCTS on top of the raw policy, a well-trained small network chooses a value-preserving move in the large majority of test positions, including most early ones.
- As first player, a well-trained agent with a few hundred simulations per move wins against the perfect solver by opening in the center; as second player it loses, as it must against perfect play, but should survive deep into the game.
- The value head's predictions on solved positions correlate strongly with the solver's sign (win, draw, loss), and the agent's mistakes concentrate in positions where the winning line is long.

**Common pitfalls.**

- Sign errors in the value backup, which produce an agent that plays to lose; test MCTS on positions with a forced win in one or two moves first.
- Training on positions without the side to move encoded, so the network cannot tell whose turn it is.
- Overfitting to a small replay buffer of very similar self-play games; keep enough diversity with noise and temperature.
- Evaluating only against earlier versions of itself, which can hide a cycle of strategies.
--- notes ---
- Silver et al. (2017), [Mastering Chess and Shogi by Self-Play with a General Reinforcement Learning Algorithm](https://arxiv.org/abs/1712.01815), and Silver et al. (2017), "Mastering the game of Go without human knowledge", *Nature* 550.
- Pascal Pons, [Solving Connect 4: how to build a perfect AI](http://blog.gamesolver.org/), including the [test protocol and test sets](http://blog.gamesolver.org/solving-connect-four/02-test-protocol/).
- Prasad, Abrams et al., [Lessons from Implementing AlphaZero](https://medium.com/oracledevs/lessons-from-implementing-alphazero-7e36e9054191), a series of posts on AlphaZero for Connect Four.
- Wu (2019), [Accelerating Self-Play Learning in Go](https://arxiv.org/abs/1902.10565) (KataGo).
- Allis (1988), *A Knowledge-Based Approach of Connect-Four*, master's thesis, Vrije Universiteit Amsterdam.

=== PROBLEM ===
id: ph-flashattention-triton
type: project
difficulty: 9
category: from-scratch
title: FlashAttention Forward and Backward in Triton
source: Original
url: https://arxiv.org/abs/2205.14135
tags: gpu, triton, attention, kernels, performance
time: 1 week
--- statement ---
**Goal.** Write a fused attention kernel in Triton that never materializes the attention matrix, with both forward and backward passes, causal masking and correct gradients, and measure how close it comes to PyTorch's built-in FlashAttention.

**Background.** Standard attention computes $S = QK^\top$, $P = \operatorname{softmax}(S)$, $O = PV$, storing the $N \times N$ matrices in GPU memory. FlashAttention (Dao et al., 2022) tiles $Q$, $K$ and $V$ into blocks that fit in on-chip memory and uses an online softmax (running maximum and running sum) to compute $O$ exactly in one pass, so memory is linear in $N$ and the kernel is limited by compute instead of memory bandwidth. The backward pass recomputes $P$ block by block from the saved log-sum-exp. Compute: one NVIDIA GPU (any recent consumer card) or a free Colab T4.

**Milestones.**

1. Write a reference attention in PyTorch (float32) and a test harness comparing outputs and gradients for random inputs with shapes (batch, heads, $N$, $d$) for $d \in \{64, 128\}$, $N$ from 128 to 16,384, causal and non-causal, in float16 and bfloat16.
2. Write the forward kernel: each program handles one block of queries for one (batch, head), loops over key and value blocks, maintains the running maximum $m$, the normalizer $\ell$ and the unnormalized output, and writes $O$ and the log-sum-exp $L = m + \log\ell$. Match the reference to about $10^{-2}$ absolute error in float16.
3. Add causal masking, skipping blocks entirely above the diagonal and masking only the diagonal blocks.
4. Write the backward pass: precompute $D_i = \sum_j dO_{ij} O_{ij}$, then one kernel that, for each key block, loops over query blocks to accumulate $dK$ and $dV$ and either accumulates $dQ$ with atomics or computes it in a separate kernel. Check gradients against the reference.
5. Wrap the kernels in a `torch.autograd.Function` and use them in a small GPT training run; check that the loss curve matches the run with `F.scaled_dot_product_attention`.
6. Benchmark forward and backward throughput (TFLOP/s, counting $4N^2 d$ FLOPs per head for the forward pass, halved for causal) and peak memory against naive PyTorch attention and SDPA's flash backend, across sequence lengths. Tune block sizes and the number of warps and pipeline stages with `triton.autotune`.

**Deliverable.** The kernels with the test suite, the TFLOP/s and memory plots, and a short write-up of the online softmax derivation and of the main performance problems you hit.

**Stretch goals.**

- Support grouped-query attention and variable sequence lengths in one batch.
- Add a decoding kernel (one query, long KV cache) that splits the keys across programs and combines partial results (FlashDecoding).
--- hint ---
Online softmax: for a new block of scores $S_j$, set $m' = \max(m, \operatorname{rowmax}(S_j))$, rescale the accumulator and $\ell$ by $e^{m - m'}$, then add $e^{S_j - m'}V_j$ and $\operatorname{rowsum}(e^{S_j - m'})$. Divide by $\ell$ only once at the end. Working in base 2 with `exp2` and a pre-scaled $\log_2 e$ factor is slightly faster.
--- hint ---
In the backward pass, $dV = P^\top dO$, $dP = dO\,V^\top$, $dS = P \odot (dP - D)$ with $D$ broadcast along rows, $dQ = dS\,K \cdot s$ and $dK = dS^\top Q \cdot s$, where $s = 1/\sqrt{d}$ and $P = \exp(S s - L)$ is recomputed from the saved log-sum-exp.
--- hint ---
Start from Triton's official fused-attention tutorial only after your own version works; then compare the two to see which choices (block sizes, loop order, causal stages) matter for speed.
--- solution ---
**Reference approach.** Forward: grid of (number of query blocks, batch × heads); block sizes of 64–128 queries by 32–64 keys; load the query block once, loop over key blocks with `tl.dot` for $QK^\top$ and $PV$, accumulate in float32, cast at the end. Backward: one program per key block that loops over all query blocks below the diagonal, accumulating $dK$ and $dV$ in registers; $dQ$ computed by a second kernel with one program per query block, which avoids atomics. Save only $O$ and $L$ from the forward pass.

**Checkpoints.**

- Output errors around $10^{-3}$ in float16 against a float32 reference (similar to SDPA's own error), and gradient errors a few times larger.
- Memory grows linearly in $N$; naive attention runs out of memory at long sequences (for example $N = 16{,}384$ with 16 heads on an 8 GB GPU) where the fused kernel runs fine.
- A reasonably tuned forward kernel reaches a large fraction of the flash backend of SDPA (for example 60–100% of its TFLOP/s) at $d = 64$ and long sequences; the first backward version is usually much slower (30–60%) until block sizes and the $dQ$ strategy are tuned.
- Naive PyTorch attention is several times slower than both fused kernels at long sequence lengths.

**Common pitfalls.**

- Forgetting to rescale the running output when the maximum changes, which gives correct results only when the first block contains the row maximum.
- Off-by-one errors at the causal diagonal or at sequence lengths that are not multiples of the block size; test lengths like 1,000 and 1,023.
- Benchmarking without synchronization (`torch.cuda.synchronize()` or `triton.testing.do_bench`), which measures launch time instead of run time.
- Accumulating in float16, which loses precision for long sequences.
--- notes ---
- Dao, Fu, Ermon, Rudra and Ré (2022), [FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](https://arxiv.org/abs/2205.14135); Dao (2023), [FlashAttention-2](https://arxiv.org/abs/2307.08691).
- Milakov and Gimelshein (2018), [Online normalizer calculation for softmax](https://arxiv.org/abs/1805.02867).
- Triton tutorial: [Fused Attention](https://triton-lang.org/main/getting-started/tutorials/06-fused-attention.html).
- Official implementation: [Dao-AILab/flash-attention](https://github.com/Dao-AILab/flash-attention).

=== PROBLEM ===
id: ph-moe-transformer
type: project
difficulty: 9
category: from-scratch
title: Mixture-of-Experts Transformer with Load Balancing
source: Original
url: https://arxiv.org/abs/2101.03961
tags: mixture of experts, transformers, routing, scaling, language models
time: 1 week
--- statement ---
**Goal.** Add sparse mixture-of-experts (MoE) layers to a GPT, implement routing with load balancing, and run a controlled comparison of MoE against dense models at matched active parameters and matched total parameters.

**Background.** An MoE layer replaces the MLP with $E$ expert MLPs and a router that sends each token to its top $k$ experts, so total parameters grow with $E$ while compute per token stays roughly constant. Without care, the router collapses onto a few experts. Switch Transformers (Fedus et al., 2021) add an auxiliary loss $\alpha E\sum_i f_i P_i$, where $f_i$ is the fraction of tokens routed to expert $i$ and $P_i$ the mean router probability for it; capacity factors bound how many tokens an expert accepts. Newer models (Mixtral, DeepSeek-V3) use top-2 or fine-grained experts and other balancing schemes. Compute: one GPU with 16–24 GB, about 1–2 days of total training.

**Milestones.**

1. Implement an MoE layer: a linear router, softmax, top-$k$ selection with renormalized weights, and the expert computation by grouping tokens per expert (sort by expert id and run each expert on its slice). Verify against a slow reference that loops over tokens.
2. Add the Switch auxiliary loss, a router z-loss, and optional capacity limits with token dropping. Log per-expert token fractions every step.
3. Train on a fixed corpus (a FineWeb-Edu or OpenWebText sample, GPT-2 tokenizer): a dense baseline of about 20–50M parameters; an MoE with 8 experts and top-2 routing in every other layer with the same active parameters; and a dense model with the same total parameters as the MoE. Use the same tokens and schedule for all.
4. Show routing collapse: train the MoE without the auxiliary loss and plot expert utilization and loss against the balanced run.
5. Measure: validation loss against tokens and against wall-clock time, throughput, the fraction of dropped tokens at capacity factors 1.0, 1.25 and 2.0, and expert specialization (which tokens or token types each expert receives).
6. Try one newer idea and compare: fine-grained experts with a shared expert (DeepSeekMoE) or auxiliary-loss-free balancing with per-expert bias terms.

**Deliverable.** The MoE implementation with tests, loss curves for all configurations on shared axes, utilization plots, a table of loss, throughput and parameters, and a short analysis of expert specialization.

**Stretch goals.**

- Implement expert parallelism across two GPUs (all-to-all token exchange) and measure communication time.
- Write a Triton grouped-matrix-multiply kernel for the expert computation and compare with the sort-and-loop implementation.
--- hint ---
Compute $f_i$ from the hard top-$k$ assignments (no gradient) and $P_i$ from the soft router probabilities (with gradient); the product gives the router a gradient that pushes probability away from overloaded experts. With $\alpha = 0.01$ the auxiliary loss should stay near its minimum of $k$ (or 1, depending on normalization) for a balanced router.
--- hint ---
To group tokens efficiently: flatten the (token, choice) pairs, `argsort` by expert id, gather the token vectors in that order, use `bincount` to get segment sizes, run each expert on its contiguous segment, and scatter-add the weighted outputs back.
--- hint ---
Matched active parameters means the MoE's per-token FLOPs equal the dense baseline's: with top-2 routing, make each expert half the width of the dense MLP, or compare top-1 experts of full width. State clearly which comparison each plot shows.
--- solution ---
**Reference approach.** A GPT with MoE layers in alternate blocks, router in float32, top-2 routing with renormalized gate weights, Switch auxiliary loss with $\alpha = 0.01$, z-loss with coefficient around $10^{-3}$, capacity factor 1.25 during training and no dropping at evaluation. Train all models for the same number of tokens (for example 1–3 billion) with identical data order and learning-rate schedules, using a slightly lower learning rate for the MoE if it is unstable.

**Checkpoints.**

- Without the auxiliary loss, a few experts receive most tokens within the first few hundred steps and the others die; with it, utilization stays within roughly a factor of 1.5 of uniform.
- At matched active parameters and tokens, the MoE reaches a clearly lower validation loss than the dense baseline (typically by a few hundredths to about a tenth of a nat at this scale), and lands between the dense baseline and the dense model with the same total parameters.
- Measured throughput of the MoE is lower than the dense baseline at equal active parameters because of routing and grouping overhead, so the wall-clock comparison is less favorable than the per-token one.
- Experts specialize visibly in token types such as punctuation, numbers, code-like tokens or particular word classes, more than in topics.

**Common pitfalls.**

- Computing the router in bfloat16, which causes instability and ties in top-$k$.
- Comparing an MoE with more active compute against a dense model and attributing the gain to sparsity.
- Dropping many tokens at a low capacity factor without measuring it, which hurts quality silently.
- Forgetting that the auxiliary loss is added per MoE layer and averaged; its scale relative to the language-modeling loss matters.
--- notes ---
- Shazeer et al. (2017), [Outrageously Large Neural Networks: The Sparsely-Gated Mixture-of-Experts Layer](https://arxiv.org/abs/1701.06538).
- Fedus, Zoph and Shazeer (2021), [Switch Transformers](https://arxiv.org/abs/2101.03961).
- Jiang et al. (2024), [Mixtral of Experts](https://arxiv.org/abs/2401.04088); Dai et al. (2024), [DeepSeekMoE](https://arxiv.org/abs/2401.06066).
- Wang et al. (2024), [Auxiliary-Loss-Free Load Balancing Strategy for Mixture-of-Experts](https://arxiv.org/abs/2408.15664).
- Muennighoff et al. (2024), [OLMoE: Open Mixture-of-Experts Language Models](https://arxiv.org/abs/2409.02060), with detailed ablations.

=== PROBLEM ===
id: ph-mamba-selective-scan
type: project
difficulty: 9
category: model-families
title: A Mamba Selective State-Space Model from Scratch
source: Original
url: https://arxiv.org/abs/2312.00752
tags: state space models, mamba, sequence models, parallel scan
time: 1 week
--- statement ---
**Goal.** Implement the Mamba block, including the selective scan both sequentially and as a parallel scan, and compare Mamba with a transformer of the same size on synthetic memory tasks and on language modeling.

**Background.** A state-space model maps an input sequence to an output through a linear recurrence $h_t = \bar{A} h_{t-1} + \bar{B} x_t$, $y_t = C h_t$, obtained by discretizing a continuous system with step size $\Delta$. S4 used fixed parameters, which allows a convolutional form. Mamba (Gu and Dao, 2023) makes $\Delta$, $B$ and $C$ functions of the input (selection), so the model can choose what to remember, at the cost of needing a scan instead of a convolution. The recurrence is associative, so it can be computed in $O(\log T)$ parallel depth. Compute: one consumer GPU or a free Colab GPU.

**Milestones.**

1. Implement the selective SSM with zero-order-hold discretization ($\bar{A} = \exp(\Delta A)$, $\bar{B} \approx \Delta B$), diagonal $A$ initialized as in S4D-Real, and a sequential scan in PyTorch. Wrap it in the full Mamba block: input projection, short causal depthwise convolution, SiLU, the SSM, a multiplicative gate and the output projection.
2. Implement a parallel associative scan (Blelloch or Hillis–Steele) over the pairs $(\bar{A}_t, \bar{B}_t x_t)$, test it against the sequential scan, and measure speed against sequence length. Optionally write it as a Triton kernel.
3. Implement the selective copying task (memorize scattered tokens and reproduce them in order) and the induction-heads task from the Mamba paper. Train Mamba, an S4-like model without selection (fixed $\Delta$, $B$, $C$), and a transformer, and report accuracy.
4. Train a Mamba language model and a transformer with the same parameter count (10–40M) and the same tokens on TinyStories or a FineWeb-Edu sample. Plot validation loss against tokens.
5. Implement recurrent inference (constant memory per token) and compare generation speed and memory with a transformer using a KV cache, at context lengths from 512 to 16,384.
6. Test length extrapolation on the induction task: train on length 256 and evaluate up to length 16,384 or more.

**Deliverable.** The Mamba implementation with tests, the synthetic-task table, the language-model loss curves, the inference benchmark and the extrapolation plot.

**Stretch goals.**

- Implement the Mamba-2 structured state-space duality (SSD) form, which computes the scan with matrix multiplications in chunks, and compare its speed.
- Compare against the official `mamba-ssm` CUDA kernels for speed and outputs.
--- hint ---
Parameterize $A = -\exp(A_{\log})$ so it stays negative, and $\Delta = \operatorname{softplus}(\text{linear}(x) + b)$ with $b$ initialized so that $\Delta$ starts between $10^{-3}$ and $10^{-1}$. The state has shape (batch, channels, $N$) with a small state size $N = 16$.
--- hint ---
The composition rule for the scan is $(a_1, b_1) \circ (a_2, b_2) = (a_1 a_2,\ a_2 b_1 + b_2)$, applied elementwise per channel and state dimension. A simple and fast PyTorch alternative for moderate lengths is a chunked scan: sequential within chunks of 64–256 steps using cumulative products in log space, and sequential across chunks.
--- hint ---
For selective copying, the inputs are a sequence of mostly noise tokens with a few data tokens at random positions, followed by markers; the target is the data tokens in order. Time-invariant models fail because they cannot skip the noise tokens.
--- solution ---
**Reference approach.** Follow the structure of `mamba-minimal`: `in_proj` to $2 \times$ expanded width, a depthwise `Conv1d` with kernel 4 and causal padding on one branch, SiLU, `x_proj` producing $\Delta$ (low rank), $B$ and $C$, the scan, a skip term $D x$, multiplication by SiLU of the other branch, and `out_proj`, with RMSNorm and residual connections around each block. Train with AdamW and a cosine schedule; Mamba usually tolerates a somewhat higher learning rate than a transformer of the same size.

**Checkpoints.**

- Sequential and parallel scans agree to float precision (relative error around $10^{-6}$ in float32).
- On selective copying, Mamba reaches nearly perfect accuracy while the time-invariant S4-like model stays far lower; the Mamba paper reports 99.8% for Mamba's selective layer against 18.3% for S4 in its setup.
- On the induction task, Mamba trained at length 256 keeps near-perfect accuracy at lengths many times longer, while the transformer with learned or rotary positions fails beyond its training length.
- On TinyStories or FineWeb-Edu at 10–40M parameters, Mamba's validation loss is close to the transformer's (within a few hundredths of a nat, often slightly better).
- Recurrent generation has constant time and memory per token, while the transformer's per-token cost and cache grow with context.

**Common pitfalls.**

- Computing $\exp(\Delta A)$ in float16, which underflows; keep the scan in float32.
- A non-causal convolution that leaks future tokens.
- Parallel scans that compute products of many $\bar{A}$ values directly and underflow; use log space or chunking.
- Comparing models with different parameter counts or training tokens.
--- notes ---
- Gu and Dao (2023), [Mamba: Linear-Time Sequence Modeling with Selective State Spaces](https://arxiv.org/abs/2312.00752), and the official code [state-spaces/mamba](https://github.com/state-spaces/mamba).
- Gu, Goel and Ré (2021), [Efficiently Modeling Long Sequences with Structured State Spaces](https://arxiv.org/abs/2111.00396) (S4); Gu et al. (2022), [On the Parameterization and Initialization of Diagonal State Space Models](https://arxiv.org/abs/2206.11893) (S4D).
- Dao and Gu (2024), [Transformers are SSMs](https://arxiv.org/abs/2405.21060) (Mamba-2).
- [mamba-minimal](https://github.com/johnma2006/mamba-minimal) and Sasha Rush's [Mamba: The Hard Way](https://srush.github.io/annotated-mamba/hard.html).
- Blelloch (1990), "Prefix Sums and Their Applications", Technical Report CMU-CS-90-190.

=== PROBLEM ===
id: ph-nuts-sampler
type: project
difficulty: 9
category: model-families
title: No-U-Turn Sampler with Simulation-Based Calibration
source: Original
url: https://arxiv.org/abs/1111.4246
tags: bayesian statistics, mcmc, hmc, nuts, probabilistic programming
time: 1 week
--- statement ---
**Goal.** Implement the No-U-Turn Sampler (NUTS) with full warm-up adaptation, verify that it samples the right distribution with simulation-based calibration, and match Stan's results on reference posteriors.

**Background.** Hamiltonian Monte Carlo needs a step size and a trajectory length. NUTS (Hoffman and Gelman, 2014) chooses the trajectory length automatically by doubling the trajectory until it starts to turn back on itself, and sampling a point from the trajectory in a way that preserves the target distribution. Stan's version uses multinomial sampling across the trajectory, a generalized U-turn criterion, dual-averaging step-size adaptation and windowed mass-matrix adaptation. Small mistakes give samplers that look fine and are wrong, which is why calibration tests matter. Compute: a laptop CPU.

**Milestones.**

1. Implement HMC with a leapfrog integrator and a diagonal mass matrix on log densities written in JAX or PyTorch, and test energy conservation as the step size shrinks (error proportional to $\epsilon^2$).
2. Implement NUTS with iterative trajectory doubling, the U-turn criterion on subtrees, multinomial (or slice) sampling, and divergence detection (energy error above 1,000).
3. Implement Stan-style warm-up: dual averaging of the step size toward an acceptance statistic of 0.8, and windowed adaptation of the diagonal mass matrix (fast initial window, slow doubling windows, fast final window).
4. Validate with simulation-based calibration (SBC): for a simple model (for example a normal–normal hierarchical model), draw parameters from the prior, simulate data, run your sampler, and compute the rank of the true parameter among thinned posterior draws. Repeat 500–1,000 times and test the rank histograms for uniformity.
5. Run on reference posteriors from [posteriordb](https://github.com/stan-dev/posteriordb) (for example eight schools in both parameterizations, a logistic regression, a funnel-like model) and compare posterior means and standard deviations with the reference draws, using Monte Carlo standard errors.
6. Implement split-$\hat{R}$, bulk and tail ESS, and report ESS per gradient evaluation for your sampler and for Stan (via CmdStanPy) on the same models.

**Deliverable.** The sampler with unit tests, the SBC histograms for the correct sampler and for a deliberately broken one (for example without the subtree U-turn checks or with a biased selection step), the posteriordb comparison table, and the efficiency comparison with Stan.

**Stretch goals.**

- Add dense mass-matrix adaptation and show its benefit on a correlated posterior.
- Build a small probabilistic programming interface (model definition with automatic transforms to unconstrained space and Jacobian corrections) on top of your sampler.
--- hint ---
Write NUTS iteratively, not recursively: keep the leftmost and rightmost states of the trajectory, extend in a random direction by a subtree of size $2^j$, and maintain the running sum of momenta for the U-turn check $p_{\text{sum}} \cdot p_{\text{left}} > 0$ and $p_{\text{sum}} \cdot p_{\text{right}} > 0$ (with the mass matrix inverse applied to the momenta).
--- hint ---
SBC detects bias that point comparisons miss. A sampler that is too concentrated gives a U-shaped rank histogram; one that is too dispersed gives a hump; a biased one gives a sloped histogram. Thin the draws so the ranks are computed from roughly independent samples.
--- hint ---
For dual averaging, use Stan's defaults ($\gamma = 0.05$, $t_0 = 10$, $\kappa = 0.75$, $\mu = \log(10\epsilon_0)$) and adapt on the mean acceptance statistic of the whole trajectory, not of a single point.
--- solution ---
**Reference approach.** Represent a state as (position, momentum, gradient, log density). Each NUTS iteration: draw a momentum from $N(0, M)$, then for depth $j = 0, 1, \dots$ up to 10, choose a direction, build a subtree of $2^j$ leapfrog steps, check divergence and the U-turn criterion on the subtree and its sub-subtrees, and replace the proposal with a point from the new subtree with probability proportional to its total weight (biased progressive sampling, as in Stan). Stop when the whole trajectory makes a U-turn or a subtree diverges.

**Checkpoints.**

- Leapfrog energy error scales as $\epsilon^2$; a different exponent means a bug in the integrator.
- SBC rank histograms for the correct sampler pass a chi-squared uniformity test; the broken variants fail visibly.
- Eight schools, centered: both Stan and your sampler report divergences and a low ESS for $\tau$; non-centered: essentially no divergences and good ESS.
- On posteriordb models, posterior means and standard deviations agree with reference draws within about two Monte Carlo standard errors, and your ESS per gradient evaluation is within a small factor of Stan's.

**Common pitfalls.**

- Applying the U-turn check only at the top level of the trajectory, which can produce subtly wrong sampling on some targets.
- Continuing to adapt the step size after warm-up.
- Forgetting the Jacobian of transforms such as $\log\sigma$.
- Validating only on Gaussian targets, where many wrong samplers still look right.
--- notes ---
- Hoffman and Gelman (2014), [The No-U-Turn Sampler](https://arxiv.org/abs/1111.4246); Betancourt (2017), [A Conceptual Introduction to Hamiltonian Monte Carlo](https://arxiv.org/abs/1701.02434), Appendix A for the multinomial variant.
- Talts et al. (2018), [Validating Bayesian Inference Algorithms with Simulation-Based Calibration](https://arxiv.org/abs/1804.06788).
- Vehtari et al. (2021), [Rank-normalization, folding, and localization: An improved R-hat](https://arxiv.org/abs/1903.08008).
- [Stan Reference Manual: MCMC sampling](https://mc-stan.org/docs/reference-manual/mcmc.html) for the adaptation schedule.
- [posteriordb](https://github.com/stan-dev/posteriordb) for reference posteriors.

=== PROBLEM ===
id: ph-llm-serving-engine
type: project
difficulty: 9
category: engineering
title: LLM Serving with Paged KV Cache and Speculative Decoding
source: Original
url: https://arxiv.org/abs/2309.06180
tags: llm inference, systems, kv cache, batching, speculative decoding
time: 1 week
--- statement ---
**Goal.** Build an inference server for a small open model with a paged KV cache, continuous batching, prefix caching and speculative decoding, and benchmark it against Hugging Face `generate` and vLLM.

**Background.** Serving systems such as vLLM get high throughput by batching many requests and adding or removing them at every decoding step (continuous batching, from Orca), and by storing the KV cache in fixed-size blocks managed like virtual memory pages (PagedAttention), which avoids fragmentation and lets requests share prefixes. Speculative decoding (Leviathan et al., 2023; Chen et al., 2023) uses a small draft model to propose several tokens that the large model verifies in one forward pass, with a rejection rule that keeps the output distribution exactly that of the large model. Compute: one consumer GPU with 8 GB or more.

**Milestones.**

1. Implement the model forward pass for `Qwen/Qwen2.5-0.5B-Instruct` (or another small Llama-style model) with your own attention that reads keys and values from a block table (for example 16 tokens per block), and match the Hugging Face logits.
2. Implement a block manager (allocate, free, reference counts) and a scheduler that admits new requests when blocks are available, runs a mixed batch of prefill and decode work each step, and preempts or queues requests when memory runs out.
3. Implement prefix caching: hash full blocks of prompt tokens and reuse cached blocks across requests that share a system prompt.
4. Implement speculative decoding with a draft model sharing the tokenizer (for example `Qwen2.5-0.5B-Instruct` drafting for `Qwen2.5-1.5B-Instruct` or `-3B`), with the rejection sampling rule for sampling at temperature above zero. Verify statistically that output token distributions match the target model's.
5. Expose an OpenAI-compatible HTTP endpoint with streaming.
6. Benchmark: throughput and latency (time to first token, time per output token) for 256 requests with random prompt and output lengths, against Hugging Face `generate` with static batching and against vLLM; acceptance rate and speedup of speculative decoding at batch size 1 for draft lengths 2–8.

**Deliverable.** The engine (a few thousand lines at most), the correctness tests, and a benchmark report with throughput, latency percentiles and speculative-decoding results.

**Stretch goals.**

- Capture the decode step in CUDA graphs and measure the latency gain at small batch sizes.
- Implement chunked prefill so that long prompts do not stall decoding for other requests.
- Add tensor parallelism across two GPUs.
--- hint ---
Start with a simple paged attention in PyTorch: gather each sequence's blocks into a contiguous tensor and call `F.scaled_dot_product_attention`. It is slow but correct, and it lets you build and test the scheduler first. Then replace it with a Triton kernel that reads blocks directly, or with FlashInfer.
--- hint ---
The speculative-decoding acceptance rule: accept draft token $x$ with probability $\min(1, p(x)/q(x))$ where $p$ is the target and $q$ the draft distribution; on rejection, sample from the normalized residual $\max(0, p - q)$ and stop. If all draft tokens are accepted, sample one extra token from $p$. This makes the output distribution exactly $p$.
--- hint ---
Measure throughput with realistic, varied output lengths. Static batching wastes most of its compute when a few long requests keep the batch alive, which is exactly the problem continuous batching solves.
--- solution ---
**Reference approach.** Each engine step: the scheduler picks running sequences to decode and waiting sequences to prefill within a token budget; the model runs one forward pass over the flattened batch with a block table per sequence and per-sequence positions; sampled tokens are appended and blocks allocated as needed; finished sequences free their blocks. `nano-vllm` is a compact reference for this design once yours works.

**Checkpoints.**

- Greedy outputs of your engine match Hugging Face greedy outputs token for token for single requests (small floating-point differences can cause rare divergences late in long outputs).
- Continuous batching gives several times the throughput of static batching with Hugging Face `generate` on varied output lengths. vLLM is the reference: the nano-vllm README reports about 1,360 output tokens per second for vLLM and about 1,430 for nano-vllm with Qwen3-0.6B, 256 requests and 100–1,024 tokens in and out, on an 8 GB RTX 4070 laptop GPU. A first version of your engine should be within a small factor of vLLM.
- Prefix caching cuts time to first token substantially for requests that share a long system prompt.
- Speculative decoding with a 0.5B draft and a 1.5B or 3B target usually accepts a large fraction of draft tokens on chat prompts (often 60–80% per token at low temperature), giving roughly 1.5–2.5 times lower latency at batch size 1; the gain shrinks at large batch sizes, where the target model is no longer memory-bound.

**Common pitfalls.**

- Position ids that restart at zero for each block, or that are wrong for prefix-cached requests.
- Reusing freed blocks that a preempted or forked sequence still references.
- Speculative sampling that accepts by comparing argmaxes, which is only correct for greedy decoding.
- Benchmarking with identical prompt and output lengths, which hides scheduling problems.
--- notes ---
- Kwon et al. (2023), [Efficient Memory Management for Large Language Model Serving with PagedAttention](https://arxiv.org/abs/2309.06180), and [vLLM](https://github.com/vllm-project/vllm).
- Yu et al. (2022), [Orca: A Distributed Serving System for Transformer-Based Generative Models](https://www.usenix.org/conference/osdi22/presentation/yu), *OSDI*.
- Leviathan, Kalman and Matias (2023), [Fast Inference from Transformers via Speculative Decoding](https://arxiv.org/abs/2211.17192); Chen et al. (2023), [Accelerating Large Language Model Decoding with Speculative Sampling](https://arxiv.org/abs/2302.01318).
- [nano-vllm](https://github.com/GeeeekExplorer/nano-vllm), a compact reimplementation of vLLM.

=== PROBLEM ===
id: ph-raft-kv-store
type: project
difficulty: 9
category: engineering
title: A Fault-Tolerant Key-Value Store on Raft
source: MIT 6.5840 (Distributed Systems) lab style
url: https://raft.github.io/raft.pdf
tags: distributed systems, consensus, raft, linearizability, testing
time: 1 week
--- statement ---
**Goal.** Implement the Raft consensus algorithm and a replicated key-value service on top of it that stays linearizable through crashes, restarts and network partitions, and test it with fault injection and a linearizability checker.

**Background.** Raft (Ongaro and Ousterhout, 2014) keeps a replicated log consistent across servers: a leader is elected by majority vote for each term, appends client commands to its log, replicates them to followers and commits an entry once a majority stores it. Persistence, log compaction by snapshots and exactly-once client semantics turn it into a usable service. The Raft paper's Figure 2 specifies the core algorithm precisely; almost every bug is a deviation from it. Compute: a laptop.

**Milestones.**

1. Implement leader election with randomized timeouts and heartbeats. Test: a single leader is elected, a new one is elected after the leader fails, and no leader is elected without a majority.
2. Implement log replication with the consistency check and the fast backup optimization for conflicting entries, and the commit rule (only entries from the leader's current term are committed by counting replicas).
3. Implement persistence of `currentTerm`, `votedFor` and the log, and recovery after crashes.
4. Implement snapshots and `InstallSnapshot`, so the log does not grow without bound.
5. Build the key-value service (`Get`, `Put`, `Append`) with duplicate detection by client id and sequence number, so retried requests are applied exactly once, and leader redirection in the client.
6. Test under faults: a network layer that drops, delays, duplicates and reorders messages, partitions the cluster and heals it, and crashes and restarts servers. Record client operation histories and check linearizability with [Porcupine](https://github.com/anishathalye/porcupine) or a checker you write. Run every test hundreds of times.

**Deliverable.** The Raft library, the key-value service, the fault-injection test suite with its pass rate over many runs, and a list of the bugs your tests found with the fix for each.

**Stretch goals.**

- Implement membership changes (joint consensus or single-server changes).
- Shard the key space across several Raft groups with a configuration service and shard migration (MIT 6.5840's sharded key-value lab).
- Add read-only operations that avoid writing to the log (ReadIndex or leases) and show they remain linearizable.
--- hint ---
If you do this in Go, MIT 6.5840's labs provide the RPC framework, the unreliable network and a thorough test suite. In another language, build an in-process simulated network with deterministic seeds first: being able to replay a failing schedule saves days.
--- hint ---
Hold one lock per server, never hold it while sending an RPC or waiting on a channel, and recheck the term and role after every RPC reply, because the world may have changed while the RPC was in flight.
--- hint ---
When a follower rejects `AppendEntries`, have it return the conflicting term and the first index it stores for that term, so the leader can skip back a whole term at a time instead of one entry per round trip.
--- solution ---
**Reference approach.** Structure each server as a state machine driven by timers and RPC handlers that all follow Figure 2 literally: update the term and convert to follower on seeing a higher term, reset the election timer only when granting a vote or hearing from the current leader, and apply committed entries in order through an apply channel to the service. The service waits for its command to appear at the index returned by `Start` and checks that the term did not change; snapshots are triggered by log size and include the duplicate table.

**Checkpoints.**

- Elections complete within a second or two after a leader failure with timeouts around 300–600 ms and heartbeats every 100 ms.
- Under the unreliable network with partitions, all tests pass hundreds of runs in a row; a test that fails once in 200 runs is a real bug, typically in term handling or in what happens when an old leader's RPC replies arrive late.
- Porcupine finds no linearizability violations in histories from partitioned runs; if you remove duplicate detection or allow reads from a deposed leader, it does find violations.
- With snapshots, log size and restart time stay bounded during long tests.

**Common pitfalls.**

- Committing entries from previous terms by counting replicas (the Figure 8 scenario in the paper).
- Resetting the election timer on every received RPC, including from candidates that do not get your vote, which causes livelock.
- Applying entries outside the lock in a way that reorders them.
- Serving reads from a leader that has been partitioned away and does not know it lost leadership.
--- notes ---
- Ongaro and Ousterhout (2014), [In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf), and the [Raft website](https://raft.github.io/) with visualizations.
- MIT 6.5840, [Lab: Raft](https://pdos.csail.mit.edu/6.824/labs/lab-raft1.html) and the [course page](https://pdos.csail.mit.edu/6.824/).
- Ongaro (2014), [Consensus: Bridging Theory and Practice](https://github.com/ongardie/dissertation), the Raft dissertation.
- Herlihy and Wing (1990), "Linearizability: A Correctness Condition for Concurrent Objects", *ACM TOPLAS* 12(3); [Porcupine](https://github.com/anishathalye/porcupine).
- Jon Gjengset, [Students' Guide to Raft](https://thesquareplanet.com/blog/students-guide-to-raft/).

=== PROBLEM ===
id: ph-sae-gpt2
type: project
difficulty: 9
category: discovery
title: Sparse Autoencoders on GPT-2 Small Activations
source: Original
url: https://transformer-circuits.pub/2023/monosemantic-features/index.html
tags: interpretability, sparse autoencoders, features, gpt-2
time: 1 week
--- statement ---
**Goal.** Train sparse autoencoders (SAEs) on the residual stream of GPT-2 small, measure the trade-off between sparsity and reconstruction, find and verify interpretable features, and use one of them to steer the model.

**Background.** Neurons in language models are polysemantic, apparently because models represent more features than they have dimensions (superposition). A sparse autoencoder learns an overcomplete dictionary: $f(x) = \mathrm{ReLU}(W_e(x - b_d) + b_e)$ and $\hat{x} = W_d f(x) + b_d$, trained to reconstruct activations with a sparsity penalty, so each activation is a sparse combination of dictionary directions that often correspond to human-interpretable features (Bricken et al., 2023; Cunningham et al., 2023). Compute: one GPU with 16–24 GB for a few hours per SAE; activations for hundreds of millions of tokens are generated on the fly.

**Milestones.**

1. Load GPT-2 small (TransformerLens or Hugging Face hooks) and stream residual-stream activations at the input of layer 8 on OpenWebText or FineWeb text, using a shuffled activation buffer.
2. Train an L1-penalized SAE with expansion factor 16–32 (12,288–24,576 latents) on 100–300 million tokens, with decoder columns constrained or normalized to unit norm, and resampling of dead latents.
3. Train a TopK SAE (Gao et al., 2024) with $k \in \{16, 32, 64, 128\}$ and plot fraction of variance unexplained against L0 for both SAE types.
4. Evaluate downstream: splice the reconstruction into the model's forward pass and report cross-entropy loss against the clean model and against zero-ablating the layer (the fraction of loss recovered). Report the fraction of dead latents (never active in 10 million tokens) and dense latents.
5. Interpret: for 50 random latents, show top-activating contexts and the logit effect of the decoder direction; rate interpretability by hand (or with an LLM judge given held-out contexts), and compare with 50 random neurons of the MLP.
6. Steer: pick a clearly interpretable feature, add a multiple of its decoder vector to the residual stream during generation, and show the effect on generated text. Compare your features with the public SAEs on the same layer on [Neuronpedia](https://www.neuronpedia.org).

**Deliverable.** The training code, the sparsity–reconstruction plots, the evaluation table, a gallery of interpreted features with evidence, the steering examples, and a comparison with a public SAE.

**Stretch goals.**

- Train SAEs of several sizes and look for feature splitting (one feature in a small SAE becoming several related features in a larger one).
- Use attribution (feature activation times gradient) to find which features drive a specific behavior, such as predicting the closing quote or bracket.
--- hint ---
Normalize activations by a constant so the mean squared norm is about the model dimension, otherwise the L1 coefficient means different things at different layers. Initialize the encoder as the transpose of the decoder, and the decoder bias as the geometric median or mean of a batch of activations.
--- hint ---
Most practical problems are dead latents. Track the fraction of latents that fired in the last few million tokens; resample dead ones toward inputs the SAE reconstructs badly, or use TopK with an auxiliary loss (AuxK), which mostly avoids them.
--- hint ---
For loss recovered, compute three cross-entropies on the same held-out tokens: clean ($L_c$), with the layer's residual replaced by the SAE reconstruction ($L_s$), and with it set to zero ($L_0$). Report $(L_0 - L_s)/(L_0 - L_c)$, and evaluate with the same context length you trained on.
--- solution ---
**Reference approach.** Buffer a few million activation vectors from many shuffled contexts (context length 128–1,024), train with Adam at about $10^{-4}$ to $4 \times 10^{-4}$, batch size 4,096, with a short L1 warmup, and evaluate every few million tokens. For TopK, keep the $k$ largest pre-activations per token and zero the rest; no L1 term is needed.

**Checkpoints.**

- Joseph Bloom's open residual-stream SAEs for GPT-2 small (expansion factor 32, about 24,576 latents, 300 million tokens) have an L0 of about 65 at layer 8 and raise the cross-entropy loss from about 3.3 to about 3.45 when spliced in, measured on 128-token contexts. Your L1 SAE at a similar L0 should be in the same range, which corresponds to recovering well over 90% of the loss relative to zero ablation.
- TopK SAEs at the same L0 have a better reconstruction–sparsity frontier than L1 SAEs and far fewer dead latents.
- A large majority of randomly sampled latents have a coherent explanation from their top activations (specific tokens, syntax, topics, positions), compared with a minority of neurons.
- Steering with a clean feature changes the topic or style of generations predictably at moderate scales, and degrades fluency at large scales.

**Common pitfalls.**

- Activations from consecutive tokens of the same context in each batch, which correlates batches and slows training; shuffle a large buffer.
- Measuring loss recovered with a different context length than training, which can change it a lot.
- Treating top activations as the whole story; check a feature's activations across its whole range and on held-out text.
- Forgetting the decoder normalization, which lets the model shrink activations and grow decoder norms to escape the L1 penalty.
--- notes ---
- Bricken et al. (2023), [Towards Monosemanticity: Decomposing Language Models With Dictionary Learning](https://transformer-circuits.pub/2023/monosemantic-features/index.html).
- Cunningham et al. (2023), [Sparse Autoencoders Find Highly Interpretable Features in Language Models](https://arxiv.org/abs/2309.08600).
- Gao et al. (2024), [Scaling and Evaluating Sparse Autoencoders](https://arxiv.org/abs/2406.04093) (TopK SAEs), with code at [openai/sparse_autoencoder](https://github.com/openai/sparse_autoencoder).
- Joseph Bloom (2024), [Open Source Sparse Autoencoders for all Residual Stream Layers of GPT2-Small](https://www.lesswrong.com/posts/f9EgfLSurAiqRJySD/open-source-sparse-autoencoders-for-all-residual-stream), and the [SAELens](https://github.com/jbloomAus/SAELens) library.
- [Neuronpedia](https://www.neuronpedia.org) for browsing public SAE features.

=== PROBLEM ===
id: ph-toy-superposition
type: project
difficulty: 9
category: discovery
title: Reproduce Toy Models of Superposition
source: Original
url: https://transformer-circuits.pub/2022/toy_model/index.html
tags: interpretability, superposition, geometry, phase transitions
time: 1 week
--- statement ---
**Goal.** Reproduce the central results of Anthropic's "Toy Models of Superposition": the phase change from dedicated dimensions to superposition as features get sparser, the geometric structures features form, and the phase diagram, then extend one result with your own experiment.

**Background.** Elhage et al. (2022) train the model $\hat{x} = \mathrm{ReLU}(W^\top W x + b)$, with $W \in \R^{m \times n}$ and $m < n$, to reconstruct synthetic inputs where each of the $n$ features is zero with probability $S$ (sparsity) and uniform on $[0, 1]$ otherwise, with importance weights $I_i$ in the loss. Dense features get dedicated dimensions; sparse features are packed into fewer dimensions in superposition, organized into geometric structures such as antipodal pairs, triangles and pentagons, with sharp transitions between regimes. Compute: a laptop; the models are tiny, but sweeps involve thousands of runs, so batch many models in one tensor.

**Milestones.**

1. Implement the toy model and the data generator, and train many models in parallel as one batched tensor (one model per sparsity level or seed).
2. Reproduce the basic result with $n = 20$, $m = 5$ and importance decaying as $0.9^i$: for $1 - S$ from 1 down to 0.001, plot $W^\top W$ and the per-feature norms and superposition measures, and show the transition from 5 dedicated features to many features in superposition.
3. With many equally important features (the paper uses $n = 400$, $m = 30$), compute the dimensions per feature $D^* = m/\lVert W\rVert_F^2$ and the per-feature fractional dimensionality $D_i = \lVert W_i\rVert^2 / \sum_j (\hat{W}_i \cdot W_j)^2$ across a sparsity sweep. Reproduce the "sticky" plateaus of $D^*$ at 1 and 1/2 and the clustering of $D_i$ at fractions such as 3/4, 2/3, 1/2, 2/5 and 3/8, and identify the corresponding geometries.
4. Reproduce the phase diagram for $n = 2$, $m = 1$ (and optionally $n = 3$, $m = 2$): sweep the relative importance and the sparsity of the second feature, and color each point by whether that feature is not represented, dedicated, or in superposition. Compare with the analytic boundaries the paper derives.
5. Reproduce the computation-in-superposition result: a model with a hidden ReLU layer computing absolute values, and show which features are placed in superposition.
6. Extend: pick one open question from the paper (for example correlated or anti-correlated features, the effect of the bias, or non-uniform feature distributions), design an experiment, and report what you find.

**Deliverable.** A report reproducing the key figures with your own code, a table comparing your measurements with the paper's, and a section on your extension with plots and an explanation.

**Stretch goals.**

- Train a sparse autoencoder on the hidden activations of a toy model in superposition and check whether it recovers the true feature directions.
- Reproduce the connection between superposition and adversarial vulnerability shown in the paper.
--- hint ---
Train each configuration from several random seeds and keep the lowest-loss run; the geometry plots are sensitive to local minima, and the paper does the same.
--- hint ---
Batch everything: a weight tensor of shape (models, $m$, $n$) with `torch.einsum` lets you train hundreds of toy models at once on a CPU or GPU. Use Adam with learning rate around $10^{-3}$, a few thousand steps, and large batches of freshly sampled data.
--- hint ---
To identify geometric structures, look at the Gram matrix of the represented feature directions: antipodal pairs have dot product −1, triangles have −1/2 between members, pentagons have $\cos(2\pi/5)$ and $\cos(4\pi/5)$ among members.
--- solution ---
**Reference approach.** Loss: $\sum_i I_i (x_i - \hat{x}_i)^2$ averaged over batches. For the sweep, train a batch of models indexed by sparsity, each with its own data sampled with that sparsity. For the phase diagram, use a grid of perhaps 40 × 40 (importance ratio by feature density) with several seeds per point, and classify by the norm of $W_2$ and its overlap with $W_1$.

**Checkpoints.**

- Dense features ($S = 0$): the model represents exactly $m = 5$ features (the most important), orthogonally, and ignores the rest; $W^\top W$ is a projection.
- As sparsity increases, more features are represented, first as antipodal pairs, and at very high sparsity nearly all 20 features are represented in 5 dimensions.
- The dimensions-per-feature curve sticks at 1 (dense) and at 1/2 (antipodal pairs) over wide ranges of sparsity, and the per-feature dimensionalities cluster at 3/4 (tetrahedra), 2/3 (triangles), 1/2 (pairs), 2/5 (pentagons) and 3/8 (square antiprisms), matching the paper's figure.
- For $n = 2$, $m = 1$: when the second feature is dense, it is either dropped or (if important enough) takes the dimension; when it is sparse enough, both are stored in superposition as an antipodal pair. The empirical boundaries match the paper's phase diagram.

**Common pitfalls.**

- Too few training steps at high sparsity, where most samples are all zeros and the gradient signal is weak; increase batch size rather than learning rate.
- Forgetting the bias, which matters for how the model suppresses interference.
- Reporting one seed per configuration.
--- notes ---
- Elhage et al. (2022), [Toy Models of Superposition](https://transformer-circuits.pub/2022/toy_model/index.html) ([arXiv:2209.10652](https://arxiv.org/abs/2209.10652)), with a link to the authors' Colab notebook.
- Scherlis et al. (2022), [Polysemanticity and Capacity in Neural Networks](https://arxiv.org/abs/2210.01892).
- Bricken et al. (2023), [Towards Monosemanticity](https://transformer-circuits.pub/2023/monosemantic-features/index.html), which applies these ideas to real models.

=== PROBLEM ===
id: ph-home-credit-pipeline
type: project
difficulty: 9
category: data-science
title: A Full Kaggle Pipeline for Home Credit Default Risk
source: Original
url: https://www.kaggle.com/competitions/home-credit-default-risk
tags: kaggle, credit risk, feature engineering, gradient boosting, cross-validation
time: 1 week
--- statement ---
**Goal.** Build a complete competition-grade pipeline for predicting loan default from a multi-table relational dataset, with cross-validation you can trust, feature engineering across all tables, and an ensemble whose private-leaderboard score is close to the top of the competition.

**Background.** The Home Credit Default Risk competition (2018) asks for the probability that an applicant has payment difficulties, scored by ROC AUC. Besides the main application table (about 307,000 training loans), there are six related tables: previous Home Credit applications, credit bureau records with monthly balances, installment payments, credit card balances and POS cash balances. Most of the gain comes from aggregating these tables well. Late submissions are still scored on Kaggle, so you can measure your private score. Compute: a laptop with 16 GB of RAM or a Kaggle notebook; no GPU needed.

**Milestones.**

1. Explore all seven tables, document their keys and grain, and fix known data issues (for example the placeholder value 365243 in day-count columns).
2. Baseline: LightGBM on the application table alone, with 5-fold stratified cross-validation. Submit and record both CV and leaderboard AUC.
3. Engineer features: ratios from the application table (credit to income, annuity to credit, and so on), and aggregations of each related table by applicant (counts, means, maxima, recent-window statistics, trends over time, fractions of late payments), joined through previous applications where needed. Add features one table at a time and record the CV gain from each.
4. Check that CV is honest: all aggregations use only rows belonging to the applicant, any target encoding is computed out of fold, and CV and leaderboard changes move together across your submissions (plot one against the other).
5. Tune LightGBM (learning rate, leaves, regularization, feature fraction) with a fixed budget, and add at least two diverse models (for example CatBoost, XGBoost or a neural network on the same features).
6. Ensemble with out-of-fold predictions (rank averaging or a simple stacker trained out of fold), submit, and analyze feature importance with SHAP values.

**Deliverable.** A reproducible pipeline (one command from raw data to submission), a table of CV and leaderboard scores by stage, the CV-versus-leaderboard plot, and a short analysis of which feature groups mattered.

**Stretch goals.**

- Check the fairness and stability of the model: AUC by applicant subgroup and by application date, and the calibration of predicted probabilities.
- Do adversarial validation between train and test to find shifted features, and measure the effect of removing them.
--- hint ---
Build aggregations as a small library: a function that takes a table, a grouping key, and a dictionary of columns to aggregation lists, and returns flattened, prefixed feature columns. Then everything is a few lines per table, and you can add time windows (last 6, 12 or 24 months) by filtering before aggregating.
--- hint ---
The three external-source scores (`EXT_SOURCE_1`, `EXT_SOURCE_2`, `EXT_SOURCE_3`) are by far the strongest single features; their products, means and interactions with other variables are worth trying early.
--- hint ---
With an AUC around 0.79 and about 48,700 test rows, differences of 0.001–0.002 on the public leaderboard (computed on only part of the test set) are noise. Trust CV over the public leaderboard when they disagree.
--- solution ---
**Reference approach.** One feature-building script per related table, each producing one row per applicant (bureau balances are first aggregated to the bureau-loan level, then to the applicant), then a join onto the application table. LightGBM with learning rate 0.01–0.02, a few thousand trees with early stopping per fold, `num_leaves` around 30–60, strong regularization and feature fraction around 0.1–0.3 for wide feature sets. Final model: an average of several LightGBM seeds and feature sets plus one or two other model types.

**Checkpoints.**

- Application table only: CV AUC around 0.75–0.76.
- With aggregations from all tables, a single LightGBM typically reaches about 0.785–0.795 CV AUC, with leaderboard scores close to CV.
- A tuned ensemble with extensive features reaches about 0.80. The top of the private leaderboard was about 0.805–0.806 (second place scored 0.80561), so getting within about 0.005 of first place is a strong result.
- The most important feature groups are typically the external scores, credit-to-annuity and other ratios, applicant age and employment length, and installment-payment lateness.

**Common pitfalls.**

- Leakage through target encodings or aggregations computed with the target, which inflates CV and fails on the leaderboard.
- Optimizing for the public leaderboard over many submissions, which overfits it.
- Merging related tables without aggregating first, which duplicates application rows.
- Running out of memory by building all features at once in `float64`.
--- notes ---
- [Home Credit Default Risk on Kaggle](https://www.kaggle.com/competitions/home-credit-default-risk), with the data description and public discussion of the winning solutions.
- The deepsense.ai team's write-up, [Wait, so loans need to be repaid?](https://deepsense.ai/wait-so-loans-need-to-be-repaid-the-home-credit-risk-prediction-competition-on-kaggle/), on a top-5 solution.
- Ke et al. (2017), [LightGBM](https://papers.nips.cc/paper/6907-lightgbm-a-highly-efficient-gradient-boosting-decision-tree); Prokhorenkova et al. (2018), [CatBoost: unbiased boosting with categorical features](https://arxiv.org/abs/1706.09516).
- Lundberg and Lee (2017), [A Unified Approach to Interpreting Model Predictions](https://arxiv.org/abs/1705.07874) (SHAP).
