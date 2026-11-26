# CS exercises and competitive programming, level 1

Short coding drills (write a function, predict the output, bit tricks) and the easiest judge problems.

=== PROBLEM ===
id: cl-fizzbuzzbazz
type: cs
difficulty: 1
category: exercise
title: FizzBuzz With a Third Word
source: Original
tags: loops, strings, inclusion-exclusion
time: 3 min
answer: $48$
accept: 48
--- statement ---
Write a function `fizzbuzzbazz(n)` that returns a list of $n$ strings, one for each integer $i = 1, \dots, n$:

- start with an empty string;
- append `Fizz` if $3 \mid i$, then `Buzz` if $5 \mid i$, then `Bazz` if $7 \mid i$;
- if the string is still empty, use the decimal digits of $i$ instead.

So line $21$ is `FizzBazz`, line $35$ is `BuzzBazz` and line $105$ is `FizzBuzzBazz`.

For $n = 105$, how many of the $105$ strings are plain numbers?
--- hint ---
Building the string piece by piece avoids writing out all $2^3$ combinations of conditions.
--- hint ---
A line is a plain number exactly when $i$ is divisible by none of $3$, $5$ and $7$.
--- solution ---
```python
def fizzbuzzbazz(n):
    out = []
    for i in range(1, n + 1):
        s = ""
        if i % 3 == 0:
            s += "Fizz"
        if i % 5 == 0:
            s += "Buzz"
        if i % 7 == 0:
            s += "Bazz"
        out.append(s or str(i))
    return out

print(sum(line.isdigit() for line in fizzbuzzbazz(105)))  # 48
```

Since $105 = 3 \cdot 5 \cdot 7$, the count of integers in $1..105$ coprime to $105$ is Euler's $\varphi(105) = 105 \cdot \tfrac{2}{3} \cdot \tfrac{4}{5} \cdot \tfrac{6}{7} = 48$. The answer is $48$.

=== PROBLEM ===
id: cl-reverse-word-order
type: cs
difficulty: 1
category: exercise
title: Reverse the Order of Words
source: Original
tags: strings
time: 2 min
answer: `perfect makes practice`
accept: perfect makes practice
--- statement ---
Write a function `reverse_words(s)` that returns the words of `s` in reverse order, separated by single spaces. A word is a maximal run of non-space characters. Leading, trailing and repeated spaces in `s` must not appear in the result.

What does `reverse_words("  practice   makes perfect  ")` return?
--- hint ---
In Python, `s.split()` with no argument splits on runs of whitespace and drops empty pieces.
--- solution ---
Split on whitespace, reverse the list, and join with single spaces. This takes $O(n)$ time for a string of length $n$.

```python
def reverse_words(s):
    return " ".join(reversed(s.split()))

print(reverse_words("  practice   makes perfect  "))  # perfect makes practice
```

Note that `s.split(" ")` would be wrong here: it keeps empty strings between consecutive spaces. The result is `perfect makes practice`.

=== PROBLEM ===
id: cl-count-vowels
type: cs
difficulty: 1
category: exercise
title: Count the Vowels
source: Original
tags: strings, counting
time: 2 min
answer: $12$
accept: 12
--- statement ---
Write a function `count_vowels(s)` that returns the number of characters of `s` that are one of `a`, `e`, `i`, `o`, `u` in either upper or lower case (`y` does not count).

What is `count_vowels("The Quick Onyx Goblin Jumps Over The Lazy Dwarf")`?
--- hint ---
Lower-case the string once, then test membership in `"aeiou"`.
--- solution ---
```python
def count_vowels(s):
    return sum(c in "aeiou" for c in s.lower())

print(count_vowels("The Quick Onyx Goblin Jumps Over The Lazy Dwarf"))  # 12
```

The vowels are e, u, i, O, o, i, u, O, e, e, a, a, so the answer is $12$. The function runs in $O(n)$ time.

=== PROBLEM ===
id: cl-running-maximum
type: cs
difficulty: 1
category: exercise
title: Running Maximum of a List
source: Original
tags: arrays, prefix
time: 2 min
answer: `[3, 3, 4, 4, 5, 9, 9, 9, 9, 9]`
accept: [3, 3, 4, 4, 5, 9, 9, 9, 9, 9] | 3, 3, 4, 4, 5, 9, 9, 9, 9, 9
--- statement ---
Write a function `running_max(a)` that returns a list `m` of the same length as `a` with `m[i] = max(a[0], ..., a[i])`. It should run in linear time, work for negative numbers, and return `[]` for an empty list.

What is `running_max([3, 1, 4, 1, 5, 9, 2, 6, 5, 3])`?
--- hint ---
Keep the best value seen so far in one variable. Do not initialize it to `0`, or lists of negative numbers break.
--- solution ---
One pass with a running best value, $O(n)$ time.

