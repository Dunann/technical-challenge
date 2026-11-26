Course review problems (algorithms, theory of computation, NLP, deep learning), difficulty 3.

=== PROBLEM ===
id: cc-binary-counter-total-flips
type: cs
difficulty: 3
category: course
title: Total Bit Flips of a Binary Counter
source: MIT 6.1220 style · CLRS (3rd ed.) §17.1
url: https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/
tags: amortized analysis, potential method
time: 8 min
answer: $1994$
accept: 1994
--- statement ---
A binary counter starts at $0$. Each increment flips the trailing $1$ bits to $0$ and then flips the next $0$ bit to $1$. The cost of an increment is the number of bits it flips.

Find the total cost of $1000$ increments, and prove a formula for the total cost of $n$ increments.
--- hint ---
Use the potential $\Phi = $ number of $1$ bits in the counter.
--- hint ---
An increment that resets $t$ trailing ones costs $t + 1$ and changes $\Phi$ by $1 - t$.
--- solution ---
Let $\Phi$ be the number of $1$ bits. An increment that clears $t$ trailing ones flips $t + 1$ bits and changes $\Phi$ by $1 - t$, so its amortized cost $c + \Delta\Phi$ is exactly $2$. Summing over $n$ increments,
$$\sum (\text{actual costs}) = 2n - \Phi_n + \Phi_0 = 2n - s(n),$$
where $s(n)$ is the number of $1$ bits in the binary expansion of $n$.

Since $1000 = 1111101000_2$ has $s(1000) = 6$, the total cost is $2000 - 6 = 1994$. As a check, bit $k$ flips $\floor{1000/2^k}$ times and $1000 + 500 + 250 + 125 + 62 + 31 + 15 + 7 + 3 + 1 = 1994$.

=== PROBLEM ===
id: cc-nfa-third-symbol-from-end
type: cs
difficulty: 3
category: course
title: DFA Size for the Third Symbol From the End
source: MIT 18.404 style · Sipser §1.2
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: nfa, dfa, subset construction, myhill-nerode
time: 8 min
answer: $8$
accept: 8
--- statement ---
Let $L = \{ w \in \{0,1\}^* : w \text{ has length at least } 3 \text{ and its third symbol from the end is } 1 \}$.

$L$ has an NFA with $4$ states. How many states does the minimal DFA for $L$ have? Prove your answer.
--- hint ---
A DFA must remember enough of the input to decide later. How much of the recent input matters?
--- hint ---
Consider the $8$ strings of length $3$. For two different ones, find a suffix that is accepted after one and rejected after the other.
--- solution ---
**Upper bound.** A DFA that remembers the last three symbols read (padding with $0$s at the start) has $8$ states $abc \in \{0,1\}^3$, start state $000$, transition $abc \xrightarrow{x} bcx$, and accepting states those with $a = 1$. Padding with $0$ is safe because a padded position is never a real $1$.

**Lower bound.** The $8$ strings $u \in \{0,1\}^3$ are pairwise distinguishable. If $u \ne u'$, let $i$ be a position where they differ, say $u_i = 1$ and $u'_i = 0$. Append $z = 0^{i-1}$. Then the third symbol from the end of $uz$ is $u_i = 1$ and of $u'z$ is $u'_i = 0$, so exactly one of $uz, u'z$ is in $L$. By Myhill–Nerode the minimal DFA has at least $8$ states.

So the minimal DFA has $8$ states, double the NFA's $4$. In general "the $k$th symbol from the end is $1$" has a $(k+1)$-state NFA and a $2^k$-state minimal DFA, showing the subset construction's exponential blowup is sometimes needed.

=== PROBLEM ===
id: cc-bpe-merges-by-hand
type: cs
difficulty: 3
category: course
title: Learning BPE Merges by Hand
source: Original
url: https://arxiv.org/abs/1508.07909
tags: tokenization, bpe
time: 10 min
answer: $5$ tokens: `lo` `we` `s` `t` `_`
accept: 5
--- statement ---
Train byte-pair encoding (BPE) on this word-frequency table:

| word | count |
|---|---|
| low | 7 |
| lower | 2 |
| newest | 4 |
| widest | 1 |
| new | 8 |

Each word starts as a sequence of characters followed by an end-of-word symbol `_` (so `low` is `l o w _`). At each step, count every adjacent symbol pair, weighted by word frequency, and merge the most frequent pair everywhere it occurs. (No ties occur in the first six steps.)

