# CS exercises and competitive programming, level 3

LeetCode easy, Codeforces 1000–1100, USACO Bronze, CSES introductory, AtCoder ABC C, and two exercises.

=== PROBLEM ===
id: cl-xor-one-to-n
type: cs
difficulty: 3
category: exercise
title: XOR of All Integers From 1 to n
source: Original
tags: bit manipulation, patterns
time: 6 min
answer: $2027$
accept: 2027
--- statement ---
Write an $O(1)$ function `xor_upto(n)` that returns $1 \oplus 2 \oplus \cdots \oplus n$ (bitwise XOR, with `xor_upto(0) = 0`). Use it to compute $1 \oplus 2 \oplus \cdots \oplus 2026$.

Then use `xor_upto` to get the XOR of every integer in a range $[a, b]$ in $O(1)$.
--- hint ---
Tabulate `xor_upto(n)` for $n = 0, 1, \dots, 11$ and look at $n \bmod 4$.
--- hint ---
For even $m$, $m \oplus (m + 1) = 1$. So each block $4k, 4k+1, 4k+2, 4k+3$ XORs to $0$.
--- solution ---
Since $4k \oplus (4k+1) \oplus (4k+2) \oplus (4k+3) = 1 \oplus 1 = 0$, only the last incomplete block of four matters:

$$\texttt{xor\_upto}(n) = \begin{cases} n & n \equiv 0 \pmod 4 \\ 1 & n \equiv 1 \\ n + 1 & n \equiv 2 \\ 0 & n \equiv 3. \end{cases}$$

$2026 \equiv 2 \pmod 4$, so the answer is $2027$. For a range, XOR is its own inverse, so the XOR of $[a, b]$ is `xor_upto(b) ^ xor_upto(a - 1)`.

```python
def xor_upto(n):
    return [n, 1, n + 1, 0][n % 4]

def xor_range(a, b):
    return xor_upto(b) ^ xor_upto(a - 1)

print(xor_upto(2026))  # 2027
```

=== PROBLEM ===
id: cl-count-recursive-calls
type: cs
difficulty: 3
category: exercise
title: Count the Calls of Naive Recursive Fibonacci
source: Original
tags: recursion, tracing, recurrences
time: 6 min
answer: $21891$
accept: 21891
--- statement ---
What does this program print? Find a formula for the number of calls made by `fib(n)` rather than tracing them one by one.

```python
calls = 0

def fib(n):
    global calls
    calls += 1
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

fib(20)
print(calls)
```
--- hint ---
Let $C(n)$ be the number of calls made by `fib(n)`, counting itself. Write a recurrence with $C(0) = C(1) = 1$.
--- hint ---
$C(n) = 1 + C(n-1) + C(n-2)$. Look at $C(n) + 1$.
--- solution ---
$C(n) = 1 + C(n-1) + C(n-2)$ with $C(0) = C(1) = 1$. Then $D(n) = C(n) + 1$ satisfies the Fibonacci recurrence $D(n) = D(n-1) + D(n-2)$ with $D(0) = D(1) = 2$, so $D(n) = 2F_{n+1}$ (with $F_1 = F_2 = 1$) and

$$C(n) = 2F_{n+1} - 1.$$

For $n = 20$: $F_{21} = 10946$, so $C(20) = 21891$. The program prints `21891`. The number of calls grows like $\varphi^n$, which is why memoization (or a loop) is needed: with `functools.cache`, `fib(20)` makes only $21$ calls.

=== PROBLEM ===
id: lc-70-climbing-stairs
type: cs
difficulty: 3
category: competitive
title: Climbing Stairs
source: LeetCode 70
url: https://leetcode.com/problems/climbing-stairs/
tags: recursion, dynamic programming, fibonacci
time: 4 min
--- statement ---
A staircase has `n` steps ($1 \le n \le 45$). Each move climbs either $1$ or $2$ steps. Return the number of distinct sequences of moves that reach the top exactly.

