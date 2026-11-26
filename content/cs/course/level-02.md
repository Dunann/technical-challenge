Course review problems (algorithms, theory of computation, NLP, deep learning), difficulty 2.

=== PROBLEM ===
id: cc-master-theorem-four-halves
type: cs
difficulty: 2
category: course
title: Master Theorem: Four Half-Size Subproblems
source: MIT 6.1210 style · CLRS §4.5
url: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/
tags: recurrences, master theorem
time: 4 min
answer: $T(1024) = 11{,}534{,}336$, and $T(n) = \Theta(n^2 \log n)$
accept: 11534336 | 11,534,336
--- statement ---
Let $T(1) = 1$ and $T(n) = 4\,T(n/2) + n^2$ for $n$ a power of $2$.

1. Give a tight asymptotic bound for $T(n)$.
2. Find $T(1024)$ exactly.
--- hint ---
Compare $f(n) = n^2$ with $n^{\log_b a}$.
--- hint ---
For the exact value, divide the recurrence by $4^k$ where $n = 2^k$.
--- solution ---
Here $a = 4$, $b = 2$, so $n^{\log_b a} = n^2$, which matches $f(n) = n^2$. This is case 2 of the master theorem, so $T(n) = \Theta(n^2 \log n)$.

For the exact value write $n = 2^k$ and $S(k) = T(2^k)/4^k$. Dividing the recurrence by $4^k$ gives $S(k) = S(k-1) + 1$ with $S(0) = 1$, so $S(k) = k + 1$ and
$$T(n) = n^2(\log_2 n + 1).$$
For $n = 1024 = 2^{10}$: $T(1024) = 1024^2 \cdot 11 = 11{,}534{,}336$.

=== PROBLEM ===
id: cc-dfa-binary-divisible-by-five
type: cs
difficulty: 2
category: course
title: Minimal DFA for Binary Multiples of Five
source: MIT 18.404 style · Sipser §1.1
url: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/
tags: dfa, myhill-nerode, regular languages
time: 4 min
answer: $5$
accept: 5
--- statement ---
Let $L \subseteq \{0,1\}^*$ be the set of binary strings, read most significant bit first, whose value is divisible by $5$. Leading zeros are allowed and the empty string has value $0$, so $\varepsilon \in L$.

How many states does the minimal DFA for $L$ have?
--- hint ---
Reading bit $b$ after a prefix of value $v$ gives a prefix of value $2v + b$. What do you need to remember about $v$?
--- hint ---
Show that two prefixes with different remainders mod $5$ can be told apart by some suffix.
--- solution ---
Keep the remainder $r = v \bmod 5$. Reading bit $b$ sends $r$ to $(2r + b) \bmod 5$, the start state is $r = 0$ and the only accepting state is $r = 0$. This DFA has $5$ states, all reachable (the prefixes $\varepsilon, 1, 10, 11, 100$ reach remainders $0, 1, 2, 3, 4$).

No two states can be merged. If prefixes $u$ and $u'$ have remainders $r \ne r'$, append a suffix $s$ of length $k$ with $2^k r + s \equiv 0 \pmod 5$; such $s$ exists for $k = 3$ because $s$ ranges over $0, \dots, 7$, which covers every residue mod $5$. Then $us \in L$ but $u's \notin L$, since $2^k$ is invertible mod $5$. By Myhill–Nerode the minimal DFA has exactly $5$ states.

=== PROBLEM ===
id: cc-bigram-add-one-smoothing
type: cs
difficulty: 2
category: course
title: Add-One Smoothed Bigram Probability of a Sentence
source: Jurafsky & Martin, Speech and Language Processing (3rd ed.), ch. 3
url: https://web.stanford.edu/~jurafsky/slp3/
tags: n-gram, language models, smoothing
time: 5 min
answer: $\frac{9}{8281} \approx 1.087 \times 10^{-3}$
accept: 9/8281 | 0.001087 | 0.00109
--- statement ---
Train a bigram language model on this three-sentence corpus:

```text
<s> I am Sam </s>
<s> Sam I am </s>
<s> I do not like green eggs and ham </s>
```

Use add-one (Laplace) smoothing:
$$P(w \mid v) = \frac{C(v\,w) + 1}{C(v) + V},$$
where $C(v)$ counts occurrences of $v$ as the first word of a bigram and $V = 11$ is the number of word types that can be predicted (the $10$ words plus `</s>`).

Compute the probability the model assigns to the sentence `<s> I am Sam </s>`, that is, $P(\text{I} \mid \text{<s>})\,P(\text{am} \mid \text{I})\,P(\text{Sam} \mid \text{am})\,P(\text{</s>} \mid \text{Sam})$.
--- hint ---
Count $C(\text{<s>}) = 3$ and $C(\text{I}) = 3$. How many times does each needed bigram occur?
--- hint ---
$C(\text{am}) = 2$ and $C(\text{Sam}) = 2$.
--- solution ---
The needed counts are $C(\text{<s> I}) = 2$, $C(\text{I am}) = 2$, $C(\text{am Sam}) = 1$, $C(\text{Sam </s>}) = 1$, with context counts $C(\text{<s>}) = 3$, $C(\text{I}) = 3$, $C(\text{am}) = 2$, $C(\text{Sam}) = 2$. So
$$P = \frac{3}{14} \cdot \frac{3}{14} \cdot \frac{2}{13} \cdot \frac{2}{13} = \frac{36}{33124} = \frac{9}{8281} \approx 1.087 \times 10^{-3}.$$
For comparison, the unsmoothed maximum-likelihood estimate is $\frac23 \cdot \frac23 \cdot \frac12 \cdot \frac12 = \frac19$: add-one smoothing moves a lot of mass to unseen bigrams in a corpus this small.

=== PROBLEM ===
id: cc-conv-layer-parameter-count
type: cs
difficulty: 2
category: course
title: Parameters in a Convolutional Layer
source: Original
tags: cnn, parameter counting
time: 3 min
answer: $1792$
accept: 1792
--- statement ---
A 2D convolutional layer takes a $224 \times 224$ RGB image ($3$ input channels) and produces $64$ output channels using $3 \times 3$ kernels, stride $2$, padding $1$, and a bias per output channel.

How many trainable parameters does the layer have? Also give the spatial size of its output.
--- hint ---
Each output channel has one $3 \times 3$ kernel per input channel, plus one bias.
--- hint ---
The output size is $\floor{(n + 2p - k)/s} + 1$.
--- solution ---
Each output channel has $3 \cdot 3 \cdot 3 = 27$ weights and $1$ bias, so the layer has $64 \cdot 28 = 1792$ parameters. The input size does not matter.

The output is $\floor{(224 + 2 - 3)/2} + 1 = 111 + 1 = 112$, so the output tensor is $64 \times 112 \times 112$.