Learn six merges. Then segment the unseen word `lowest` (as `l o w e s t _`) by applying the six merges in the order they were learned. How many tokens does `lowest` become, and what are they?
--- hint ---
The first merge is the pair with count $15$.
--- hint ---
After a merge creates the symbol `w_`, the word `low` no longer contains the pair `o w`.
--- solution ---
Initial pair counts include `w _` $= 7 + 8 = 15$, `n e` $= 12$, `e w` $= 12$, `l o` $= 9$, `o w` $= 9$, `w e` $= 6$, and `e s`, `s t`, `t _` $= 5$ each. The merges are:

1. `w _` $\to$ `w_` (count $15$)
2. `n e` $\to$ `ne` (count $12$)
3. `l o` $\to$ `lo` (count $9$)
4. `ne w_` $\to$ `new_` (count $8$)
5. `lo w_` $\to$ `low_` (count $7$)
6. `w e` $\to$ `we` (count $2 + 4 = 6$)

Applying them to `l o w e s t _`: merges 1, 2, 4 and 5 do not apply (there is no `w _` or `n e`), merge 3 gives `lo w e s t _`, and merge 6 gives `lo we s t _`. So `lowest` becomes $5$ tokens: `lo`, `we`, `s`, `t`, `_`.

Note that `low` is not a token: the vocabulary has `low_` (the whole word), so the stem of `lowest` is split differently from the word `low`.

=== PROBLEM ===
id: cc-bleu-by-hand
type: cs
difficulty: 3
category: course
title: Sentence BLEU With Clipping and Brevity Penalty
source: Original
url: https://aclanthology.org/P02-1040/
tags: evaluation, bleu, machine translation
time: 10 min
answer: $e^{-1/8}/\sqrt{2} \approx 0.624$
accept: 0.624 | 0.6240
--- statement ---
Compute sentence-level BLEU (up to $4$-grams, uniform weights, no smoothing) for

- candidate: `the cat the cat sat on the mat`
- reference: `the cat sat on the mat near the door`

Use clipped $n$-gram precision $p_n$ (each candidate $n$-gram counts at most as many times as it appears in the reference), the brevity penalty $\mathrm{BP} = \exp(1 - r/c)$ when the candidate length $c$ is at most the reference length $r$, and
$$\mathrm{BLEU} = \mathrm{BP} \cdot \Big(\prod_{n=1}^{4} p_n\Big)^{1/4}.$$
--- hint ---
The candidate has $8$ tokens and the reference has $9$. The word `cat` and the bigram `the cat` each appear twice in the candidate but once in the reference.
--- hint ---
The product of the four precisions simplifies to a very clean number.
--- solution ---
- Unigrams: `the` $3$ (reference has $3$), `cat` $2$ clipped to $1$, `sat`, `on`, `mat` $1$ each, so $p_1 = 7/8$.
- Bigrams: `the cat` (twice, clipped to $1$), `cat the` ($0$), `cat sat`, `sat on`, `on the`, `the mat`, so $p_2 = 5/7$.
- Trigrams: of the $6$, the matches are `the cat sat`, `cat sat on`, `sat on the`, `on the mat`, so $p_3 = 4/6 = 2/3$.
- $4$-grams: of the $5$, the matches are `the cat sat on`, `cat sat on the`, `sat on the mat`, so $p_4 = 3/5$.

The product is $\frac78 \cdot \frac57 \cdot \frac23 \cdot \frac35 = \frac14$, so the geometric mean is $(1/4)^{1/4} = 1/\sqrt2$. With $c = 8$ and $r = 9$, $\mathrm{BP} = e^{1 - 9/8} = e^{-1/8}$. Therefore
$$\mathrm{BLEU} = \frac{e^{-1/8}}{\sqrt 2} \approx 0.624.$$

=== PROBLEM ===
id: cc-temperature-and-nucleus-sampling
type: cs
difficulty: 3
category: course
title: Temperature Followed by Nucleus Sampling
source: Original
url: https://arxiv.org/abs/1904.09751
tags: decoding, sampling, softmax
time: 6 min
answer: $\frac{1}{1 + e^{-2}} \approx 0.881$
accept: 0.881 | 0.8808 | 0.88
--- statement ---
A language model outputs logits $(3, 2, 1, 0, -1)$ over a five-token vocabulary. You sample with temperature $T = 0.5$ and then apply nucleus (top-$p$) sampling with $p = 0.9$: keep the smallest set of most likely tokens whose total probability is at least $0.9$, renormalize, and sample.

