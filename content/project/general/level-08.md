Projects, difficulty 8: multi-part systems (2–4 days of focused work for the target solver).

=== PROBLEM ===
id: ph-gpt-from-scratch
type: project
difficulty: 8
category: from-scratch
title: GPT from Scratch: Characters, Then BPE on TinyStories
source: Original
url: https://github.com/karpathy/nanoGPT
tags: transformers, language models, pytorch, training
time: 2–4 days
--- statement ---
**Goal.** Write a decoder-only transformer and its complete training pipeline yourself, train a character-level model on TinyShakespeare, then a BPE-tokenized model on TinyStories that writes coherent short stories.

**Background.** A GPT is a stack of pre-layer-norm transformer blocks (causal multi-head self-attention and an MLP, each with a residual connection) trained to predict the next token. The architecture fits in about 150 lines; most of the work is in the training loop: data loading, initialization, learning-rate schedule, mixed precision, gradient clipping, checkpointing and evaluation. TinyStories (Eldan and Li, 2023) is a synthetic corpus of simple children's stories on which even very small models produce fluent text. Compute: one consumer GPU (6 GB or more) or a free Colab or Kaggle GPU.

**Milestones.**

1. Implement token and position embeddings, causal multi-head attention (write the masked softmax yourself first, then switch to `F.scaled_dot_product_attention` and check equality), GELU MLP, layer norm, weight tying and the scaled initialization of residual projections. Do not use `nn.Transformer` or `nn.MultiheadAttention`.
2. Write the training loop: random contiguous windows from a token array, AdamW with weight decay on matrices only, linear warmup then cosine decay, gradient clipping at 1.0, bfloat16 or float16 autocast, periodic evaluation on a validation split, and checkpointing.
3. Train a character-level model on [TinyShakespeare](https://raw.githubusercontent.com/karpathy/char-rnn/master/data/tinyshakespeare/input.txt) (90/10 split) with 6 layers, 6 heads, width 384 and context 256. Report the best validation loss and show samples.
4. Train a tokenizer on [TinyStories](https://huggingface.co/datasets/roneneldan/TinyStories) (your own BPE from a previous project, or SentencePiece) with a vocabulary of about 4,096, and tokenize the full training set into a memory-mapped array.
5. Train a 10–30M parameter model on TinyStories for a few GPU-hours. Plot training and validation loss against tokens seen, and generate stories with temperature and top-$k$ sampling.
6. Run two ablations on the character model and report validation loss: (a) remove the residual-projection scaling and use a constant learning rate, (b) post-layer-norm instead of pre-layer-norm.

**Deliverable.** The model and training code, loss curves and samples for both datasets, the ablation table, and a throughput number (tokens per second and model FLOPs utilization).

**Stretch goals.**

- Add rotary position embeddings, RMSNorm and a SwiGLU MLP (the Llama recipe) and compare validation loss at equal compute.
- Add a KV cache for generation and measure the speedup.
- Evaluate the TinyStories model with an LLM judge on grammar, consistency and creativity as in the TinyStories paper.
--- hint ---
Initialize linear and embedding weights with standard deviation 0.02 and the output projections of attention and MLP with $0.02/\sqrt{2L}$ for $L$ layers. Before a long run, overfit a single batch to near-zero loss to check that the model and loss are wired correctly.
--- hint ---
At initialization the loss should be about $\ln V$: 4.17 for TinyShakespeare's 65 characters and 8.3 for a 4,096-token vocabulary. A much larger initial loss means the logits are too large.
--- hint ---
Measure throughput early. With `torch.compile`, autocast and a fused AdamW, a 10–30M parameter model should process hundreds of thousands of tokens per second on a recent consumer GPU. If it is far slower, look for host-to-device copies or Python work in the training loop.
--- solution ---
**Reference approach.** Follow nanoGPT's structure: a `Block` with `x = x + attn(ln1(x))` and `x = x + mlp(ln2(x))`, a final layer norm, and an output layer tied to the token embedding. For the character model, use dropout 0.2, learning rate $10^{-3}$, batch size 64, about 5,000 iterations. For TinyStories, a reasonable model is 6–8 layers, width 288–512, context 256–512, batch size of about 100,000–250,000 tokens per step via gradient accumulation, peak learning rate around $5 \times 10^{-4}$ to $10^{-3}$.

**Checkpoints.**

- TinyShakespeare, character level: the 6-layer, width-384 model (about 10.7M parameters) reaches a best validation loss of about 1.47 (nanoGPT reports 1.4697 after about 3 minutes on an A100; a consumer GPU takes 10–30 minutes). A tiny 4-layer, width-128 model trained briefly on a CPU gets about 1.88. Samples have the play format with speaker names and plausible archaic words.
- TinyStories: Karpathy's llama2.c reports validation losses of 1.297 (260K parameters), 1.072 (15M) and 0.847 (42M) with the 32,000-token Llama 2 tokenizer, after hours on 4 A100 GPUs. A 10–30M model trained for 1–3 hours on one consumer GPU should reach roughly 1.1–1.5 nats per token with a 4,096-token vocabulary (lower on faster GPUs that see more tokens), and write grammatical stories with consistent characters over a few paragraphs.
- Ablations: post-layer-norm and missing residual scaling train less stably; at the learning rates above they usually end with a visibly higher validation loss or need a lower learning rate.

**Common pitfalls.**

- Leaking future tokens through an incorrect causal mask; the training loss then drops far below what is possible and generation is garbage.
- Applying weight decay to layer-norm gains, biases and embeddings.
- Evaluating validation loss on a handful of batches, so model comparisons are noise; use at least a few hundred thousand tokens.
- Tokenizing the whole of TinyStories into a Python list; write it straight to a `uint16` memory-mapped file.
--- notes ---
- Vaswani et al. (2017), [Attention Is All You Need](https://arxiv.org/abs/1706.03762); Radford et al. (2019), [GPT-2](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf).
- Eldan and Li (2023), [TinyStories: How Small Can Language Models Be and Still Speak Coherent English?](https://arxiv.org/abs/2305.07759).
- Karpathy's [nanoGPT](https://github.com/karpathy/nanoGPT), [llama2.c](https://github.com/karpathy/llama2.c) and the lecture [Let's build GPT: from scratch, in code, spelled out](https://www.youtube.com/watch?v=kCc8FmEb1nY).
- Xiong et al. (2020), [On Layer Normalization in the Transformer Architecture](https://arxiv.org/abs/2002.04745), on pre- versus post-layer-norm.

=== PROBLEM ===
id: ph-gbdt-histogram
type: project
difficulty: 8
category: from-scratch
title: Gradient-Boosted Trees with Histogram Splits
source: Original
url: https://arxiv.org/abs/1603.02754
tags: gradient boosting, decision trees, tabular data, performance
time: 2–4 days
--- statement ---
**Goal.** Implement a gradient-boosted decision tree library with second-order (Newton) boosting, histogram-based split finding and leaf-wise growth, and get within a few percent of LightGBM's accuracy at a competitive speed.

**Background.** Gradient boosting fits each new tree to the gradients of the loss at the current predictions. XGBoost (Chen and Guestrin, 2016) uses first and second derivatives: a leaf's optimal weight is $-G/(H + \lambda)$ and a split's gain is $\tfrac12\big[\tfrac{G_L^2}{H_L + \lambda} + \tfrac{G_R^2}{H_R + \lambda} - \tfrac{G^2}{H + \lambda}\big] - \gamma$, where $G$ and $H$ are sums of gradients and Hessians. LightGBM (Ke et al., 2017) bins each feature into at most 255 buckets so that split finding scans histograms instead of sorted values, and grows trees leaf by leaf. Compute: a laptop CPU.

**Milestones.**

1. Implement a regression tree with exact greedy split finding on sorted features, using the gradient/Hessian gain above, and test it against `sklearn.tree.DecisionTreeRegressor` on squared loss (where both should find the same splits).
2. Implement boosting with shrinkage for squared loss and logistic loss, plus row and column subsampling and early stopping on a validation set.
3. Replace exact splits with histograms: quantile binning into at most 255 bins per feature (stored as `uint8`), gradient and Hessian histograms per node, and the subtraction trick (the larger child's histogram is the parent's minus the smaller child's).
4. Implement leaf-wise (best-first) growth with a maximum number of leaves and a minimum Hessian per leaf, and missing-value handling that learns a default direction per split.
5. Benchmark on California Housing (regression, RMSE) and on a 1-million-row subset of [HIGGS](https://archive.ics.uci.edu/dataset/280/higgs) (classification, AUC) against LightGBM and XGBoost with matched settings (learning rate, number of leaves, number of trees, $\lambda$, bins). Report accuracy and training time.
6. Profile and speed up the histogram construction (vectorized NumPy with `np.bincount` per feature, or Numba, or C++ via pybind11), and report the speedup at each step.

**Deliverable.** The library with tests, the benchmark table (accuracy and time against LightGBM and XGBoost), and a profile showing where time goes.

**Stretch goals.**

- Add gradient-based one-side sampling (GOSS) from the LightGBM paper and measure the speed–accuracy trade-off.
- Add categorical-feature splits by sorting categories by $G/H$, and compare with one-hot encoding.
- Implement SHAP values for your trees (TreeSHAP) and check them against the `shap` package.
--- hint ---
For squared loss the gradient is $\hat{y} - y$ and the Hessian is 1; for logistic loss with raw score $f$ and $p = \sigma(f)$, they are $p - y$ and $p(1 - p)$. Start the model from the optimal constant (the mean, or the log-odds) rather than zero.
--- hint ---
A histogram for one feature at one node is `np.bincount(bins[rows, j], weights=g[rows], minlength=256)` and the same for `h`. Then the best split is a cumulative sum and one vectorized gain computation over the 255 thresholds.
--- hint ---
For leaf-wise growth, keep a priority queue of leaves keyed by their best split gain. Pop the best, split it, compute the smaller child's histogram directly and the larger by subtraction, find each child's best split, and push both.
--- solution ---
**Reference approach.** Pre-bin all features once with quantiles of the training data. Each tree: start with all rows at the root, compute its histograms, and grow best-first up to `num_leaves`, splitting a leaf only if its gain is positive and both children satisfy `min_child_weight`. Leaf values are $-\eta\,G/(H + \lambda)$. Predictions for new data apply the stored thresholds on binned values. For speed, the inner loop is histogram building: in NumPy, loop over features and use `bincount`; in Numba or C++, loop over rows once and update all features' histograms.

**Checkpoints.**

- California Housing, 80/20 split: with learning rate 0.1, 31 leaves and 500 trees, histogram GBDTs (LightGBM or scikit-learn's `HistGradientBoostingRegressor`) reach a test RMSE of about 0.43 (in units of \$100,000), against about 0.73 for linear regression. Your implementation with the same settings should be within 1–2% of that.
- HIGGS 1M subset: your AUC should match LightGBM with identical settings to within about 0.002. Full-data LightGBM reaches about 0.845 AUC with 10.5 million training rows; a 1M-row subset gives somewhat lower AUC.
- The histogram version is one to two orders of magnitude faster than exact greedy on HIGGS. A NumPy implementation is typically 5–20 times slower than LightGBM; with Numba or C++ you can get within a small factor.
- Leaf-wise growth with the same number of leaves reaches lower training loss than depth-wise growth, and overfits sooner on small data.

**Common pitfalls.**

- Computing bin edges on the full dataset including the test set.
- Forgetting the Hessian in the leaf value for logistic loss (using $-G/n$), which turns Newton boosting into a much slower first-order method.
- Comparing with LightGBM at its defaults while your settings differ (LightGBM defaults to 31 leaves, `min_data_in_leaf = 20` and $\lambda = 0$).
- Splitting on thresholds between bins that have no training rows, which wastes splits.
--- notes ---
- Friedman (2001), "Greedy Function Approximation: A Gradient Boosting Machine", *Annals of Statistics* 29(5).
- Chen and Guestrin (2016), [XGBoost: A Scalable Tree Boosting System](https://arxiv.org/abs/1603.02754).
- Ke et al. (2017), [LightGBM: A Highly Efficient Gradient Boosting Decision Tree](https://papers.nips.cc/paper/6907-lightgbm-a-highly-efficient-gradient-boosting-decision-tree), *NeurIPS*.
- [LightGBM documentation](https://lightgbm.readthedocs.io/) and [XGBoost documentation](https://xgboost.readthedocs.io/).
- Baldi, Sadowski and Whiteson (2014), [Searching for Exotic Particles in High-Energy Physics with Deep Learning](https://arxiv.org/abs/1402.4735), the source of HIGGS.

=== PROBLEM ===
id: ph-ppo-from-scratch
type: project
difficulty: 8
category: from-scratch
title: PPO from Scratch on CartPole and LunarLander
source: Original
url: https://arxiv.org/abs/1707.06347
tags: reinforcement learning, policy gradient, ppo, gae
time: 2–3 days
--- statement ---
**Goal.** Implement proximal policy optimization (PPO) with generalized advantage estimation (GAE) yourself, solve CartPole and LunarLander, and measure which implementation details matter with ablations over several seeds.

**Background.** PPO (Schulman et al., 2017) collects a batch of experience with the current policy, then takes several epochs of minibatch gradient steps on the clipped surrogate objective $\E\big[\min(r_t A_t, \operatorname{clip}(r_t, 1 - \epsilon, 1 + \epsilon) A_t)\big]$, where $r_t$ is the probability ratio between the new and old policies. In practice, results depend heavily on details such as advantage normalization, value-function clipping, observation normalization and learning-rate annealing. Compute: a laptop CPU is enough for both environments.

**Milestones.**

1. Implement rollout collection over 4–16 vectorized `gymnasium` environments, with correct handling of episode termination versus time-limit truncation.
2. Implement GAE($\gamma$, $\lambda$), the clipped policy loss, the value loss and an entropy bonus, with an actor and critic MLP (separate networks, orthogonal initialization).
3. Solve `CartPole-v1` (average return of 500 over 100 episodes) and plot return against environment steps for 5 seeds.
4. Solve `LunarLander-v3` (average return of 200 or more) and record a video of the trained agent.
5. Ablate, over at least 5 seeds each: advantage normalization, the clipping (set $\epsilon$ very large), the number of epochs per batch (1 versus 10), GAE $\lambda \in \{0, 0.95, 1\}$, and learning-rate annealing. Plot mean and spread of the learning curves.
6. Log and plot diagnostics: approximate KL between old and new policy, clip fraction, explained variance of the value function and policy entropy. Explain what each looks like in a healthy run and in a failing run.

**Deliverable.** A single-file PPO implementation (about 300 lines), learning curves with confidence bands, the ablation plots, and a short report on which details mattered.

**Stretch goals.**

- Add a Gaussian policy for continuous actions and solve `LunarLanderContinuous` or a MuJoCo task such as `HalfCheetah-v5`.
- Compare your implementation with CleanRL's `ppo.py` at matched hyperparameters, seed for seed.
--- hint ---
GAE is a backward recursion: $\delta_t = r_t + \gamma V(s_{t+1})(1 - d_t) - V(s_t)$ and $A_t = \delta_t + \gamma\lambda(1 - d_t)A_{t+1}$, where $d_t$ marks termination. For truncation by the time limit, bootstrap from the value of the final observation instead of treating it as terminal.
--- hint ---
Normalize advantages within each minibatch, compute the ratio as `exp(new_logp - old_logp)`, and store `old_logp` and the old values when collecting the batch, not after the first update.
--- hint ---
Good starting hyperparameters for LunarLander: 16 environments, 1,024 steps per environment per batch (or 128 with more updates), 4–10 epochs, 4–32 minibatches, $\gamma = 0.99$, $\lambda = 0.95$, $\epsilon = 0.2$, learning rate $2.5 \times 10^{-4}$ annealed to 0, entropy coefficient 0.01.
--- solution ---
**Reference approach.** Follow CleanRL's `ppo.py` structure: a loop of rollout phase (no gradients, store observations, actions, log-probabilities, rewards, dones and values), advantage computation, and an update phase over shuffled minibatches for several epochs. The total loss is $-L^{\text{clip}} + c_v L^{V} - c_e H$. Track the approximate KL with $\E[(r - 1) - \log r]$.

**Checkpoints.**

- CartPole-v1: average return reaches 500 within about 100,000–300,000 steps for most seeds.
- LunarLander-v3: average return crosses 200 within roughly 0.5–2 million steps; returns around 250 are typical later in training.
- Healthy runs have approximate KL around 0.01–0.02 per update, clip fraction around 0.1–0.2, and explained variance rising toward 0.8–0.9.
- Ablations: removing clipping with 10 epochs often causes collapses (KL spikes, entropy drops); a single epoch learns more slowly; $\lambda = 0$ (one-step TD advantages) is clearly worse on LunarLander; advantage normalization matters less than the others in these environments. Spread across seeds is large, which is why 5 or more seeds are needed for any conclusion.

**Common pitfalls.**

- Treating time-limit truncation as termination, which biases the value function and can make CartPole plateau below 500.
- Recomputing old log-probabilities after the first update, which makes the ratio always 1.
- Sharing one network for actor and critic without balancing the loss terms, which lets the value loss dominate.
- Comparing ablations on a single seed.
--- notes ---
- Schulman et al. (2017), [Proximal Policy Optimization Algorithms](https://arxiv.org/abs/1707.06347).
- Schulman et al. (2015), [High-Dimensional Continuous Control Using Generalized Advantage Estimation](https://arxiv.org/abs/1506.02438).
- Huang et al. (2022), [The 37 Implementation Details of Proximal Policy Optimization](https://iclr-blog-track.github.io/2022/03/25/ppo-implementation-details/).
- Engstrom et al. (2020), [Implementation Matters in Deep Policy Gradients](https://arxiv.org/abs/2005.12729).
- [CleanRL](https://github.com/vwxyzjn/cleanrl) and the [Gymnasium LunarLander documentation](https://gymnasium.farama.org/environments/box2d/lunar_lander/).

=== PROBLEM ===
id: ph-gptq-quantization
type: project
difficulty: 8
category: from-scratch
title: Post-Training Quantization of an LLM: Int8 to GPTQ Int4
source: Original
url: https://arxiv.org/abs/2210.17323
tags: quantization, llm, inference, compression
time: 2–4 days
--- statement ---
**Goal.** Implement weight quantization for a small language model at 8, 4 and 3 bits: round-to-nearest with several granularities, then the GPTQ algorithm, and reproduce the paper's perplexity numbers for OPT-125M.

**Background.** Round-to-nearest (RTN) quantization maps each weight to the nearest point of a uniform grid. GPTQ (Frantar et al., 2022) quantizes the columns of each weight matrix one at a time and updates the remaining columns to compensate for the error, using the inverse Hessian $H = 2XX^\top$ of the layer's reconstruction loss on calibration inputs $X$. At 4 bits this keeps perplexity close to full precision where RTN does not. Compute: one consumer GPU with 6 GB or more, or a free Colab T4; quantizing OPT-125M takes minutes.

**Milestones.**

1. Load `facebook/opt-125m` and implement WikiText-2 test perplexity exactly as the GPTQ paper does: concatenate the test set with `"\n\n"`, tokenize, and evaluate non-overlapping 2,048-token segments.
2. Implement RTN quantize–dequantize (fake quantization) of all linear layers in the transformer blocks: symmetric and asymmetric, per-tensor, per-output-channel and per-group (group size 128). Report perplexity at 8, 4 and 3 bits for each.
3. Collect calibration inputs: 128 random 2,048-token segments from C4, run them through the model, and record the inputs to each linear layer with forward hooks, quantizing layers sequentially (each block sees the outputs of the already-quantized previous blocks).
4. Implement GPTQ for one layer: Cholesky of the damped inverse Hessian, column-by-column quantization with error feedback, and lazy batch updates in blocks of 128 columns. Test it on a random layer by comparing $\lVert WX - \hat{W}X\rVert$ against RTN.
5. Quantize the full model with GPTQ at 4 and 3 bits (per-channel, then with groups of 128) and report perplexity.
6. Pack 4-bit weights two per byte, write a dequantize-and-multiply function (PyTorch or Triton), and report model size in MB and the maximum error against fake quantization.

**Deliverable.** A table of WikiText-2 perplexities for every method, bit width and granularity, the packed-weight format, and a short analysis of which layers are most sensitive.

**Stretch goals.**

- Apply the same pipeline to a modern small model (for example `Qwen/Qwen2.5-0.5B`) and compare its sensitivity with OPT's.
- Implement activation-aware scaling (AWQ) or SmoothQuant for 8-bit activations and compare.
- Implement LLM.int8()-style outlier decomposition and show at what model size the outlier features appear in the OPT family.
--- hint ---
For a weight matrix $W$ (output by input) and inputs $X$ (input dimension by samples), the layer Hessian is $H = 2XX^\top$. Add damping of 1% of the mean diagonal, compute $H^{-1}$, then its upper Cholesky factor $U$; GPTQ processes column $i$ with error $e = (w_i - q(w_i))/U_{ii}$ and updates the remaining columns by $-e\,U_{i, i+1:}$.
--- hint ---
Quantization parameters (scale and zero point) for asymmetric per-channel quantization are computed from each row's minimum and maximum before GPTQ starts; with groups, recompute them at the start of each group of 128 columns, from the already-updated weights.
--- hint ---
Most bugs show up as a perplexity in the thousands. Test on one layer at a time: quantize only `layers.0.self_attn.q_proj` and check that perplexity barely moves, then grow the set.
--- solution ---
**Reference approach.** For each transformer block in order: run the calibration batch through it with hooks on every linear layer to accumulate $H$; run GPTQ on each linear layer; replace the weights with the dequantized result; and run the calibration batch through the quantized block to produce the inputs to the next block. The GPTQ inner loop over a block of 128 columns quantizes one column, computes its scaled error and applies a rank-1 update within the block, then applies the accumulated block update to all later columns at once.

**Checkpoints.** WikiText-2 perplexity for OPT-125M in the GPTQ paper (Table 3, per-channel, no grouping):

| method | 16-bit | 4-bit | 3-bit |
|---|---|---|---|
| full precision | 27.65 | | |
| RTN | | 37.28 | about 1,300 |
| GPTQ | | 31.12 | 53.85 |

- Your full-precision number should match 27.65 to two decimals if the evaluation protocol is identical. Your GPTQ numbers should be within a few percent of the table.
- 8-bit per-channel RTN is essentially lossless (within about 0.1 perplexity). Grouping with 128 columns improves 4-bit and especially 3-bit results substantially for both RTN and GPTQ.
- Quantizing OPT-125M takes well under a minute per bit width for the GPTQ step on a GPU; calibration forward passes dominate.
- Packed 4-bit weights for the transformer layers take about one quarter of their 16-bit size plus a small overhead for scales and zero points.

**Common pitfalls.**

- Computing perplexity with a different protocol (sliding windows, a different separator, or a 1,024-token context), which makes numbers incomparable with the paper.
- Quantizing every layer using calibration inputs from the full-precision model instead of the partially quantized one.
- Forgetting damping, so the Cholesky factorization fails on layers with dead input features.
- Quantizing the embedding and output layers, which the paper keeps in full precision.
--- notes ---
- Frantar, Ashkboos, Hoefler and Alistarh (2022), [GPTQ: Accurate Post-Training Quantization for Generative Pre-trained Transformers](https://arxiv.org/abs/2210.17323), and the [official code](https://github.com/IST-DASLab/gptq).
- Frantar and Alistarh (2022), [Optimal Brain Compression](https://arxiv.org/abs/2208.11580), the column-by-column method GPTQ speeds up.
- Dettmers et al. (2022), [LLM.int8(): 8-bit Matrix Multiplication for Transformers at Scale](https://arxiv.org/abs/2208.07339).
- Lin et al. (2023), [AWQ: Activation-aware Weight Quantization](https://arxiv.org/abs/2306.00978); Xiao et al. (2022), [SmoothQuant](https://arxiv.org/abs/2211.10438).

=== PROBLEM ===
id: ph-ddpm-mnist
type: project
difficulty: 8
category: model-families
title: Denoising Diffusion Models on MNIST and Fashion-MNIST
source: Original
url: https://arxiv.org/abs/2006.11239
tags: diffusion, generative models, u-net, sampling
time: 2–3 days
--- statement ---
**Goal.** Implement a denoising diffusion probabilistic model (DDPM) with a small U-Net, train it on MNIST and Fashion-MNIST, add class-conditional generation with classifier-free guidance and fast DDIM sampling, and evaluate sample quality quantitatively.

**Background.** A DDPM (Ho et al., 2020) gradually adds Gaussian noise to data over $T$ steps and trains a network $\epsilon_\theta(x_t, t)$ to predict the noise, with the simple loss $\E\lVert\epsilon - \epsilon_\theta(\sqrt{\bar\alpha_t}x_0 + \sqrt{1 - \bar\alpha_t}\,\epsilon, t)\rVert^2$. Sampling runs the learned reverse process from pure noise. DDIM (Song et al., 2020) gives a deterministic sampler that skips most steps. Compute: one consumer GPU or a free Colab T4; training takes about an hour per dataset.

**Milestones.**

1. Implement the forward process with a linear $\beta$ schedule from $10^{-4}$ to 0.02 over $T = 1{,}000$ steps, and check that $x_T$ is close to standard normal (mean, variance and a histogram).
2. Write a U-Net with sinusoidal time embeddings, residual blocks with group norm, two or three resolution levels (28, 14, 7) and self-attention at the lowest resolution, with 2–10 million parameters.
3. Train on MNIST (scaled to $[-1, 1]$) with the simple loss and an exponential moving average (EMA) of the weights. Generate 64 samples with the ancestral sampler and show a grid.
4. Add class conditioning with label dropout (10–20% of labels replaced by a null token) and classifier-free guidance; show grids for guidance weights 0, 1, 3 and 7.
5. Implement DDIM sampling with 10, 20, 50 and 100 steps and compare quality and time with the 1,000-step ancestral sampler.
6. Evaluate: train a small classifier on MNIST (over 99% accuracy) and compute (a) the fraction of conditional samples classified as the requested digit, and (b) a Fréchet distance between classifier-feature statistics of 10,000 samples and of the test set, calibrated against the distance between the training and test sets. Repeat on Fashion-MNIST.

**Deliverable.** Code, sample grids for both datasets, guidance and DDIM comparisons, and a table of the quantitative metrics by sampler and guidance weight.

**Stretch goals.**

- Switch to a cosine noise schedule or to $v$-prediction and compare.
- Train on CIFAR-10 at 32 × 32 for a few hours and compute FID with `pytorch-fid` on 10,000 samples (expect a high FID compared with published models trained for days).
--- hint ---
Precompute $\bar\alpha_t = \prod_{s \le t}(1 - \beta_s)$ once and sample $t$ uniformly for each image in a batch. The ancestral update is $x_{t-1} = \frac{1}{\sqrt{\alpha_t}}\big(x_t - \frac{\beta_t}{\sqrt{1 - \bar\alpha_t}}\epsilon_\theta(x_t, t)\big) + \sigma_t z$ with $\sigma_t^2 = \beta_t$, and no noise at the last step.
--- hint ---
For classifier-free guidance, evaluate the network twice per step (with the label and with the null token) and use $\tilde\epsilon = (1 + w)\epsilon_\theta(x_t, c) - w\,\epsilon_\theta(x_t, \varnothing)$. Batch the two evaluations together.
--- hint ---
Sample from the EMA weights (decay around 0.999), not the raw weights. Clip the predicted $x_0$ to $[-1, 1]$ in DDIM, or samples can drift out of range at few steps.
--- solution ---
**Reference approach.** Train with Adam (learning rate $2 \times 10^{-4}$), batch size 128, for 20–50 epochs, with a U-Net of channel widths such as (64, 128, 256). The time embedding goes through an MLP and is added inside every residual block. DDIM with $\eta = 0$: predict $\hat{x}_0 = (x_t - \sqrt{1 - \bar\alpha_t}\,\hat\epsilon)/\sqrt{\bar\alpha_t}$, then $x_{t'} = \sqrt{\bar\alpha_{t'}}\hat{x}_0 + \sqrt{1 - \bar\alpha_{t'}}\,\hat\epsilon$ for the next step $t'$ in a subsequence.

**Checkpoints.**

- The training loss (mean squared error per pixel) drops within the first epoch to a few hundredths and then improves slowly; it is not a good measure of sample quality.
- After 20 epochs, unconditional MNIST samples are nearly all recognizable digits, with occasional malformed strokes. Fashion-MNIST samples show clear garment classes with less detail.
- With guidance weight 1–3, over 95% of conditional MNIST samples are classified as the requested digit; larger weights push this higher but reduce diversity (samples become thick, stereotyped digits).
- DDIM with 50 steps gives samples close in quality to 1,000 ancestral steps at 20 times less compute; with 10 steps samples are noticeably worse.
- The classifier-feature Fréchet distance should be a small multiple of the train-versus-test distance for a good model, and it is a more reliable comparison between your own runs than Inception FID on MNIST.

**Common pitfalls.**

- Off-by-one errors in the noise schedule indices between training and sampling.
- Forgetting to scale data to $[-1, 1]$, so the final noise level is not matched to the data scale.
- Comparing Inception-based FID on MNIST with numbers from other papers; preprocessing choices change it a lot.
- Evaluating on samples from the raw weights instead of the EMA weights.
--- notes ---
- Ho, Jain and Abbeel (2020), [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239).
- Song, Meng and Ermon (2020), [Denoising Diffusion Implicit Models](https://arxiv.org/abs/2010.02502).
- Ho and Salimans (2022), [Classifier-Free Diffusion Guidance](https://arxiv.org/abs/2207.12598).
- Nichol and Dhariwal (2021), [Improved Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2102.09672), for the cosine schedule.
- Lilian Weng, [What are Diffusion Models?](https://lilianweng.github.io/posts/2021-07-11-diffusion-models/), a clear derivation of all the formulas.

=== PROBLEM ===
id: ph-hierarchical-radon
type: project
difficulty: 8
category: model-families
title: Hierarchical Bayes for Radon with Hand-Written Gibbs and HMC
source: Original
url: https://www.pymc.io/projects/examples/en/latest/generalized_linear_models/multilevel_modeling.html
tags: bayesian statistics, mcmc, gibbs sampling, hmc, multilevel models
time: 2–3 days
--- statement ---
**Goal.** Fit a multilevel model of household radon levels with a Gibbs sampler and a Hamiltonian Monte Carlo (HMC) sampler that you write yourself, diagnose convergence properly, and show how the parameterization changes sampler efficiency.

**Background.** Gelman and Hill's radon data contain log radon measurements for 919 Minnesota homes in 85 counties, with a floor indicator (basement or first floor) and a county-level uranium measurement. Some counties have one or two homes, others over a hundred. A hierarchical model shares information across counties by giving the county intercepts a common distribution: $y_i \sim N(\alpha_{j[i]} + \beta x_i, \sigma_y^2)$, $\alpha_j \sim N(\mu_\alpha + \gamma u_j, \sigma_\alpha^2)$. Compute: a laptop CPU.

**Milestones.**

1. Load the Minnesota subset (`srrs2.dat` and `cty.dat`, available in the [PyMC examples repository](https://github.com/pymc-devs/pymc-examples/tree/main/examples/data)). Compute log radon (with activity 0 replaced by 0.1) and log uranium per county. Fit complete pooling, no pooling and partial pooling (`statsmodels` `MixedLM`) as point-estimate baselines, and plot the county estimates against county sample size.
2. Write a Gibbs sampler for the varying-intercept model with floor: conjugate normal updates for the $\alpha_j$, $\beta$ and $\mu_\alpha$, and inverse-gamma updates for $\sigma_y^2$ and $\sigma_\alpha^2$ (or half-Cauchy priors via a parameter-expansion trick).
3. Implement diagnostics: split-$\hat{R}$ and bulk effective sample size (ESS) from four chains, trace plots, and autocorrelation plots. Report ESS per second for every parameter.
4. Write an HMC sampler (leapfrog integrator, Metropolis correction, step-size adaptation by dual averaging, diagonal mass matrix estimated during warm-up) on the log posterior with unconstrained $\log\sigma$ parameters. Use JAX or PyTorch for gradients, and test the gradient by finite differences.
5. Add county uranium as a group-level predictor. Run HMC with the centered parameterization and with the non-centered one ($\alpha_j = \mu_\alpha + \gamma u_j + \sigma_\alpha \eta_j$, $\eta_j \sim N(0, 1)$). Report divergences, ESS for $\sigma_\alpha$, and a scatter plot of $\log\sigma_\alpha$ against one $\eta_j$ or $\alpha_j$ showing the funnel.
6. Fit the same models in PyMC or Stan and check that your posterior means and 90% intervals agree within Monte Carlo error.

**Deliverable.** The samplers, a diagnostics table (estimates, $\hat{R}$, ESS, ESS per second) for each sampler and parameterization, the shrinkage plot, and a comparison with PyMC or Stan.

**Stretch goals.**

- Add a varying slope for floor by county with an LKJ prior on the correlation, and sample it with your HMC.
- Implement the No-U-Turn Sampler (NUTS) and compare its ESS per gradient evaluation with your tuned HMC.
--- hint ---
In the Gibbs step for $\alpha_j$, the conditional is normal with precision $n_j/\sigma_y^2 + 1/\sigma_\alpha^2$ and mean equal to the precision-weighted average of the county's residual mean $\bar{r}_j = \text{mean}(y_i - \beta x_i)$ and the group mean $\mu_\alpha$. Counties with few homes get pulled strongly toward $\mu_\alpha$.
--- hint ---
Compute split-$\hat{R}$ by splitting each chain in half and comparing between-chain and within-chain variances; Vehtari et al. (2021) recommend rank-normalizing first and requiring $\hat{R} < 1.01$.
--- hint ---
The funnel appears when $\sigma_\alpha$ is small relative to how much the data inform each $\alpha_j$. With uranium in the model, $\sigma_\alpha$ shrinks a lot, which is when the centered parameterization struggles.
--- solution ---
**Reference approach.** For Gibbs, cycle through the conditionals: all $\alpha_j$ (independent given the rest), then $\beta$ by regression of $y_i - \alpha_{j[i]}$ on $x_i$, then $\mu_\alpha$ and $\gamma$, then the variances. For HMC, parameterize by $(\alpha \text{ or } \eta, \beta, \mu_\alpha, \gamma, \log\sigma_y, \log\sigma_\alpha)$, include the log-Jacobian of the log transform, adapt the step size toward an acceptance rate of about 0.8 during warm-up, and fix it afterwards.

**Checkpoints.**

- Partial pooling with floor only (REML): floor coefficient about −0.69, $\sigma_y \approx 0.76$, $\sigma_\alpha \approx 0.33$. Complete pooling gives a floor coefficient of about −0.61. Adding log uranium: its coefficient is about 0.72, floor about −0.67, and $\sigma_\alpha$ drops to about 0.16, because uranium explains most of the between-county variation. Bayesian posterior means with weak priors are close to these values, with $\sigma_\alpha$ slightly larger.
- The Gibbs sampler mixes well for this model ($\hat{R} \approx 1.00$, hundreds of effective samples per second); its weakness is correlation between $\mu_\alpha$ and the $\alpha_j$.
- Centered HMC with uranium shows divergences and a low ESS for $\sigma_\alpha$; the non-centered version has essentially no divergences and several times higher ESS for $\sigma_\alpha$.
- Posterior means from your samplers agree with PyMC or Stan to within about two Monte Carlo standard errors.

**Common pitfalls.**

- Forgetting the Jacobian term when sampling $\log\sigma$, which changes the prior.
- Adapting the step size during sampling instead of only during warm-up, which breaks detailed balance.
- Running a single chain, which makes $\hat{R}$ impossible and hides multimodality or stuck chains.
- Using the county code inconsistently between the two data files (match on state and county FIPS codes).
--- notes ---
- Gelman and Hill (2007), *Data Analysis Using Regression and Multilevel/Hierarchical Models*, Chapters 12–13 and 18–19; data at [the book's site](http://www.stat.columbia.edu/~gelman/arm/).
- PyMC case study, [A Primer on Bayesian Methods for Multilevel Modeling](https://www.pymc.io/projects/examples/en/latest/generalized_linear_models/multilevel_modeling.html).
- Neal (2011), [MCMC using Hamiltonian dynamics](https://arxiv.org/abs/1206.1901); Betancourt (2017), [A Conceptual Introduction to Hamiltonian Monte Carlo](https://arxiv.org/abs/1701.02434).
- Betancourt and Girolami (2013), [Hamiltonian Monte Carlo for Hierarchical Models](https://arxiv.org/abs/1312.0906), on funnels and non-centered parameterizations.
- Vehtari et al. (2021), [Rank-normalization, folding, and localization: An improved R-hat](https://arxiv.org/abs/1903.08008).

=== PROBLEM ===
id: ph-normalizing-flows
type: project
difficulty: 8
category: model-families
title: Normalizing Flows from 2-D Densities to MNIST
source: Original
url: https://arxiv.org/abs/1605.08803
tags: normalizing flows, generative models, density estimation, realnvp
time: 2–4 days
--- statement ---
**Goal.** Implement coupling-layer normalizing flows (RealNVP) and a masked autoregressive flow (MAF), fit 2-D densities exactly, then train a multi-scale flow on MNIST and report a correctly computed bits-per-dimension figure.

**Background.** A normalizing flow maps data $x$ to a base variable $z = f(x)$ through an invertible function with a tractable Jacobian, so $\log p(x) = \log p_Z(f(x)) + \log\abs{\det \partial f/\partial x}$. Affine coupling layers (Dinh et al., 2017) transform half of the variables with a scale and shift computed from the other half, which makes both the inverse and the determinant cheap. Compute: a laptop for the 2-D part; one consumer GPU or a free Colab GPU for MNIST.

**Milestones.**

1. Implement an affine coupling layer with checkerboard and channel masks, a learnable permutation or fixed reversal between layers, and ActNorm. Unit-test that `inverse(forward(x)) == x` and that the log-determinant matches `torch.autograd.functional.jacobian` on small inputs.
2. Fit 2-D densities (two moons, a ring of 8 Gaussians, a checkerboard). Plot the learned density on a grid and samples, and check that the density integrates to about 1 numerically.
3. Implement MAF with a MADE network, and compare the two flows on the 2-D data and on the UCI POWER or a tabular dataset of your choice: test log-likelihood and the speed of density evaluation versus sampling.
4. For MNIST, implement uniform dequantization and the logit transform, and write the bits-per-dimension computation including every Jacobian term so that it measures the likelihood of the discrete 8-bit images.
5. Train a multi-scale RealNVP or Glow-style model (squeeze, coupling blocks with small ResNets, factor out half the channels at each scale) on MNIST. Report test bits per dimension and show samples at temperatures 1.0 and 0.7.
6. Measure what dequantization does: compare uniform dequantization with a learned (variational) dequantizer, or at least explain the gap theoretically.

**Deliverable.** The flow library with tests, the 2-D density plots, the MNIST bits-per-dimension result with the derivation of every term, and samples.

**Stretch goals.**

- Train on CIFAR-10 for a few hours and report bits per dimension (published values are around 3.35–3.5 for RealNVP and Glow after much longer training).
- Implement a continuous normalizing flow with the Hutchinson trace estimator (FFJORD-style) on the 2-D data.
--- hint ---
With pixels $k \in \{0, \dots, 255\}$, dequantize as $x = (k + u)/256$ with $u \sim U(0, 1)$. Then $\log P(k) \ge \E_u[\log p(x)] - D\log 256$, and bits per dimension is $-(\log p(x) - D\log 256)/(D\ln 2)$, where $\log p(x)$ must include the log-Jacobian of any preprocessing such as the logit transform.
--- hint ---
Parameterize the coupling scale as $s = \tanh(\cdot)$ times a learned factor, or use $\exp$ of a bounded value, and initialize the last layer of each coupling network to zero so every layer starts as the identity.
--- hint ---
For the logit transform, first squeeze into $(\alpha, 1 - \alpha)$ with $\alpha = 0.05$, i.e. $y = \operatorname{logit}(\alpha + (1 - 2\alpha)x)$, so values stay finite. Its log-Jacobian per dimension is $\log(1 - 2\alpha) - \log s - \log(1 - s)$ with $s = \alpha + (1 - 2\alpha)x$.
--- solution ---
**Reference approach.** For MNIST, pad or work at 28 × 28 with two scales: squeeze to 14 × 14 × 4, run 4–8 coupling blocks, factor out half, squeeze to 7 × 7 × 8, run 4–8 more blocks. Each coupling network is a small ResNet with 64–128 channels. Train with Adam at $10^{-3}$ with warmup, batch size 64–128, for tens of epochs, and evaluate test bits per dimension averaged over several dequantization draws.

**Checkpoints.**

- On 2-D data, RealNVP with 8 coupling layers fits two moons and the 8-Gaussian ring well; the checkerboard is harder and shows smeared edges unless the flow is deep. MAF fits these slightly better per parameter but samples are slower (one network pass per dimension).
- MNIST: the FFJORD paper's table lists 1.06 bits per dimension for RealNVP, 1.05 for Glow and 0.99 for FFJORD. A from-scratch multi-scale coupling flow with a few million parameters trained for a few GPU-hours typically lands roughly in the 1.1–1.4 range; numbers below 1.0 for such a model almost always mean a missing Jacobian term.
- Samples at temperature 1.0 look like noisy digits; at 0.7 they are cleaner and more digit-like but less diverse.
- Uniform dequantization gives a lower bound; variational dequantization (Flow++) tightens it by a few hundredths of a bit per dimension.

**Common pitfalls.**

- Reporting the continuous log-density of the preprocessed data instead of discrete bits per dimension.
- Evaluating test likelihood with the model in training mode, so ActNorm or batch-norm statistics change.
- Unbounded coupling scales, which cause `inf` losses early in training.
--- notes ---
- Dinh, Sohl-Dickstein and Bengio (2017), [Density Estimation Using Real NVP](https://arxiv.org/abs/1605.08803).
- Kingma and Dhariwal (2018), [Glow: Generative Flow with Invertible 1x1 Convolutions](https://arxiv.org/abs/1807.03039).
- Papamakarios, Pavlakou and Murray (2017), [Masked Autoregressive Flow for Density Estimation](https://arxiv.org/abs/1705.07057).
- Papamakarios et al. (2021), [Normalizing Flows for Probabilistic Modeling and Inference](https://arxiv.org/abs/1912.02762), a thorough review.
- Grathwohl et al. (2018), [FFJORD](https://arxiv.org/abs/1810.01367); Ho et al. (2019), [Flow++](https://arxiv.org/abs/1902.00275), for variational dequantization.

=== PROBLEM ===
id: ph-chess-engine
type: project
difficulty: 8
category: engineering
title: A Bitboard Chess Engine with Alpha-Beta Search
source: Original
url: https://www.chessprogramming.org/Perft_Results
tags: chess, game search, alpha-beta, bitboards, engines
time: 3–4 days
--- statement ---
**Goal.** Write a chess engine from scratch: a bitboard move generator verified by perft, an alpha-beta search with the standard enhancements, an evaluation function, and a UCI interface, then measure its playing strength in rated matches.

**Background.** Engines search the game tree with alpha-beta pruning, whose efficiency depends almost entirely on move ordering. Iterative deepening, a transposition table, quiescence search (searching captures at the leaves to avoid the horizon effect), null-move pruning and late-move reductions each add significant strength. Perft (counting leaf nodes of the full move tree to a fixed depth) is the standard way to prove a move generator correct. Compute: a laptop; use a compiled language (C, C++, Rust, Go or Java).

**Milestones.**

1. Represent the board with 64-bit bitboards, and generate pseudo-legal and legal moves, including castling, en passant and promotion, with magic bitboards or another fast sliding-piece method. Implement make and unmake (or copy-make) and Zobrist hashing.
2. Pass perft for the starting position (depth 5: 4,865,609 nodes; depth 6: 119,060,324) and for the "Kiwipete" position `r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq -` (depth 4: 4,085,603; depth 5: 193,690,690), plus the other positions on the Chessprogramming wiki's perft page. Report nodes per second.
3. Implement iterative-deepening negamax alpha-beta with a transposition table, quiescence search, MVV-LVA capture ordering, killer moves and the history heuristic, and time management.
4. Write an evaluation with material and piece-square tables tapered between middlegame and endgame (for example the PeSTO tables), and a UCI protocol loop.
5. Add null-move pruning, late-move reductions and principal variation search. For each, measure the change in strength with a few hundred fast games against the previous version using [cutechess-cli](https://github.com/cutechess/cutechess) or [fastchess](https://github.com/Disservin/fastchess), and report the Elo difference with error bars.
6. Estimate absolute strength: play matches against Stockfish with `UCI_LimitStrength` at several `UCI_Elo` settings, or against engines with known CCRL ratings, and report an estimate with a confidence interval.

**Deliverable.** The engine, the perft table, an Elo table showing the gain from each search feature, and the absolute-strength estimate.

**Stretch goals.**

- Replace the evaluation with a small NNUE-style network trained on positions labeled by your own search or by a public dataset, and measure the gain.
- Connect the engine to Lichess as a bot through the [lichess-bot](https://github.com/lichess-bot-devs/lichess-bot) bridge.
--- hint ---
Write a `divide` command that prints the perft count after each root move. When your total disagrees with the reference, compare the per-move counts with Stockfish's `go perft N` output, descend into the wrong move, and repeat until you find the position with the bug.
--- hint ---
Store in the transposition table the depth, the score with a flag (exact, lower bound, upper bound) and the best move. Try the table's best move first at every node; that alone does much of the work of move ordering. Adjust mate scores by ply when storing and retrieving.
--- hint ---
Use sequential probability ratio tests (SPRT), as fastchess and cutechess support, to decide whether a change helps; at short time controls (for example 10 seconds plus 0.1 seconds per move), a few hundred to a few thousand games are needed to detect gains of 10–20 Elo.
--- solution ---
**Reference approach.** A typical first engine: legal move generation with pins and check masks, copy-make board state, negamax with alpha-beta, principal variation search, a transposition table of 16–256 MB, quiescence with stand-pat, MVV-LVA plus killers plus history ordering, null move with reduction 2–3, late-move reductions from a logarithmic table, and PeSTO evaluation. A good reference to read after writing your own is the open-source engine [Stockfish](https://github.com/official-stockfish/Stockfish) (search) or smaller engines on the Chessprogramming wiki.

**Checkpoints.**

- Perft matches every reference count. A straightforward single-threaded bitboard generator in C++ or Rust runs perft at roughly 10–100 million nodes per second, and several times faster with bulk counting at the last ply.
- The plain alpha-beta engine with material and piece-square tables reaches depth 6–8 in a second in the middlegame; with ordering, the transposition table and pruning it reaches depth 10–14.
- Each of null-move pruning, late-move reductions and quiescence search is worth tens to more than a hundred Elo in self-play at fast time controls; the transposition table and move ordering are worth more.
- A carefully built engine of this kind usually plays somewhere around 1,800–2,400 on the CCRL scale, far above most human club players.

**Common pitfalls.**

- Bugs in en passant (including discovered checks along the rank), castling through attacked squares, and promotion captures, which perft finds.
- Storing mate scores in the transposition table without adjusting for ply, which makes the engine miss or delay mates.
- Testing changes with too few games and keeping changes that only looked good by chance.
- Null-move pruning in zugzwang-prone endgames (king and pawns), which loses simple won positions; disable it when the side to move has only pawns.
--- notes ---
- [Chessprogramming wiki](https://www.chessprogramming.org/Main_Page): [Perft Results](https://www.chessprogramming.org/Perft_Results), [Magic Bitboards](https://www.chessprogramming.org/Magic_Bitboards), [PeSTO's evaluation](https://www.chessprogramming.org/PeSTO%27s_Evaluation_Function).
- Knuth and Moore (1975), "An Analysis of Alpha-Beta Pruning", *Artificial Intelligence* 6(4).
- [CCRL rating lists](https://computerchess.org.uk/ccrl/4040/) for engine strength.
- [Stockfish](https://github.com/official-stockfish/Stockfish), for the UCI options `UCI_LimitStrength` and `UCI_Elo` and as a reference.

=== PROBLEM ===
id: ph-crawler-search-engine
type: project
difficulty: 8
category: engineering
title: Polite Crawler, SimHash Deduplication and BM25 Search
source: Original
url: https://www.rfc-editor.org/rfc/rfc9309.html
tags: web crawling, search engines, bm25, simhash, information retrieval
time: 3–4 days
--- statement ---
**Goal.** Build a small web search engine end to end: a polite, robust crawler, near-duplicate detection with SimHash, an inverted index with BM25 ranking and PageRank, and a measured evaluation of ranking quality.

**Background.** A crawler fetches pages from a frontier of URLs while obeying each site's `robots.txt` (RFC 9309), limiting its request rate per host and normalizing URLs. Large fractions of the web are exact or near duplicates; SimHash (Charikar, 2002) maps each document to a 64-bit fingerprint such that similar documents differ in few bits, and Google used it with a Hamming threshold of 3 (Manku et al., 2007). BM25 is the standard lexical ranking function. Compute: a laptop and a normal internet connection.

**Milestones.**

1. Write a crawler with an asynchronous fetcher (for example `asyncio` and `aiohttp`), a frontier with per-host queues, a rate limit of at most one request per second per host, `robots.txt` parsing and caching, a descriptive user agent, URL normalization, and limits on depth, page size and content types. Crawl at least 50,000 pages from a seed set of documentation, university or open-knowledge sites (or, for a large offline corpus, process a Common Crawl WARC file).
2. Extract main text and links from HTML, store raw pages and extracted text, and make the crawl resumable after a crash.
3. Implement exact deduplication (hash of normalized text) and SimHash near-duplicate detection on word 3-gram shingles, with the permuted-table method for finding fingerprints within Hamming distance 3. Measure precision on 200 random detected pairs judged by hand.
4. Build an inverted index with document lengths and term frequencies (stored on disk with variable-byte compressed postings), and implement BM25 ($k_1 = 0.9$, $b = 0.4$ or similar) with top-$k$ retrieval using a heap.
5. Compute PageRank on the crawled link graph by power iteration (damping 0.85, handling dangling nodes) and combine it with BM25 in the final ranking.
6. Evaluate: first validate your BM25 on the BEIR SciFact and NFCorpus datasets against published nDCG@10. Then write 30 queries for your own crawl, judge the top 10 results of BM25 and of BM25 with PageRank, and report nDCG@10 for both.

**Deliverable.** The crawler, indexer and a simple search interface (command line or web), crawl statistics (pages, hosts, duplicate rates, errors), the dedup precision estimate and the evaluation tables.

**Stretch goals.**

- Add phrase queries with a positional index, and query-time spelling correction.
- Implement WAND or block-max WAND for faster top-$k$ retrieval and measure query latency.
- Re-rank the BM25 top 100 with a small cross-encoder and measure the nDCG gain on SciFact.
--- hint ---
Use `urllib.robotparser` or a stricter parser, but remember RFC 9309's rules: the most specific matching rule wins, and `Allow` beats `Disallow` on ties. Respect `Crawl-delay` when present even though the RFC does not define it, and back off on HTTP 429 and 503 responses.
--- hint ---
For SimHash, hash each shingle to 64 bits, add +1 or −1 per bit position (weighted by term frequency), and take the sign of each sum. To find all pairs within distance 3, split the 64 bits into blocks and build tables keyed by permutations of the blocks, so any near pair must agree exactly on the leading bits of at least one table.
--- hint ---
On BEIR, use the same preprocessing as the reference (lowercasing, a standard tokenizer, English stopwords, Porter or Krovetz stemming) and index title plus text. Differences of 0.01–0.02 nDCG@10 are usually due to tokenization.
--- solution ---
**Reference approach.** Crawler: a priority frontier keyed by host with next-allowed-fetch times, worker tasks that take the earliest-available host, and a persistent store (SQLite) of URL states. Dedup runs at index time. The indexer tokenizes and stems, writes per-term posting lists sorted by document id, and stores document lengths. Query: compute BM25 scores over the posting lists of the query terms with an accumulator dictionary or document-at-a-time traversal, and combine with $\log$ PageRank using a weight tuned on a few queries.

**Checkpoints.**

- On BEIR, BM25 reaches nDCG@10 of about 0.665 on SciFact and 0.325 on NFCorpus (the Elasticsearch BM25 baseline in the BEIR paper); a careful implementation should be within about 0.02.
- Crawls of documentation and university sites usually contain a noticeable fraction of exact duplicates (printer versions, session parameters, mirrored pages, often several percent or more) and further near duplicates at Hamming distance 3 or less. Precision of SimHash pairs at distance 3 should be high (most judged pairs are true near duplicates); at larger distances it falls quickly.
- PageRank on a small crawl concentrates on home pages, navigation pages and widely linked references; combining it with BM25 usually helps navigational queries and slightly hurts informational ones.
- A single process at one request per second per host across a few hundred hosts can fetch 50,000 pages in a few hours.

**Common pitfalls.**

- Crawler traps: calendars, faceted search and session ids in URLs generate unbounded URL spaces; cap pages per host and strip known tracking parameters.
- Ignoring character encodings and non-HTML content types.
- Using raw term counts without length normalization, which favors long pages.
- Evaluating only on a few hand-picked queries.
--- notes ---
- [RFC 9309: Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html).
- Charikar (2002), "Similarity Estimation Techniques from Rounding Algorithms", *STOC*; Manku, Jain and Das Sarma (2007), [Detecting Near-Duplicates for Web Crawling](https://research.google/pubs/detecting-near-duplicates-for-web-crawling/), *WWW*.
- Robertson and Zaragoza (2009), "The Probabilistic Relevance Framework: BM25 and Beyond", *Foundations and Trends in Information Retrieval* 3(4).
- Manning, Raghavan and Schütze, [*Introduction to Information Retrieval*](https://nlp.stanford.edu/IR-book/), free online, Chapters 1–6, 19–21.
- Thakur et al. (2021), [BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models](https://arxiv.org/abs/2104.08663), and [Pyserini](https://github.com/castorini/pyserini) for reference BM25 runs.
- [Common Crawl](https://commoncrawl.org/) for offline web data.

=== PROBLEM ===
id: ph-induction-heads
type: project
difficulty: 8
category: discovery
title: Watch Induction Heads Form in a Small Transformer
source: Original
url: https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads/index.html
tags: interpretability, transformers, in-context learning, attention
time: 2–3 days
--- statement ---
**Goal.** Train small attention-only transformers on natural text, catch the phase change in which induction heads form, and show with measurements and ablations that these heads cause the jump in in-context learning.

**Background.** An induction head is an attention head that, at token $B$ following an earlier occurrence of $A\,B$, attends to the token after the earlier $B$ and copies it: it completes $[A][B] \dots [A] \to [B]$. Olsson et al. (2022) found that induction heads form abruptly early in training, that the loss curve shows a small bump at the same time, and that a measure of in-context learning jumps simultaneously. Induction heads need two layers: a previous-token head in layer 0 composes with the induction head in layer 1 (K-composition). Compute: one consumer GPU or a free Colab GPU, a few hours per run.

**Milestones.**

1. Train one-layer and two-layer attention-only transformers (width 256–512, 8 heads, context 512–1,024) on a text corpus such as a FineWeb or OpenWebText sample, saving 100 or more checkpoints spaced logarithmically or every few dozen steps.
2. Measure the in-context learning score at every checkpoint: loss on the 500th token of a context minus loss on the 50th token, averaged over many sequences.
3. Build the repeated-random-tokens test: a random token sequence of length 50–200 repeated twice. For each head, compute the induction score (attention from each token in the second copy to the token after its earlier occurrence) and the prefix-matching and copying scores. Plot them across checkpoints.
4. Identify the previous-token head(s) in layer 0 and the induction head(s) in layer 1 in the final model, and plot their attention patterns on a repeated sequence.
5. Ablate the induction heads (zero or mean ablation) and show the effect on loss for the second copy of repeated sequences and on the in-context learning score; compare with ablating random heads.
6. Compute the K-composition score between each layer-0 head and each layer-1 head from the weight matrices ($\lVert W_{QK}^{h_1\,\top} W_{OV}^{h_0}\rVert_F$ normalized), and show that the induction head composes with the previous-token head.

**Deliverable.** A report with the loss curve, in-context learning score and induction scores on the same time axis, attention-pattern figures, the ablation results and the composition scores, plus the one-layer model as a control.

**Stretch goals.**

- Repeat with a two-layer model that has MLPs and with a three-layer model, and check whether the phase change happens at the same point.
- Find induction heads in GPT-2 small with the same scores and reproduce one of Olsson et al.'s figures on a real model.
--- hint ---
TransformerLens's `HookedTransformer` can be configured with `attn_only=True` and lets you read attention patterns and ablate heads with hooks, which saves a lot of work; writing the model yourself is also fine if you expose the attention patterns.
--- hint ---
The phase change is short, so save checkpoints densely early in training. Use a learning-rate warmup that is short compared with the expected phase change, so the two are not confused.
--- hint ---
For the induction score on repeated random tokens of length $n$, the induction position for query position $i$ in the second copy ($i \ge n$) is $i - n + 1$. Average the attention weight on that position over $i$ and over many random sequences.
--- solution ---
**Reference approach.** Use a standard pre-layer-norm transformer without MLPs, learned or sinusoidal positions, and a GPT-2 tokenizer. Train with AdamW, batch of roughly 100,000–500,000 tokens per step, for a few thousand steps. Evaluate all scores on fixed held-out data at every checkpoint, and plot against tokens seen.

**Checkpoints.**

- The two-layer model shows a phase change: within a short window, the induction scores of one or more layer-1 heads jump from near 0 to large values (attention of 0.5 or more on the induction position), the in-context learning score drops, and the training loss shows a visible bump or a change of slope. Olsson et al.'s small models showed it at about 1–3 billion tokens, with batches of about a million tokens; smaller-scale reproductions typically see it within the first few thousand steps.
- After the phase change, the in-context learning score is around −0.4 nats in Olsson et al.'s models (the 500th token is about 0.4 nats easier than the 50th) and stays roughly constant for the rest of training. The one-layer model never develops induction heads and has a much weaker in-context learning score.
- Ablating the induction heads raises loss on the second copy of a repeated sequence almost to the level of the first copy, while ablating other heads changes little.
- The layer-1 induction head's K-composition score is largest with the layer-0 previous-token head.

**Common pitfalls.**

- Checkpoints too sparse to resolve the phase change.
- Measuring the in-context learning score on sequences shorter than 500 tokens or with padding.
- Confusing a previous-token head (attends to position $i - 1$) with an induction head (attends to position $i - n + 1$ on repeated text).
--- notes ---
- Olsson et al. (2022), [In-context Learning and Induction Heads](https://transformer-circuits.pub/2022/in-context-learning-and-induction-heads/index.html) ([arXiv:2209.11895](https://arxiv.org/abs/2209.11895)).
- Elhage et al. (2021), [A Mathematical Framework for Transformer Circuits](https://transformer-circuits.pub/2021/framework/index.html), for QK and OV circuits and composition.
- [TransformerLens](https://github.com/TransformerLensOrg/TransformerLens) and its tutorials.
- Singh et al. (2024), [What needs to go right for an induction head?](https://arxiv.org/abs/2404.07129), a detailed study of the formation dynamics.

=== PROBLEM ===
id: ph-scaling-law-sweep
type: project
difficulty: 8
category: discovery
title: Measure a Language-Model Scaling Law and Predict a Bigger Run
source: Original
url: https://arxiv.org/abs/2203.15556
tags: scaling laws, language models, power laws, experimental design
time: 3–4 days
--- statement ---
**Goal.** Train a family of small language models across model sizes and token budgets, fit power-law scaling laws to the results, find the compute-optimal model size for a given budget, and test the fit by predicting the loss of a larger model before training it.

**Background.** Kaplan et al. (2020) found that language-model loss falls as a power law in parameters, data and compute. Hoffmann et al. (2022, "Chinchilla") fitted $L(N, D) = E + A/N^\alpha + B/D^\beta$ and concluded that parameters and tokens should grow in equal proportion with compute, about 20 tokens per parameter. A later replication (Besiroglu et al., 2024) found problems with one of the three Chinchilla fits, which shows how delicate these fits are. Compute: one consumer GPU for 1–2 days of total training time; a free Colab or Kaggle GPU works with smaller budgets.

**Milestones.**

1. Fix a dataset (TinyStories or a FineWeb-Edu sample with a GPT-2 tokenizer), a tokenizer, a held-out validation set and an architecture family. Choose 6–8 model sizes from about 0.5M to 50M non-embedding parameters with a consistent shape rule (for example depth and width scaled together).
2. Tune the learning rate on the two smallest models and decide how it scales with width (or use a parameterization designed to transfer it, such as muP). Document the choice.
3. IsoFLOP sweeps: for 3–4 compute budgets spaced by factors of about 3–4, train every model size whose run fits the budget ($C \approx 6ND$), each with a cosine schedule ending at the budget. Record final validation loss.
4. For each budget, fit a parabola to loss versus $\log N$ and find the optimal $N^*(C)$ and $D^*(C)$. Fit $N^* \propto C^a$ and $D^* \propto C^b$.
5. Fit the parametric form $E + A/N^\alpha + B/D^\beta$ to all runs with a Huber loss on $\log L$ and many initializations, and bootstrap over runs for confidence intervals on $\alpha$, $\beta$, $a$, $b$.
6. Before training it, predict the loss of a compute-optimal model at a budget about 4 times larger than your largest. Train it and compare the prediction with the result.

**Deliverable.** A report with the IsoFLOP plot, the fitted exponents with bootstrap intervals, the tokens-per-parameter ratio you find, and the prediction-versus-reality check, plus a discussion of how your exponents compare with the published ones and why they may differ.

**Stretch goals.**

- Repeat with a constant learning rate and checkpoints instead of separate cosine runs, and show how this biases the fitted exponents (one of the reasons Kaplan and Chinchilla disagree).
- Count embedding parameters or not, and show how this choice changes the fitted $a$ at small scale.
--- hint ---
Small models are very sensitive to the learning rate and its schedule. A cosine schedule that does not end at the run's token budget makes runs look worse than they are; always set the schedule length to the planned number of tokens.
--- hint ---
Use enough validation tokens (a few million) that the standard error of the loss is well below the differences you are fitting, and use the same validation tokens for every run.
--- hint ---
Fit in log space: minimize $\sum_i \mathrm{Huber}_\delta(\log \hat{L}(N_i, D_i) - \log L_i)$ with $\delta = 10^{-3}$, parameterizing $A = e^a$, $B = e^b$, $E = e^e$, from a grid of starting points, as Hoffmann et al. describe.
--- solution ---
**Reference approach.** Write one training script that takes $N$ (via depth and width) and a token budget $D$ and does everything else identically: same data order, same batch size in tokens (or a batch size scaled by a fixed rule), same warmup fraction and cosine-to-10% schedule. Launch the sweep as a queue of runs sorted by cost. Fit the parabolas and the parametric form with SciPy.

**Checkpoints.**

- IsoFLOP curves are clear U shapes in $\log N$ with distinct minima that move to larger $N$ as the budget grows.
- Published values: Kaplan et al. report $\alpha_N \approx 0.076$ for $L(N)$ at convergence; Chinchilla reports $a \approx 0.50$, $b \approx 0.50$ from IsoFLOPs ($a = 0.46$, $b = 0.54$ from their parametric fit) and $E = 1.69$, $A = 406.4$, $B = 410.7$, $\alpha = 0.34$, $\beta = 0.28$; Besiroglu et al.'s refit gives $E \approx 1.82$, $\alpha \approx 0.35$, $\beta \approx 0.37$. At small scale on a different dataset your constants will differ, but $a$ and $b$ should both come out near 0.5 if the sweep is done carefully, and bootstrap intervals will be wide (for example $\pm 0.05$ to $\pm 0.1$).
- The tokens-per-parameter ratio at the optimum is typically of order 10–50 at this scale, depending on whether embedding parameters are counted.
- A good fit predicts the 4× larger run's loss to within a few hundredths of a nat; errors much larger usually come from a learning rate that was not adjusted for the larger model.

**Common pitfalls.**

- Using different learning rates or schedules across runs, so the sweep measures tuning rather than scale.
- Fitting with a handful of points per budget, so the location of the minimum is not determined.
- Ignoring the irreducible loss $E$ and fitting a pure power law, which bends the fit at small scale.
- Reading exponents to three decimals from a dozen runs; report intervals.
--- notes ---
- Kaplan et al. (2020), [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361).
- Hoffmann et al. (2022), [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556).
- Besiroglu et al. (2024), [Chinchilla Scaling: A Replication Attempt](https://arxiv.org/abs/2404.10102).
- Porian et al. (2024), [Resolving Discrepancies in Compute-Optimal Scaling of Language Models](https://arxiv.org/abs/2406.19146), on why Kaplan and Chinchilla disagree.
- Yang et al. (2022), [Tensor Programs V: Tuning Large Neural Networks via Zero-Shot Hyperparameter Transfer](https://arxiv.org/abs/2203.03466) (muP).

=== PROBLEM ===
id: ph-m5-forecasting
type: project
difficulty: 8
category: data-science
title: M5 Retail Forecasting with Honest Backtesting
source: Original
url: https://www.kaggle.com/competitions/m5-forecasting-accuracy
tags: forecasting, time series, lightgbm, kaggle, hierarchical
time: 3–4 days
--- statement ---
**Goal.** Build a forecasting system for the M5 competition (Walmart unit sales of 30,490 products in 10 stores, 28 days ahead), evaluate it with the official WRMSSE metric using rolling-origin backtests, and beat the statistical benchmarks by a margin comparable to the top of the leaderboard.

**Background.** The M5 accuracy competition (2020) asked for 28-day point forecasts of daily unit sales, scored by the weighted root mean squared scaled error (WRMSSE) across 12 aggregation levels, from total sales down to product–store series. Most series are intermittent (many zero days). The winning solutions were ensembles of LightGBM models trained across all series with lag, rolling-window, price and calendar features. Compute: a machine with 16 GB of RAM or more (a Kaggle notebook works); no GPU needed.

**Milestones.**

1. Download the data (`sales_train_evaluation.csv`, `calendar.csv`, `sell_prices.csv`). Implement WRMSSE exactly as specified in the competitor guide (scale by the in-sample one-step naive error from each series' first sale, weights by dollar sales over the last 28 days, all 12 levels), and test it by reproducing the score of the seasonal naive benchmark.
2. Set up rolling-origin backtesting: at least three 28-day validation windows before the final evaluation window, each trained only on data before the window.
3. Implement benchmarks: naive, seasonal naive (7-day), exponential smoothing per series aggregated bottom-up, and a Croston-type method for intermittent series.
4. Build a global LightGBM model on the long table (one row per product, store and day) with lags of at least 28 days, rolling means and standard deviations, price features (relative price, price changes), calendar and event features, and categorical identifiers, with a Tweedie or Poisson objective.
5. Produce the 28-day forecast either directly (lags of 28 or more only) or recursively (shorter lags, predicting one day at a time), and compare the two in the backtest.
6. Ensemble several models (different objectives, feature sets or per-store models) and score the final submission on the evaluation window.

**Deliverable.** The pipeline, a backtest table (WRMSSE per window and per level for every method), the final evaluation score, and a short analysis of where the error comes from.

**Stretch goals.**

- Produce probabilistic forecasts (quantiles) and score them with the M5 Uncertainty metric (weighted scaled pinball loss).
- Reconcile forecasts across the hierarchy with MinT and measure the effect at each level.
--- hint ---
Reduce memory early: convert ids to categorical types, use `float32` and `int16`, and drop the long stretch of zeros before each product's first sale. The long table has about 60 million rows before this filtering.
--- hint ---
Rolling features must be computed from data available at forecast time. For a direct model with horizon $h$, every lag and rolling window must end at least $h$ days before the target day; the most common bug in M5 pipelines is a rolling mean that includes the last few days before the target.
--- hint ---
WRMSSE is dominated by the higher aggregation levels and by high-revenue items. Check your model's score per level: a model can look good at the item–store level and still be poor at the total, usually because of a bias (forecasting too low or too high in aggregate).
--- solution ---
**Reference approach.** Build the long table with features computed by group shifts and rolling windows. Train LightGBM with a Tweedie objective (variance power around 1.1–1.2), learning rate around 0.03–0.05, `num_leaves` around 128–2,047 and feature and row subsampling, on the last 2–3 years. Validate on three earlier 28-day windows. Many top solutions trained per store or per store and department and averaged recursive and direct models.

**Checkpoints.** Official WRMSSE on the private evaluation window (Makridakis et al., 2022):

| method | WRMSSE |
|---|---|
| naive | 1.752 |
| seasonal naive | 0.847 |
| exponential smoothing, bottom-up (best benchmark) | 0.671 |
| 50th place | 0.576 |
| winner | 0.520 |

- Your seasonal naive score should reproduce 0.847 exactly if your WRMSSE implementation is right.
- A single well-built global LightGBM model typically scores around 0.55–0.65 on the evaluation window; a careful ensemble can reach the high 0.5s. Backtest windows vary a lot (by 0.05 or more), so report all of them.
- Recursive models with short lags are better on the first days of the horizon; direct models are more stable later in the horizon.

**Common pitfalls.**

- Leakage through rolling features or target encodings computed on the validation window.
- Tuning on the public validation window only; scores there differ substantially from the private window.
- Ignoring the scaling and weights, which makes ordinary RMSE improvements fail to improve WRMSSE.
- Running out of memory by building all features in `float64`.
--- notes ---
- Makridakis, Spiliotis and Assimakopoulos (2022), "M5 accuracy competition: Results, findings, and conclusions", *International Journal of Forecasting* 38(4) ([preprint PDF](https://statmodeling.stat.columbia.edu/wp-content/uploads/2021/10/M5_accuracy_competition.pdf)).
- [M5 Forecasting – Accuracy on Kaggle](https://www.kaggle.com/competitions/m5-forecasting-accuracy), with the data and the competitor guide.
- [m5-methods repository](https://github.com/Mcompetitions/M5-methods) with the benchmarks and winning solutions.
- Hyndman and Athanasopoulos, [*Forecasting: Principles and Practice*](https://otexts.com/fpp3/) (3rd ed.), free online, for exponential smoothing, cross-validation and hierarchical reconciliation.