```text
Input:  n = 5
Output: 8
```
--- hint ---
Classify the sequences by their last move.
--- hint ---
$W(n) = W(n-1) + W(n-2)$. A plain recursive implementation of this is exponential.
--- solution ---
The last move is either $1$ step (after $W(n-1)$ ways to reach step $n-1$) or $2$ steps (after $W(n-2)$ ways), so $W(n) = W(n-1) + W(n-2)$ with $W(1) = 1$, $W(2) = 2$. This is the Fibonacci sequence shifted by one: $W(n) = F_{n+1}$. Iterating takes $O(n)$ time and $O(1)$ space; naive recursion would make about $2F_{n+1}$ calls.

```python
class Solution:
    def climbStairs(self, n: int) -> int:
        a, b = 1, 1  # W(0), W(1)
        for _ in range(n - 1):
            a, b = b, a + b
        return b
```

=== PROBLEM ===
id: lc-169-majority-element
type: cs
difficulty: 3
category: competitive
title: Majority Element
source: LeetCode 169
url: https://leetcode.com/problems/majority-element/
tags: arrays, hashing, voting
time: 6 min
--- statement ---
An array `nums` of length $n$ ($1 \le n \le 5 \cdot 10^4$, $|\texttt{nums}[i]| \le 10^9$) has a value that occurs more than $\floor{n/2}$ times. Return that value.

```text
Input:  nums = [1, 4, 4, 2, 4]
Output: 4
```

A hash map of counts solves it in $O(n)$ time and $O(n)$ space. Solve it in $O(n)$ time and $O(1)$ extra space.
--- hint ---
If you delete two elements with different values, does the majority element of the original array remain a majority of what is left?
--- hint ---
Keep one candidate and a counter. A matching element increments the counter, a different one decrements it.
--- solution ---
Boyer–Moore voting. Keep `candidate` and `count`. For each `x`: if `count == 0`, set `candidate = x`; then add $1$ to `count` if `x == candidate`, else subtract $1$. Each decrement pairs one element with one different element and cancels both. The majority value has more than $n/2$ copies, so not all of them can be cancelled, and it is the candidate at the end. $O(n)$ time, $O(1)$ space. (Without the guarantee, a second pass would be needed to verify the candidate.)

```python
class Solution:
    def majorityElement(self, nums: list[int]) -> int:
        candidate, count = None, 0
        for x in nums:
            if count == 0:
                candidate = x
            count += 1 if x == candidate else -1
        return candidate
```

=== PROBLEM ===
id: lc-977-squares-of-a-sorted-array
type: cs
difficulty: 3
category: competitive
title: Squares of a Sorted Array
source: LeetCode 977
url: https://leetcode.com/problems/squares-of-a-sorted-array/
tags: arrays, two pointers
time: 5 min
--- statement ---
Given an integer array `nums` sorted in non-decreasing order ($1 \le n \le 10^4$, $|\texttt{nums}[i]| \le 10^4$), return the squares of its elements, also sorted in non-decreasing order.

```text
Input:  nums = [-5, -2, 0, 1, 4]
Output: [0, 1, 4, 16, 25]
```

Squaring and sorting is $O(n \log n)$. Find an $O(n)$ algorithm.
--- hint ---
Where in the array is the largest square?
--- hint ---
It is at one of the two ends. Fill the output from the back.
--- solution ---
The squares decrease and then increase along the array, so the largest remaining square is always at the left or the right end. Use two pointers `i = 0`, `j = n - 1`; write the larger of `nums[i]**2` and `nums[j]**2` into the last free output position and move that pointer inward. $O(n)$ time.

```python
class Solution:
    def sortedSquares(self, nums: list[int]) -> list[int]:
        n = len(nums)
        out = [0] * n
        i, j = 0, n - 1
        for k in range(n - 1, -1, -1):
            if abs(nums[i]) > abs(nums[j]):
                out[k] = nums[i] * nums[i]
                i += 1
            else:
                out[k] = nums[j] * nums[j]
                j -= 1
        return out
```