What is the probability of sampling the first token? How many tokens are in the nucleus, and how would that change at $T = 1$?
--- hint ---
Temperature $T$ divides the logits by $T$ before the softmax.
--- hint ---
At $T = 0.5$ the scaled logits are $(6, 4, 2, 0, -2)$.
--- solution ---
At $T = 0.5$ the probabilities are $e^{6}, e^{4}, e^{2}, 1, e^{-2}$ divided by their sum, about $(0.865, 0.117, 0.016, 0.002, 0.0003)$. The top token alone has $0.865 < 0.9$, the top two have $0.982 \ge 0.9$, so the nucleus is the top $2$ tokens. After renormalizing,
$$P(\text{token } 1) = \frac{e^6}{e^6 + e^4} = \frac{1}{1 + e^{-2}} \approx 0.881.$$
At $T = 1$ the probabilities are about $(0.636, 0.234, 0.086, 0.032, 0.012)$; the top two sum to $0.870$ and the top three to $0.956$, so the nucleus grows to $3$ tokens. Lower temperature sharpens the distribution and shrinks the nucleus.

=== PROBLEM ===
id: cc-receptive-field-resnet-stem
type: cs
difficulty: 3
category: course
title: Receptive Field of a ResNet-Style Stem
source: Original
tags: cnn, receptive field
time: 6 min
answer: $27$
accept: 27
--- statement ---
A CNN applies, in order:

1. a $7 \times 7$ convolution with stride $2$, padding $3$;
2. a $3 \times 3$ max-pool with stride $2$, padding $1$;
3. a $3 \times 3$ convolution with stride $1$, padding $1$;
4. a $3 \times 3$ convolution with stride $1$, padding $1$.

What is the receptive field (side length, in input pixels) of one unit in the output of layer 4?
--- hint ---
Track the receptive field $r$ and the jump $j$ (the product of the strides so far). A layer with kernel $k$ and stride $s$ maps $r \mapsto r + (k-1)j$ and then $j \mapsto j s$.
--- hint ---
Padding changes where the receptive field sits, not its size.
--- solution ---
Start with $r = 1$, $j = 1$.

- $7 \times 7$, stride $2$: $r = 1 + 6 \cdot 1 = 7$, $j = 2$.
- $3 \times 3$ pool, stride $2$: $r = 7 + 2 \cdot 2 = 11$, $j = 4$.
- $3 \times 3$, stride $1$: $r = 11 + 2 \cdot 4 = 19$.
- $3 \times 3$, stride $1$: $r = 19 + 2 \cdot 4 = 27$.

Each output unit sees a $27 \times 27$ patch of the input. The two stride-$2$ layers early on make each later $3 \times 3$ layer add $8$ pixels instead of $2$.

=== PROBLEM ===
id: cc-adam-without-bias-correction
type: cs
difficulty: 3
category: course
title: How Much Bias Correction Changes Adam's Step
source: Original
url: https://arxiv.org/abs/1412.6980
tags: optimizers, adam
time: 8 min
answer: $\frac{1 - 0.9^{10}}{\sqrt{1 - 0.999^{10}}} \approx 6.53$
accept: 6.53 | 6.528
--- statement ---
Adam keeps $m_t = \beta_1 m_{t-1} + (1-\beta_1) g_t$ and $v_t = \beta_2 v_{t-1} + (1-\beta_2) g_t^2$ with $m_0 = v_0 = 0$, and updates $\theta \leftarrow \theta - \eta\, \hat m_t / \sqrt{\hat v_t}$ where $\hat m_t = m_t/(1-\beta_1^t)$ and $\hat v_t = v_t/(1-\beta_2^t)$. Take $\beta_1 = 0.9$, $\beta_2 = 0.999$, $\epsilon = 0$, a scalar parameter, and the same gradient $g \ne 0$ at every step.

A buggy implementation skips bias correction and uses $m_t/\sqrt{v_t}$. At step $t = 10$, by what factor is the buggy step larger than the correct one?
--- hint ---
With a constant gradient, $m_t = (1 - \beta_1^t)\,g$ and $v_t = (1 - \beta_2^t)\,g^2$.
--- hint ---
The correct step has magnitude exactly $\eta$.
--- solution ---
With constant $g$, $m_t = (1-\beta_1^t) g$ and $v_t = (1-\beta_2^t) g^2$. The bias-corrected step is $\eta\, g/\abs{g}$, of size $\eta$. The buggy step has size
$$\eta \,\frac{1 - \beta_1^t}{\sqrt{1 - \beta_2^t}}.$$
At $t = 10$: $1 - 0.9^{10} \approx 0.6513$ and $\sqrt{1 - 0.999^{10}} \approx 0.09978$, so the factor is about $6.53$.

At $t = 1$ the factor is $0.1/\sqrt{0.001} = \sqrt{10} \approx 3.16$. The $v_t$ estimate is biased toward $0$ far longer than $m_t$, so the buggy steps are too large early in training.
--- notes ---
The factor peaks near $t = 12$ at about $6.57$ and falls back toward $1$ only after a few thousand steps, since $1 - 0.999^t$ approaches $1$ slowly.
