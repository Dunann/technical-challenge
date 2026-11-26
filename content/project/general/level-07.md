Projects, difficulty 7: build a real component (about a day of focused work for the target solver).

=== PROBLEM ===
id: ph-autograd-mlp
type: project
difficulty: 7
category: from-scratch
title: Tensor Autograd Engine and MLP from Scratch
source: Original
url: https://github.com/karpathy/micrograd
tags: autograd, backpropagation, deep learning, numpy
time: 1 day
--- statement ---
**Goal.** Build a reverse-mode automatic differentiation engine over NumPy arrays, use it to train a multilayer perceptron on MNIST to about 98% test accuracy, and verify every gradient against finite differences and PyTorch.

**Background.** Reverse-mode autodiff records the operations of a forward pass as a graph, then walks the graph in reverse topological order, applying the chain rule at each node. A scalar version (such as micrograd) fits on a page; the real work is a tensor version with broadcasting, reductions and numerically stable losses. Compute: a laptop CPU.

**Milestones.**

1. Implement a `Tensor` class wrapping a NumPy array, with `.grad`, a list of parents and a backward closure per operation. Support `+`, `-`, `*`, `/`, `**`, `@`, `exp`, `log`, `tanh`, `relu`, `sum` and `mean` (with `axis` and `keepdims`), `reshape`, `transpose` and indexing.
2. Make broadcasting correct: the gradient flowing into a broadcast operand must be summed back to the operand's shape.
3. Implement `backward()` with an iterative topological sort (no recursion limit problems on deep graphs), and gradient accumulation when a tensor is used more than once.
4. Write a test harness that, for every operation, compares your gradients with centered finite differences in float64 and with `torch.autograd` on random inputs of several shapes, including broadcasting cases.
5. Implement a fused, numerically stable `log_softmax` / cross-entropy, `Linear` and `MLP` modules, and SGD with momentum and Adam.
6. Train a 784–256–128–10 ReLU MLP on [MNIST](https://huggingface.co/datasets/ylecun/mnist) and reach at least 98% test accuracy. Plot training loss and test accuracy per epoch.

**Deliverable.** The engine (a few hundred lines), the test suite with a pass/fail table per operation, and the training script with its curves.

**Stretch goals.**

- Add `no_grad` mode, dropout and batch normalization, and train a deeper network.
- Add higher-order gradients (make the backward pass itself build a graph) and verify a Hessian-vector product against PyTorch.
- Implement a small convolution operation on top of your primitives and train a CNN.
--- hint ---
Write a helper `unbroadcast(grad, shape)` that sums over leading axes that were added and over axes where the original size was 1. Call it in the backward pass of every binary operation.
--- hint ---
Compute cross-entropy from logits as `logits - logsumexp(logits)` with the maximum subtracted first, and give it its own backward rule, `softmax - onehot`, instead of composing `exp`, `sum` and `log` nodes.
--- hint ---
Topological sort with an explicit stack: push the output, visit children before marking a node done, and then process nodes in reverse order. Zero all gradients before each backward pass, but accumulate (`+=`) within one pass.
--- solution ---
**Reference approach.** Each operation creates a new `Tensor` holding `data`, references to its inputs, and a closure that, given `out.grad`, adds the local vector–Jacobian product to each input's `.grad`. For example, for `c = a @ b`: `a.grad += c.grad @ b.data.T` and `b.grad += a.data.T @ c.grad`; for `c = a.sum(axis, keepdims)`, broadcast `c.grad` back to `a`'s shape. `backward()` sets the output gradient to ones, sorts the graph and calls each closure in reverse order.

**Checkpoints.**

- Finite-difference relative errors around $10^{-7}$ or smaller in float64 for every operation, and agreement with PyTorch to about $10^{-6}$ in float32.
- The 784–256–128–10 MLP with Adam (learning rate $10^{-3}$, batch 128) reaches about 97% test accuracy after one epoch and 98.0–98.3% after 10–20 epochs. Small amounts of dropout or weight decay can push it a little higher.
- An epoch should take seconds, not minutes; if it is slow, the overhead is usually in Python-level graph bookkeeping on tiny tensors, so check that you are batching.

**Common pitfalls.**

- Overwriting gradients (`=`) instead of accumulating (`+=`), which breaks any tensor used twice, such as a weight shared across time steps or `x * x`.
- Forgetting to unbroadcast, which produces gradients of the wrong shape or, worse, silently broadcasts them into the wrong shape and keeps training.
- Computing `log(softmax(x))` naively, which produces `-inf` and `nan` once logits grow.
- Recursive topological sort hitting Python's recursion limit on long graphs.
--- notes ---
- Karpathy's [micrograd](https://github.com/karpathy/micrograd) (scalar engine) and the lecture [The spelled-out intro to neural networks and backpropagation](https://www.youtube.com/watch?v=VMj-3S1tku0).
- Baydin et al. (2018), [Automatic Differentiation in Machine Learning: a Survey](https://arxiv.org/abs/1502.05767).
- George Hotz's [tinygrad](https://github.com/tinygrad/tinygrad) for a larger example of the same design.
- Goodfellow, Bengio and Courville, [*Deep Learning*](https://www.deeplearningbook.org/), Section 6.5 on back-propagation.

=== PROBLEM ===
id: ph-vae-mnist
type: project
difficulty: 7
category: from-scratch
title: Variational Autoencoder with Importance-Weighted Evaluation
source: Original
url: https://arxiv.org/abs/1312.6114
tags: vae, generative models, variational inference, latent variables
time: 1 day
--- statement ---
**Goal.** Implement a variational autoencoder (VAE) on binarized MNIST, evaluate it with an importance-weighted estimate of the log-likelihood, and study how the latent dimension and the KL term shape what the model learns.

**Background.** A VAE trains an encoder $q_\phi(z \mid x)$ and a decoder $p_\theta(x \mid z)$ jointly by maximizing the evidence lower bound (ELBO)
$$
\mathcal{L}(x) = \E_{q_\phi(z \mid x)}[\log p_\theta(x \mid z)] - \mathrm{KL}\big(q_\phi(z \mid x)\,\Vert\,p(z)\big),
$$
using the reparameterization trick $z = \mu + \sigma \odot \varepsilon$. The ELBO is only a bound; the importance-weighted bound with $k$ samples (Burda et al., 2015) gets tighter as $k$ grows and gives a good estimate of $\log p(x)$. Compute: a laptop CPU or GPU; a free Colab GPU makes the sweeps quick.

**Milestones.**

1. Load MNIST and binarize dynamically (sample each pixel as Bernoulli with its gray level, fresh every epoch). Write the encoder (784–400–$2d$) and decoder ($d$–400–784, Bernoulli logits) in PyTorch, using only basic layers.
2. Implement the ELBO with the analytic Gaussian KL, train with Adam for at least 50 epochs, and report the test negative ELBO in nats per image for $d = 20$.
3. Implement the importance-weighted estimate $\log \frac{1}{k}\sum_{i=1}^k p(x, z_i)/q(z_i \mid x)$ with `logsumexp`. Report it on the test set for $k = 1, 10, 100, 1{,}000$ and 5,000.
4. Train with $d = 2$ and plot the test set's latent means colored by digit, and the decoded images over a grid of latent values.
5. Sweep $d \in \{2, 5, 10, 20, 50\}$. Plot the ELBO, the IWAE estimate and the number of active latent units (units whose posterior mean varies across data, with $\Var_x(\E_q[z_j]) > 0.01$).
6. Train a $\beta$-VAE with $\beta \in \{0.5, 1, 4\}$ and describe how reconstructions, samples and the KL term change.

**Deliverable.** Code, a table of ELBO and IWAE values by $d$, the 2-D latent plots, and samples from the prior.

**Stretch goals.**

- Train the importance-weighted autoencoder (IWAE) objective with $k = 5$ and compare its test log-likelihood with the VAE's.
- Replace the Bernoulli decoder with a small convolutional decoder and see how much the log-likelihood improves.
--- hint ---
Have the encoder output $\log\sigma^2$ rather than $\sigma$, and compute $\mathrm{KL} = -\tfrac12 \sum_j (1 + \log\sigma_j^2 - \mu_j^2 - \sigma_j^2)$. Use `binary_cross_entropy_with_logits` summed over pixels, not averaged, so the two terms are on the same scale.
--- hint ---
For the importance-weighted estimate, compute $\log p(x \mid z_i) + \log p(z_i) - \log q(z_i \mid x)$ for all $k$ samples, then take `logsumexp` over samples minus $\log k$. Process the test set in chunks so $k = 5{,}000$ fits in memory.
--- hint ---
Inactive latent units are a sign of posterior collapse: the KL term pushes $q(z_j \mid x)$ to the prior for every $x$. A short KL warm-up (linearly increasing the weight on the KL term from 0 to 1 over the first epochs) usually activates more units.
--- solution ---
**Reference approach.** Encoder and decoder are small MLPs with ReLU. The training loss per batch is the mean over images of (reconstruction negative log-likelihood summed over pixels plus KL summed over latents). Evaluate on a fixed binarization of the test set (or average over several) so numbers are comparable between runs.

**Checkpoints.**

- With $d = 20$ and one hidden layer of 400 units, the test negative ELBO should be roughly 95–105 nats per image after 50–100 epochs. Kingma and Welling's Figure 2 shows lower bounds around −100 for a similar model.
- The importance-weighted estimate improves with $k$ and flattens out; with $k = 5{,}000$ it should be several nats better than the ELBO. For comparison, Burda et al. report test log-likelihoods around −85 to −87 nats for somewhat larger single-stochastic-layer VAEs.
- With $d = 2$, digits form clear clusters in latent space and the decoded grid shows smooth transitions between digit classes.
- The number of active units saturates: with $d = 50$, typically only about 15–25 units are active, and the ELBO barely improves over $d = 20$.
- Larger $\beta$ gives blurrier reconstructions, a smaller KL term, and fewer active units.

**Common pitfalls.**

- Averaging the reconstruction loss over pixels while summing the KL, which effectively multiplies $\beta$ by 1/784 and gives sharp reconstructions with a meaningless latent space.
- Reporting the ELBO on grayscale MNIST with a Bernoulli likelihood, which is not a valid likelihood and is not comparable with published numbers.
- Computing the importance-weighted estimate with `log(mean(exp(...)))`, which underflows.
--- notes ---
- Kingma and Welling (2013), [Auto-Encoding Variational Bayes](https://arxiv.org/abs/1312.6114).
- Burda, Grosse and Salakhutdinov (2015), [Importance Weighted Autoencoders](https://arxiv.org/abs/1509.00519).
- Higgins et al. (2017), [beta-VAE: Learning Basic Visual Concepts with a Constrained Variational Framework](https://openreview.net/forum?id=Sy2fzU9gl).
- Kingma and Welling (2019), [An Introduction to Variational Autoencoders](https://arxiv.org/abs/1906.02691).
- The [PyTorch VAE example](https://github.com/pytorch/examples/tree/main/vae) for a minimal baseline.

=== PROBLEM ===
id: ph-lora-e2e
type: project
difficulty: 7
category: from-scratch
title: LoRA from Scratch on GPT-2 and the E2E NLG Benchmark
source: Original
url: https://arxiv.org/abs/2106.09685
tags: lora, fine-tuning, llm, parameter-efficient
time: 1 day
--- statement ---
**Goal.** Implement low-rank adaptation (LoRA) yourself, use it to fine-tune GPT-2 on the E2E NLG data-to-text task, and compare it with full fine-tuning and with the numbers in the LoRA paper.

**Background.** LoRA (Hu et al., 2021) freezes a pretrained weight $W_0 \in \R^{d \times k}$ and learns a low-rank update, so the layer computes $W_0 x + \tfrac{\alpha}{r} B A x$ with $A \in \R^{r \times k}$, $B \in \R^{d \times r}$ and $r$ tiny. $B$ starts at zero, so training starts from the pretrained model. The E2E task maps a meaning representation such as `name[The Eagle], eatType[coffee shop], food[French]` to a sentence. Compute: one consumer GPU with 8 GB or more, or a free Colab T4; GPT-2 small is enough to see everything, GPT-2 medium reproduces the paper.

**Milestones.**

1. Write a `LoRALinear` module that wraps an existing linear layer (GPT-2 uses `Conv1D`, whose weight is transposed), with rank $r$, scale $\alpha$, dropout, and a `merge()` method that folds $BA$ into the base weight for inference.
2. Load GPT-2 from Hugging Face `transformers`, freeze everything, and replace the query and value projections in every attention layer with LoRA ($r = 4$, $\alpha = 32$). Print the trainable parameter count.
3. Load the [E2E NLG dataset](https://huggingface.co/datasets/tuetschek/e2e_nlg) (about 42,000 training pairs). Format each example as the meaning representation, a separator, and the reference sentence, and mask the loss so only the sentence tokens are trained on.
4. Train for a few epochs, then decode the test meaning representations with beam search (beam 10, as in the paper) and score with the official [e2e-metrics](https://github.com/tuetschek/e2e-metrics) script (BLEU, NIST, METEOR, ROUGE-L, CIDEr), grouping all references for the same input.
5. Compare with full fine-tuning of the same model, and with LoRA ranks 1, 2, 8 and 64. Record trainable parameters, GPU memory and time per step.
6. Verify that `merge()` gives logits identical (to float tolerance) to the unmerged model, and that the merged model runs at the speed of the base model.

**Deliverable.** The LoRA module with tests, the training script, and a table of metrics, parameters and memory for each configuration.

**Stretch goals.**

- Apply LoRA to all linear layers (attention and MLP) and see whether a lower rank suffices.
- Quantize the frozen base weights to 8 bits or 4 bits and train LoRA on top (QLoRA-style), measuring the memory saved.
--- hint ---
Initialize $A$ with Kaiming-uniform (or small Gaussian) values and $B$ with zeros, so that the update is zero at the start but gradients still reach $A$ through $B$ after the first step.
--- hint ---
Group test references by input before scoring: the test set has 630 distinct meaning representations with several human references each, and BLEU computed against single references is much lower and not comparable.
--- hint ---
The paper's GPT-2 hyperparameters (Appendix D) are: AdamW, learning rate $2 \times 10^{-4}$, 5 epochs, batch size 8, linear schedule with 500 warmup steps, label smoothing 0.1, $r = 4$, $\alpha = 32$, beam size 10, length penalty 0.9 and no-repeat n-gram size 4.
--- solution ---
**Reference approach.** `LoRALinear.forward(x) = base(x) + dropout(x) @ A.T @ B.T * (alpha / r)`, with only `A` and `B` requiring gradients. For GPT-2, the combined `c_attn` projection produces queries, keys and values together, so either add LoRA to the whole `c_attn` with a mask, or split it and add LoRA only to the query and value slices. Train with the loss masked to the target tokens and end-of-sequence.

**Checkpoints.**

- Trainable parameters with $r = 4$ on queries and values: $2 \cdot 2 r d$ per layer, so about 0.15 million for GPT-2 small and about 0.4 million for GPT-2 medium (the paper's table lists 0.35 million), against 124 million and 355 million in the full models.
- The LoRA paper reports for GPT-2 medium on E2E: full fine-tuning BLEU 68.2, NIST 8.62, METEOR 46.2, ROUGE-L 71.0, CIDEr 2.47; LoRA BLEU 70.4, NIST 8.85, METEOR 46.8, ROUGE-L 71.8, CIDEr 2.53. A careful reimplementation on GPT-2 medium should land within about 1 BLEU of 70; GPT-2 small usually scores somewhat lower.
- Ranks from 1 to 64 give similar scores; this insensitivity to rank is one of the paper's findings.
- LoRA training uses noticeably less GPU memory than full fine-tuning, mostly because there are no optimizer states for the frozen weights.

**Common pitfalls.**

- Forgetting that GPT-2's `Conv1D` stores weights as (in, out), so the LoRA shapes come out transposed.
- Training on the meaning representation tokens as well as the sentence, which wastes capacity and can lower BLEU.
- Scoring with a BLEU implementation that does not support multiple references, or with tokenization different from the official script.
- Leaving dropout on, or forgetting `model.eval()`, during beam search.
--- notes ---
- Hu et al. (2021), [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685); the official code includes the GPT-2 E2E experiments: [microsoft/LoRA](https://github.com/microsoft/LoRA).
- Novikova, Dušek and Rieser (2017), [The E2E Dataset: New Challenges For End-to-End Generation](https://arxiv.org/abs/1706.09254).
- Dettmers et al. (2023), [QLoRA: Efficient Finetuning of Quantized LLMs](https://arxiv.org/abs/2305.14314).
- Hugging Face [PEFT](https://github.com/huggingface/peft) as a reference implementation to compare against.

=== PROBLEM ===
id: ph-gpt2-kv-cache
type: project
difficulty: 7
category: from-scratch
title: GPT-2 Inference from Raw Weights with a KV Cache
source: Original
url: https://github.com/jaymody/picoGPT
tags: transformers, inference, kv cache, sampling, llm
time: 1 day
--- statement ---
**Goal.** Implement GPT-2's forward pass yourself, load OpenAI's pretrained weights into it, match the reference logits, then add a key–value (KV) cache and several sampling methods and measure the speedup.

**Background.** GPT-2 is a decoder-only transformer with pre-layer-norm blocks, learned positional embeddings, GELU MLPs and tied input and output embeddings. During generation, the keys and values of past tokens never change, so caching them turns each new token's cost from a full forward pass over the sequence into a pass over one token. Compute: a laptop CPU is enough for GPT-2 small (124M parameters).

**Milestones.**

1. Download the `gpt2` weights in safetensors format from [Hugging Face](https://huggingface.co/openai-community/gpt2) and load them into your own NumPy or PyTorch implementation (no `transformers` model classes). Write the embedding, layer norm, causal multi-head attention, GELU MLP and final projection.
2. Compare your logits with `transformers.GPT2LMHeadModel` on 20 random prompts: maximum absolute difference below $10^{-4}$ in float32.
3. Compute perplexity on the WikiText-2 test set with non-overlapping 1,024-token windows and with a sliding window of stride 512, and check both against the same evaluation run with the Hugging Face model.
4. Add a KV cache: a prefill step for the prompt and a decode step that processes one token and appends its keys and values. Check that cached and uncached greedy decoding produce identical tokens for 200 steps.
5. Implement temperature, top-$k$ and top-$p$ (nucleus) sampling, and a repetition penalty.
6. Benchmark generation of 1, 64, 256 and 768 new tokens after a 256-token prompt, with and without the cache. Plot time per generated token against position.

**Deliverable.** The model file (a few hundred lines), the equivalence tests, the perplexity table and the benchmark plot.

**Stretch goals.**

- Load GPT-2 medium, large and XL with the same code and report perplexity and tokens per second for each.
- Batch generation of several prompts of different lengths with left padding and an attention mask, and verify against single-prompt outputs.
- Store the cache in a preallocated buffer instead of concatenating arrays, and measure the difference.
--- hint ---
GPT-2 uses the tanh approximation of GELU, layer norm with $\epsilon = 10^{-5}$, and its `c_attn` weight has shape (768, 2304) for queries, keys and values together. The output projection reuses the token embedding matrix `wte`.
--- hint ---
With a cache, the new query attends to all cached positions plus itself, so no causal mask is needed during decoding; the positional embedding index for the new token is the current cache length.
--- hint ---
For top-$p$, sort probabilities in descending order, keep the smallest prefix whose cumulative probability reaches $p$, renormalize and sample. Always keep at least the top token.
--- solution ---
**Reference approach.** Implement `block(x) = x + attn(ln_1(x)); x + mlp(ln_2(x))`, with attention computing `softmax(q k^T / sqrt(64) + mask) v` per head, and the final `ln_f` followed by multiplication with `wte.T`. For the cache, store per layer arrays of shape (heads, seq, 64) for keys and values; in decode, compute q, k, v for the one new token, append k and v, and attend over the whole cache.

**Checkpoints.**

- Logits match the Hugging Face implementation to about $10^{-5}$ in float32 (differences come from operation order).
- Perplexities match the Hugging Face model run through your own evaluation loop exactly up to float error. Sliding-window evaluation gives noticeably lower perplexity than non-overlapping windows because more tokens see long context. (The GPT-2 paper reports 29.41 on WikiText-2 for the smallest model, with detokenization and a different evaluation protocol, so expect your numbers to be in that general range but not equal.)
- Without a cache, time per new token grows linearly with sequence length; with a cache, it is roughly flat for short contexts and grows slowly as attention over the cache starts to matter. At several hundred tokens the cache gives a speedup of an order of magnitude or more.
- Greedy decoding from "The meaning of life is" produces the same text as `model.generate(..., do_sample=False)` in `transformers`.

**Common pitfalls.**

- Loading `c_attn` or `c_proj` weights without accounting for the `Conv1D` (in, out) layout.
- Using exact GELU instead of the tanh approximation, which gives small but visible logit differences.
- Off-by-one positional indices in the decode step, which produce fluent text at first and then degrade.
- Measuring perplexity with a stride smaller than the window but counting overlapping tokens twice.
--- notes ---
- Radford et al. (2019), [Language Models are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf).
- Jay Mody's [picoGPT](https://github.com/jaymody/picoGPT) and the blog post [GPT in 60 Lines of NumPy](https://jaykmody.com/blog/gpt-from-scratch/).
- Hugging Face, [Perplexity of fixed-length models](https://huggingface.co/docs/transformers/perplexity), for the sliding-window evaluation.
- Holtzman et al. (2019), [The Curious Case of Neural Text Degeneration](https://arxiv.org/abs/1904.09751), which introduced nucleus sampling.
- WikiText-2: [Salesforce/wikitext on Hugging Face](https://huggingface.co/datasets/Salesforce/wikitext).

=== PROBLEM ===
id: ph-cox-ph-scratch
type: project
difficulty: 7
category: model-families
title: Cox Proportional Hazards from Scratch on Recidivism Data
source: Original
url: https://lifelines.readthedocs.io/en/latest/Survival%20Regression.html
tags: survival analysis, cox model, newton method, statistics
time: 1 day
--- statement ---
**Goal.** Implement the Cox proportional hazards model by maximizing the partial likelihood with Newton's method, including tie handling, the baseline hazard and diagnostics, and validate it against `lifelines` on the Rossi recidivism data.

**Background.** The Cox model writes the hazard as $h(t \mid x) = h_0(t)\exp(x^\top\beta)$ and estimates $\beta$ without specifying $h_0$, by maximizing the partial likelihood over the risk sets at each event time. The Rossi data follow 432 men released from prison for one year; about half received financial aid, and 114 were rearrested. Compute: a laptop CPU.

**Milestones.**

1. Load the Rossi data (`lifelines.datasets.load_rossi()`: duration `week`, event `arrest`, covariates `fin`, `age`, `race`, `wexp`, `mar`, `paro`, `prio`). Plot Kaplan–Meier curves by financial aid, computed with your own code, and run a log-rank test.
2. Implement the negative log partial likelihood with the Breslow approximation for ties, its gradient and its Hessian, vectorized with reverse cumulative sums over the data sorted by time.
3. Fit $\beta$ by Newton–Raphson with step halving. Report coefficients, standard errors from the inverse Hessian, hazard ratios and Wald tests.
4. Add the Efron approximation for ties and compare both with `lifelines.CoxPHFitter` (which uses Efron). Your Efron coefficients should match to about $10^{-6}$.
5. Compute the Breslow estimate of the baseline cumulative hazard and plot predicted survival curves for two contrasting covariate profiles.
6. Compute Harrell's concordance index yourself, and test the proportional hazards assumption with scaled Schoenfeld residuals (correlation with time or rank of time) for each covariate.

**Deliverable.** Your implementation, a coefficient table side by side with `lifelines`, the survival curves, and the proportional hazards diagnostics with an interpretation.

**Stretch goals.**

- Fix any covariate that violates proportional hazards by stratifying on it or adding an interaction with time, and refit.
- Add an L2 or elastic-net penalty and fit a high-dimensional survival dataset with cross-validated concordance.
--- hint ---
Sort by time descending; then the risk-set sums $\sum_{j \in R(t_i)} e^{x_j^\top\beta}$ (and the corresponding weighted sums of $x_j$ and $x_j x_j^\top$) are cumulative sums. With ties, take the value of the cumulative sum at the last row of each tied block.
--- hint ---
For Efron, with $d$ tied events at a time $t$, the $l$-th term ($l = 0, \dots, d-1$) subtracts $\tfrac{l}{d}$ of the tied events' own contribution from the risk-set sum. Write it for one tied block first, test it, then vectorize.
--- hint ---
Harrell's C counts pairs $(i, j)$ where $i$ had an event and $t_i < t_j$; a pair is concordant if $x_i^\top\beta > x_j^\top\beta$. Ties in risk score count as one half.
--- solution ---
**Reference approach.** With $\eta = X\beta$ and data sorted by time, the Breslow log partial likelihood is $\sum_{i: \delta_i = 1}\big(\eta_i - \log\sum_{j \in R(t_i)} e^{\eta_j}\big)$. The gradient is $\sum_i \delta_i (x_i - \bar{x}_i)$ with $\bar{x}_i$ the risk-weighted mean over the risk set, and the negative Hessian is the sum of risk-weighted covariance matrices. Newton converges in 4–6 iterations from $\beta = 0$.

**Checkpoints.** With Efron ties, the fit should reproduce `lifelines`:

| covariate | coefficient |
|---|---|
| `fin` | −0.38 |
| `age` | −0.06 |
| `race` | 0.31 |
| `wexp` | −0.15 |
| `mar` | −0.43 |
| `paro` | −0.08 |
| `prio` | 0.09 |

- Partial log-likelihood about −658.75, likelihood-ratio test statistic about 33.27 on 7 degrees of freedom, and concordance about 0.64.
- Financial aid has a hazard ratio of about 0.68 (a 32% lower rearrest hazard), significant at roughly the 5% level; each prior conviction raises the hazard by about 10%.
- Breslow and Efron estimates differ slightly in the second decimal, because many arrests share the same week.
- The Schoenfeld residual tests flag `age` and `wexp` as possible violations of proportional hazards; `lifelines`' `check_assumptions` reports the same.

**Common pitfalls.**

- Building the risk sets with a double loop, which is $O(n^2)$ and slow for large data; use cumulative sums.
- Treating tied event times as if they were ordered, which gives a likelihood that depends on the row order.
- Overflow in $e^{x^\top\beta}$ for large covariates; center the covariates or subtract the maximum $\eta$ inside the log-sum.
- Interpreting coefficients as effects on survival time rather than on the hazard.
--- notes ---
- Cox (1972), "Regression Models and Life-Tables", *Journal of the Royal Statistical Society B* 34(2).
- Efron (1977), "The Efficiency of Cox's Likelihood Function for Censored Data", *JASA* 72(359).
- Grambsch and Therneau (1994), "Proportional hazards tests and diagnostics based on weighted residuals", *Biometrika* 81(3).
- [lifelines documentation](https://lifelines.readthedocs.io/en/latest/Survival%20Regression.html), which uses this dataset.
- Rossi, Berk and Lenihan (1980), *Money, Work and Crime: Some Experimental Results*, the source of the data.

=== PROBLEM ===
id: ph-symbolic-regression-gp
type: project
difficulty: 7
category: model-families
title: Genetic Programming for Symbolic Regression
source: Original
url: https://github.com/cavalab/srbench
tags: genetic programming, symbolic regression, evolutionary algorithms
time: 1 day
--- statement ---
**Goal.** Write a genetic programming (GP) system that evolves formulas to fit data, test whether it recovers known physics equations exactly, and compare it with PySR.

**Background.** Genetic programming (Koza, 1992) evolves a population of expression trees by selection, subtree crossover and mutation. In symbolic regression the fitness is the error of the formula on the data, usually with a penalty on size. The hard parts are bloat (trees grow without improving fitness), fitting numeric constants, and keeping diversity. Compute: a laptop CPU.

**Milestones.**

1. Represent expressions as trees over $\{+, -, \times, \div, \sin, \cos, \exp, \log, \sqrt{\cdot}\}$ with protected division and logarithm, variables and constants. Write evaluation vectorized over the dataset, a printer and a simplifier (use SymPy for the final simplification).
2. Implement ramped half-and-half initialization, tournament selection, subtree crossover, subtree and point mutation, and elitism.
3. Recover Koza's quartic $x^4 + x^3 + x^2 + x$ from 20 points on $[-1, 1]$ in at least 90% of 20 runs. Plot best fitness and mean tree size by generation.
4. Control bloat with a size limit plus a parsimony penalty or lexicographic tournament (prefer the smaller tree on ties), and show the effect on tree size.
5. Add constant optimization: periodically fit the numeric constants of the best individuals with a few steps of Levenberg–Marquardt or BFGS.
6. Run on 10 equations from the Feynman Symbolic Regression Database (the `feynman_*` datasets in [PMLB](https://github.com/EpistasisLab/pmlb), as used by SRBench) with 1,000 samples each, with and without 1% noise. Report the exact-recovery rate (SymPy-equivalent to the true formula up to constants) and test $R^2$, and compare with [PySR](https://github.com/MilesCranmer/PySR) given the same time budget.

**Deliverable.** The GP library, the convergence plots, and a results table for the Feynman equations with your system and PySR.

**Stretch goals.**

- Add an island model with migration, or age-layered populations, and measure the effect on recovery rate.
- Use dimensional analysis (units of each variable) to reject candidate formulas, as AI Feynman does.
--- hint ---
Store trees in prefix order in a flat list; a subtree is then a contiguous slice whose end you find by counting arities. Crossover and mutation become list splicing, and evaluation is a short recursive or stack-based loop over NumPy arrays.
--- hint ---
Use a fitness that is invariant to scale and offset during search, such as $1 - R^2$ after fitting $y \approx a f(x) + b$ by least squares (linear scaling, Keijzer 2003). This alone makes many problems much easier.
--- hint ---
Choose Feynman equations of varied difficulty, for example I.6.20a ($e^{-\theta^2/2}/\sqrt{2\pi}$), I.12.1 ($\mu N$), I.14.3 ($mgz$), I.18.4, I.29.4 ($\omega/c$), I.34.27 ($\hbar\omega$), I.39.1 ($\tfrac32 pV$), II.8.31, I.12.11 and I.6.20 (Gaussian with mean and width). The last two are much harder.
--- solution ---
**Reference approach.** A population of 500–2,000 trees, tournaments of size 5–7, crossover probability around 0.8 with 90% internal node choice, mutation probability around 0.1, maximum depth 10 or size 50, and linear scaling in the fitness. Run constant optimization on the top few individuals every few generations. Check exact recovery by simplifying `true - a * candidate - b` in SymPy after rounding constants.

**Checkpoints.**

- The quartic is found within 50 generations in most runs with a population of 500.
- Without bloat control, mean tree size grows steadily while fitness stalls; with a parsimony penalty it stays bounded.
- On easy Feynman equations (products and quotients of 2–3 variables, such as I.12.1, I.14.3, I.29.4, I.34.27, I.39.1), a basic GP with linear scaling recovers the exact form in most runs. Equations with nested functions or many variables (I.6.20, I.12.11, II.6.15a) are usually not recovered exactly, though test $R^2$ is often above 0.99.
- PySR usually recovers more equations exactly in the same time, especially with noise. SRBench (La Cava et al., 2021) reports exact-solution rates for more than a dozen methods on the Feynman problems; use its tables to place your system.
- With 1% noise, exact recovery drops for every method, and the parsimony penalty matters more.

**Common pitfalls.**

- Unprotected division or `log`, which fills the population with `nan` fitness values.
- Comparing methods with different time budgets or numbers of evaluations.
- Calling a high $R^2$ "recovery". Exact recovery requires symbolic equivalence.
- Simplifying trees during evolution in a way that destroys useful building blocks; simplify only for display and final checks.
--- notes ---
- Koza (1992), *Genetic Programming: On the Programming of Computers by Means of Natural Selection*.
- Poli, Langdon and McPhee (2008), [*A Field Guide to Genetic Programming*](http://www.gp-field-guide.org.uk/), free online.
- Keijzer (2003), "Improving Symbolic Regression with Interval Arithmetic and Linear Scaling", *EuroGP*.
- Udrescu and Tegmark (2020), [AI Feynman](https://arxiv.org/abs/1905.11481).
- Cranmer (2023), [Interpretable Machine Learning for Science with PySR and SymbolicRegression.jl](https://arxiv.org/abs/2305.01582).
- La Cava et al. (2021), [Contemporary Symbolic Regression Methods and their Relative Performance](https://arxiv.org/abs/2107.14351), and the [SRBench](https://github.com/cavalab/srbench) repository.

=== PROBLEM ===
id: ph-grokking-modular
type: project
difficulty: 7
category: discovery
title: Reproduce Grokking and Find the Fourier Circuit
source: Original
url: https://arxiv.org/abs/2301.05217
tags: grokking, interpretability, transformers, generalization
time: 1 day
--- statement ---
**Goal.** Train a one-layer transformer on modular addition, reproduce the delayed generalization known as grokking, and show that the trained network computes addition with sines and cosines of a few key frequencies.

**Background.** Power et al. (2022) found that small transformers trained on algorithmic tasks first memorize the training set and then, thousands of steps later, suddenly generalize. Nanda et al. (2023) reverse-engineered the network for $a + b \bmod P$: it embeds inputs as $\cos(w_k a), \sin(w_k a)$ for a handful of frequencies $w_k = 2\pi k/P$, combines them with trigonometric identities, and reads off the answer. Compute: a free Colab GPU or a laptop GPU (a CPU works but takes hours).

**Milestones.**

1. Build the dataset of all pairs $(a, b)$ with $P = 113$, inputs `a b =` and target $(a + b) \bmod P$. Use a random 30% of the 12,769 pairs for training and the rest for testing.
2. Train a one-layer transformer (model width 128, 4 heads of dimension 32, MLP width 512, ReLU, no layer norm, untied embeddings) with full-batch AdamW, learning rate $10^{-3}$, weight decay 1.0, betas (0.9, 0.98), for up to 40,000 steps. Plot train and test loss and accuracy on a log step axis.
3. Repeat with weight decay 0 and with training fractions 0.2, 0.3, 0.5 and 0.7, and plot the step at which test accuracy first reaches 99% against training fraction.
4. Take the discrete Fourier transform of the embedding matrix over the input dimension and plot the norm of each frequency. Identify the key frequencies.
5. Show that the logits are well approximated by $\sum_k \alpha_k \cos(w_k(a + b - c))$ over the key frequencies: fit the $\alpha_k$ and report the fraction of logit variance explained.
6. Compute the "restricted loss" (keep only the key-frequency components of the logits) and the "excluded loss" (remove them) at checkpoints during training, and use them to identify memorization, circuit formation and cleanup phases.

**Deliverable.** A notebook with the grokking curves, the sweep plot, the Fourier spectrum, the logit fit, and the progress-measure plot with a short explanation of the three phases.

**Stretch goals.**

- Repeat for modular multiplication and explain what changes (hint: discrete logarithms).
- Compare AdamW with weight decay against an explicit L2 penalty with SGD, or try dropout as the only regularizer.
--- hint ---
Because the dataset is tiny, put the whole training set on the GPU as one batch and evaluate test loss every 100 steps; 40,000 steps then take minutes. Compute the loss on the `=` position only, and use float32 or higher, since grokking curves are sensitive to tiny losses.
--- hint ---
For the Fourier analysis, build the $P \times P$ real Fourier basis (a constant, then $\cos$ and $\sin$ for $k = 1, \dots, 56$) and multiply the embedding matrix by it. A trained network has large norms at only a few $k$.
--- hint ---
Grokking is sensitive to the setup. If test accuracy stays near zero after 40,000 steps, check the weight decay value (it must be large, around 1), the optimizer betas, and that you are not using a data loader with mini-batches.
--- solution ---
**Reference approach.** The model is: token embedding plus learned positional embedding, one attention layer, one MLP layer, unembedding, with the residual stream read at the final position. Train full batch. For the analysis, project the embedding $W_E$ (shape $P \times d$) onto the Fourier basis, and for the logits evaluate the model on all $P^2$ inputs, reshape to $(P, P, P)$, and regress on $\cos(w_k(a + b - c))$ for each key $k$.

**Checkpoints.**

- Train accuracy reaches 100% within about 1,000 steps while test accuracy stays low. With the setup above, test accuracy jumps to nearly 100% somewhere around 10,000 steps (Nanda et al. report memorization up to about 1.4k epochs, circuit formation until about 9.4k, and cleanup until about 14k).
- Without weight decay, the network does not grok within 40,000 steps.
- Smaller training fractions grok later or not at all; at 0.5 and above, generalization comes much sooner.
- The embedding spectrum shows about 5 key frequencies (the paper's mainline run used $k \in \{14, 35, 41, 42, 52\}$; yours will differ by seed). The cosine fit over those frequencies explains the large majority of logit variance in the trained model.
- Excluded loss rises during circuit formation, well before test accuracy moves: the generalizing circuit forms gradually, and grokking is the moment weight decay removes the memorized part.

**Common pitfalls.**

- Using mini-batches and a learning-rate schedule from a standard recipe, which can change or hide the phenomenon.
- Plotting on a linear step axis, which makes the two phases hard to see.
- Evaluating on all pairs including the training pairs, which mixes memorization and generalization.
--- notes ---
- Power et al. (2022), [Grokking: Generalization Beyond Overfitting on Small Algorithmic Datasets](https://arxiv.org/abs/2201.02177).
- Nanda et al. (2023), [Progress Measures for Grokking via Mechanistic Interpretability](https://arxiv.org/abs/2301.05217), with the setup used here.
- Neel Nanda's [grokking replication notebook and code](https://github.com/mechanistic-interpretability-grokking/progress-measures-paper).
- Liu et al. (2022), [Omnigrok: Grokking Beyond Algorithmic Data](https://arxiv.org/abs/2210.01117), on the role of weight norm.

=== PROBLEM ===
id: ph-edge-of-stability
type: project
difficulty: 7
category: discovery
title: Gradient Descent at the Edge of Stability
source: Original
url: https://arxiv.org/abs/2103.00065
tags: optimization, hessian, sharpness, gradient descent
time: 1 day
--- statement ---
**Goal.** Measure the largest Hessian eigenvalue (sharpness) of a neural network during full-batch gradient descent and reproduce two surprising findings: the sharpness rises until it reaches $2/\eta$, and training keeps making progress there even though classical theory says it should diverge.

**Background.** For a quadratic, gradient descent with step size $\eta$ is stable only if every Hessian eigenvalue is below $2/\eta$. Cohen et al. (2021) found that in neural networks the sharpness first rises (progressive sharpening) and then hovers right at $2/\eta$, while the loss keeps decreasing over long time scales but not monotonically. Compute: a laptop GPU or free Colab; the network and data are small.

**Milestones.**

1. Take a 5,000-example subset of CIFAR-10, flattened and standardized, with one-hot targets. Use a fully connected network with two hidden layers of width 200 and tanh activations, and mean squared error loss.
2. Implement sharpness estimation: Hessian–vector products with double backpropagation (or `torch.func`), and power iteration or Lanczos for the top eigenvalue on the full training set. Check it against the exact Hessian on a tiny network.
3. Run full-batch gradient descent with $\eta \in \{2/20, 2/50, 2/80, 2/110\}$ (no momentum), measuring loss every step and sharpness every 10–20 steps, until the training loss is small or for a few thousand steps.
4. Plot train loss and sharpness against step for each $\eta$, with horizontal lines at $2/\eta$.
5. Project the iterate onto the top Hessian eigenvector and show the period-two oscillation along that direction once the sharpness reaches $2/\eta$.
6. Repeat with cross-entropy loss and with ReLU activations, and with a small learning rate where the sharpness never reaches $2/\eta$ (for comparison with gradient flow).

**Deliverable.** The sharpness plots for both losses and several step sizes, the oscillation plot, and a one-page explanation of what is surprising and what is understood.

**Stretch goals.**

- Run Adam with full batches and measure the preconditioned sharpness, which Cohen et al. (2022) show hovers at a similar threshold.
- Implement the self-stabilization argument of Damian et al. (2023) numerically: track the gradient's component along the top eigenvector and the third-derivative term.
--- hint ---
A Hessian–vector product is the gradient of $\nabla L(\theta)^\top v$ with respect to $\theta$. With PyTorch: compute `g = grad(loss, params, create_graph=True)`, then `grad((g * v).sum(), params)`. Use 20–50 power iterations, warm-started from the previous eigenvector.
--- hint ---
Compute the loss on the full 5,000 examples in one or a few batches and sum, so the Hessian is exactly the full-batch Hessian. Use float32; float64 is only needed for the tiny-network check.
--- hint ---
The oscillation is easiest to see if you plot $\langle \theta_t - \theta_{t_0}, u\rangle$ for the top eigenvector $u$ computed at a fixed step $t_0$ after the sharpness reaches $2/\eta$.
--- solution ---
**Reference approach.** Flatten all parameters into one vector for the eigenvalue routine. Power iteration: start with a random unit vector, repeatedly apply the Hessian–vector product and normalize; the Rayleigh quotient converges to the top eigenvalue (which is positive here). Run each step size in its own process so the experiments are independent.

**Checkpoints.**

- With MSE, sharpness starts low (well below 20) and rises steadily for every step size. For $\eta = 2/20$ it reaches 20 quickly, for $\eta = 2/110$ it climbs to about 110 within roughly 2,000–3,000 steps, as in the paper's Figure 1.
- Once it reaches $2/\eta$, sharpness stays right at or just above that line, and the training loss continues to fall over hundreds of steps, with short spikes.
- With cross-entropy, sharpness eventually drops late in training as the loss gets small, as the paper explains in its Appendix C.
- At a very small step size (gradient flow), sharpness keeps rising beyond the values where larger step sizes stabilized.
- The iterate oscillates with period two along the top eigenvector.

**Common pitfalls.**

- Using mini-batches; the phenomenon is about full-batch gradient descent, and stochastic gradient descent behaves differently.
- Computing sharpness on a small batch rather than the full training set, which gives a different, noisier quantity.
- Too few power iterations, which underestimates the top eigenvalue and makes it look like the sharpness never reaches $2/\eta$.
--- notes ---
- Cohen et al. (2021), [Gradient Descent on Neural Networks Typically Occurs at the Edge of Stability](https://arxiv.org/abs/2103.00065), and the [official code](https://github.com/locuslab/edge-of-stability).
- Cohen et al. (2022), [Adaptive Gradient Methods at the Edge of Stability](https://arxiv.org/abs/2207.14484).
- Damian, Nichani and Lee (2023), [Self-Stabilization: The Implicit Bias of Gradient Descent at the Edge of Stability](https://arxiv.org/abs/2209.15594).
- Pearlmutter (1994), "Fast Exact Multiplication by the Hessian", *Neural Computation* 6(1).

=== PROBLEM ===
id: ph-cdcl-sat-solver
type: project
difficulty: 7
category: engineering
title: A CDCL SAT Solver with Watched Literals
source: Original
url: https://www.cs.ubc.ca/~hoos/SATLIB/benchm.html
tags: sat, logic, search, algorithms, cdcl
time: 1–2 days
--- statement ---
**Goal.** Write a conflict-driven clause learning (CDCL) SAT solver that reads DIMACS files, solves the standard SATLIB random 3-SAT benchmarks, checks its own answers, and is compared with MiniSat.

**Background.** Modern SAT solvers combine unit propagation with two watched literals per clause, conflict analysis that learns a new clause at the first unique implication point (1UIP), non-chronological backjumping, activity-based variable selection (VSIDS), phase saving, restarts and deletion of learned clauses. Each piece is small; together they make solvers that handle millions of clauses. Compute: a laptop.

**Milestones.**

1. Parse DIMACS CNF. Implement a simple DPLL solver as a baseline and a checker that verifies a satisfying assignment against the original clauses.
2. Implement unit propagation with two watched literals and a trail with decision levels.
3. Implement 1UIP conflict analysis, clause learning and backjumping. Verify on all of SATLIB's `uf50`, `uuf50`, `uf100` and `uuf100` sets that SAT and UNSAT answers are correct.
4. Add VSIDS with a binary heap (or exponential moving average scores), phase saving, Luby restarts and learned-clause deletion based on activity or literal block distance (LBD).
5. Benchmark on `uf250` and `uuf250` (100 instances each) and on some structured instances (for example SATLIB's `flat` graph-coloring or `bmc` sets). Report median and maximum time and number of conflicts, against [MiniSat](http://minisat.se/) or a PySAT solver.
6. Generate pigeonhole formulas $\mathrm{PHP}_n^{n+1}$ for $n = 6, \dots, 11$ and plot solving time. Explain the growth with the known resolution lower bound.

**Deliverable.** The solver, the correctness results on SATLIB, the benchmark table and the pigeonhole plot.

**Stretch goals.**

- Emit DRAT proofs for UNSAT instances and check them with [drat-trim](https://github.com/marijnheule/drat-trim).
- Add learned-clause minimization and measure the reduction in learned clause length and in conflicts.
- Encode and solve a 9×9 Sudoku and an N-queens instance with $N = 100$.
--- hint ---
With two watched literals, a clause only needs attention when one of its watched literals becomes false. Then look for another non-false literal to watch; if there is none, the other watched literal is either already true (do nothing), unassigned (propagate it) or false (conflict). Nothing needs undoing on backtrack.
--- hint ---
For 1UIP: start from the conflict clause, and repeatedly resolve with the reason clause of the most recently assigned literal of the current decision level, until exactly one literal of the current level remains. The learned clause's second-highest decision level is the backjump target.
--- hint ---
Implement in a compiled language, or in Python with flat arrays and integer literals ($2v$ and $2v + 1$), to get reasonable speed. Profile propagation first: it takes most of the time in every solver.
--- solution ---
**Reference approach.** Follow the MiniSat design: literals as integers, a watch list per literal, a trail with decision-level markers, `propagate()` returning a conflict clause or none, `analyze()` producing a learned clause and backjump level, VSIDS with activity bumping of the variables in the conflict and multiplicative decay (or increasing bump size), restarts on a Luby sequence with unit 100 conflicts, and halving the learned clause database periodically by activity or LBD.

**Checkpoints.**

- All SATLIB `uf` instances are reported satisfiable with verified assignments, and all `uuf` instances unsatisfiable.
- A reasonable C++ or Rust implementation solves `uf250`/`uuf250` instances in tens to hundreds of milliseconds each, within a small factor of MiniSat. A Python implementation is one to two orders of magnitude slower but should still finish each instance in seconds to a minute.
- VSIDS and restarts reduce conflicts on structured instances by large factors compared with a static variable order; on random 3-SAT the gains are smaller.
- Pigeonhole formulas grow exponentially: every resolution proof of $\mathrm{PHP}_n^{n+1}$ has size $2^{\Omega(n)}$ (Haken, 1985), and CDCL without extra reasoning is a resolution procedure, so runtime grows exponentially; by $n = 11$ or 12 your solver and MiniSat both take very long.

**Common pitfalls.**

- Forgetting to handle unit clauses and empty clauses in the input.
- Backjumping to the wrong level, or not asserting the learned clause's unit literal after backjumping.
- Deleting learned clauses that are currently the reason for an assignment on the trail.
- Testing only on satisfiable instances, which hides soundness bugs that report SAT for unsatisfiable formulas (the checker catches the opposite case).
--- notes ---
- Marques-Silva and Sakallah (1999), "GRASP: A Search Algorithm for Propositional Satisfiability", *IEEE Transactions on Computers* 48(5).
- Moskewicz et al. (2001), "Chaff: Engineering an Efficient SAT Solver", *DAC*.
- Eén and Sörensson (2003), [An Extensible SAT-solver](http://minisat.se/downloads/MiniSat.pdf), the MiniSat paper.
- *Handbook of Satisfiability* (2nd ed., 2021), Chapter 4 on CDCL solvers.
- [SATLIB benchmark problems](https://www.cs.ubc.ca/~hoos/SATLIB/benchm.html) and [PySAT](https://pysathq.github.io/).
- Haken (1985), "The intractability of resolution", *Theoretical Computer Science* 39.

=== PROBLEM ===
id: ph-lsm-kv-store
type: project
difficulty: 7
category: engineering
title: A Log-Structured Merge-Tree Key-Value Store
source: Original
url: https://skyzh.github.io/mini-lsm/
tags: databases, storage, lsm tree, bloom filter, systems
time: 1–2 days
--- statement ---
**Goal.** Build a persistent key-value store based on a log-structured merge-tree (LSM tree), with a write-ahead log, sorted on-disk tables, Bloom filters and compaction, that survives crashes and is benchmarked against SQLite.

**Background.** An LSM tree buffers writes in a sorted in-memory table (the memtable), logs them to a write-ahead log (WAL) for durability, and flushes full memtables to immutable sorted string tables (SSTables) on disk. Reads check the memtable and then the SSTables from newest to oldest, using Bloom filters to skip tables that cannot contain the key. Background compaction merges tables to bound read cost and reclaim space. LevelDB, RocksDB and Cassandra work this way. Compute: a laptop with an SSD.

**Milestones.**

1. Implement `put`, `get`, `delete` (as a tombstone) and `scan(start, end)` on a memtable (a skip list or a balanced tree), backed by an append-only WAL with checksums per record.
2. Flush memtables to SSTables with data blocks of about 4 KB, a block index, a Bloom filter and a footer. Reads must load only the index and filter into memory, plus the one data block needed.
3. Recovery: on startup, load the table manifest and replay the WAL. Write a test that kills the process at random points during a write workload (`kill -9` or `os._exit`) and checks that every acknowledged write is present after restart.
4. Implement leveled compaction (level 0 tables may overlap; levels 1 and up are non-overlapping and each about 10 times larger than the previous), with a merging iterator that drops overwritten values and tombstones that are no longer needed.
5. Implement Bloom filters with $k$ hash functions from double hashing, and measure the false-positive rate for 10 bits per key against the formula $(1 - e^{-k/b})^k$ with $b$ bits per key.
6. Benchmark 10 million random 16-byte keys with 100-byte values: random writes, random reads (existing and missing keys) and range scans. Report throughput, write amplification (bytes written to disk divided by bytes written by the user) and space amplification, and compare with SQLite in WAL mode with an indexed table.

**Deliverable.** The store as a library with a small command-line tool, the crash test, and the benchmark report.

**Stretch goals.**

- Add size-tiered compaction as an option and compare write and read amplification with leveled compaction.
- Add snapshots (reads at a sequence number) using sequence numbers stored with each key.
- Add a block cache and measure its hit rate under a skewed (Zipfian) read workload.
--- hint ---
Store each entry as (user key, sequence number, type, value), ordered by user key ascending and sequence number descending. Then the first entry for a key in a merged scan is its latest version, and deletes are just entries of type tombstone.
--- hint ---
Use `fsync` on the WAL before acknowledging writes (or offer a batched mode that syncs every few milliseconds), and write new SSTables and the manifest to temporary files followed by an atomic rename.
--- hint ---
A merging iterator is a heap of per-table iterators keyed by (user key, descending sequence number). For a `get`, check the memtable, then level 0 tables newest first, then at most one table per deeper level, found by binary search on the tables' key ranges.
--- solution ---
**Reference approach.** Follow the LevelDB design in miniature: a memtable with a size limit (for example 4 MB), an immutable memtable being flushed while a new one takes writes, SSTables with prefix-compressed keys in blocks, a manifest listing the files of each level, and a compaction that picks a level whose total size exceeds its target and merges one of its tables with the overlapping tables of the next level. Write the core in Go, Rust, C++ or Java for realistic numbers; Python is fine for correctness, but expect throughput an order of magnitude or more lower.

**Checkpoints.**

- The crash test passes thousands of random kill points with no lost acknowledged writes and no corruption (bad records at the tail of the WAL are detected by checksum and discarded).
- Bloom filters with 10 bits per key and $k = 7$ give a false-positive rate around 0.8–1%, matching the formula. Reads of missing keys then cost almost no disk reads.
- With leveled compaction and a size ratio of 10, write amplification for random writes is typically 10–30. Size-tiered compaction lowers it substantially but increases space use and read cost.
- A compiled implementation sustains hundreds of thousands of random writes per second, well ahead of SQLite with one write per transaction and in the same range as SQLite with large batched transactions; point reads are typically slower than SQLite's B-tree until a block cache is added.

**Common pitfalls.**

- Dropping a tombstone during compaction while an older value for that key still exists in a deeper level, which resurrects deleted data.
- Acknowledging writes before the WAL is synced, which loses data on power failure, not just on process crash.
- Reading whole SSTables into memory on open, which hides the real cost of reads.
- Letting level 0 grow without limit when compaction cannot keep up, so reads slow down steadily; real systems throttle writes.
--- notes ---
- O'Neil et al. (1996), "The Log-Structured Merge-Tree (LSM-Tree)", *Acta Informatica* 33(4).
- [LevelDB implementation notes](https://github.com/google/leveldb/blob/main/doc/impl.md) and [RocksDB wiki](https://github.com/facebook/rocksdb/wiki).
- Alex Chi's tutorial [LSM in a Week (mini-lsm)](https://skyzh.github.io/mini-lsm/).
- Bloom (1970), "Space/time trade-offs in hash coding with allowable errors", *Communications of the ACM* 13(7); Kirsch and Mitzenmacher (2006), "Less Hashing, Same Performance: Building a Better Bloom Filter", for double hashing.
- Luo and Carey (2020), [LSM-based Storage Techniques: A Survey](https://arxiv.org/abs/1812.07527).

=== PROBLEM ===
id: ph-double-ml-401k
type: project
difficulty: 7
category: data-science
title: Double Machine Learning for the Effect of 401(k) Eligibility
source: Original
url: https://arxiv.org/abs/1608.00060
tags: causal inference, double machine learning, econometrics, cross-fitting
time: 1 day
--- statement ---
**Goal.** Implement double/debiased machine learning (DML) with cross-fitting yourself, use it to estimate the effect of 401(k) eligibility on household net financial assets, and show why naive plug-in machine learning estimates are biased.

**Background.** In the partially linear model $Y = \theta D + g(X) + \varepsilon$, $D = m(X) + v$, DML estimates the nuisance functions $g$ and $m$ with any machine learning method, then regresses the residual of $Y$ on the residual of $D$. Orthogonality makes the estimate of $\theta$ insensitive to first-order errors in the nuisances, and cross-fitting removes overfitting bias, so $\hat\theta$ is $\sqrt{n}$-consistent and asymptotically normal. The 401(k) data from the 1991 SIPP survey are the running example of Chernozhukov et al. (2018). Compute: a laptop CPU.

**Milestones.**

1. Load the data (`doubleml.datasets.fetch_401K()`, 9,915 households): outcome `net_tfa`, treatment `e401`, covariates age, income, education, family size, marital status, two-earner status, defined-benefit pension, IRA participation and home ownership. Compute the naive difference in means.
2. Simulate data from a partially linear model with a known $\theta$ and a nonlinear $g$, and show that (a) a plug-in estimator that fits $Y$ on $(D, X)$ with a random forest and reads off $\theta$ is biased, and (b) residual-on-residual without cross-fitting is biased when the learners overfit. Plot the sampling distributions over 200 replications.
3. Implement DML for the partially linear model with $K$-fold cross-fitting, the orthogonal score, and the standard error from the influence function. Repeat the sample splitting several times and report the median estimate.
4. Apply it to the 401(k) data with lasso (on a flexible polynomial basis), random forests and gradient boosting as nuisance learners. Report $\hat\theta$ and 95% confidence intervals.
5. Implement the interactive regression model (AIPW score) for the average treatment effect, with propensity trimming, and compare.
6. Compare your numbers with the `DoubleML` package using the same learners and folds.

**Deliverable.** Your DML implementation, the simulation plots, a results table for the 401(k) data, and a paragraph interpreting the estimate and its identifying assumption.

**Stretch goals.**

- Estimate the effect of 401(k) participation (`p401`) using eligibility as an instrument (the partially linear IV model).
- Estimate conditional effects by income quintile and plot them.
--- hint ---
The partially linear score is $\psi = (Y - \hat\ell(X) - \theta(D - \hat m(X)))(D - \hat m(X))$ with $\ell(X) = \E[Y \mid X]$. Solving $\frac1n\sum\psi = 0$ gives $\hat\theta = \sum \tilde{D}\tilde{Y} / \sum \tilde{D}^2$ with residuals computed out of fold.
--- hint ---
The variance estimate is $\hat\sigma^2 = \frac{1}{n}\sum \psi_i^2 / \big(\frac1n\sum \tilde{D}_i^2\big)^2$, and the standard error is $\hat\sigma/\sqrt{n}$.
--- hint ---
Eligibility is not randomly assigned, but the argument of Poterba, Venti and Wise is that, conditional on income and the other covariates, it is as good as random, because it depends on the employer and was not a major factor in job choice in the early years of the program. Say this explicitly when you interpret the result.
--- solution ---
**Reference approach.** For each of 5 folds, fit $\hat\ell$ and $\hat m$ on the other folds and predict on the held-out fold. Compute the residuals, then $\hat\theta$ and its standard error from all out-of-fold residuals. Repeat the random fold assignment 5–10 times and take the median. For the interactive model, fit $\E[Y \mid D = d, X]$ separately for $d = 0, 1$ and the propensity score, and average the AIPW score.

**Checkpoints.**

- The naive difference in means is about \$19,560, far larger than the adjusted estimates, because eligible households have higher incomes.
- In the simulation, the plug-in random forest estimate is visibly biased (often toward zero) and its confidence intervals undercover; DML with cross-fitting is centered on the true $\theta$ with close to nominal coverage.
- On the 401(k) data, partially linear DML gives estimates of roughly \$8,000–9,000 with standard errors of about \$1,300 for all reasonable learners. The DoubleML documentation reports, for example, about \$8,975 with lasso, \$8,910 with random forests and \$8,340 with boosting. The interactive model gives similar values (roughly \$7,800–9,000).
- A lasso with only main effects (no polynomial terms) gives a noticeably smaller estimate (about \$5,700 in the DoubleML example), which shows that the nuisance model must be flexible enough.

**Common pitfalls.**

- Using in-sample nuisance predictions, which reintroduces overfitting bias.
- Reporting one random split; estimates move by several hundred dollars between splits, so aggregate over repetitions.
- Propensity scores near 0 or 1 in the interactive model, which blow up the variance; trim them and report how many observations were affected.
- Interpreting the effect as causal without discussing the conditional ignorability assumption.
--- notes ---
- Chernozhukov et al. (2018), [Double/Debiased Machine Learning for Treatment and Structural Parameters](https://arxiv.org/abs/1608.00060), *The Econometrics Journal* 21(1).
- [DoubleML documentation](https://docs.doubleml.org/stable/index.html), including the [401(k) example](https://docs.doubleml.org/stable/examples/py_double_ml_pension.html).
- Poterba, Venti and Wise (1995), "Do 401(k) contributions crowd out other personal saving?", *Journal of Public Economics* 58.
- Chernozhukov et al., [*Applied Causal Inference Powered by ML and AI*](https://causalml-book.org/), free online, Chapters 4 and 10.

=== PROBLEM ===
id: ph-uplift-hillstrom
type: project
difficulty: 7
category: data-science
title: Uplift Modeling for an Email Campaign
source: Original
url: https://blog.minethatdata.com/2008/03/minethatdata-e-mail-analytics-and-data.html
tags: uplift modeling, causal inference, marketing, heterogeneous effects
time: 1 day
--- statement ---
**Goal.** Build models that predict which customers an email will actually influence, evaluate them honestly with Qini and uplift curves on a randomized experiment, and turn the result into a targeting policy.

**Background.** Uplift modeling estimates the conditional average treatment effect $\tau(x) = \E[Y \mid T = 1, X = x] - \E[Y \mid T = 0, X = x]$ and targets customers with the largest $\tau(x)$, rather than those most likely to buy. Since no customer is seen both treated and untreated, evaluation compares treated and control customers within groups ranked by the model's score. The Hillstrom dataset is a randomized experiment with 64,000 customers split equally between a men's email, a women's email and no email. Compute: a laptop CPU.

**Milestones.**

1. Load the [Hillstrom data](http://www.minethatdata.com/Kevin_Hillstrom_MineThatData_E-MailAnalytics_DataMiningChallenge_2008.03.20.csv). Verify randomization with a covariate balance table, then compute the average effect of each email on visits, conversions and spend, with confidence intervals.
2. Restrict to the women's email versus no email with the visit outcome. Split into training and test sets stratified by treatment.
3. Implement four uplift models: the S-learner (one model with treatment as a feature), the T-learner (one model per arm), the class-transformation approach ($Z = YT + (1-Y)(1-T)$ with equal arm sizes) and the X-learner, each with gradient boosting or logistic regression as the base learner.
4. Implement the uplift curve, the Qini curve and the area between each and the random-targeting line, and the uplift in the top 10%, 30% and 50% of customers ranked by each model.
5. Use bootstrap resampling of the test set to put confidence intervals on the Qini coefficients and decide which differences between models are real.
6. Choose a targeting policy: given a cost per email and a value per visit, pick the fraction of customers to email and estimate the gain over emailing everyone and over emailing no one.

**Deliverable.** A notebook with the effect estimates, the uplift and Qini curves for all models with bootstrap intervals, and a one-paragraph targeting recommendation.

**Stretch goals.**

- Compare with causal forests (`econml` or `grf`) and with `scikit-uplift` or `causalml` implementations of the same learners.
- Repeat with the conversion and spend outcomes, where the signal is much weaker, and discuss whether any model beats random targeting.
--- hint ---
Uplift in the top fraction $q$: rank test customers by predicted uplift, take the top $q$, and compute the difference in visit rate between treated and control customers inside that group. The Qini curve at $k$ customers is $Y_T(k) - Y_C(k)\,N_T(k)/N_C(k)$, where $Y$ counts visits and $N$ counts customers in each arm among the top $k$.
--- hint ---
Individual uplift scores are very noisy. Most of the value comes from ranking: check that the treated-minus-control difference rises from the bottom decile to the top decile of predicted uplift.
--- hint ---
Use the same random seed and the same test set for all models, and remember that the model with the best accuracy at predicting visits is not necessarily the best at ranking uplift.
--- solution ---
**Reference approach.** Treat the experiment as the ground truth: because treatment is randomized, the uplift within any group defined by pre-treatment features is estimated without bias by the difference in means. For the T-learner, fit $\hat\mu_1$ on treated and $\hat\mu_0$ on controls and score $\hat\mu_1 - \hat\mu_0$. For the X-learner, impute individual effects $Y - \hat\mu_0(X)$ for treated and $\hat\mu_1(X) - Y$ for controls, fit a model to each, and combine with the propensity (0.5 here).

**Checkpoints.**

- Visit rates: about 10.6% with no email, 15.1% with the women's email and 18.3% with the men's email. Conversion rates: about 0.57%, 0.88% and 1.25%. Average spend: about \$0.65, \$1.08 and \$1.42.
- For the women's email and visits, the average effect is about 4.5 percentage points. A T-learner typically finds a top 30% with an uplift of around 6 percentage points, roughly 1.5 times the average; random targeting gives the average.
- Simple logistic-regression learners are competitive with gradient boosting here (in one 70/30 split, a logistic T-learner ranked slightly better than a boosted one), because the effect heterogeneity is weak and boosting mostly fits noise in it.
- Bootstrap intervals on the Qini coefficients overlap for most pairs of reasonable models; differences between models are much smaller than the difference between any model and random targeting.
- For conversions and spend, uplift curves are close to the random line and confidence intervals are wide.

**Common pitfalls.**

- Evaluating uplift models by classification metrics such as AUC for predicting visits.
- Using the class-transformation approach without correcting for unequal treatment and control sizes.
- Reporting a single Qini number without uncertainty; with a few thousand conversions, differences between models are often noise.
--- notes ---
- Kevin Hillstrom, [MineThatData E-Mail Analytics and Data Mining Challenge](https://blog.minethatdata.com/2008/03/minethatdata-e-mail-analytics-and-data.html) (2008).
- Radcliffe (2007), "Using control groups to target on predicted lift: Building and assessing uplift models", *Direct Marketing Analytics Journal*.
- Künzel et al. (2019), [Metalearners for estimating heterogeneous treatment effects using machine learning](https://arxiv.org/abs/1706.03461), the X-learner paper.
- Gutierrez and Gérardy (2017), [Causal Inference and Uplift Modeling: A Review of the Literature](https://proceedings.mlr.press/v67/gutierrez17a.html).
- [scikit-uplift](https://github.com/maks-sh/scikit-uplift) and [causalml](https://github.com/uber/causalml).