=== PROBLEM ===
id: lc-205-isomorphic-strings
type: cs
difficulty: 3
category: competitive
title: Isomorphic Strings
source: LeetCode 205
url: https://leetcode.com/problems/isomorphic-strings/
tags: strings, hashing
time: 5 min
--- statement ---
Two strings `s` and `t` of the same length ($1$ to $5 \cdot 10^4$ ASCII characters) are isomorphic if there is a one-to-one replacement of characters that turns `s` into `t`: every occurrence of a character is replaced by the same character, and no two different characters are replaced by the same one (a character may map to itself). Return whether `s` and `t` are isomorphic.

```text
Input:  s = "abca", t = "zyxz"    Output: true
Input:  s = "ab",   t = "cc"      Output: false
Input:  s = "badc", t = "baba"    Output: false
```
--- hint ---
Checking only that each character of `s` always maps to the same character of `t` is not enough. Which example shows that?
--- hint ---
Check the map in both directions, or compare the "first occurrence index" pattern of the two strings.
--- solution ---
Keep two dictionaries, `s -> t` and `t -> s`. For each position, both must be consistent with the current pair of characters (insert the pair if it is new). The reverse map catches cases like `"ab"` / `"cc"`, where the forward map alone looks consistent. $O(n)$ time.

```python
class Solution:
    def isIsomorphic(self, s: str, t: str) -> bool:
        fwd, back = {}, {}
        for a, b in zip(s, t):
            if fwd.setdefault(a, b) != b or back.setdefault(b, a) != a:
                return False
        return True
```

=== PROBLEM ===
id: cf-1366a
type: cs
difficulty: 3
category: competitive
title: Shovels and Swords
source: Codeforces 1366A
url: https://codeforces.com/problemset/problem/1366/A
tags: math, greedy
time: 6 min
--- statement ---
You have $a$ sticks and $b$ diamonds. A shovel costs $2$ sticks and $1$ diamond; a sword costs $1$ stick and $2$ diamonds. Each tool sells for one emerald. What is the largest number of emeralds you can earn?

**Input.** The first line has $t$ ($1 \le t \le 1000$). Each of the next $t$ lines has $a$ and $b$ ($0 \le a, b \le 10^9$).

**Output.** For each test case, the maximum number of tools.

**Example.**

Input:

```text
3
5 5
9 2
1000000000 0
```

Output:

```text
3
2
0
```
--- hint ---
Every tool uses $3$ resources in total, and at least one of each kind. That gives three upper bounds.
--- hint ---
Show that the smallest of the three bounds can always be reached.
--- solution ---
Each tool uses at least one stick, at least one diamond and exactly three resources, so the answer is at most $\min(a, b, \floor{(a + b)/3})$.

This bound is reached. If $2a \le b$ (so the bound is $a$), make $a$ swords. Symmetrically if $2b \le a$. Otherwise make $s$ shovels and $w$ swords with $s + w = \floor{(a+b)/3} = q$: we need $2s + w \le a$ and $s + 2w \le b$, that is $s \le a - q$ and $w \le b - q$, and both bounds are non-negative because $3q \le a + b$ and $a \le 2b$ gives $a + b \le 3b$. Their sum is $a + b - 2q \ge q$, so a valid split exists. $O(1)$ per test.

```python
t = int(input())
for _ in range(t):
    a, b = map(int, input().split())
    print(min(a, b, (a + b) // 3))
```

