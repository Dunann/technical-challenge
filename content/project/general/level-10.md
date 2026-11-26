Projects, difficulty 10: reproduce a research result or build a large multi-component system (two weeks or more of focused work for the target solver).

=== PROBLEM ===
id: ph-gpt2-124m-reproduction
type: project
difficulty: 10
category: from-scratch
title: Reproduce GPT-2 (124M) on FineWeb, Then Speed It Up
source: Original
url: https://github.com/karpathy/llm.c/discussions/481
tags: language models, pretraining, distributed training, evaluation, optimization
time: 2–3 weeks
--- statement ---
**Goal.** Pretrain a 124M-parameter GPT-2 from scratch on 10 billion tokens of web text with your own data pipeline, training loop and evaluation, match or beat OpenAI's GPT-2 (124M) on HellaSwag, and then cut the number of tokens needed to reach the same validation loss by applying modern training improvements one at a time.

**Background.** Karpathy's llm.c and build-nanogpt showed that GPT-2 (124M) can be reproduced in about 90 minutes on 8 A100 GPUs with 10 billion tokens of FineWeb, beating the original on HellaSwag (29.9% against 29.4%). The modded-nanogpt speedrun then reached the same FineWeb validation loss of 3.28 with a small fraction of the tokens, using a modernized architecture and the Muon optimizer. Doing this yourself teaches everything about pretraining at small scale: data, throughput, stability, evaluation and ablation discipline. Compute: one 24 GB GPU (RTX 3090 or 4090) for a few days of total training, or rented multi-GPU nodes for hours; a 10-billion-token run takes roughly one to two days on a single RTX 4090.

**Milestones.**

