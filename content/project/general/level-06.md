Projects, difficulty 6: solid weekend-afternoon projects (5–8 hours for the target solver).

=== PROBLEM ===
id: ph-bpe-tokenizer
type: project
difficulty: 6
category: from-scratch
title: Byte-Level BPE Tokenizer That Matches GPT-2
source: Original
url: https://arxiv.org/abs/1508.07909
tags: nlp, tokenization, bpe, compression
time: 5–7 hr
--- statement ---
**Goal.** Write a byte-level byte-pair-encoding (BPE) tokenizer from scratch: train it, encode and decode with it, and then load GPT-2's published merges into your encoder and reproduce GPT-2's tokenization exactly.

**Background.** BPE (Sennrich et al., 2016) starts from a base alphabet and repeatedly merges the most frequent adjacent pair into a new token. GPT-2 runs BPE on raw UTF-8 bytes, so any string can be encoded, and it first splits text into chunks with a regular expression so that merges never cross word or punctuation boundaries. Compute: a laptop CPU is enough.

**Milestones.**

1. Train a byte-level BPE on the first 90% of [TinyShakespeare](https://raw.githubusercontent.com/karpathy/char-rnn/master/data/tinyshakespeare/input.txt) with no pre-splitting. Show that `decode(encode(s)) == s` for random Unicode strings, including emoji and Chinese text.
2. Add GPT-2-style regex pre-splitting. Train vocabularies of 512, 1,024, 2,048 and 4,096 tokens and plot held-out bytes per token against vocabulary size, with and without pre-splitting.
3. Make training fast: count pairs over unique chunks weighted by frequency, and update pair counts incrementally after each merge. Training a 4,096-token vocabulary on the 1 MB training split should take well under a minute in Python.
4. Load GPT-2's `vocab.json` and `merges.txt` (from the Hugging Face `gpt2` repository) into your encoder. Encode 10,000 lines of varied text and match `tiktoken.get_encoding("gpt2")` token for token, with zero mismatches.
5. Encode all of TinyShakespeare with your GPT-2 encoder and report the token count and bytes per token.

**Deliverable.** A small library (`train`, `encode`, `decode`, `save`, `load`) with unit tests, the compression plot, the tiktoken comparison script, and a half-page write-up of what pre-splitting changes.

**Stretch goals.**

- Support special tokens such as `<|endoftext|>` that are never split or merged.
- Load the `cl100k_base` pattern and ranks and match tiktoken on that encoding too.
- Compare token counts for the same paragraph in English, Spanish, Hindi and Chinese and explain the differences.
--- hint ---
Represent a training word as a tuple of token ids and keep a `Counter` of words. A merge only changes words that contain the chosen pair, so keep an index from each pair to the words that contain it.
--- hint ---
To encode with a trained or loaded tokenizer, repeatedly find the adjacent pair with the lowest merge rank and merge it, until no pair in the chunk has a rank. Training order and rank order are the same thing.
--- hint ---
GPT-2's files store tokens as printable strings, not bytes: each byte is mapped to a visible Unicode character by the `bytes_to_unicode` function in OpenAI's `encoder.py`. You must invert that mapping before comparing. The GPT-2 split pattern uses `\p{L}` and `\p{N}`, so use the third-party `regex` module, not `re`.
--- solution ---
**Reference approach.** Training: pre-split the text, count unique chunks, convert each to a list of byte values, then loop: count pairs (weighted by chunk frequency), take the most frequent, assign it the next id, and rewrite every chunk containing it. With an inverted index from pair to chunks and incremental count updates, each merge touches only the affected chunks. Decoding is concatenating the byte strings of the tokens and calling `.decode("utf-8", errors="replace")`. Encoding is per chunk: merge the lowest-ranked pair until none remain, and cache results for frequent chunks.

**Checkpoints.**

- Held-out compression on the last 10% of TinyShakespeare, with ASCII-letter pre-splitting, is roughly 1.9 bytes per token at 512 tokens, 2.3 at 1,024, 2.6 at 2,048 and 2.9 at 4,096. Without pre-splitting, many tokens span word boundaries (such as `d the` or a period followed by a newline); compare how much of their gain on the training text survives on held-out text.
- The GPT-2 tokenizer turns the 1,115,394 characters of TinyShakespeare into 338,025 tokens (the same count nanoGPT's `prepare.py` prints for its train and validation splits together), about 3.3 bytes per token. Shakespearean English compresses worse than modern web text, where GPT-2 gets about 4 bytes per token.
- After the GPT-2 milestone, a correct implementation shows zero mismatches against tiktoken on code, numbers, accented text and runs of whitespace.

**Common pitfalls.**

- Merging in a single left-to-right greedy pass during encoding instead of by rank. This gives different tokens from GPT-2 on words where two candidate merges overlap.
- Forgetting the byte-to-Unicode mapping, so tokens containing a leading space (stored as `Ġ`) never match.
- Using `re` instead of `regex`, which silently changes how non-ASCII letters are split.
- Splitting on whitespace with `\s+` without the `\s+(?!\S)` alternative, which changes how runs of spaces before a word are tokenized.
--- notes ---
- Sennrich, Haddow and Birch (2016), [Neural Machine Translation of Rare Words with Subword Units](https://arxiv.org/abs/1508.07909).
- Radford et al. (2019), [Language Models are Unsupervised Multitask Learners](https://cdn.openai.com/better-language-models/language_models_are_unsupervised_multitask_learners.pdf), Section 2.2 describes byte-level BPE.
- OpenAI's original [GPT-2 `encoder.py`](https://github.com/openai/gpt-2/blob/master/src/encoder.py) with `bytes_to_unicode` and the split pattern.
- [tiktoken](https://github.com/openai/tiktoken) for the reference encodings, and Karpathy's [minbpe](https://github.com/karpathy/minbpe) for a clean reference implementation with the same milestones.
- GPT-2 tokenizer files: [huggingface.co/openai-community/gpt2](https://huggingface.co/openai-community/gpt2/tree/main).

=== PROBLEM ===
id: ph-word2vec-sgns
type: project
difficulty: 6
category: from-scratch
title: Word2vec Skip-Gram with Negative Sampling on Text8
source: Original
url: https://arxiv.org/abs/1310.4546
tags: nlp, embeddings, word2vec, numpy
time: 6–8 hr
--- statement ---
**Goal.** Implement skip-gram with negative sampling (SGNS) yourself, train it on the text8 corpus, and evaluate the vectors on word analogies and word similarity against a reference implementation.

**Background.** Word2vec (Mikolov et al., 2013) learns a vector for each word by training a logistic classifier to tell real (center, context) pairs from pairs whose context word is drawn from a noise distribution. Three details matter a lot: subsampling of frequent words, the unigram distribution raised to the 3/4 power for negatives, and a linearly decaying learning rate. Compute: a laptop CPU is enough; a GPU makes a PyTorch version faster but is not needed.

**Milestones.**

1. Load [text8](http://mattmahoney.net/dc/text8.zip) (about 17 million tokens), keep words with count at least 5 (about 71,000 words), and implement frequent-word subsampling.
2. Implement SGNS with two embedding tables (input and output vectors), a dynamic window of up to 5 words, and 5 negatives per positive pair. Write the gradient updates by hand; do not use an autograd library's embedding optimizer.
3. Train 100- to 300-dimensional vectors for at least 3 epochs. Show that the training loss falls and that nearest neighbors of words such as `france`, `computer`, `king` and `three` make sense.
4. Evaluate on the Google analogy set (`questions-words.txt`) using 3CosAdd, restricted to the 30,000 most frequent words, and report semantic, syntactic and total accuracy.
5. Evaluate Spearman correlation on [WordSim-353](https://aclweb.org/aclwiki/WordSimilarity-353_Test_Collection_(State_of_the_art)).
6. Train `gensim.models.Word2Vec` with the same settings and compare. Then run one ablation: turn off subsampling or use uniform negatives, and measure the change.

**Deliverable.** Your training code, a table comparing your vectors with gensim on both benchmarks, the ablation result, and a short note on speed (pairs processed per second).

**Stretch goals.**

- Implement CBOW and compare with skip-gram on semantic and syntactic analogies separately.
- Show empirically that SGNS approximately factorizes a shifted PMI matrix (Levy and Goldberg, 2014): compare your dot products with $\mathrm{PMI}(w, c) - \log k$ for frequent pairs.
--- hint ---
Vectorize over mini-batches of (center, context) pairs. For a batch, gather the input vectors, the positive output vectors and $k$ negative output vectors, compute all scores with one batched matrix product, and scatter the updates back with `np.add.at`.
--- hint ---
Mikolov's subsampling keeps a word with probability $\min\!\big(1, \sqrt{t/f(w)} + t/f(w)\big)$ in the C code, with $t \approx 10^{-4}$ for text8, where $f(w)$ is the word's relative frequency. Build a large table of word ids drawn from the unigram$^{3/4}$ distribution once, and sample negatives by indexing into it.
--- hint ---
Initialize the input vectors with small uniform noise and the output vectors with zeros, as the C code does. Normalize vectors before computing analogies, and exclude the three question words from the candidate answers.
--- solution ---
**Reference approach.** For each center word $w$ with context $c$ and negatives $n_1, \dots, n_k$, the loss is
$$
-\log \sigma(u_c^\top v_w) - \sum_{i=1}^{k} \log \sigma(-u_{n_i}^\top v_w),
$$
where $v$ are input vectors and $u$ are output vectors. The gradient with respect to $v_w$ is $(\sigma(u_c^\top v_w) - 1)u_c + \sum_i \sigma(u_{n_i}^\top v_w) u_{n_i}$, and similarly for the $u$'s. Use plain SGD with learning rate decaying linearly from 0.025 to about 0. After training, use the input vectors (or the sum of input and output vectors) as embeddings.

**Checkpoints.**

- Nearest neighbors of `france` should include other countries and French cities; `three` should give other small numbers.
- On text8 with 100–300 dimensions and 3–5 epochs, total analogy accuracy on the 30,000-word restricted set is roughly 25–40%. Semantic categories such as capital–country do much better (often 60–80%) than syntactic categories such as adjective-to-adverb. Treat gensim run with the same hyperparameters as the yardstick: your implementation should be within a few points of it.
- WordSim-353 Spearman correlation should be roughly 0.6–0.7.
- Turning off subsampling typically costs several points of analogy accuracy and slows training, because most pairs then involve words like `the` and `of`.

**Common pitfalls.**

- Using `+=` with fancy indexing in NumPy, which silently drops repeated indices; use `np.add.at` or sort and aggregate.
- Forgetting to exclude the three question words from the candidate answers. The nearest vector to $b - a + a^*$ is then usually $b$ or $a^*$ itself, and accuracy collapses.
- Comparing with published numbers trained on billions of words. Text8 is small, and absolute scores are much lower than in the original paper.
--- notes ---
- Mikolov et al. (2013), [Efficient Estimation of Word Representations in Vector Space](https://arxiv.org/abs/1301.3781), and [Distributed Representations of Words and Phrases and their Compositionality](https://arxiv.org/abs/1310.4546).
- The original C code and `questions-words.txt`: [github.com/tmikolov/word2vec](https://github.com/tmikolov/word2vec).
- Goldberg and Levy (2014), [word2vec Explained](https://arxiv.org/abs/1402.3722), a clear derivation of the SGNS objective.
- Levy and Goldberg (2014), [Neural Word Embedding as Implicit Matrix Factorization](https://papers.nips.cc/paper/5477-neural-word-embedding-as-implicit-matrix-factorization).
- [gensim Word2Vec documentation](https://radimrehurek.com/gensim/models/word2vec.html).

=== PROBLEM ===
id: ph-cnn-numpy
type: project
difficulty: 6
category: from-scratch
title: Convolutional Network in Pure NumPy
source: Original
url: https://cs231n.github.io/convolutional-networks/
tags: deep learning, cnn, backpropagation, numpy
time: 6–8 hr
--- statement ---
**Goal.** Build a small convolutional neural network using only NumPy, including the forward and backward passes of every layer, and train it to about 99% test accuracy on MNIST.

**Background.** A convolution layer is a matrix multiplication in disguise: unfold every receptive field into a column (im2col), multiply by the flattened filters, and fold back. The backward pass is the same idea in reverse (col2im). Getting this right, fast and verified by gradient checking is the core of the project. Compute: a laptop CPU; one epoch of a LeNet-sized network should take a few minutes at most.

**Milestones.**

1. Implement layers as classes with `forward` and `backward`: `Conv2d` (with stride and padding), `ReLU`, `MaxPool2d`, `Flatten`, `Linear`, and softmax cross-entropy loss.
2. Gradient-check every layer against centered finite differences in float64 on tiny random inputs. Report the maximum relative error (it should be below $10^{-6}$).
3. Implement SGD with momentum and Adam, with weight decay.
4. Train a network of the form conv(32, 3×3) → ReLU → pool → conv(64, 3×3) → ReLU → pool → linear(128) → ReLU → linear(10) on [MNIST](https://huggingface.co/datasets/ylecun/mnist) and reach at least 99.0% test accuracy.
5. Train the same network on [Fashion-MNIST](https://github.com/zalandoresearch/fashion-mnist) and report test accuracy.
6. Profile one training step and make the convolution at least 10 times faster than a naive four-loop version, using im2col with `np.lib.stride_tricks.sliding_window_view` or `as_strided`.

**Deliverable.** The library, the gradient-check report, training curves for both datasets, and a visualization of the first-layer filters.

**Stretch goals.**

- Add batch normalization and dropout, and measure their effect.
- Train on CIFAR-10 and report accuracy (expect roughly 65–75% with a small network and no augmentation, at a few minutes per epoch).
- Verify your outputs against `torch.nn.functional.conv2d` on random inputs.
--- hint ---
With input of shape $(N, C, H, W)$ and filters $(F, C, k, k)$, im2col produces a matrix of shape $(N \cdot H_{out} \cdot W_{out},\ C k^2)$. The forward pass is one matrix product with the filters reshaped to $(C k^2, F)$. Keep the column matrix from the forward pass for the backward pass.
--- hint ---
For max pooling, store the argmax mask in the forward pass and route the gradient only to the winning positions. For col2im, overlapping windows must add their gradients; `np.add.at` handles this.
--- hint ---
Use He initialization for layers followed by ReLU, normalize pixel values to zero mean and unit variance, and start with Adam at a learning rate of about $10^{-3}$ with batch size 64–128.
--- solution ---
**Reference approach.** Write each layer to cache what it needs in `forward` and return the gradient with respect to its input in `backward`, accumulating parameter gradients in attributes. For convolution, the backward pass is: `dW = cols.T @ dout_flat` (reshaped), `db = dout_flat.sum(0)`, and `dcols = dout_flat @ W_flat.T` followed by col2im. Fuse softmax and cross-entropy so the gradient is simply `(probs - onehot) / N`, which is also numerically stable.

**Checkpoints.**

- Gradient checks: relative errors around $10^{-8}$ to $10^{-10}$ in float64. Errors near $10^{-2}$ mean a bug, most often in col2im or the pooling mask.
- MNIST: the network above reaches about 98.5% after one epoch and 99.0–99.3% after 3–5 epochs with Adam.
- Fashion-MNIST: about 90–92% test accuracy for the same network.
- First-layer filters look like edge and stroke detectors after training on MNIST.

**Common pitfalls.**

- Mixing up the order of axes between im2col and the filter reshape. The network still trains a little, which makes this bug hard to see; the gradient check catches it.
- Running gradient checks in float32, where finite differences are too noisy to be useful.
- Applying weight decay to biases, or forgetting to divide the loss by the batch size, which changes the effective learning rate.
- Training in float64 throughout. Use float32 for training; it is about twice as fast.
--- notes ---
- [CS231n notes on convolutional networks](https://cs231n.github.io/convolutional-networks/), including the im2col trick.
- LeCun et al. (1998), [Gradient-Based Learning Applied to Document Recognition](http://yann.lecun.com/exdb/publis/pdf/lecun-98.pdf).
- Xiao, Rasul and Vollgraf (2017), [Fashion-MNIST](https://arxiv.org/abs/1708.07747).
- He et al. (2015), [Delving Deep into Rectifiers](https://arxiv.org/abs/1502.01852), for He initialization.

=== PROBLEM ===
id: ph-poisson-negbin-irls
type: project
difficulty: 6
category: model-families
title: Poisson and Negative Binomial GLMs for Bike-Sharing Counts
source: Original
url: https://archive.ics.uci.edu/dataset/275/bike+sharing+dataset
tags: statistics, glm, irls, count data, overdispersion
time: 5–7 hr
--- statement ---
**Goal.** Implement iteratively reweighted least squares (IRLS) for generalized linear models, fit Poisson and negative binomial regressions to hourly bike-rental counts, and decide from evidence which model is appropriate.

**Background.** A Poisson GLM with log link assumes the variance equals the mean. Rental counts are far more variable than that, which makes Poisson standard errors too small. The negative binomial (NB2) model adds a dispersion parameter $\alpha$ with $\Var(Y) = \mu + \alpha \mu^2$. Compute: a laptop CPU.

**Milestones.**

1. Load `hour.csv` from the [UCI Bike Sharing dataset](https://archive.ics.uci.edu/dataset/275/bike+sharing+dataset) (17,379 hourly records from 2011–2012). Plot count against hour separately for working days and non-working days.
2. Implement IRLS for a GLM with a canonical link: the working response, the weights, and the weighted least-squares step via a QR or Cholesky solve. Stop on a relative change in deviance below $10^{-10}$.
3. Fit a Poisson GLM of `cnt` on hour, weekday, month, weather situation, year, holiday, working day, temperature, humidity and wind speed (categoricals as dummies). Match `statsmodels` coefficients and standard errors to at least 6 significant digits.
4. Diagnose overdispersion: Pearson $\chi^2$ divided by residual degrees of freedom, and a plot of squared residuals against fitted means.
5. Add the hour × working-day interaction. Then fit NB2: estimate $\alpha$ by maximizing the profile likelihood (an outer one-dimensional search around an inner IRLS), and compare standard errors with Poisson and quasi-Poisson.
6. Split by time (train on the first 75% of days, test on the rest) and compare held-out mean negative log-likelihood and RMSE for Poisson and NB2.

**Deliverable.** Your IRLS code, a coefficient table comparing models, the dispersion diagnostics, the held-out comparison, and a one-paragraph recommendation.

**Stretch goals.**

- Model `casual` riders, which are zero in about 9% of hours, and test whether a zero-inflated Poisson or a hurdle model improves on NB2 (Vuong test or held-out likelihood).
- Replace the hour dummies with a cyclic cubic spline and compare effective degrees of freedom.
--- hint ---
For a log-link Poisson GLM, IRLS solves the weighted least-squares problem with weights $w_i = \mu_i$ and working response $z_i = \eta_i + (y_i - \mu_i)/\mu_i$. Start from $\mu_i = y_i + 0.5$ rather than from zero coefficients.
--- hint ---
For NB2 with fixed $\alpha$, the log link is not canonical, but IRLS still works with weights $w_i = \mu_i / (1 + \alpha \mu_i)$ and the same working response. Wrap this in a one-dimensional optimizer over $\log \alpha$.
--- hint ---
Quasi-Poisson keeps the Poisson coefficients and multiplies the standard errors by $\sqrt{\hat\phi}$, where $\hat\phi$ is Pearson $\chi^2$ over residual degrees of freedom.
--- solution ---
**Reference approach.** One IRLS loop serves both families: compute $\eta = X\beta$, $\mu = e^\eta$, weights and working response, solve $(X^\top W X)\beta = X^\top W z$, repeat. Standard errors come from $(X^\top W X)^{-1}$ at convergence. For NB2, profile out $\alpha$: for each candidate $\alpha$, run IRLS and evaluate the full NB log-likelihood (with `scipy.special.gammaln`), then pick the maximizer.

**Checkpoints.**

- Mean hourly count is about 189 with variance about 33,000, so the raw data are already far from Poisson.
- Main-effects Poisson model: Pearson $\chi^2$/df is about 33. Adding the hour × working-day interaction (commuting peaks only on working days) brings it down to about 14, still far above 1.
- NB2 with the interaction: $\hat\alpha \approx 0.10$, and AIC drops from about 361,000 (Poisson) to about 173,000.
- On the time-based split, held-out mean negative log-likelihood is about 14 nats per hour for Poisson and about 5.4 for NB2. RMSE is similar for both (around 80), because the means are similar; the difference is in calibrated uncertainty.
- Poisson standard errors are roughly 3–4 times too small compared with quasi-Poisson.

**Common pitfalls.**

- Evaluating models only by RMSE, which cannot distinguish Poisson from NB2 because they predict similar means.
- Random train/test splits of hourly data, which leak information from neighboring hours; split by date.
- Treating hour or month as a numeric variable, which forces a monotone effect on a strongly non-monotone pattern.
- Including both `temp` and `atemp`, which are almost collinear.
--- notes ---
- Fanaee-T and Gama (2014), [Event labeling combining ensemble detectors and background knowledge](https://link.springer.com/article/10.1007/s13748-013-0040-3), the source of the dataset.
- McCullagh and Nelder, *Generalized Linear Models* (2nd ed., 1989), Chapter 2 for IRLS.
- Cameron and Trivedi, *Regression Analysis of Count Data* (2nd ed., 2013), for NB2, overdispersion tests and zero-inflated models.
- [statsmodels GLM documentation](https://www.statsmodels.org/stable/glm.html) for the reference fits.

=== PROBLEM ===
id: ph-hmm-baum-welch
type: project
difficulty: 6
category: model-families
title: Hidden Markov Models with Baum–Welch on Text and Returns
source: Original
url: https://www.cs.sjsu.edu/~stamp/RUA/HMM.pdf
tags: hmm, em algorithm, time series, unsupervised learning
time: 6–8 hr
--- statement ---
**Goal.** Implement the forward–backward algorithm, Baum–Welch (EM) and Viterbi decoding for hidden Markov models, then use them to rediscover vowels and consonants from raw English text and to find volatility regimes in stock returns.

**Background.** An HMM has hidden states following a Markov chain and observations drawn from a state-dependent distribution. Baum–Welch alternates between computing state posteriors with forward–backward and re-estimating parameters from them. A classic experiment (Cave and Neuwirth, 1980) trains a two-state HMM on letters of English text and finds that the states separate vowels from consonants with no supervision. Compute: a laptop CPU.

**Milestones.**

1. Implement scaled forward–backward for a discrete-emission HMM, returning the log-likelihood, state posteriors $\gamma_t(i)$ and pair posteriors $\xi_t(i, j)$. Check the log-likelihood against brute-force enumeration on a sequence of length 6.
2. Implement Baum–Welch and show that the log-likelihood never decreases across iterations.
3. Take 50,000–200,000 characters of [text8](http://mattmahoney.net/dc/text8.zip) (26 letters plus space). Train a 2-state HMM from several random initializations and print the emission probabilities by state. Then try 3 and 4 states and describe what the extra states capture.
4. Implement Viterbi decoding in log space.
5. Add Gaussian emissions and fit 2- and 3-state models to daily S&P 500 log returns (for example the [FRED SP500 series](https://fred.stlouisfed.org/series/SP500), which covers the last ten years). Report each state's mean, standard deviation and expected duration $1/(1 - a_{ii})$, and plot the Viterbi path over the price series.
6. Compare your fitted Gaussian HMM with `hmmlearn.hmm.GaussianHMM` started from the same parameters: the final log-likelihoods should agree to about $10^{-6}$ relative.

**Deliverable.** The HMM code, the emission table for the text model, the regime plot, and a short discussion of model selection (for example BIC for 2 versus 3 states).

**Stretch goals.**

- Generate text from the trained letter HMM and from a bigram model with the same number of parameters, and compare per-character log-likelihood on held-out text.
- Add a Student-t emission model for returns and compare held-out likelihood with the Gaussian model.
--- hint ---
Normalize the forward variables at each time step and keep the scaling constants $c_t$; the log-likelihood is $\sum_t \log c_t$. Use the same constants for the backward pass so that $\gamma_t(i) = \alpha_t(i)\beta_t(i)$ needs no further normalization.
--- hint ---
EM for HMMs has many poor local optima. Use 10 or more random restarts and keep the run with the highest log-likelihood. Initialize emission rows near uniform with small random perturbations; exactly uniform rows are a fixed point.
--- hint ---
For returns, multiply log returns by 100 so they are in percent, and put a small floor on the variances to stop one state from collapsing onto a single day.
--- solution ---
**Reference approach.** Store $\alpha$ and $\beta$ as $T \times N$ arrays and vectorize each time step as a matrix–vector product with the transition matrix. The M-step is: initial distribution $\pi = \gamma_1$; transitions $a_{ij} = \sum_t \xi_t(i,j) / \sum_t \gamma_t(i)$; discrete emissions $b_i(k) = \sum_{t: o_t = k} \gamma_t(i) / \sum_t \gamma_t(i)$; Gaussian emissions use $\gamma$-weighted means and variances.

**Checkpoints.**

- Text, 2 states: one state puts almost all its emission mass on `a e i o u` (and often space), the other on consonants. The transition matrix shows strong alternation: from the vowel state the chain usually moves to the consonant state. This is the result reported by Cave and Neuwirth and reproduced in Stamp's tutorial.
- Text, more states: a third state typically takes the space character or splits consonants by position in the word (for example letters that start words versus letters that follow vowels).
- Returns, 2 states: a calm state with daily standard deviation around 0.6–0.9% and expected duration of months, and a turbulent state with standard deviation around 1.5–3%, active in periods such as March 2020 and 2022. Means are close to zero in both states and not well determined.
- Log-likelihood increases monotonically. A decrease means a bug in the M-step or in scaling.

**Common pitfalls.**

- Computing likelihoods without scaling, which underflows to zero after a few hundred steps.
- Off-by-one errors in $\xi_t$, which runs from $t = 1$ to $T - 1$.
- Label switching: state 0 in one run may be state 1 in another, so sort states (for example by variance) before comparing.
- Interpreting a regime model fit in-sample as a trading signal. The Viterbi path uses future data.
--- notes ---
- Rabiner (1989), [A Tutorial on Hidden Markov Models and Selected Applications in Speech Recognition](https://www.cs.ubc.ca/~murphyk/Bayes/rabiner.pdf).
- Mark Stamp, [A Revealing Introduction to Hidden Markov Models](https://www.cs.sjsu.edu/~stamp/RUA/HMM.pdf), which includes the English-text experiment.
- Cave and Neuwirth (1980), "Hidden Markov models for English", in *Hidden Markov Models for Speech*, IDA-CRD, Princeton.
- [hmmlearn](https://github.com/hmmlearn/hmmlearn) for reference implementations.
- Zucchini, MacDonald and Langrock, *Hidden Markov Models for Time Series: An Introduction Using R* (2nd ed., 2016), for more applications.

=== PROBLEM ===
id: ph-gp-mauna-loa
type: project
difficulty: 6
category: model-families
title: Gaussian Process Regression with Kernel Learning on CO₂ Data
source: Original
url: https://gaussianprocess.org/gpml/chapters/RW5.pdf
tags: gaussian processes, kernels, bayesian, time series
time: 6–8 hr
--- statement ---
**Goal.** Implement Gaussian process (GP) regression from scratch, learn kernel hyperparameters by maximizing the log marginal likelihood, and reproduce the classic Mauna Loa CO₂ model and forecast.

**Background.** A GP prior with kernel $k$ and Gaussian noise gives a closed-form posterior and a closed-form log marginal likelihood
$$
\log p(y \mid X, \theta) = -\tfrac12 y^\top K_\theta^{-1} y - \tfrac12 \log\det K_\theta - \tfrac{n}{2}\log 2\pi,
$$
which can be maximized over the kernel hyperparameters $\theta$. Rasmussen and Williams (Section 5.4.3) model the Mauna Loa series with a sum of four kernels: a long-term trend, a decaying seasonal component, medium-term irregularities and noise. Compute: a laptop CPU.

**Milestones.**

1. Implement GP prediction (posterior mean and variance) with a Cholesky factorization, for any kernel given as a function. Test on a 1-D toy problem by comparing with `sklearn.gaussian_process.GaussianProcessRegressor` using fixed hyperparameters.
2. Implement the log marginal likelihood and its gradient with respect to log-hyperparameters, either analytically ($\tfrac12 \operatorname{tr}\big((\alpha\alpha^\top - K^{-1})\,\partial K / \partial\theta\big)$ with $\alpha = K^{-1}y$) or with JAX or PyTorch. Check the gradient by finite differences.
3. Download monthly mean CO₂ at Mauna Loa from [NOAA GML](https://gml.noaa.gov/ccgg/trends/data.html). Fit the four-part kernel (RBF trend, RBF × periodic seasonal, rational quadratic, RBF + white noise) by L-BFGS from several starting points, training on data up to the end of 2003.
4. Report the learned hyperparameters with interpretations (trend length scale in years, seasonal decay time, noise level in ppm).
5. Forecast 2004 to today, plot the posterior mean and 95% interval against the actual data, and report the fraction of actual months inside the interval.
6. Refit on all data and forecast to 2040.

**Deliverable.** Code, the hyperparameter table, the two forecast plots, and a paragraph on where the model is overconfident or underconfident.

**Stretch goals.**

- Compare the learned model against a model with only the trend and seasonal components using the log marginal likelihood, and explain what the rational quadratic term adds.
- Use a structured approximation (for example inducing points or the Kronecker structure of a regular grid) to fit the weekly series, which is about four times longer.
--- hint ---
Optimize over the logarithms of all hyperparameters, so that they stay positive and the problem is better scaled. Add a small jitter (around $10^{-6}$ times the signal variance) to the diagonal before the Cholesky factorization.
--- hint ---
Subtract the mean of the training targets before fitting (or use a constant mean function), and measure time in years so that the seasonal period is exactly 1 and length scales are readable.
--- hint ---
Use about 10 random restarts. Some local optima explain the seasonal pattern with the rational quadratic term instead of the periodic one and have a visibly worse marginal likelihood.
--- solution ---
**Reference approach.** Write each kernel as a function returning both $K$ and its derivatives with respect to its log-parameters, or write the kernel in JAX and let it differentiate. With $L = \operatorname{chol}(K + \sigma^2 I)$, compute $\alpha$ by two triangular solves, the log determinant as $2\sum_i \log L_{ii}$, the predictive mean $K_*^\top \alpha$ and variance $k_{**} - \lVert L^{-1}K_*\rVert^2$. Pass the negative log marginal likelihood and its gradient to `scipy.optimize.minimize(method="L-BFGS-B")`.

**Checkpoints.**

- Rasmussen and Williams report a long-term trend amplitude of about 66 ppm with length scale about 67 years, a seasonal amplitude of about 2.4 ppm whose pattern decays over about 90 years, and noise around 0.2 ppm. Fitting NOAA monthly means from 1958 through 2003 gives similar values: a trend amplitude around 70 ppm with length scale around 68 years, a seasonal amplitude around 2.6 ppm with decay around 90 years, and noise around 0.18–0.19 ppm. The rational quadratic term is the least stable part and varies between optima.
- Forecasts from the 2003 fit are good for a few years (within about 0.1 ppm in 2005) and then fall behind, because the trend kernel cannot anticipate accelerating emissions: roughly 1.5 ppm too low by 2010, 4–5 ppm by 2015, 9 ppm by 2020 and 15 ppm by 2025. Only about half of the months after 2003 fall inside the 95% interval, so the model is overconfident at long horizons.
- Forecast uncertainty grows with horizon, mostly from the trend component: a predictive standard deviation of roughly 1.5 ppm after 6 years and 5 ppm after 20.

**Common pitfalls.**

- Computing $K^{-1}$ explicitly instead of using Cholesky solves, which is slower and numerically worse.
- Optimizing raw hyperparameters with no bounds, which lets length scales go negative or to zero.
- Using a single restart and reporting a poor local optimum.
- Fitting on the raw time axis in fractional years starting at 1958 without centering the targets, so the zero-mean prior pulls forecasts toward zero.
--- notes ---
- Rasmussen and Williams, [*Gaussian Processes for Machine Learning*](https://gaussianprocess.org/gpml/) (2006), Chapter 5 and Section 5.4.3; free online.
- scikit-learn example: [Forecasting of CO2 level on Mona Loa dataset using Gaussian process regression](https://scikit-learn.org/stable/auto_examples/gaussian_process/plot_gpr_co2.html).
- NOAA Global Monitoring Laboratory, [Trends in atmospheric carbon dioxide](https://gml.noaa.gov/ccgg/trends/data.html).
- Duvenaud et al. (2013), [Structure Discovery in Nonparametric Regression through Compositional Kernel Search](https://arxiv.org/abs/1302.4922), for automatic kernel search.

=== PROBLEM ===
id: ph-kan-vs-mlp
type: project
difficulty: 6
category: model-families
title: Kolmogorov–Arnold Networks Versus MLPs
source: Original
url: https://arxiv.org/abs/2404.19756
tags: kan, splines, neural networks, symbolic regression
time: 6–8 hr
--- statement ---
**Goal.** Implement a Kolmogorov–Arnold network (KAN) layer with learnable B-spline activations, and compare KANs with MLPs at matched parameter counts on smooth symbolic functions and on MNIST.

**Background.** A KAN (Liu et al., 2024) replaces each scalar weight of an MLP with a learnable univariate function $\phi_{ij}$, so a layer computes $y_j = \sum_i \phi_{ij}(x_i)$. Each $\phi_{ij}$ is a linear combination of B-spline basis functions on a fixed grid plus a residual term $w\,\mathrm{SiLU}(x)$. The paper claims better accuracy per parameter on smooth scientific functions and better interpretability. Compute: a laptop CPU or a free Colab GPU.

**Milestones.**

1. Implement the B-spline basis of order 3 on a uniform grid with the Cox–de Boor recursion, vectorized over a batch. Test that the basis functions are non-negative and sum to 1 inside the grid.
2. Implement a `KANLayer(in_dim, out_dim, grid_size, order)` in PyTorch with spline coefficients and the SiLU residual, and stack layers into a network.
3. Fit $f(x, y) = \exp(\sin(\pi x) + y^2)$ on $[-1, 1]^2$ with a $[2, 5, 1]$ KAN and with MLPs of similar and larger sizes. Plot test RMSE against parameter count.
4. Implement grid extension: refit a finer grid's coefficients to match the coarse spline by least squares, then continue training. Show the test-loss drops after each extension (grid sizes 3, 5, 10, 20, 50).
5. Repeat the comparison on three equations from the Feynman Symbolic Regression Database (distributed as `feynman_*` datasets in [PMLB](https://github.com/EpistasisLab/pmlb)), for example I.6.20, I.12.11 and II.6.15a.
6. Train a KAN and an MLP with about the same number of parameters on MNIST and compare test accuracy and wall-clock time per epoch.

**Deliverable.** The layer implementation with tests, the RMSE-versus-parameters plots, the MNIST comparison, and a short verdict on when KANs help.

**Stretch goals.**

- Plot each learned $\phi_{ij}$ of the toy model and identify $\sin$ and the square by eye, then fix them symbolically and refine the remaining parameters.
- Add the L1 and entropy sparsity regularization from the paper and prune the network.
--- hint ---
Compute all B-spline bases for a batch at once: start with indicator functions of the grid intervals (order 0) and apply the recursion order by order. The result has shape `(batch, in_dim, grid_size + order)`; contract it with the coefficient tensor using `torch.einsum`.
--- hint ---
Inputs that leave the grid range get zero spline output and only the residual term. Put a normalization (for example a fixed `tanh` or layer normalization) before each layer, or update the grid from the observed input range during training.
--- hint ---
For a fair comparison, count parameters for both models, train both with Adam or L-BFGS to convergence, and tune the MLP's learning rate and width as carefully as the KAN's grid size.
--- solution ---
**Reference approach.** Parameters per KAN edge are $G + k$ spline coefficients plus the residual weight (and optionally a scale), so a $[n_0, n_1, \dots]$ KAN has about $\sum_l n_l n_{l+1}(G + k + 1)$ parameters. Initialize the spline coefficients near zero and the residual weights with Xavier scaling, so the initial network is close to an MLP with SiLU activations. For grid extension, evaluate the old splines on many sample points and solve a least-squares problem for the new coefficients.

**Checkpoints.**

- On $\exp(\sin(\pi x) + y^2)$, a $[2, 5, 1]$ KAN with grid extension should reach test RMSE around $10^{-3}$ or lower with a few hundred parameters, while MLPs of similar size plateau one or two orders of magnitude higher. Large MLPs eventually close much of the gap.
- Test loss drops after each grid extension, until the grid becomes too fine for the training set and test loss starts rising.
- On MNIST, a KAN with about 100,000 parameters reaches roughly 97–98% test accuracy, about the same as an MLP of the same size, while being several times slower per epoch. The paper itself notes that KANs train about 10 times slower than MLPs with the same number of parameters.

**Common pitfalls.**

- Comparing against an untuned MLP, which exaggerates the KAN advantage.
- Letting inputs drift outside the spline grid, so the splines do nothing and the KAN behaves like a SiLU network.
- Computing B-splines with Python loops over samples, which makes training hundreds of times slower.
--- notes ---
- Liu et al. (2024), [KAN: Kolmogorov–Arnold Networks](https://arxiv.org/abs/2404.19756).
- Official implementation: [pykan](https://github.com/KindXiaoming/pykan); a faster reimplementation: [efficient-kan](https://github.com/Blealtan/efficient-kan).
- Udrescu and Tegmark (2020), [AI Feynman: a Physics-Inspired Method for Symbolic Regression](https://arxiv.org/abs/1905.11481), source of the Feynman equations.
- de Boor, *A Practical Guide to Splines* (2001), for the B-spline recursion.

=== PROBLEM ===
id: ph-regex-thompson-nfa
type: project
difficulty: 6
category: engineering
title: Regex Engine with Thompson NFA and Lazy DFA
source: Original
url: https://swtch.com/~rsc/regexp/regexp1.html
tags: regular expressions, automata, parsing, fuzzing
time: 5–8 hr
--- statement ---
**Goal.** Build a regular-expression engine that compiles patterns to a Thompson NFA, matches in time linear in the input, and is differentially tested against Python's `re`.

**Background.** Backtracking engines such as Python's `re`, Perl and PCRE can take exponential time on patterns like `(a?){n}a{n}` against `a` repeated $n$ times. Thompson's 1968 construction turns a regex into an NFA with at most about twice as many states as the pattern has symbols; simulating all active states at once matches in $O(mn)$ time. Caching the sets of NFA states as DFA states on demand (a lazy DFA) makes the common case fast too. Compute: a laptop.

**Milestones.**

1. Write a recursive-descent parser to an abstract syntax tree for literals, `.`, concatenation, `|`, `*`, `+`, `?`, parentheses, character classes such as `[a-z0-9_]` and `[^"]`, escapes (`\d`, `\w`, `\s`, `\.`), and the anchors `^` and `$`. Report syntax errors with a position.
2. Compile the tree to a Thompson NFA with epsilon transitions.
3. Implement simulation with a set of current states (computing epsilon closures) for full match and for search (leftmost match anywhere in the string).
4. Benchmark the pattern `a?` repeated $n$ times followed by `a` repeated $n$ times, on the string of $n$ `a`'s, for $n$ from 5 to 30, against Python's `re`. Plot time on a log scale.
5. Add a lazy DFA: cache transitions between frozen sets of NFA states, with a bound on the cache size. Measure search throughput in MB/s on a large text file (for example the 100 MB text8 corpus) with a pattern such as `[a-z]+ing `.
6. Write a fuzzer that generates random patterns over a small alphabet and random strings, and checks that your full-match result equals `re.fullmatch(...) is not None`. Run at least 100,000 cases with no disagreements.

**Deliverable.** The engine, the benchmark plot, the throughput numbers and the fuzzer.

**Stretch goals.**

- Implement submatch extraction with a Pike VM, matching Python's group semantics for leftmost-first alternation.
- Support counted repetition `{m,n}` and explain why it can blow up the NFA size.
--- hint ---
Parse with one function per precedence level: alternation (lowest), concatenation, repetition, atoms. Thompson's construction then needs one small case per node type, each returning a fragment with a start state and a list of dangling outgoing edges.
--- hint ---
Represent character classes as sorted lists of byte or code-point ranges so that `.` and negated classes need no special handling at match time. For the DFA, use a `frozenset` of NFA state ids as the cache key.
--- hint ---
For the fuzzer, keep the generated patterns to features with identical semantics in both engines, and use `re.fullmatch`, since leftmost-first search semantics differ from leftmost-longest.
--- solution ---
**Reference approach.** Parse to a tree, then compile each node: a literal is one state with one labeled edge; concatenation patches the first fragment's dangling edges to the second's start; alternation adds a split state; `*`, `+` and `?` add split states with loops. Simulation keeps a list of current states, follows labeled edges on each input character, and recomputes the epsilon closure with an explicit stack and a "visited at step $t$" marker per state. The lazy DFA maps `(state_set_id, char)` to the next state set id and flushes the cache when it grows too large.

**Checkpoints.**

- On a typical laptop, Python's `re` takes about a quarter of a second at $n = 24$ on the pathological pattern and doubles with each increment of $n$, so $n = 30$ takes tens of seconds. The NFA simulation stays in the millisecond range and grows roughly quadratically in $n$ (both the pattern and the string grow).
- A pure-Python NFA simulation processes on the order of 1 MB/s on ordinary patterns. The lazy DFA in pure Python is several times faster; in C, Rust or Go it reaches hundreds of MB/s.
- The fuzzer typically finds bugs in empty alternatives (`a|`), nested stars (`(a*)*`) and empty character classes on the first run. Once fixed, 100,000 cases pass.

**Common pitfalls.**

- Infinite loops when computing epsilon closures of patterns like `(a*)*`; the visited marker prevents this.
- Treating `$` as "end of string" in some places and "before a final newline" in others. Python's `$` also matches before a trailing newline, so either restrict the fuzzer or emulate it.
- Building the DFA eagerly, which can need exponentially many states.
--- notes ---
- Russ Cox, [Regular Expression Matching Can Be Simple And Fast](https://swtch.com/~rsc/regexp/regexp1.html), and the follow-ups on the [Pike VM](https://swtch.com/~rsc/regexp/regexp2.html) and [RE2's implementation](https://swtch.com/~rsc/regexp/regexp3.html).
- Thompson (1968), "Regular expression search algorithm", *Communications of the ACM* 11(6).
- Sipser, *Introduction to the Theory of Computation*, Section 1.3, for the regex-to-NFA construction.
- The [RE2 library](https://github.com/google/re2) and Rust's [regex crate](https://github.com/rust-lang/regex) as production examples.

=== PROBLEM ===
id: ph-ray-tracer-weekend
type: project
difficulty: 6
category: engineering
title: A Path Tracer with Materials and a BVH
source: Original
url: https://raytracing.github.io/books/RayTracingInOneWeekend.html
tags: graphics, ray tracing, monte carlo, performance
time: 6–8 hr
--- statement ---
**Goal.** Write a physically based path tracer from scratch that renders spheres with diffuse, metal and glass materials, depth of field and antialiasing, then make it fast with a bounding volume hierarchy (BVH) and multithreading.

**Background.** A path tracer estimates the light reaching each pixel by Monte Carlo: shoot random rays through the pixel, bounce them off surfaces according to each material's scattering rule, and average. Peter Shirley's *Ray Tracing in One Weekend* is the standard path through this material. Compute: a laptop; use a compiled language (C++, Rust, Go) or Python with Numba, because pure Python is far too slow.

**Milestones.**

1. Write images as PPM or PNG, define a camera with configurable field of view, position and look-at point, and render the gradient sky.
2. Implement ray–sphere intersection and a hittable-list abstraction, then render normals as colors.
3. Add antialiasing (several samples per pixel), diffuse (Lambertian) reflection with gamma correction, metal with fuzz, and dielectrics with refraction, total internal reflection and Schlick's approximation.
4. Add defocus blur and render the book's final scene of about 500 random spheres at 1200 × 675 pixels.
5. Build a BVH with axis-aligned bounding boxes and measure the speedup on the final scene. Parallelize over image rows or tiles.
6. Verify convergence: render a fixed scene at 4, 16, 64, 256 and 1,024 samples per pixel and plot the RMSE against the 4,096-sample image on a log–log scale.

**Deliverable.** The source code, the final image, a table of render times (no BVH, BVH, BVH plus threads), and the convergence plot.

**Stretch goals.**

- Add triangles and load a mesh from an OBJ file.
- Add rectangle lights and render a Cornell box, then add importance sampling of the lights and compare noise at equal sample counts.
--- hint ---
Lambertian scattering can be sampled by adding a random unit vector to the surface normal. Offset new ray origins slightly from the surface (or ignore hits with $t < 10^{-3}$) to avoid shadow acne, where rays hit the surface they just left.
--- hint ---
For glass, handle the ratio of refractive indices for rays entering and leaving the sphere, check $\eta \sin\theta > 1$ for total internal reflection, and choose between reflection and refraction randomly with the Schlick probability. A hollow glass ball is a sphere with a negative radius inside a normal one.
--- hint ---
Build the BVH by sorting objects along a randomly chosen or longest axis and splitting at the median. For 500 spheres this gives most of the speedup; the surface area heuristic is a refinement.
--- solution ---
**Reference approach.** Follow the structure of *Ray Tracing in One Weekend*: `vec3`, `ray`, a `hittable` interface with `hit(ray, t_min, t_max)`, materials with `scatter(ray, hit) -> (attenuation, new_ray)`, and a recursive `ray_color` with a maximum depth of about 50. Use a fast per-thread random number generator rather than a shared global one. The BVH is from Book 2, *The Next Week*.

**Checkpoints.**

- The final scene at 1200 × 675 with 500 samples per pixel takes an hour or more single-threaded without a BVH in C++, and minutes with a BVH on 8 threads. The BVH alone typically gives a 5–20 times speedup for this scene.
- The convergence plot is a straight line of slope about $-1/2$ on log–log axes, as expected for Monte Carlo error.
- Glass spheres show an inverted, refracted image of the scene behind them, and metal spheres show sharp or blurred reflections depending on fuzz.

**Common pitfalls.**

- Forgetting gamma correction, which makes diffuse scenes look too dark.
- Shadow acne from self-intersection, visible as speckled dark surfaces.
- Sharing one random number generator across threads, which is either slow (locks) or wrong (data races).
- Normals pointing the wrong way inside glass spheres, which breaks refraction.
--- notes ---
- Peter Shirley, Trevor David Black and Steve Hollasch, [Ray Tracing in One Weekend](https://raytracing.github.io/books/RayTracingInOneWeekend.html) and [Ray Tracing: The Next Week](https://raytracing.github.io/books/RayTracingTheNextWeek.html).
- Pharr, Jakob and Humphreys, [*Physically Based Rendering: From Theory to Implementation*](https://pbr-book.org/), free online, for BVH construction with the surface area heuristic.
- Schlick (1994), "An Inexpensive BRDF Model for Physically-based Rendering", *Computer Graphics Forum* 13(3).

=== PROBLEM ===
id: ph-double-descent
type: project
difficulty: 6
category: discovery
title: Double Descent in Random-Features Regression
source: Original
url: https://arxiv.org/abs/1812.11118
tags: generalization, interpolation, random features, linear algebra
time: 5–7 hr
--- statement ---
**Goal.** Reproduce the double-descent curve with random ReLU features on MNIST, explain the peak with linear algebra, and confirm the explanation against the exact formula for isotropic linear regression.

**Background.** Classical learning theory predicts a U-shaped test-error curve as model size grows. Belkin et al. (2019) showed that if you keep growing past the point where the model can exactly fit the training data (the interpolation threshold), test error can fall again. The simplest setting is minimum-norm least squares on $p$ random features with $n$ training points: the peak is at $p = n$. Compute: a laptop CPU.

**Milestones.**

1. Take $n = 1{,}000$ MNIST training images (pixels in $[0, 1]$) and one-hot targets. Draw a Gaussian matrix $W \in \R^{784 \times p}$ with entries of variance $1/784$ and features $\phi(x) = \mathrm{ReLU}(W^\top x)$.
2. Fit minimum-norm least squares (`np.linalg.pinv` or `lstsq`) for $p$ from 50 to 10,000 (dense near $p = n$). Plot test classification error and test squared error on 10,000 held-out images, averaged over 3–5 seeds.
3. Plot the smallest nonzero singular value of the training feature matrix against $p$ and the norm of the fitted coefficients against $p$. Explain the peak.
4. Repeat with ridge penalties $\lambda \in \{10^{-3}, 10^{-1}, 10\}$ and show how the peak changes.
5. Fix $p = 1{,}000$ and vary $n$ from 100 to 5,000: show that more data can hurt (sample-wise double descent).
6. For Gaussian linear regression with isotropic features, $y = x^\top\beta + \varepsilon$, $\lVert\beta\rVert = r$, noise variance $\sigma^2$, and $\gamma = p/n$, the asymptotic risk of the minimum-norm interpolator is $\sigma^2 \gamma/(1 - \gamma)$ for $\gamma < 1$ and $r^2(1 - 1/\gamma) + \sigma^2/(\gamma - 1)$ for $\gamma > 1$ (Hastie et al., 2022). Simulate with $n = 200$ and compare simulated risk with the formula.

**Deliverable.** A notebook with the four plots, a paragraph explaining the mechanism in terms of the conditioning of the feature matrix, and the simulation-versus-theory plot.

**Stretch goals.**

- Reproduce epoch-wise double descent with a small CNN trained on CIFAR-10 with 20% label noise, as in Nakkiran et al. (2019).
- Show that the peak disappears with the optimal ridge penalty, and plot the optimal $\lambda$ against $p$.
--- hint ---
Near $p = n$, the feature matrix is square and almost singular, so the minimum-norm solution has to use tiny singular directions with huge coefficients to fit the training labels exactly. That amplifies noise in the labels and in the features.
--- hint ---
Use the SVD once per $p$ to get both the fit and the singular values: $\hat\beta = V \Sigma^{+} U^\top Y$. Average over several seeds because single runs near the peak are very noisy.
--- hint ---
For the theory check, draw $x \sim N(0, I_p)$ and a fresh $\beta$ with $\lVert\beta\rVert = r$ for each trial. With isotropic features the excess test risk is exactly $\lVert\hat\beta - \beta\rVert^2$, which is what the formula gives (it leaves out the irreducible $\sigma^2$).
--- solution ---
**Reference approach.** For each $p$, compute features, the SVD of the $n \times p$ matrix, the minimum-norm solution, and the test metrics. For ridge, $\hat\beta = V \operatorname{diag}\big(s_i/(s_i^2 + \lambda)\big) U^\top Y$ reuses the same SVD.

**Checkpoints.** With the setup above ($n = 1{,}000$, no bias term, features not normalized):

- Test error is about 25% at $p = 100$ and falls to about 19% near $p = 300$.
- It rises sharply near the threshold: about 30% at $p = 800$, 40–50% at $p = 900$ and $1{,}100$, and 80% or more at $p = 1{,}000$, where test squared error jumps by two orders of magnitude (to around 200 in one run, from about 0.5).
- It falls again past the threshold: about 15% at $p = 2{,}000$, 11% at $p = 4{,}000$ and under 10% at $p = 8{,}000$, better than anything in the underparameterized regime.
- With $\lambda = 0.1$ the curve has no peak: about 18–21% near $p = n$, then about 11% at $p = 4{,}000$.
- The smallest singular value goes to nearly zero exactly at $p = n$, and the coefficient norm peaks there.
- The linear-regression simulation matches the formula closely for $n = 200$ except right at $\gamma = 1$, where the risk is infinite.

**Common pitfalls.**

- Using `np.linalg.solve` on the normal equations, which fails or is wildly inaccurate near the threshold.
- Plotting a single seed, which makes the peak look jagged and the conclusions shaky.
- Adding implicit regularization by accident (for example early-stopped gradient descent instead of an exact solve), which smooths the peak away.
--- notes ---
- Belkin, Hsu, Ma and Mandal (2019), [Reconciling modern machine learning practice and the bias-variance trade-off](https://arxiv.org/abs/1812.11118).
- Hastie, Montanari, Rosset and Tibshirani (2022), [Surprises in High-Dimensional Ridgeless Least Squares Interpolation](https://arxiv.org/abs/1903.08560).
- Nakkiran et al. (2019), [Deep Double Descent: Where Bigger Models and More Data Hurt](https://arxiv.org/abs/1912.02292).
- Schaeffer et al. (2023), [Double Descent Demystified](https://arxiv.org/abs/2303.14151), an accessible explanation in terms of singular values.

=== PROBLEM ===
id: ph-lalonde-propensity
type: project
difficulty: 6
category: data-science
title: Propensity Scores on the LaLonde Job-Training Data
source: Original
url: https://users.nber.org/~rdehejia/nswdata2.html
tags: causal inference, propensity score, matching, observational data
time: 6–8 hr
--- statement ---
**Goal.** Estimate the effect of a job-training program on earnings from observational data, and check every method against the answer from a randomized experiment.

**Background.** The National Supported Work (NSW) demonstration randomly assigned disadvantaged workers to job training. LaLonde (1986) replaced the experimental control group with people from general surveys (PSID and CPS) and showed that standard regression methods could not recover the experimental effect. Dehejia and Wahba (1999) showed that propensity-score methods do much better on a subsample. This is the standard testbed for observational causal inference. Compute: a laptop CPU.

**Milestones.**

1. Download the Dehejia–Wahba NSW subsample (185 treated, 260 controls) and the PSID-1 (2,490) and CPS-1 (15,992) comparison groups from [Dehejia's data page](https://users.nber.org/~rdehejia/nswdata2.html). Compute the experimental estimate of the effect on 1978 earnings (`re78`) with a standard error.
2. Replace the experimental controls with PSID-1, then with CPS-1. Compute the naive difference in means and a linear regression adjustment on all covariates. Make a covariate balance table (standardized mean differences).
3. Fit a logistic propensity model with age, age², education, education², black, hispanic, married, no degree, `re74`, `re75`, and indicators for zero earnings in 1974 and 1975. Plot propensity histograms by group and trim to the region of common support.
4. Estimate the average treatment effect on the treated (ATT) with 1-nearest-neighbor matching on the propensity score (with replacement), with stratification on the propensity score, and with inverse-probability weighting. Check balance after matching.
5. Bootstrap standard errors for each estimator (resampling the whole procedure, including the propensity fit).
6. Sensitivity: change the propensity specification (drop the squares, drop the zero-earnings indicators, drop `re74`) and report how much each estimate moves.

**Deliverable.** A table of estimates with standard errors for both comparison groups, balance tables before and after matching, and a one-page discussion of which conclusions are robust.

**Stretch goals.**

- Add doubly robust (AIPW) and entropy-balancing estimators.
- Repeat on LaLonde's original sample of 297 treated and 425 controls without `re74`, as Smith and Todd (2005) did, and explain why the propensity-score results get worse.
--- hint ---
The ATT weights for inverse-probability weighting are 1 for treated units and $e(x)/(1 - e(x))$ for comparison units, normalized to sum to the number of treated units.
--- hint ---
Most PSID and CPS individuals look nothing like the NSW participants (they are older, richer and more often married). Most of them should get propensity scores near zero and be discarded or get almost no weight; that is the method working, not failing.
--- hint ---
Use an unpenalized logistic regression (or a very weak penalty) and standardize the covariates first, so the optimizer converges.
--- solution ---
**Reference approach.** Experimental benchmark: difference in mean `re78` between the 185 treated and 260 controls. For the observational comparisons, stack the treated units with a comparison group, fit the propensity model, and compute each ATT estimator. Matching with replacement: for each treated unit, find the comparison unit with the closest propensity score and average the differences. Stratification: cut the propensity score into 5–10 blocks with enough treated and comparison units in each, take within-block differences, and weight by the number of treated units per block.

**Checkpoints.**

- Experimental estimate: about \$1,794, with a standard error of about \$630–670 depending on the formula.
- Naive differences: about −\$15,205 with PSID-1 and about −\$8,498 with CPS-1, because the survey populations earn much more.
- 1-nearest-neighbor propensity matching with the specification above gives roughly \$1,600 with PSID-1 and roughly \$1,800 with CPS-1. IPW is noisier: anywhere from about \$1,500 to \$2,800 depending on the comparison group and trimming. Bootstrap standard errors are large, often \$700–1,000 or more.
- Only about 1,000 of the 2,490 PSID units have a propensity score above the smallest treated score, and most of those have scores near zero.
- Dropping `re74` or the zero-earnings indicators moves the estimates by hundreds to over a thousand dollars, which is the core of Smith and Todd's critique.

**Common pitfalls.**

- Reporting the average treatment effect (ATE) instead of the ATT. With these comparison groups the ATE is not identified because most comparison units have no comparable treated units.
- Computing standard errors for matching as if the matched sample were a random sample, ignoring the reuse of comparison units and the estimated propensity score.
- Judging the propensity model by its classification accuracy rather than by the covariate balance it produces.
--- notes ---
- LaLonde (1986), "Evaluating the Econometric Evaluations of Training Programs with Experimental Data", *American Economic Review* 76(4).
- Dehejia and Wahba (1999), "Causal Effects in Nonexperimental Studies: Reevaluating the Evaluation of Training Programs", *JASA* 94(448); and Dehejia and Wahba (2002), [Propensity Score-Matching Methods for Nonexperimental Causal Studies](https://www.nber.org/papers/w6829).
- Smith and Todd (2005), "Does matching overcome LaLonde's critique of nonexperimental estimators?", *Journal of Econometrics* 125.
- Imbens and Xu (2024), [Comparing Experimental and Nonexperimental Methods: What Lessons Have We Learned Four Decades After LaLonde (1986)?](https://arxiv.org/abs/2406.00827), a modern re-analysis with many estimators.
- Imbens and Rubin, *Causal Inference for Statistics, Social, and Biomedical Sciences* (2015), Chapters 13–18.