=== PROBLEM ===
id: cf-1324c
type: cs
difficulty: 3
category: competitive
title: Frog Jumps
source: Codeforces 1324C
url: https://codeforces.com/problemset/problem/1324/C
tags: greedy, strings
time: 7 min
--- statement ---
Cells $0, 1, \dots, n+1$ lie in a row. A string $s = s_1 \dots s_n$ of letters `L` and `R` labels cells $1..n$. A frog starts at cell $0$ and wants to reach cell $n+1$. Before starting it picks a positive integer $d$, fixed for all jumps. From cell $0$ it may jump right by $1$ to $d$ cells. From cell $i$ with $s_i = $ `R` it may jump to any cell in $[i+1, \min(n+1, i+d)]$; from cell $i$ with $s_i = $ `L`, to any cell in $[\max(0, i-d), i-1]$. Any number of jumps is allowed. Find the minimum $d$ that lets the frog reach cell $n+1$.

**Input.** $t$ ($1 \le t \le 10^4$), then $t$ strings. The total length of all strings is at most $2 \cdot 10^5$.

**Output.** For each string, the minimum $d$.

**Example.**

Input:

```text
3
RLLRL
LL
RRLR
```

Output:

```text
3
3
2
```
--- hint ---
Does landing on an `L` cell ever help?
--- hint ---
Only cell $0$ and the `R` cells move the frog forward.
--- solution ---
Landing on an `L` cell only lets the frog move back, so we can assume it only lands on `R` cells. From an `R` cell (or cell $0$) it can reach the next `R` cell (or cell $n+1$) exactly when their distance is at most $d$. So the answer is the largest gap between consecutive positions in the list $0, (\text{indices of } \texttt{R}), n+1$. It is also necessary: the frog can never jump forward over that gap. $O(n)$.

For `RLLRL`: positions $0, 1, 4, 6$, gaps $1, 3, 2$, answer $3$.

```python
import sys

def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for s in data[1 : t + 1]:
        pos = [0] + [i + 1 for i, c in enumerate(s) if c == "R"] + [len(s) + 1]
        out.append(max(b - a for a, b in zip(pos, pos[1:])))
    print("\n".join(map(str, out)))

main()
```

=== PROBLEM ===
id: cf-1335c
type: cs
difficulty: 3
category: competitive
title: Two Teams Composing
source: Codeforces 1335C
url: https://codeforces.com/problemset/problem/1335/C
tags: hashing, counting, greedy
time: 7 min
--- statement ---
There are $n$ students; student $i$ has skill $a_i$. Form two disjoint teams of the same size $x$: in the first team all skills are distinct, in the second team all skills are equal. (A skill may appear in both teams.) Find the largest possible $x$; $x = 0$ is always possible.

**Input.** $t$ ($1 \le t \le 10^4$). Each test case has $n$ ($1 \le n \le 2 \cdot 10^5$) and then $a_1, \dots, a_n$ ($1 \le a_i \le n$). The sum of $n$ is at most $2 \cdot 10^5$.

**Output.** For each test case, the maximum $x$.

**Example.**

Input:

```text
3
6
2 2 2 5 1 2
1
7
4
3 3 1 1
```

Output:

```text
3
0
1
```
--- hint ---
Let $d$ be the number of distinct skills and $m$ the largest multiplicity. Fix the skill of the second team as one with multiplicity $m$.
--- hint ---
Either that skill also appears in the first team or it does not.
--- solution ---
Pick the second team's skill to be a most frequent one (multiplicity $m$); this is never worse. If the first team also uses that skill, $x \le \min(d, m - 1)$; if it does not, $x \le \min(d - 1, m)$. Both are achievable, so the answer is $\max(\min(d - 1, m), \min(d, m - 1))$. $O(n)$ per test.

In the first example $d = 3$, $m = 4$: the teams $\{2, 5, 1\}$ and $\{2, 2, 2\}$ give $x = 3$.

```python
import sys
from collections import Counter

def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        cnt = Counter(data[pos + 1 : pos + 1 + n])
        pos += 1 + n
        d, m = len(cnt), max(cnt.values())
        out.append(max(min(d - 1, m), min(d, m - 1)))
    print("\n".join(map(str, out)))

main()
```