```python
def running_max(a):
    out = []
    for x in a:
        out.append(x if not out or x > out[-1] else out[-1])
    return out

print(running_max([3, 1, 4, 1, 5, 9, 2, 6, 5, 3]))
# [3, 3, 4, 4, 5, 9, 9, 9, 9, 9]
```

The standard library does the same with `list(itertools.accumulate(a, max))`.

=== PROBLEM ===
id: cl-predict-list-aliasing
type: cs
difficulty: 1
category: exercise
title: Predict the Output: Aliases and Copies
source: Original
tags: python, references
time: 2 min
answer: `[1, 2, 3, 4] [1, 2, 3, 5] True`
accept: [1, 2, 3, 4] [1, 2, 3, 5] True
--- statement ---
What does this Python program print?

```python
a = [1, 2, 3]
b = a
c = a[:]
b.append(4)
c.append(5)
print(a, c, a is b)
```
--- hint ---
Assignment `b = a` does not copy the list. Slicing `a[:]` does.
--- solution ---
`b` is a second name for the same list object as `a`, so `b.append(4)` changes `a` too, and `a is b` is `True`. `c` is a new list (a shallow copy made before the appends), so appending `5` to it leaves `a` alone. The program prints

```text
[1, 2, 3, 4] [1, 2, 3, 5] True
```

=== PROBLEM ===
id: cl-predict-integer-division
type: cs
difficulty: 1
category: exercise
title: Predict the Output: Division and Rounding
source: Original
tags: python, integers
time: 2 min
answer: `3 -4 1 -3 2 4`
accept: 3 -4 1 -3 2 4
--- statement ---
What does this Python 3 program print?

```python
print(7 // 2, -7 // 2, -7 % 2, int(-7 / 2), round(2.5), round(3.5))
```
--- hint ---
`//` rounds toward negative infinity, and `%` is defined so that `a == (a // b) * b + a % b`.
--- hint ---
`int()` truncates toward zero. `round()` on an exact half rounds to the nearest even integer.
--- solution ---
- `7 // 2` is `3`.
- `-7 // 2` is the floor of $-3.5$, which is `-4`.
- `-7 % 2` must satisfy $-7 = (-4) \cdot 2 + r$, so $r = 1$. In Python the remainder has the sign of the divisor.
- `int(-7 / 2)` truncates $-3.5$ toward zero: `-3`.
- `round(2.5)` and `round(3.5)` use round-half-to-even: `2` and `4`.

The output is `3 -4 1 -3 2 4`. (C, C++ and Java give `-3` and `-1` for `-7 / 2` and `-7 % 2`, because they truncate.)

=== PROBLEM ===
id: cl-three-bit-tricks
type: cs
difficulty: 1
category: exercise
title: Three Classic Bit Tricks
source: Original
tags: bit manipulation
time: 3 min
answer: `96 8 3`
accept: 96 8 3
--- statement ---
What does this program print, and what does each of the three expressions compute for a general positive integer `x`?

```python
x = 104
print(x & (x - 1), x & -x, bin(x).count("1"))
```
--- hint ---
Write $104$ in binary. Subtracting $1$ flips the lowest set bit and every zero below it.
--- hint ---
In two's complement, $-x = \lnot x + 1$.
--- solution ---
$104 = 1101000_2$.

- `x - 1` is $1100111_2$, so `x & (x - 1)` clears the lowest set bit: $1100000_2 = 96$. In general `x & (x - 1) == 0` exactly when `x` is a power of two (for `x > 0`).
- `-x` is $\dots 0011000_2$ in two's complement, so `x & -x` keeps only the lowest set bit: $1000_2 = 8$.
- `bin(x).count("1")` is the number of set bits (the population count): $3$. Python 3.10+ also has `x.bit_count()`.

The program prints `96 8 3`.

=== PROBLEM ===
id: cf-4a
type: cs
difficulty: 1
category: competitive
title: Watermelon
source: Codeforces 4A
url: https://codeforces.com/problemset/problem/4/A
tags: math, parity
time: 2 min
--- statement ---
Two friends want to cut a watermelon of integer weight $w$ into two pieces so that each piece weighs a positive even integer. Decide whether this is possible.

**Input.** One integer $w$ ($1 \le w \le 100$).

**Output.** `YES` if such a cut exists, otherwise `NO`.

**Example.**

Input:

```text
8
```

Output:

```text
YES
```

(For example $8 = 2 + 6$.) For $w = 2$ the answer is `NO`.
--- hint ---
If both pieces are even, what is the parity of $w$?
--- hint ---
Even is necessary. Is every even $w$ enough?
--- solution ---
Both pieces even forces $w$ even, and each piece is at least $2$, so $w \ge 4$. Conversely, an even $w \ge 4$ splits as $2 + (w - 2)$. The answer is `YES` exactly when $w$ is even and $w > 2$. $O(1)$.

```python
w = int(input())
print("YES" if w % 2 == 0 and w > 2 else "NO")
```