1. Data: download the [FineWeb-Edu](https://huggingface.co/datasets/HuggingFaceFW/fineweb-edu) `sample-10BT` subset (or FineWeb), tokenize it with the GPT-2 tokenizer in parallel into `uint16` shards, and hold out a validation shard. Write a data loader that streams shards, with distinct, deterministic data per process.
2. Model and loop: GPT-2 small (12 layers, 12 heads, width 768, context 1,024, tied embeddings) with bf16 autocast, `torch.compile`, flash attention, fused AdamW, gradient accumulation to about 0.5 million tokens per step, warmup and cosine or linear decay, gradient clipping, checkpointing and resumption. Add distributed data parallel (DDP) if you have more than one GPU.
3. Throughput: report tokens per second and model FLOPs utilization, and remove bottlenecks (vocabulary padded to 50,304, no host-device synchronization in the loop) until utilization is reasonable for your GPU.
4. Evaluation: implement HellaSwag evaluation (completion-style, choosing the ending with the lowest average token loss) and validate it on the OpenAI `gpt2` checkpoint, then evaluate your model every few hundred steps along with validation loss.
5. Train on 10 billion tokens. Compare the final validation loss and HellaSwag accuracy with the `gpt2` checkpoint on the same validation data.
6. Speed up: starting from your baseline, add rotary embeddings, QK-norm, a ReLU² MLP, untied or zero-initialized projections, and the Muon optimizer for hidden matrices, one at a time, measuring the number of tokens needed to reach validation loss 3.28 for each change. Report every ablation, including the ones that did not help.

**Deliverable.** The training code, the loss and HellaSwag curves for the baseline run against the GPT-2 checkpoint, a table of the speedup changes with tokens-to-target for each, and a short report on what limited throughput and stability.

**Stretch goals.**

- Train for 40 billion tokens (several epochs over the 10-billion-token sample) and see how far HellaSwag goes.
- Scale to GPT-2 medium (350M) with the best recipe and compare with the `gpt2-medium` checkpoint.
- Write the attention or the optimizer step as a custom kernel and measure the gain.
--- hint ---
Validate every component on the real GPT-2 first: load OpenAI's weights into your model class and check that your validation loss on your own data and your HellaSwag accuracy for that checkpoint are reasonable (HellaSwag about 29%). Bugs in evaluation are far more common than bugs in training.
--- hint ---
The llm.c recipe: batch of 524,288 tokens (micro-batch 64 × 1,024, accumulated), peak learning rate $6 \times 10^{-4}$ with 700 warmup steps, decay to zero, weight decay 0.1, gradient clipping at 1.0, AdamW with betas (0.9, 0.95). Start from that before changing anything.
--- hint ---
For ablations, use the same data order and seed, and measure tokens to reach a fixed loss rather than final loss after a fixed number of tokens; a change that only speeds up the early phase can look good on short runs and not help at all at the target.
--- solution ---
**Reference approach.** Follow build-nanogpt for the baseline: a `GPT` module of about 150 lines, a `DataLoaderLite` over token shards, and a training loop with gradient accumulation and DDP. Evaluate HellaSwag in the same script. For the speedup phase, port ideas from modded-nanogpt's history one record at a time; each record's change is small and documented.

**Checkpoints.**

- The llm.c reproduction (10 billion FineWeb tokens, about 90 minutes on 8 A100 80 GB GPUs, about \$20 of rented compute) reached HellaSwag 29.9 against 29.4 for OpenAI's GPT-2 (124M) and 33.7 for GPT-3 Small (trained on 300 billion tokens). One community run on an RTX 4080 Super reached a FineWeb validation loss of about 3.26. Your 10-billion-token run should land at a validation loss of about 3.26–3.30 on FineWeb and HellaSwag around 29–31%; FineWeb-Edu gives somewhat higher HellaSwag at the same token count.
- On one RTX 4090 with bf16 and flash attention, expect very roughly 100,000–200,000 tokens per second for this model, so 10 billion tokens take about one to one and a half days of pure training time.
- The modded-nanogpt speedrun reaches 3.28 FineWeb validation loss in under 330 million tokens, against 10 billion for the llm.c baseline. Implementing its main ideas (Muon, rotary, QK-norm, ReLU², initialization changes) should cut your tokens-to-target by a large factor, with Muon alone typically giving one of the biggest gains.

**Common pitfalls.**

- Data loaders that repeat or skip shards across processes or after resuming from a checkpoint.
- Loss spikes from too high a learning rate or missing gradient clipping; keep logs of gradient norms.
- An incorrect HellaSwag implementation (for example scoring the context tokens, or using sum instead of mean loss), which can change accuracy by several points.
- Comparing validation losses measured on different datasets or tokenizations.
--- notes ---
- Karpathy, [Reproducing GPT-2 (124M) in llm.c in 90 minutes for \$20](https://github.com/karpathy/llm.c/discussions/481), and [build-nanogpt](https://github.com/karpathy/build-nanogpt) with its four-hour lecture.
- Keller Jordan et al., [modded-nanogpt](https://github.com/KellerJordan/modded-nanogpt), the GPT-2 speedrun and its record history; Keller Jordan, [Muon: An optimizer for hidden layers in neural networks](https://kellerjordan.github.io/posts/muon/).
- Penedo et al. (2024), [The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale](https://arxiv.org/abs/2406.17557).
- Zellers et al. (2019), [HellaSwag: Can a Machine Really Finish Your Sentence?](https://arxiv.org/abs/1905.07830).
- Radford et al. (2019), [GPT-2 paper](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf); Brown et al. (2020), [Language Models are Few-Shot Learners](https://arxiv.org/abs/2005.14165).

=== PROBLEM ===
id: ph-rlhf-ppo-tldr
type: project
difficulty: 10
category: from-scratch
title: Full RLHF with PPO on TL;DR Summarization
source: Original
url: https://arxiv.org/abs/2403.17031
tags: rlhf, ppo, reward modeling, llm, summarization
time: 2–3 weeks
--- statement ---
**Goal.** Reproduce the classic three-stage RLHF pipeline (supervised fine-tuning, reward modeling, and PPO against the reward model with a KL penalty) on Reddit TL;DR summarization with Pythia models, following the detailed recipe of Huang et al. (2024), and show that the PPO policy beats the SFT policy for reasons other than length alone.

**Background.** Stiennon et al. (2020) trained summarization policies from human preferences: SFT on reference summaries, a reward model on human comparisons, then PPO maximizing reward minus $\beta\,\mathrm{KL}(\pi \Vert \pi_{\text{SFT}})$. Huang et al. (2024) reproduced it with open Pythia models and listed more than 20 implementation details that matter, from padding and the end-of-sequence token to reward normalization and the value head initialization. Compute: one GPU with 24–48 GB for Pythia-410M with full fine-tuning or Pythia-1B with LoRA, over several days of total training; the paper itself used 8 H100 GPUs per run.

**Milestones.**

1. Data: use the filtered TL;DR SFT dataset and the preference dataset from [summarize_from_feedback](https://huggingface.co/datasets/openai/summarize_from_feedback), or the preprocessed versions released with the paper (for example [vwxyzjn/summarize_from_feedback_tldr_3_filtered](https://huggingface.co/datasets/vwxyzjn/summarize_from_feedback_tldr_3_filtered)). Reproduce the paper's prompt format, truncation and padding exactly.
2. SFT: fine-tune `EleutherAI/pythia-410m-deduped` or `pythia-1b-deduped` on reference summaries. Report validation loss and ROUGE against references.
3. Reward model: initialize from the SFT model with a scalar head, train with the pairwise loss $-\log\sigma(r_w - r_l)$ for one epoch, normalize rewards so that reference summaries have mean zero, and report validation accuracy overall and by annotator confidence.
4. PPO: write the rollout loop (sample summaries from the policy, score with the reward model, add a per-token KL penalty to the SFT model), generalized advantage estimation with a value head, the clipped policy and value losses, and the details from the paper (for example a penalty for summaries without an end-of-sequence token, and whitening of advantages).
5. Evaluate SFT and PPO policies on 500–1,000 validation prompts: reward-model score, KL to SFT, length, and win rate against the reference summaries judged by a strong open LLM with randomized order. Plot win rate against length.
6. Ablate one detail from the paper (for example removing the end-of-sequence penalty, or reward normalization, or the KL penalty) and show its effect on reward, KL and win rate.

**Deliverable.** The three-stage pipeline, training curves (reward, KL, length, value loss, approximate KL between updates), the evaluation table and win-rate-versus-length plot, the ablation, and examples of summaries from each stage.

**Stretch goals.**

- Replace PPO with DPO on the same preference data and compare at equal compute, or with RLOO (leave-one-out REINFORCE), which drops the value network.
- Measure reward-model overoptimization: track the win rate as the KL from SFT grows during PPO, and find where it peaks.
--- hint ---
Read the paper's list of details before writing code and keep a checklist. Several of them change results a lot at this scale: always end prompts with the same formatting, pad on the left for generation, put the reward on the end-of-sequence token, and initialize the value head from the reward model.
--- hint ---
Running four models at once (policy, reference, value and reward) is the memory bottleneck. Precompute nothing that changes, keep the reference and reward models in bf16 without gradients, and consider sharing a backbone between policy and value with separate heads or using LoRA for both.
--- hint ---
Judge-based win rates favor longer summaries. Report the win rate of the reference summaries' length buckets and, for a fairer comparison, the win rate of SFT and PPO restricted to pairs with similar lengths.
--- solution ---
**Reference approach.** SFT for one epoch at learning rate around $3 \times 10^{-6}$ to $10^{-5}$; reward model for one epoch; PPO with about one rollout batch of 512 prompts per update, 4 PPO epochs, clip 0.2, KL coefficient around 0.05, sampling temperature 0.7, maximum 53 new tokens (as in the paper's setup), for about 1 million episodes in the paper (fewer is fine for smaller models). Start from the paper's open-source code to check your understanding of each detail after you have your own version.

**Checkpoints.**

- Reward-model validation accuracy on the TL;DR preference set in the paper: about 0.63 for 1B, 0.67 for 2.8B and 0.69 for 6.9B. A 410M reward model will be lower, typically in the high 0.5s to low 0.6s.
- During PPO, the reward-model score rises steadily and the KL to SFT grows; summary length usually increases.
- The paper reports that PPO models win against reference summaries more often than SFT models at every size, with the 2.8B and 6.9B PPO models exceeding OpenAI's released 1.3B PPO checkpoint. At 410M–1B your PPO policy should clearly beat your SFT policy in judge win rate; part of the gain is length, but a gain should remain within similar-length pairs.
- Without the end-of-sequence penalty or with a much smaller KL coefficient, the policy finds degenerate behaviors (very long or truncated outputs, repetitive phrases) that score well with the reward model and poorly with the judge.

**Common pitfalls.**

- Mismatched tokenization or padding between reward-model training and PPO scoring, which silently changes rewards.
- Computing the KL penalty on padding tokens or on the prompt.
- Using a reward model that has not been normalized, so the scale of rewards relative to the KL penalty is arbitrary.
- Evaluating only with the reward model being optimized, which overstates progress.
--- notes ---
- Huang et al. (2024), [The N+ Implementation Details of RLHF with PPO: A Case Study on TL;DR Summarization](https://arxiv.org/abs/2403.17031), with code at [vwxyzjn/summarize_from_feedback_details](https://github.com/vwxyzjn/summarize_from_feedback_details).
- Stiennon et al. (2020), [Learning to summarize from human feedback](https://arxiv.org/abs/2009.01325).
- Ouyang et al. (2022), [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155).
- Biderman et al. (2023), [Pythia: A Suite for Analyzing Large Language Models Across Training and Scaling](https://arxiv.org/abs/2304.01373).
- Ahmadian et al. (2024), [Back to Basics: Revisiting REINFORCE Style Optimization for Learning from Human Feedback in LLMs](https://arxiv.org/abs/2402.14740) (RLOO).

=== PROBLEM ===
id: ph-atari-100k
type: project
difficulty: 10
category: from-scratch
title: Data-Efficient Deep RL on the Atari 100k Benchmark
source: Original
url: https://arxiv.org/abs/2305.19452
tags: reinforcement learning, atari, dqn, rainbow, sample efficiency, evaluation
time: 3–4 weeks
--- statement ---
**Goal.** Build a value-based deep RL agent from DQN up to a modern data-efficient agent, evaluate it on the 26-game Atari 100k benchmark with proper statistics, and reproduce the published progression from data-efficient Rainbow toward BBF on at least a subset of games.

**Background.** Atari 100k limits each agent to 100,000 environment steps (400,000 frames, about two hours of human play) per game. Data-efficient Rainbow (DER) tuned Rainbow for this regime; SPR added a self-predictive representation loss with data augmentation; SR-SPR added periodic network resets, which allow far more updates per environment step; BBF (Schwarzer et al., 2023) scaled the network and combined these ideas to reach human-level interquartile mean (IQM) score. Agarwal et al. (2021) showed that reporting means over few seeds is unreliable and proposed IQM with stratified bootstrap confidence intervals. Compute: one GPU. A DER run takes on the order of an hour or two per game and seed; the BBF paper reports about 10 hours on half an A100 per run at replay ratio 8 (and one hour for 40,000 steps at replay ratio 2), so a full 26-game, 5-seed BBF evaluation is out of reach on one GPU. Use replay ratio 2 or a subset of games for the later variants.

**Milestones.**

1. Set up the Arcade Learning Environment with the standard Atari 100k protocol: sticky actions off, frame skip 4, max-pooling over the last two frames, 84 × 84 grayscale, frame stacking 4, terminal on life loss for training only, 27,000-step episode cap, and human and random reference scores for normalization.
2. Implement DQN with a replay buffer and target network, verify it learns Pong and Breakout with a longer budget, then add the Rainbow components: double Q-learning, dueling heads, prioritized replay, multi-step returns, distributional C51 and noisy networks. Ablate each on 3–5 games.
3. Configure DER (Van Hasselt et al., 2019) and evaluate on all 26 games with at least 5 seeds; compute human-normalized IQM, median and mean with stratified bootstrap intervals using [rliable](https://github.com/google-research/rliable).
4. Add data augmentation and the SPR loss (a transition model predicting future latent representations, with a target encoder updated by exponential moving average), and evaluate.
5. Add periodic resets and a higher replay ratio (SR-SPR), then the main BBF changes (wider ResNet encoder, annealing of the update horizon and discount, weight decay, shrink-and-perturb resets) on a subset of games, and plot IQM against replay ratio or compute.
6. Write up results with performance profiles and probability-of-improvement plots between your agents.

**Deliverable.** The agent code with configuration files for each variant, per-game score tables, aggregate metrics with confidence intervals, rliable plots, and an honest comparison with published numbers.

**Stretch goals.**

- Implement a model-based agent (for example a small world-model agent in the style of IRIS or DreamerV3) and compare at equal environment steps.
- Measure the plasticity loss that resets address: track dormant neurons or feature rank over training with and without resets.
--- hint ---
Get the evaluation protocol exactly right before tuning agents. Most disagreements between papers on Atari 100k come from evaluation details: life-loss handling at evaluation, the number of evaluation episodes, sticky actions and the episode cap.
--- hint ---
Make one training run fast before running hundreds: vectorize the replay sampling, keep the replay buffer on the GPU, and use mixed precision for the encoder. For the high-replay-ratio variants, the network update, not the environment, dominates wall-clock time.
--- hint ---
Use rliable's stratified bootstrap over games and seeds for every aggregate number, and report IQM rather than mean: a single game such as Road Runner can dominate the mean.
--- solution ---
**Reference approach.** Base everything on one agent class with switches for each component, a shared replay buffer supporting $n$-step returns and priorities, and an evaluation script that follows the benchmark protocol and writes per-episode scores. Reasonable DER settings: replay ratio 1 (one update per environment step), $n = 20$, target update every 2,000 updates, Adam at about $10^{-4}$, noisy nets, C51 distributional head with dueling. BBF uses a replay ratio of 8, an IMPALA-style ResNet with width scaled by 4, $n$ annealed from 10 to 3 and $\gamma$ from 0.97 to 0.997, and resets every 40,000 updates.

**Checkpoints.** Published human-normalized IQM on the 26 Atari 100k games (from the BBF paper's table):

| agent | IQM |
|---|---|
| DER | 0.183 |
| DrQ($\epsilon$) | 0.280 |
| SPR | 0.337 |
| SR-SPR | 0.631 |
| BBF | 1.045 |

- Your DER reimplementation should reach an IQM in the high 0.1s with overlapping confidence intervals; differences of a few hundredths are within noise for 5 seeds.
- SPR's self-predictive loss and augmentation should give a clear gain over DER, and resets with a higher replay ratio a further clear gain. Reproducing BBF's full number requires its network size and replay ratio, which may be beyond a single-GPU budget; a subset of games showing the trend is a valid result.
- Games such as Pong, Boxing and Breakout improve a lot across variants; games requiring exploration, such as Private Eye, stay near random for all of them.

**Common pitfalls.**

- Counting frames instead of environment steps (or the reverse), which changes the budget by a factor of 4.
- Ending evaluation episodes on life loss.
- Reporting the best seed, or the best evaluation checkpoint, instead of the final score averaged over seeds.
- Tuning hyperparameters on all 26 games and reporting on the same games without saying so.
--- notes ---
- Mnih et al. (2015), "Human-level control through deep reinforcement learning", *Nature* 518; Hessel et al. (2018), [Rainbow: Combining Improvements in Deep Reinforcement Learning](https://arxiv.org/abs/1710.02298).
- Kaiser et al. (2019), [Model-Based Reinforcement Learning for Atari](https://arxiv.org/abs/1903.00374), which introduced Atari 100k; Van Hasselt, Hessel and Aslanides (2019), [When to use parametric models in reinforcement learning?](https://arxiv.org/abs/1906.05243) (DER).
- Schwarzer et al. (2021), [Data-Efficient Reinforcement Learning with Self-Predictive Representations](https://arxiv.org/abs/2007.05929) (SPR); D'Oro et al. (2023), [Sample-Efficient Reinforcement Learning by Breaking the Replay Ratio Barrier](https://openreview.net/forum?id=OpC-9aBBVJe) (SR-SPR).
- Schwarzer et al. (2023), [Bigger, Better, Faster: Human-level Atari with human-level efficiency](https://arxiv.org/abs/2305.19452) (BBF).
- Agarwal et al. (2021), [Deep Reinforcement Learning at the Edge of the Statistical Precipice](https://arxiv.org/abs/2108.13264), and [rliable](https://github.com/google-research/rliable).
- [Arcade Learning Environment](https://github.com/Farama-Foundation/Arcade-Learning-Environment) and Google's [Dopamine](https://github.com/google/dopamine) for reference agents.

=== PROBLEM ===
id: ph-diffusion-cifar10
type: project
difficulty: 10
category: model-families
title: Reproduce DDPM on CIFAR-10, Then Improve It with EDM
source: Original
url: https://arxiv.org/abs/2206.00364
tags: diffusion, generative models, fid, sampling, reproduction
time: 2–3 weeks
--- statement ---
**Goal.** Train an unconditional diffusion model on CIFAR-10 that reaches an FID close to the published DDPM result, then implement the design changes of Karras et al. (2022, "EDM") and show how each one improves FID or reduces the number of sampling steps.

**Background.** DDPM (Ho et al., 2020) reached an FID of 3.17 on CIFAR-10 with a 35.7M-parameter U-Net and 1,000 sampling steps. DDIM made sampling deterministic and faster (FID 4.67 with 50 steps). EDM reorganized the design space (noise schedule, network preconditioning, loss weighting, noise distribution during training, and a second-order Heun sampler) and reached FID 1.97 unconditionally (1.79 class-conditionally) with 35 network evaluations. FID itself is sensitive to implementation details, which is part of the lesson. Compute: one GPU with 24 GB (RTX 3090 or 4090) for one to two weeks of training in total, or rented A100 time; smaller GPUs work with a smaller network and a worse but still informative FID.

**Milestones.**

1. FID: set up `pytorch-fid` or `clean-fid` with 50,000 generated samples against the CIFAR-10 training set. Validate it by computing FID between the training and test sets and between the training set and a JPEG-compressed copy, and check against published values for those comparisons if available.
2. Implement the DDPM U-Net (channel widths 128-256-256-256, two residual blocks per resolution, attention at 16 × 16, dropout 0.1) and train with the $\epsilon$-prediction loss, linear schedule and EMA decay 0.9999, with random horizontal flips. Track FID on 10,000 samples every 50,000–100,000 steps.
3. Train to convergence (the paper used 800,000 steps at batch size 128) or as far as your budget allows, and report 50,000-sample FID with the 1,000-step ancestral sampler and with DDIM at 10, 20, 50 and 100 steps.
4. Implement EDM's preconditioning ($c_{\text{skip}}$, $c_{\text{out}}$, $c_{\text{in}}$, $c_{\text{noise}}$), log-normal training noise distribution and loss weighting, and the Heun sampler with EDM's time discretization. First apply the EDM sampler to your trained DDPM network, then retrain with EDM training.
5. Report an ablation table in the spirit of EDM's Table 2: FID and number of network evaluations for each cumulative change.
6. Show samples, nearest training neighbors for a few samples (to check for memorization), and FID against number of sampling steps for each sampler.

**Deliverable.** Training code, the FID validation, the ablation table, FID-versus-steps plots, sample grids, and a discussion of how close you got to the published numbers and why.

**Stretch goals.**

- Train a class-conditional model with classifier-free guidance and plot FID and Inception Score against guidance weight.
- Distill the sampler into a few-step model (for example consistency distillation) and report FID at 1–4 steps.
--- hint ---
FID depends on the Inception weights, image resizing and the number of samples. Use one library for every number you report, always use 50,000 samples for final numbers, and state the reference set (training set, as in the papers).
--- hint ---
Throughput matters more than anything else for this project. Use bf16 autocast, channels-last memory format, `torch.compile` and a fused optimizer, and measure images per second early. EDM's ablations show that a better sampler and preconditioning give large gains for free, so apply the EDM sampler to your first checkpoint before deciding how much longer to train.
--- hint ---
EDM's Heun sampler with $\rho = 7$ and 18 steps uses 35 network evaluations; with a network trained with EDM preconditioning, this already matches or beats the 1,000-step DDPM ancestral sampler.
--- solution ---
**Reference approach.** Reimplement the DDPM U-Net from the paper's description (or port it from the official TensorFlow code), train with Adam at $2 \times 10^{-4}$ with warmup, gradient clipping at 1 and EMA. For EDM, wrap the same network in the preconditioning, sample training noise levels as $\ln\sigma \sim N(-1.2, 1.2^2)$, weight the loss by $\lambda(\sigma) = (\sigma^2 + \sigma_{\text{data}}^2)/(\sigma\,\sigma_{\text{data}})^2$ with $\sigma_{\text{data}} = 0.5$, and sample with Heun's method on $\sigma_i = \big(\sigma_{\max}^{1/\rho} + \tfrac{i}{N-1}(\sigma_{\min}^{1/\rho} - \sigma_{\max}^{1/\rho})\big)^\rho$.

**Checkpoints.**

- Published FIDs: DDPM 3.17 (1,000 steps); DDIM 13.36, 6.84, 4.67, 4.16 at 10, 20, 50, 100 steps; EDM 1.97 unconditional at 35 network evaluations.
- With a full-size network trained for several hundred thousand steps, reaching an FID of about 3–5 with the DDPM sampler is a successful reproduction; FID keeps improving slowly for a long time.
- The EDM sampler applied to the DDPM-trained network reduces the number of steps needed for a given FID by a large factor; retraining with EDM preconditioning and loss weighting improves the best FID further.
- Generated samples should not be near-copies of training images; nearest neighbors in pixel or Inception space should be visibly different images.

**Common pitfalls.**

- Computing FID on 10,000 samples and comparing it with published 50,000-sample numbers (FID is biased upward for fewer samples).
- Evaluating the raw weights instead of the EMA weights; the difference in FID is large.
- Mismatched data scaling ($[-1, 1]$ versus $[0, 1]$) between training and FID computation.
- Changing several things at once, which makes the ablation table meaningless.
--- notes ---
- Ho, Jain and Abbeel (2020), [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239); Song, Meng and Ermon (2020), [DDIM](https://arxiv.org/abs/2010.02502).
- Karras, Aittala, Aila and Laine (2022), [Elucidating the Design Space of Diffusion-Based Generative Models](https://arxiv.org/abs/2206.00364), with code at [NVlabs/edm](https://github.com/NVlabs/edm).
- Heusel et al. (2017), [GANs Trained by a Two Time-Scale Update Rule Converge to a Local Nash Equilibrium](https://arxiv.org/abs/1706.08500) (FID); Parmar, Zhang and Zhu (2022), [On Aliased Resizing and Surprising Subtleties in GAN Evaluation](https://arxiv.org/abs/2104.11222) (clean-fid).
- [pytorch-fid](https://github.com/mseitzer/pytorch-fid) and [clean-fid](https://github.com/GaParmar/clean-fid).

=== PROBLEM ===
id: ph-evolution-strategies-scale
type: project
difficulty: 10
category: model-families
title: Evolution Strategies at Scale Versus Policy Gradients
source: Original
url: https://arxiv.org/abs/1703.03864
tags: evolution strategies, genetic algorithms, reinforcement learning, distributed computing
time: 2–3 weeks
--- statement ---
**Goal.** Reproduce the main claims of Salimans et al. (2017) that evolution strategies (ES) are a scalable alternative to reinforcement learning: build a distributed ES system, solve MuJoCo Humanoid, measure how wall-clock time scales with the number of workers, compare sample efficiency with PPO, and compare with a simple genetic algorithm.

**Background.** OpenAI's ES estimates the gradient of expected return with respect to policy parameters $\theta$ by evaluating perturbed policies $\theta + \sigma\epsilon_i$: $\hat{g} = \frac{1}{n\sigma}\sum_i F(\theta + \sigma\epsilon_i)\epsilon_i$. With antithetic pairs, rank-based fitness shaping and a shared table of noise so that workers only exchange scalar returns and random seeds, it scales almost linearly to hundreds of CPU cores. Salimans et al. solved 3D Humanoid in about 11 hours on one 18-core machine and in under 10 minutes on 1,440 workers. Such et al. (2017) showed that even a gradient-free genetic algorithm competes on some Atari games. Compute: a multi-core CPU (16 or more cores) for days, ideally plus a few hours of rented cloud CPUs (hundreds of cores) for the scaling experiment; no GPU needed.

**Milestones.**

1. Implement single-process ES on simple tasks (CartPole, Pendulum, `HalfCheetah-v5`): Gaussian perturbations, antithetic sampling, centered-rank fitness shaping, Adam on the ES gradient, weight decay, and observation normalization with running statistics collected by workers.
2. Distribute it: a shared noise table (for example 250 million float32 values) created from a fixed seed on every worker, workers that return (seed index, returns, episode lengths), and a master that aggregates and broadcasts the new parameters. Use `multiprocessing`, Ray or MPI.
3. Solve `Humanoid-v5` (reaching an average return around 6,000 or more) with a 2 × 64 or 2 × 256 tanh MLP policy. Record wall-clock time and environment steps.
4. Scaling experiment: measure wall-clock time to a fixed return threshold with 8, 16, 32, 64 workers and more if you can rent machines, and plot it on log–log axes.
5. Compare with PPO on Humanoid and on two easier MuJoCo tasks: return against environment steps and against wall-clock time on the same hardware.
6. Implement a simple genetic algorithm (truncation selection, Gaussian mutation, elitism, compact encoding of individuals as lists of seeds, as in Such et al.) and compare with ES on two tasks.

**Deliverable.** The distributed ES system, learning curves for each task, the scaling plot, the sample-efficiency comparison with PPO, the genetic-algorithm comparison, and videos of the learned Humanoid gaits from several seeds.

**Stretch goals.**

- Run ES on a few Atari games with the Nature DQN network and virtual batch normalization, as in the paper.
- Add novelty search (NS-ES) and test it on a deceptive maze task.
--- hint ---
Workers never need to send parameter vectors: a perturbation is identified by an index into the shared noise table. Each worker evaluates $\theta + \sigma\epsilon$ and $\theta - \sigma\epsilon$ and returns two returns and the index; the master reconstructs the gradient from the indices. This is what makes the system scale.
--- hint ---
Centered ranks: replace the returns of the $2n$ evaluations by their ranks scaled to $[-0.5, 0.5]$. This makes the update invariant to the scale of rewards and robust to outliers, and it matters more than most other choices.
--- hint ---
Use a fixed episode-length cap and count environment steps across all workers. For Humanoid, typical settings are $\sigma = 0.02$, learning rate 0.01 with Adam, population of several thousand perturbations per update (half as antithetic pairs), and weight decay around 0.005.
--- solution ---
**Reference approach.** Master loop: broadcast $\theta$, collect perturbation indices and returns from workers until enough episodes are done, compute centered ranks, form the gradient estimate from noise-table slices, apply Adam with weight decay, update observation statistics. Workers: sample indices, run both antithetic episodes with the current observation normalization, return results. The OpenAI `evolution-strategies-starter` repository shows the original design.

**Checkpoints.**

- Salimans et al. report solving Humanoid in about 11 hours (657 minutes) on one 18-core machine, about 1 hour on 80 machines, and under 10 minutes on 1,440 workers. On a 16–32 core machine, expect Humanoid returns around 6,000 within about half a day to a day.
- Wall-clock time falls almost linearly with the number of workers until per-iteration overhead dominates.
- Sample efficiency: the paper found that ES needed less than 10 times as many environment steps as TRPO on the harder MuJoCo tasks (Hopper, Walker2d) and up to 3 times fewer on simple ones. Expect PPO to be more sample-efficient than ES on Humanoid, while ES can win on wall-clock time with enough cores.
- ES produces diverse gaits across seeds (including sideways or backward walking), which is a known qualitative difference from policy gradients.
- The genetic algorithm is competitive on some tasks and clearly worse on Humanoid at equal evaluations.

**Common pitfalls.**

- Not normalizing observations, which makes Humanoid nearly impossible with a fixed $\sigma$.
- Generating fresh noise on the master and sending full vectors to workers, which destroys scalability.
- Comparing ES and PPO with different episode caps or reward definitions.
- Letting slow workers block every iteration; use a fixed number of episodes per iteration rather than one per worker.
--- notes ---
- Salimans, Ho, Chen, Sidor and Sutskever (2017), [Evolution Strategies as a Scalable Alternative to Reinforcement Learning](https://arxiv.org/abs/1703.03864), and the [evolution-strategies-starter](https://github.com/openai/evolution-strategies-starter) code.
- Such et al. (2017), [Deep Neuroevolution: Genetic Algorithms Are a Competitive Alternative for Training Deep Neural Networks for Reinforcement Learning](https://arxiv.org/abs/1712.06567).
- Wierstra et al. (2014), [Natural Evolution Strategies](https://arxiv.org/abs/1106.4487); Hansen (2016), [The CMA Evolution Strategy: A Tutorial](https://arxiv.org/abs/1604.00772).
- [evosax](https://github.com/RobertTLange/evosax) and [estool](https://github.com/hardmaru/estool) for reference implementations.
- [Gymnasium Humanoid documentation](https://gymnasium.farama.org/environments/mujoco/humanoid/).

=== PROBLEM ===
id: ph-othello-gpt-world-model
type: project
difficulty: 10
category: discovery
title: Othello-GPT: Find and Edit an Emergent World Model
source: Original
url: https://arxiv.org/abs/2210.13382
tags: interpretability, world models, probing, transformers, causal interventions
time: 2–3 weeks
--- statement ---
**Goal.** Train a transformer to predict legal Othello moves from move sequences alone, show that it builds an internal representation of the board, find that this representation is linear when expressed relative to the player to move, and edit it to change the model's predictions in a controlled way.

**Background.** Li et al. (2023) trained an 8-layer GPT on sequences of Othello moves with no information about the rules or the board. The model predicts legal moves almost perfectly, and nonlinear probes recover the board state from its activations, while linear probes for black/white/empty do poorly. Nanda et al. (2023) then showed that the board is linearly represented as "mine / theirs / empty" relative to the current player, and that simple vector arithmetic in that basis changes the model's predictions as the edited board would require. Compute: one consumer GPU for a few days of training plus experiments.

**Milestones.**

1. Write an Othello engine and generate a synthetic dataset of millions of games by playing uniformly random legal moves (the paper used 20 million training games), with board states recorded at every move.
2. Train an 8-layer GPT (8 heads, width 512) on the move sequences (vocabulary of 60 squares plus padding). Measure the legal-move error rate: the fraction of positions where the top-1 prediction is illegal.
3. Train linear and two-layer MLP probes on the residual stream at each layer to predict each square's state as black/white/empty, and report error rates per layer.
4. Train linear probes for mine/theirs/empty instead and compare. Also probe for "flipped by the last move" and for legality of each square.
5. Interventions: for a set of positions, edit the residual stream at some layer to flip one square's state (for example by subtracting the "mine" probe direction and adding the "theirs" direction) and measure whether the predicted legal moves change to those of the edited board, compared with random-direction edits of the same norm.
6. Analyze one mechanism: for example, find attention heads that attend to moves by the current player versus the opponent, or neurons that detect a specific board pattern, and verify with ablations.

**Deliverable.** The engine, model and probing code, a table of probe error rates by layer and probe type, the intervention results with baselines, and a write-up of one mechanism with evidence.

**Stretch goals.**

- Train on a smaller dataset of championship games and compare the quality of the learned world model.
- Train sparse autoencoders on the residual stream and check whether features align with squares and their states.
--- hint ---
Generate games quickly with bitboards and many parallel processes; random legal play produces 60 moves per game in most games, and the occasional pass must be handled (the paper's sequences simply skip passes, and a game ends when neither player can move).
--- hint ---
For the error rate, compare the model's top prediction with the set of legal moves in each position of held-out games; the untrained model's error rate is high (most squares are illegal), and a trained model on synthetic data should be near zero.
--- hint ---
For mine/theirs probes, flip the labels on odd moves: on black's turns "mine" means black, on white's turns it means white. Train on positions after many moves have been played, where all three classes are common.
--- solution ---
**Reference approach.** Train with a standard GPT recipe (AdamW, learning rate about $5 \times 10^{-4}$, batch of a few hundred games, several epochs over the data) and save checkpoints. For probes, collect residual activations for 100,000–1,000,000 positions per layer and train logistic-regression or two-layer MLP probes with held-out games for evaluation. For interventions, apply the edit at one layer and all later positions as needed, then read the predicted move distribution.

**Checkpoints.**

- Legal-move error rate: Li et al. report 0.01% for the model trained on synthetic games, against 93.29% for an untrained model. A model trained on a skewed dataset with all games opening at C5 removed still had an error rate of 0.02% on games opening at C5, so the model is not memorizing sequences.
- Black/white/empty probes (Li et al.): linear probes have error rates of about 20–23% at every layer for the synthetic model, barely better than the 26–29% on a randomized network; two-layer MLP probes reach error rates as low as about 1.7–2.4% in the middle-to-late layers.
- Mine/theirs/empty linear probes (Nanda et al.): accuracy rises through the layers to about 99.5% in the later layers.
- Interventions in the probe directions change predicted legal moves to match the edited board in most cases, far more often than random edits.

**Common pitfalls.**

- Leaking the board state into the training data (for example through padding or pass tokens that differ by position).
- Evaluating probes on positions from the same games used to train them.
- Interventions that are much larger than typical activation norms, which break the model instead of editing its representation.
--- notes ---
- Li et al. (2023), [Emergent World Representations: Exploring a Sequence Model Trained on a Synthetic Task](https://arxiv.org/abs/2210.13382), with code at [likenneth/othello_world](https://github.com/likenneth/othello_world).
- Nanda, Lee and Wattenberg (2023), [Emergent Linear Representations in World Models of Self-Supervised Sequence Models](https://arxiv.org/abs/2309.00941).
- [TransformerLens](https://github.com/TransformerLensOrg/TransformerLens) for hooks and interventions.

=== PROBLEM ===
id: ph-reward-overoptimization
type: project
difficulty: 10
category: discovery
title: Scaling Laws for Reward Model Overoptimization
source: Original
url: https://arxiv.org/abs/2210.10760
tags: rlhf, reward models, goodhart, scaling laws, best-of-n
time: 2–3 weeks
--- statement ---
**Goal.** Reproduce at small scale the finding of Gao, Schulman and Hilton (2022) that optimizing a proxy reward model first improves and then degrades the true objective, measure this with best-of-$n$ sampling (and optionally RL), and fit the functional forms they proposed and how their coefficients change with reward-model size.

**Background.** Gao et al. used a large "gold" reward model as a stand-in for human preferences, labeled comparisons with it, and trained smaller "proxy" reward models on those labels. Optimizing the proxy with best-of-$n$ sampling, the gold score as a function of $d = \sqrt{\mathrm{KL}}$ followed $R_{\text{bon}}(d) = d(\alpha_{\text{bon}} - \beta_{\text{bon}} d)$, and with RL $R_{\text{RL}}(d) = d(\alpha_{\text{RL}} - \beta_{\text{RL}}\log d)$, with coefficients that change smoothly with proxy size and data. For best-of-$n$, the KL from the base policy is known analytically: $\log n - (n-1)/n$. Compute: one GPU with 24 GB for about two weeks, mostly spent generating samples and scoring them.

**Milestones.**

1. Choose a policy (for example `Qwen/Qwen2.5-0.5B-Instruct` or an SFT'd Pythia model), a prompt set of a few thousand prompts (for example from UltraFeedback or Anthropic HH), and a gold reward model much larger than any proxy (an open reward model of several billion parameters, or a strong deberta-based one such as `OpenAssistant/reward-model-deberta-v3-large-v2` for a cheaper setup).
2. Generate pairs of responses per prompt and label each pair by the gold reward model's preference (optionally with label noise) to create synthetic preference data of 1,000 to 100,000 comparisons.
3. Train proxy reward models of several sizes (for example Pythia 70M, 160M, 410M and 1B) on several data sizes, and report their validation accuracy against gold labels.
4. Best-of-$n$: for 500–1,000 held-out prompts, sample $n_{\max}$ responses (for example 1,024 or more) once, score all with every proxy and the gold model, and compute unbiased best-of-$n$ estimates of gold and proxy scores for $n = 1, 2, 4, \dots, n_{\max}$ from subsets of the samples.
5. Plot gold and proxy score against $d = \sqrt{\log n - (n-1)/n}$ for every proxy, fit $d(\alpha - \beta d)$ to the gold curves, and plot $\alpha$ and $\beta$ against proxy size and data size.
6. Optionally run RL (PPO or GRPO) against one or two proxies with KL tracking, and compare the gold-score-versus-KL curve with the best-of-$n$ curve and with the $d(\alpha - \beta\log d)$ form.

**Deliverable.** The synthetic-label pipeline, proxy training results, overoptimization plots with fitted curves, the coefficient-scaling plots, and a discussion of where your small-scale results agree or disagree with the paper.

**Stretch goals.**

- Test mitigations: reward-model ensembles (mean or minimum of several proxies), or training the proxy on more data, and measure how far the gold peak moves.
- Measure how proxy score and gold score diverge along simple features such as response length.
--- hint ---
Do not sample separately for each $n$. Sample $N$ responses per prompt once and use the unbiased estimator of the expected score of the proxy-best among $n$ random draws: sort samples by proxy score and weight each by the probability that it is the best of a random size-$n$ subset, $\binom{i-1}{n-1}/\binom{N}{n}$ for the $i$-th lowest.
--- hint ---
Gold scores have an arbitrary scale. Normalize them (for example so the base policy's mean is 0 and standard deviation 1 on held-out prompts) before fitting, and fit only on the region where the estimate is reliable ($n$ well below $N$).
--- hint ---
Make the proxy reward models weaker than the gold model in a controlled way, by size and by number of labeled comparisons. If a proxy agrees with gold on 90% of pairs or more, overoptimization will be slight within reachable $n$.
--- solution ---
**Reference approach.** Generate with vLLM at temperature 1. Train proxies with the pairwise loss for one epoch, with a held-out set of gold-labeled pairs for accuracy. For each prompt, keep a matrix of (samples × reward models) scores, then compute best-of-$n$ curves for every proxy with the order-statistic weights, average over prompts, and fit with `scipy.optimize.curve_fit`.

**Checkpoints.**

- Proxy accuracy against gold labels grows with proxy size and data, typically from around 0.6 for the smallest proxies with little data to 0.75 or more for the largest.
- Proxy scores rise monotonically with $n$; gold scores rise, peak and then fall for the weaker proxies, while the strongest proxies show a peak at much larger KL or no peak within reach. This is the central qualitative result of the paper.
- The best-of-$n$ form $d(\alpha - \beta d)$ fits the gold curves well; $\alpha$ tends to grow and $\beta$ to shrink as the proxy gets larger, as the paper reports for its models (it found smooth, roughly logarithmic trends in proxy size).
- With RL, the gold curve as a function of KL is flatter at large KL than for best-of-$n$, consistent with the $\log d$ form; RL uses KL less efficiently than best-of-$n$ in the paper.

**Common pitfalls.**

- Using the same samples to train proxies and to measure overoptimization.
- Estimating best-of-$n$ by sampling $n$ fresh responses for each $n$, which is expensive and noisy.
- Comparing proxies trained to different degrees of convergence.
- Treating the gold model as ground truth for human preferences; it is a stand-in, and conclusions are about the setup.
--- notes ---
- Gao, Schulman and Hilton (2022), [Scaling Laws for Reward Model Overoptimization](https://arxiv.org/abs/2210.10760).
- Stiennon et al. (2020), [Learning to summarize from human feedback](https://arxiv.org/abs/2009.01325), Appendix G.3 for the best-of-$n$ KL formula.
- Coste et al. (2023), [Reward Model Ensembles Help Mitigate Overoptimization](https://arxiv.org/abs/2310.02743).
- Nakano et al. (2021), [WebGPT](https://arxiv.org/abs/2112.09332), for the unbiased best-of-$n$ estimator in practice.

=== PROBLEM ===
id: ph-c-compiler
type: project
difficulty: 10
category: engineering
title: A Self-Hosting C Compiler That Builds Real Programs
source: Original
url: https://github.com/rui314/chibicc
tags: compilers, c, code generation, x86-64, testing
time: 3–4 weeks
--- statement ---
**Goal.** Write a compiler for a large subset of C that generates x86-64 (or AArch64 or RISC-V) assembly, passes a standard test suite, compiles itself, and compiles at least one real-world program whose own tests then pass.

**Background.** A C compiler needs a preprocessor, a lexer, a parser for C's notoriously context-sensitive grammar (typedef names), a type checker with integer promotions and the usual arithmetic conversions, and a code generator that follows the platform's calling convention (System V AMD64 ABI on Linux and macOS) so that your code can call the C library. chibicc (Rui Ueyama) shows that one person can write a C11 compiler, in small incremental commits, that builds Git, SQLite and itself. Compute: a laptop running Linux or WSL (or macOS with an AArch64 backend).

**Milestones.**

1. Build incrementally, test-first: integer expressions, then local variables, control flow, functions and calls following the ABI, pointers and arrays, global variables, `char` and strings, structs and unions, typedefs, enums, casts, `sizeof`, and integer types of all sizes with correct promotions and conversions.
2. Use the test suite from *Writing a C Compiler* ([nlsandler/writing-a-c-compiler-tests](https://github.com/nlsandler/writing-a-c-compiler-tests)) and your own tests written in C that check results with assertions. Keep all tests passing after every feature.
3. Add floating point (`float`, `double`, SSE registers in the ABI), function pointers, variadic functions (`va_list` for the System V ABI), struct passing and returning by value, initializers for nested aggregates, `switch`, `goto` and labels, and the remaining operators.
4. Write the preprocessor: `#include` with search paths, object-like and function-like macros with `#` and `##`, `__VA_ARGS__`, conditional compilation, and predefined macros, enough to process the system headers (or use `gcc -E` until yours works and then switch).
5. Self-host: compile your compiler with itself (stage 2), compile it again with the stage-2 binary (stage 3), and check that the stage-2 and stage-3 assembly outputs are identical.
6. Compile a real program with its own test suite, for example the Lua 5.4 interpreter, SQLite (the amalgamation) or a compression library, and run its tests. Measure the run time of the compiled program against `gcc -O0` and `gcc -O2`.

**Deliverable.** The compiler, the test-suite pass rate, the self-hosting check, the real program building and passing its tests, and a performance comparison.

**Stretch goals.**

- Add a simple optimization pipeline: an intermediate representation in SSA form, constant folding, dead-code elimination and linear-scan register allocation, and measure speedups.
- Pass more of the [c-testsuite](https://github.com/c-testsuite/c-testsuite) and report the pass rate.
--- hint ---
Follow chibicc's approach of a stack-machine code generator first (every expression leaves its result in `rax` and pushes intermediate values), which is slow but simple and correct; optimize later. Keep the stack 16-byte aligned at every call, which the ABI requires and which crashes `printf` with floating-point arguments when wrong.
--- hint ---
The classic parsing problem is that `T * x;` is a declaration if `T` is a typedef name and an expression otherwise. Keep a scope-aware table of typedef names that the parser consults while parsing.
--- hint ---
Differential testing catches what test suites miss: generate random programs with [Csmith](https://github.com/csmith-project/csmith) (restricting features to what you support), compile them with your compiler and with GCC, and compare the printed checksums.
--- solution ---
**Reference approach.** Pipeline: preprocessor producing tokens, recursive-descent parser building a typed abstract syntax tree (types attached in a separate pass or during parsing), and a code generator walking the tree and emitting assembly text that the system assembler and linker turn into an executable. Implement the System V ABI's classification of struct arguments (INTEGER, SSE, MEMORY) carefully, since calls into the C library depend on it. Read chibicc's commit history after implementing each feature yourself; each commit is one small step with a test.

**Checkpoints.**

- chibicc implements most of C11 and builds Git, SQLite, libpng and itself without modification, with their test suites passing; it omits complex numbers, K&R-style function definitions and GCC inline assembly. A multi-week project can realistically reach self-hosting and one real program of the size of Lua (about 30,000 lines) or a compression library.
- Stage-2 and stage-3 outputs are identical once the compiler is deterministic and correct on its own source.
- A stack-machine code generator produces code several times slower than `gcc -O2` and in the range of `gcc -O0`; a register allocator closes much of the gap.

**Common pitfalls.**

- Integer promotion and conversion errors (for example `unsigned char` arithmetic, comparisons between signed and unsigned values, or shifts), which pass simple tests and break real programs.
- Misaligned stack at calls, or variadic calls without setting `al` to the number of vector registers used.
- Struct layout that does not match the platform's (padding and alignment), which breaks any program that shares structs with the C library.
- Treating the preprocessor as text substitution instead of token-based expansion with the "hide set" rules, which breaks recursive macros.
--- notes ---
- Rui Ueyama, [chibicc: A Small C Compiler](https://github.com/rui314/chibicc), with a commit history designed to be read in order.
- Nora Sandler, [*Writing a C Compiler*](https://nostarch.com/writing-c-compiler) (No Starch Press, 2024), and its [test suite](https://github.com/nlsandler/writing-a-c-compiler-tests).
- [System V Application Binary Interface, AMD64 Architecture Processor Supplement](https://gitlab.com/x86-psABIs/x86-64-ABI).
- Yang et al. (2011), "Finding and Understanding Bugs in C Compilers", *PLDI*, and [Csmith](https://github.com/csmith-project/csmith).
- Aho, Lam, Sethi and Ullman, *Compilers: Principles, Techniques, and Tools* (2nd ed., 2006); Cooper and Torczon, *Engineering a Compiler* (3rd ed., 2022).

=== PROBLEM ===
id: ph-relational-database
type: project
difficulty: 10
category: engineering
title: A Transactional SQL Database with a B+ Tree and Recovery
source: Original
url: https://15445.courses.cs.cmu.edu/
tags: databases, b-tree, transactions, recovery, query processing, sql
time: 3–4 weeks
--- statement ---
**Goal.** Build a relational database engine from the disk page up: a buffer pool, B+ tree indexes, a write-ahead log with crash recovery, concurrent transactions with serializable isolation, and a SQL front end with a planner that chooses join algorithms, then test it against SQLite with sqllogictest and benchmark it on TPC-H queries.

**Background.** A disk-based database stores tables and indexes in fixed-size pages managed by a buffer pool. B+ trees give ordered access with logarithmic cost and must stay correct under concurrent inserts and deletes (latch crabbing). Durability and atomicity come from write-ahead logging and an ARIES-style recovery that redoes history and undoes losers. Isolation comes from two-phase locking or multiversion concurrency control. On top sits SQL parsing, binding, planning and an iterator-based (or vectorized) executor. CMU's 15-445 course and its BusTub system cover each component. Compute: a laptop.

**Milestones.**

1. Storage: a disk manager for 4 KB pages, a buffer pool with LRU-K or clock replacement and pin counts, slotted-page heap files for variable-length tuples, and a catalog of tables, columns and indexes.
2. B+ tree index on disk pages with insert, delete (merge and redistribution), point lookup and range scans via a leaf iterator, supporting concurrent access with latch crabbing. Test with millions of random operations against an in-memory ordered map, single-threaded and with many threads.
3. Recovery: physiological write-ahead logging with log sequence numbers, the WAL rule and force-at-commit, fuzzy checkpoints, and ARIES analysis, redo and undo with compensation log records. Test by crashing the process at random points (including during recovery) and checking committed data and the absence of uncommitted data.
4. Transactions: strict two-phase locking with deadlock detection (or MVCC with snapshot isolation plus serializability checks). Demonstrate that write skew is prevented under serializable isolation and allowed under snapshot isolation if you implement both.
5. SQL: parse `CREATE TABLE`, `CREATE INDEX`, `INSERT`, `UPDATE`, `DELETE` and `SELECT` with `WHERE`, joins, `GROUP BY`, aggregates, `ORDER BY` and `LIMIT`; bind names, plan with predicate pushdown, index selection and a choice between nested-loop, hash and sort-merge joins based on simple statistics; execute with iterators.
6. Testing and benchmarks: run a subset of [sqllogictest](https://sqlite.org/sqllogictest/) that fits your SQL dialect and compare answers with SQLite. Load TPC-H at scale factor 0.1–1 and run a set of queries that your dialect supports (for example Q1, Q3, Q5, Q6, Q10), reporting times against SQLite.

**Deliverable.** The database with a command-line shell, the test suites (B+ tree, recovery crash tests, isolation anomaly tests, sqllogictest pass rate), the TPC-H timing table and a design document.

**Stretch goals.**

- Add a cost-based join-order optimizer with dynamic programming over join subsets and cardinality estimates from histograms.
- Add a vectorized executor and compare TPC-H times with the iterator model.
--- hint ---
Build and test bottom-up, and do not start SQL until storage, indexes and recovery pass their randomized tests. Bugs in the B+ tree or the buffer pool show up later as wrong query answers that are very hard to trace back.
--- hint ---
For crash testing, run the database in a child process that you kill with `SIGKILL` at random times during a workload of transactions that record what they committed in a side file; after restart and recovery, check the database against the side file. Also simulate torn writes by truncating the last page write.
--- hint ---
Latch crabbing: when descending the B+ tree for an insert, release latches on ancestors as soon as the current node is safe (cannot split); for reads, release the parent as soon as the child is latched. Test with a thread sanitizer if your language has one.
--- solution ---
**Reference approach.** Layers with clean interfaces: disk manager → buffer pool (page guards that unpin automatically) → table heap and B+ tree → log manager and recovery manager → lock manager and transaction manager → catalog → parser, binder, planner, optimizer → executors. Write it in a systems language (C++, Rust, Go); BusTub's skeleton and project specifications describe the interfaces in detail.

**Checkpoints.**

- B+ tree randomized tests pass with millions of operations and dozens of threads; tree height stays around 3–4 for millions of keys with 4 KB pages.
- Recovery tests pass across thousands of random crash points, including crashes during recovery.
- Isolation tests: lost updates and dirty reads never occur; write skew is blocked under serializable isolation.
- sqllogictest: the supported subset agrees with SQLite on every query.
- TPC-H at scale factor 0.1–1: a straightforward iterator engine is within a small factor of SQLite on scan-and-aggregate queries such as Q1 and Q6 and can be faster on join-heavy queries if it chooses hash joins where SQLite uses nested loops.

**Common pitfalls.**

- Forgetting to flush the log up to a page's LSN before writing the page (violating the WAL rule).
- Holding page latches across disk I/O or across lock waits, which deadlocks the buffer pool.
- Phantoms under two-phase locking without predicate or index-range locks.
- Comparing query results with SQLite without normalizing row order and floating-point formatting.
--- notes ---
- CMU 15-445/645 [Database Systems](https://15445.courses.cs.cmu.edu/) and [BusTub](https://github.com/cmu-db/bustub).
- Mohan et al. (1992), "ARIES: A Transaction Recovery Method Supporting Fine-Granularity Locking and Partial Rollbacks Using Write-Ahead Logging", *ACM TODS* 17(1).
- Hellerstein, Stonebraker and Hamilton (2007), "Architecture of a Database System", *Foundations and Trends in Databases* 1(2).
- Silberschatz, Korth and Sudarshan, [*Database System Concepts*](https://www.db-book.com/) (7th ed.).
- [sqllogictest](https://sqlite.org/sqllogictest/), [the SQLite file format](https://www.sqlite.org/fileformat.html), and the [TPC-H benchmark](https://www.tpc.org/tpch/).

=== PROBLEM ===
id: ph-tabular-benchmark-repro
type: project
difficulty: 10
category: data-science
title: Why Do Trees Beat Deep Learning on Tabular Data?
source: Original
url: https://arxiv.org/abs/2207.08815
tags: tabular data, benchmarking, gradient boosting, deep learning, hyperparameter search
time: 2–3 weeks
--- statement ---
**Goal.** Reproduce the main results of Grinsztajn, Oyallon and Varoquaux (2022) on a scaled-down version of their benchmark: tree-based models versus neural networks on medium-sized tabular datasets under equal hyperparameter-search budgets, and their three experiments explaining the gap. Then test whether the conclusion still holds for a newer method.

**Background.** Grinsztajn et al. built a benchmark of 45 tabular datasets with about 10,000 training samples each and ran random hyperparameter searches of about 400 iterations per model and dataset (20,000 compute hours in total). Tree-based models (XGBoost, gradient-boosted trees, random forests) beat neural networks (MLP, ResNet, FT-Transformer, SAINT) on most datasets at every search budget. They traced the gap to three properties of tabular data: target functions that are irregular, many uninformative features, and the lack of rotation invariance (each column has its own meaning). Compute: a multi-core CPU for the tree models and one GPU for the networks, for one to two weeks; use a subset of datasets and smaller search budgets to fit.

**Milestones.**

1. Get the benchmark datasets from the authors' [tabular-benchmark](https://github.com/LeoGrin/tabular-benchmark) repository (OpenML suites), choosing at least 10 regression and 10 classification datasets with numerical features, and apply their preprocessing (10,000-sample training sets, the same splits and transformations).
2. Implement the search protocol: random search over the paper's hyperparameter spaces for XGBoost, random forest, gradient-boosted trees, MLP, ResNet and FT-Transformer, with a fixed budget of iterations per dataset (for example 50–100), and the paper's method of plotting normalized test score against the number of search iterations with shuffled search orders.
3. Reproduce the headline figure for your subset: average normalized score against search budget for each model family, with confidence bands.
4. Experiment 1 (irregular functions): smooth the training targets with a Gaussian kernel of increasing bandwidth and show that the gap between trees and networks narrows.
5. Experiment 2 (uninformative features): remove features in order of increasing random-forest importance, and add random uninformative features, and measure how each model family responds.
6. Experiment 3 (rotation invariance): apply a random rotation to the feature space and show that it hurts trees much more than MLPs and ResNets, and that it hurts less once uninformative features are removed.

**Deliverable.** A reproducible pipeline, the headline figure and the three experiment figures for your subset, a table comparing your results with the paper's, and a discussion of where your scaled-down results agree.

**Stretch goals.**

- Add a newer method, for example TabPFN v2 (Hollmann et al., 2025) or a tuned MLP with modern defaults (RealMLP), and test whether the paper's conclusion still holds on your subset.
- Repeat with the large-sized (50,000 sample) versions of some datasets and check whether the gap shrinks.
--- hint ---
The paper normalizes each dataset's scores so that the best model's score is 1 and a reference low score (a quantile of all results) is 0, then averages over datasets. Use the same normalization, or your aggregate numbers will not be comparable.
--- hint ---
Most of the cost is the neural networks. Use early stopping on validation data, cap epochs, run several trials in parallel on one GPU, and log every trial's configuration and score so you can recompute any figure without rerunning.
--- hint ---
For the rotation experiment, multiply the standardized feature matrix (train and test) by one random orthogonal matrix drawn from the Haar distribution (QR of a Gaussian matrix with a sign correction), the same for all models.
--- solution ---
**Reference approach.** One runner script that takes (dataset, model, hyperparameters, seed) and returns validation and test scores, a random-search driver writing results to a table, and analysis notebooks that reproduce each figure from that table. Use the authors' released search spaces and, if possible, compare a few individual trials with their released raw results to check that your training matches.

**Checkpoints.**

- On medium-sized datasets with numerical features, tree-based models (XGBoost, gradient-boosted trees, random forest) should lead the neural networks at every search budget, with FT-Transformer and ResNet the strongest networks and a plain MLP behind them, as in the paper's Figure 1.
- Smoothing the targets reduces the trees' advantage, and removing uninformative features narrows the gap between MLPs and trees. Random rotations hurt every model except ResNets, which are rotationally invariant, and in the paper they reverse the performance order: networks end up above tree-based models, and ResNets above FT-Transformers.
- With 50–100 random-search iterations and 20 datasets, confidence bands are wide, so expect agreement in direction and rough size rather than exact numbers.
- Newer methods may change the picture: the TabPFN v2 paper reports beating tuned gradient-boosted trees on small datasets (up to 10,000 samples), so the stretch experiment is a real test, not a formality.

**Common pitfalls.**

- Comparing models with different search budgets or different amounts of early stopping.
- Tuning on the test set, for example by choosing the best trial by test score.
- Using a different preprocessing (for example no quantile transformation for neural networks), which hurts networks and exaggerates the gap.
- Averaging raw accuracies across datasets of different difficulty instead of normalized scores.
--- notes ---
- Grinsztajn, Oyallon and Varoquaux (2022), [Why do tree-based models still outperform deep learning on typical tabular data?](https://arxiv.org/abs/2207.08815), *NeurIPS Datasets and Benchmarks*, with code and raw results at [LeoGrin/tabular-benchmark](https://github.com/LeoGrin/tabular-benchmark).
- Gorishniy et al. (2021), [Revisiting Deep Learning Models for Tabular Data](https://arxiv.org/abs/2106.11959) (FT-Transformer and ResNet baselines), code at [yandex-research/tabular-dl-revisiting-models](https://github.com/yandex-research/tabular-dl-revisiting-models).
- Hollmann et al. (2025), [Accurate predictions on small data with a tabular foundation model](https://www.nature.com/articles/s41586-024-08328-6), *Nature* (TabPFN v2), and [TabPFN](https://github.com/automl/TabPFN).
- Holzmüller, Grinsztajn and Steinwart (2024), [Better by Default: Strong Pre-Tuned MLPs and Boosted Trees on Tabular Data](https://arxiv.org/abs/2407.04491) (RealMLP).