=== PROBLEM ===
id: cf-1669f
type: cs
difficulty: 3
category: competitive
title: Eating Candies
source: Codeforces 1669F
url: https://codeforces.com/problemset/problem/1669/F
tags: two pointers, prefix sums
time: 7 min
--- statement ---
$n$ candies lie in a row with weights $w_1, \dots, w_n$. Alice eats some number of candies from the left end (a prefix), and Bob eats some number from the right end (a suffix); no candy is eaten by both. They must eat the same total weight. Find the largest possible total number of candies eaten.

**Input.** $t$ ($1 \le t \le 10^4$). Each test case has $n$ ($1 \le n \le 2 \cdot 10^5$) and $w_1, \dots, w_n$ ($1 \le w_i \le 10^4$). The sum of $n$ is at most $2 \cdot 10^5$.

**Output.** For each test case, the maximum number of candies.

**Example.**

Input:

```text
3
5
3 1 2 5 1
2
1 1
1
5
```

Output:

```text
5
2
0
```
--- hint ---
All weights are positive. If Alice's total is smaller than Bob's, who should eat next?
--- hint ---
Two pointers from both ends. Record the count every time the totals are equal.
--- solution ---
Keep pointers `i` (next candy for Alice) and `j` (next candy for Bob) and the two totals. While `i <= j`, the player with the smaller total eats the next candy (Alice on ties); after each step, if the totals are equal, record `i + (n - 1 - j)`. Because weights are positive, every pair (prefix, suffix) with equal sums is visited by this process. $O(n)$. A hash map from prefix sums to lengths also works.

For `3 1 2 5 1`: Alice eats $3, 1, 2$ and Bob eats $1, 5$, both totals $6$, five candies.

```python
import sys

def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        w = list(map(int, data[pos + 1 : pos + 1 + n]))
        pos += 1 + n
        i, j = 0, n - 1
        alice = bob = best = 0
        while i <= j:
            if alice <= bob:
                alice += w[i]
                i += 1
            else:
                bob += w[j]
                j -= 1
            if alice == bob:
                best = i + (n - 1 - j)
        out.append(best)
    print("\n".join(map(str, out)))

main()
```

=== PROBLEM ===
id: usaco-2019dec-bronze-p1
type: cs
difficulty: 3
category: competitive
title: Cow Gymnastics
source: USACO 2019 December Bronze, Problem 1
url: https://usaco.org/index.php?page=viewproblem2&cpid=963
tags: brute force, counting
time: 6 min
--- statement ---
$N$ cows ($1 \le N \le 20$), numbered $1..N$, are ranked in each of $K$ practice sessions ($1 \le K \le 10$). A pair of distinct cows $(A, B)$ is consistent if $A$ ranked above $B$ in every session. Count the consistent pairs.

**Input.** The first line has $K$ and $N$. Each of the next $K$ lines lists $1..N$ in some order, from best to worst.

**Output.** The number of consistent pairs.

**Example.**

Input:

```text
3 5
2 1 3 5 4
2 3 1 5 4
1 2 3 4 5
```

Output:

```text
7
```

(The official problem reads `gymnastics.in` and writes `gymnastics.out`.)
--- hint ---
The limits are tiny. For each session, store each cow's position.
--- solution ---
Store `rank[k][c]`, the position of cow `c` in session `k`. For every ordered pair $(A, B)$ with $A \ne B$, check `rank[k][A] < rank[k][B]` for all $k$. $O(KN^2)$.

In the example the consistent pairs are $(1,4), (1,5), (2,3), (2,4), (2,5), (3,4), (3,5)$.

```python
K, N = map(int, input().split())
rank = []
for _ in range(K):
    order = list(map(int, input().split()))
    pos = [0] * (N + 1)
    for p, cow in enumerate(order):
        pos[cow] = p
    rank.append(pos)
count = 0
for a in range(1, N + 1):
    for b in range(1, N + 1):
        if a != b and all(r[a] < r[b] for r in rank):
            count += 1
print(count)
```