=== PROBLEM ===
id: cf-71a
type: cs
difficulty: 1
category: competitive
title: Way Too Long Words
source: Codeforces 71A
url: https://codeforces.com/problemset/problem/71/A
tags: strings
time: 2 min
--- statement ---
A word is "too long" if it has strictly more than $10$ letters. Replace each too-long word by its abbreviation: the first letter, then the number of letters between the first and last letter (in decimal, without leading zeros), then the last letter. Words of length at most $10$ are printed unchanged.

**Input.** The first line has $n$ ($1 \le n \le 100$). Each of the next $n$ lines has one word of $1$ to $100$ lowercase Latin letters.

**Output.** $n$ lines: the result for each word, in order.

**Example.**

Input:

```text
4
abbreviation
short
characterization
tenletters
```

Output:

```text
a10n
short
c14n
tenletters
```
--- hint ---
The number in the middle is the length minus $2$.
--- solution ---
Check the length of each word and build the abbreviation with string slicing. $O(\text{total length})$.

```python
n = int(input())
for _ in range(n):
    w = input().strip()
    print(w if len(w) <= 10 else w[0] + str(len(w) - 2) + w[-1])
```

=== PROBLEM ===
id: lc-1342-number-of-steps-to-reduce-a-number-to-zero
type: cs
difficulty: 1
category: competitive
title: Number of Steps to Reduce a Number to Zero
source: LeetCode 1342
url: https://leetcode.com/problems/number-of-steps-to-reduce-a-number-to-zero/
tags: bit manipulation, simulation
time: 3 min
--- statement ---
Given an integer `num` with $0 \le \texttt{num} \le 10^6$, repeat the following step until `num` is $0$: if `num` is even, halve it; otherwise subtract $1$. Return the number of steps.

```text
Input:  num = 29
Output: 8
```

($29 \to 28 \to 14 \to 7 \to 6 \to 3 \to 2 \to 1 \to 0$.)

Simulating is enough to pass. For a little more, find a formula in terms of the binary representation of `num`.
--- hint ---
In binary, halving an even number deletes a trailing $0$, and subtracting $1$ from an odd number turns its trailing $1$ into $0$.
--- hint ---
Every bit except the leading one costs one halving step, and every $1$ bit costs one subtraction.
--- solution ---
Simulation takes $O(\log \texttt{num})$ steps. The closed form: for `num > 0` the answer is (number of $1$ bits) $+$ (bit length) $- 1$, because each $1$ bit is removed by a subtraction and each bit position below the leading one is removed by a halving. For $29 = 11101_2$: $4 + 5 - 1 = 8$.

```python
class Solution:
    def numberOfSteps(self, num: int) -> int:
        if num == 0:
            return 0
        return bin(num).count("1") + num.bit_length() - 1
```

=== PROBLEM ===
id: atcoder-abc086-a
type: cs
difficulty: 1
category: competitive
title: Is the Product Even or Odd
source: AtCoder ABC 086 A
url: https://atcoder.jp/contests/abc086/tasks/abc086_a
tags: math, parity
time: 1 min
--- statement ---
Given two positive integers $a$ and $b$ ($1 \le a, b \le 10^4$), print `Even` if $a \cdot b$ is even and `Odd` if it is odd.

**Input.** One line with $a$ and $b$.

**Output.** `Even` or `Odd`.

**Example.**

Input:

```text
7 9
```

Output:

```text
Odd
```
--- hint ---
A product is odd only when both factors are odd.
--- solution ---
$ab$ is odd if and only if $a$ and $b$ are both odd, which is the same as `a * b % 2 == 1` (or `a & b & 1`). $O(1)$.

```python
a, b = map(int, input().split())
print("Odd" if a * b % 2 == 1 else "Even")
```

=== PROBLEM ===
id: cses-1068-weird-algorithm
type: cs
difficulty: 1
category: competitive
title: Weird Algorithm
source: CSES 1068
url: https://cses.fi/problemset/task/1068
tags: simulation, collatz
time: 2 min
--- statement ---
Start from a positive integer $n$. While $n \ne 1$: if $n$ is even, replace it by $n / 2$; if $n$ is odd, replace it by $3n + 1$. Print every value that $n$ takes, starting with the original $n$ and ending with $1$.

**Input.** One integer $n$ ($1 \le n \le 10^6$).

**Output.** All values on one line, separated by spaces.

**Example.**

Input:

```text
6
```

Output:

```text
6 3 10 5 16 8 4 2 1
```
--- hint ---
Use integer division `//` so the values stay integers. In languages with fixed-width integers, check how large the values can get.
--- solution ---
Simulate. For $n \le 10^6$ the sequence reaches $1$ in a few hundred steps, but intermediate values exceed $2^{31}$, so C++ and Java need 64-bit integers. Python integers are unbounded.

```python
n = int(input())
values = [n]
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    values.append(n)
print(*values)
```