=== PROBLEM ===
id: usaco-2019dec-bronze-p2
type: cs
difficulty: 3
category: competitive
title: Where Am I?
source: USACO 2019 December Bronze, Problem 2
url: https://usaco.org/index.php?page=viewproblem2&cpid=964
tags: strings, hashing, brute force
time: 6 min
--- statement ---
A road has $N$ mailboxes ($1 \le N \le 100$) whose colors form a string of uppercase letters. Find the smallest $K$ such that every block of $K$ consecutive mailboxes appears only once in the string, so that seeing any $K$ consecutive mailboxes identifies the location.

**Input.** $N$ on the first line, the string on the second.

**Output.** The smallest such $K$.

**Example.**

Input:

```text
8
ABABBABA
```

Output:

```text
4
```

(The official problem reads `whereami.in` and writes `whereami.out`.)
--- hint ---
$K = N$ always works. Try each $K$ from $1$ upward.
--- solution ---
For $K = 1, 2, \dots$, put all $N - K + 1$ substrings of length $K$ in a set and stop at the first $K$ where the set has $N - K + 1$ elements. This is $O(N^3)$ in the worst case, tiny for $N = 100$. (If all length-$K$ blocks are distinct, so are all longer ones, so binary search on $K$ also works.)

In the example `ABA` appears at positions $1$ and $6$, so $K = 3$ fails, while the five blocks of length $4$ are all different.

```python
n = int(input())
s = input().strip()
for k in range(1, n + 1):
    blocks = {s[i : i + k] for i in range(n - k + 1)}
    if len(blocks) == n - k + 1:
        print(k)
        break
```

=== PROBLEM ===
id: usaco-2022dec-bronze-p1
type: cs
difficulty: 3
category: competitive
title: Cow College
source: USACO 2022 December Bronze, Problem 1
url: https://usaco.org/index.php?page=viewproblem2&cpid=1251
tags: sorting, greedy
time: 6 min
--- statement ---
$N$ cows ($1 \le N \le 10^5$) might attend a university; cow $i$ pays a tuition of at most $c_i$ ($1 \le c_i \le 10^6$). If the tuition is set to $T$, every cow with $c_i \ge T$ attends and pays $T$. Find the maximum total income and the tuition that achieves it; if several tuitions tie, output the smallest.

**Input.** $N$, then $c_1, \dots, c_N$.

**Output.** The maximum income and the optimal tuition, separated by a space.

**Example.**

Input:

```text
6
3 5 2 8 5 1
```

Output:

```text
15 5
```
--- hint ---
An optimal tuition can always be taken equal to some $c_i$. Why?
--- hint ---
After sorting, how many cows pay if the tuition equals the $i$-th smallest value?
--- solution ---
Raising $T$ up to the next value $c_i$ keeps the same set of attending cows and increases income, so some $c_i$ is optimal. Sort ascending; with $T = c_i$ (0-indexed position $i$), at least $N - i$ cows attend, and exactly that many if we take the first occurrence of each value. Scan $i$ in increasing order and update only on a strict improvement, which gives the smallest optimal tuition. Income can reach $10^{11}$, beyond 32-bit integers. $O(N \log N)$.

```python
n = int(input())
c = sorted(map(int, input().split()))
best_income, best_t = -1, 0
for i, x in enumerate(c):
    income = x * (n - i)
    if income > best_income:
        best_income, best_t = income, x
print(best_income, best_t)
```

=== PROBLEM ===
id: cses-1618-trailing-zeros
type: cs
difficulty: 3
category: competitive
title: Trailing Zeros
source: CSES 1618
url: https://cses.fi/problemset/task/1618
tags: math, number theory
time: 4 min
--- statement ---
Compute the number of trailing zeros of $n!$ for $1 \le n \le 10^9$.

**Input.** One integer $n$.

**Output.** The number of trailing zeros of $n!$.

**Example.**

Input:

```text
100
```

Output:

```text
24
```
--- hint ---
Each trailing zero is a factor $10 = 2 \cdot 5$. Which prime is the bottleneck?
--- hint ---
Count multiples of $5$, then of $25$, then of $125$, and so on.
--- solution ---
Factors of $2$ outnumber factors of $5$ in $n!$, so the answer is the exponent of $5$ in $n!$, which by Legendre's formula is $\sum_{k \ge 1} \floor{n / 5^k}$. For $n = 100$: $20 + 4 = 24$. $O(\log n)$.

```python
n = int(input())
zeros = 0
while n:
    n //= 5
    zeros += n
print(zeros)
```

=== PROBLEM ===
id: cses-1755-palindrome-reorder
type: cs
difficulty: 3
category: competitive
title: Palindrome Reorder
source: CSES 1755
url: https://cses.fi/problemset/task/1755
tags: strings, counting
time: 5 min
--- statement ---
Rearrange the letters of a string of uppercase letters `A`–`Z` (length $1 \le n \le 10^6$) into a palindrome. Print any palindrome made of exactly these letters, or `NO SOLUTION` if none exists.

**Input.** One line with the string.

**Output.** A palindrome, or `NO SOLUTION`.

**Example.**

Input:

```text
CABBAAC
```

Output:

```text
ABCACBA
```

(Any valid palindrome is accepted, for instance `CABABAC`.)
--- hint ---
In a palindrome, how many letters can occur an odd number of times?
--- solution ---
A palindrome exists if and only if at most one letter has an odd count. Build the left half from `count // 2` copies of each letter, put the odd letter (if any) in the middle, and mirror. $O(n + 26)$. For $n = 10^6$, build the string with `join` rather than repeated concatenation.

```python
from collections import Counter

s = input().strip()
cnt = Counter(s)
odd = [c for c in cnt if cnt[c] % 2 == 1]
if len(odd) > 1:
    print("NO SOLUTION")
else:
    half = "".join(c * (cnt[c] // 2) for c in sorted(cnt))
    middle = odd[0] if odd else ""
    print(half + middle + half[::-1])
```

=== PROBLEM ===
id: atcoder-abc085-c
type: cs
difficulty: 3
category: competitive
title: Otoshidama
source: AtCoder ABC 085 C
url: https://atcoder.jp/contests/abc085/tasks/abc085_c
tags: brute force, math
time: 5 min
--- statement ---
An envelope holds exactly $N$ bills, each worth $10000$, $5000$ or $1000$ yen, and the total is claimed to be $Y$ yen. Find numbers $x, y, z \ge 0$ of each kind of bill with $x + y + z = N$ and $10000x + 5000y + 1000z = Y$, or report that none exist.

**Input.** $N$ and $Y$ on one line ($1 \le N \le 2000$, $1000 \le Y \le 2 \cdot 10^7$, $Y$ a multiple of $1000$).

**Output.** Any valid $x\ y\ z$, or `-1 -1 -1` if there is none.

**Example.**

Input:

```text
4 26000
```

Output:

```text
2 1 1
```

(Here the answer is unique. When several exist, any one is accepted.)
--- hint ---
Once you choose $x$ and $y$, $z$ is determined.
--- hint ---
$O(N^2)$ is fast enough in C++, and you can reduce it to $O(N)$: fix $x$ and solve for $y$.
--- solution ---
Divide everything by $1000$: $10x + 5y + z = Y/1000$ and $x + y + z = N$. Subtracting, $9x + 4y = Y/1000 - N$. For each $x$ from $0$ to $N$, compute $r = Y/1000 - N - 9x$; if $r \ge 0$, $r$ is divisible by $4$, and $x + r/4 \le N$, output $x$, $y = r/4$, $z = N - x - y$. $O(N)$.

```python
N, Y = map(int, input().split())
target = Y // 1000 - N
answer = (-1, -1, -1)
for x in range(N + 1):
    r = target - 9 * x
    if r >= 0 and r % 4 == 0 and x + r // 4 <= N:
        answer = (x, r // 4, N - x - r // 4)
        break
print(*answer)
```
