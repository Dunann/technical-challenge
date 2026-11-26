# Math: clever arithmetic, trivial brainteasers and easy contest problems (level 1)

=== PROBLEM ===
id: ml-998-times-1002
type: math
difficulty: 1
category: arithmetic
title: Multiplying Around a Round Number
source: Original
tags: arithmetic, difference of squares
time: 1 min
answer: $999996$
accept: 999996
--- statement ---
Compute $998 \times 1002$ without a calculator.
--- hint ---
Both factors are the same distance from $1000$.
--- hint ---
Use $(a-b)(a+b) = a^2 - b^2$.
--- solution ---
$$998 \times 1002 = (1000-2)(1000+2) = 1000^2 - 2^2 = 1{,}000{,}000 - 4 = 999{,}996.$$

=== PROBLEM ===
id: ml-product-7-11-13-37
type: math
difficulty: 1
category: arithmetic
title: A Product of Four Primes
source: Original
tags: arithmetic, factoring
time: 1 min
answer: $37037$
accept: 37037
--- statement ---
Compute $7 \times 11 \times 13 \times 37$ in your head.
--- hint ---
Multiply $7 \times 11 \times 13$ first.
--- hint ---
$7 \times 11 \times 13 = 1001 = 1000 + 1$. What does multiplying by $1001$ do to a number?
--- solution ---
$7 \times 11 \times 13 = 1001$, so the product is
$$37 \times 1001 = 37 \times 1000 + 37 = 37{,}037.$$

=== PROBLEM ===
id: ml-square-ending-in-five
type: math
difficulty: 1
category: arithmetic
title: Squaring a Number Ending in 5
source: Original
tags: arithmetic, algebraic identities
time: 2 min
answer: $7225$
accept: 7225
--- statement ---
Compute $85^2$ in your head, and explain why the shortcut you used works for every whole number ending in $5$.
--- hint ---
Write the number as $10a + 5$.
--- hint ---
Expand $(10a+5)^2$ and factor $100$ out of the first two terms.
--- solution ---
$$(10a+5)^2 = 100a^2 + 100a + 25 = 100\,a(a+1) + 25.$$
So to square a number ending in $5$, multiply the part before the $5$ by one more than itself and write $25$ after it. For $85$, $a = 8$ and $a(a+1) = 72$, so $85^2 = 7225$.

=== PROBLEM ===
id: ml-telescoping-unit-fractions
type: math
difficulty: 1
category: arithmetic
title: A Sum That Telescopes
source: Original
tags: arithmetic, telescoping sums, fractions
time: 2 min
answer: $\frac{99}{100}$
accept: 99/100 | 0.99
--- statement ---
Compute
$$\frac{1}{1\cdot 2} + \frac{1}{2\cdot 3} + \frac{1}{3\cdot 4} + \cdots + \frac{1}{99\cdot 100}.$$
--- hint ---
Write $\frac{1}{k(k+1)}$ as a difference of two simpler fractions.
--- hint ---
$\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$. Write out the first few terms of the sum in this form.
--- solution ---
Since $\frac{1}{k(k+1)} = \frac{1}{k} - \frac{1}{k+1}$, the sum is
$$\left(1 - \tfrac12\right) + \left(\tfrac12 - \tfrac13\right) + \cdots + \left(\tfrac{1}{99} - \tfrac{1}{100}\right) = 1 - \frac{1}{100} = \frac{99}{100}.$$

=== PROBLEM ===
id: ml-bat-and-ball
type: math
difficulty: 1
category: brainteaser
title: The Bat and the Ball
source: Cognitive Reflection Test (S. Frederick, Journal of Economic Perspectives, 2005)
tags: algebra, intuition traps
time: 1 min
answer: $5$ cents
accept: 5 | 5 cents | 0.05
--- statement ---
A bat and a ball cost \$1.10 in total. The bat costs \$1.00 more than the ball. How much does the ball cost, in cents?
--- hint ---
The answer that comes to mind first is $10$ cents. Check it: how much would the bat cost, and what would the total be?
--- hint ---
Let the ball cost $x$ cents. Then the bat costs $x + 100$ cents.
--- solution ---
If the ball costs $x$ cents, the bat costs $x + 100$ cents, so $x + (x + 100) = 110$ and $x = 5$. The ball costs $5$ cents and the bat $105$ cents. (With a $10$-cent ball the bat would cost \$1.10 and the total would be \$1.20.)

=== PROBLEM ===
id: ml-eight-coins-one-heavy
type: math
difficulty: 1
category: brainteaser
title: Finding the Heavy Coin
source: Classic weighing puzzle
tags: weighing, information
time: 2 min
answer: $2$
accept: 2
--- statement ---
You have $8$ coins that look identical. Seven of them weigh the same and one is slightly heavier. You have a balance scale, which tells you only which pan is heavier or that the pans balance. What is the smallest number of weighings that is always enough to find the heavy coin?
--- hint ---
Each weighing has three possible outcomes, not two.
--- hint ---
Split the coins into groups of $3$, $3$ and $2$.
--- solution ---
Two weighings suffice. Weigh $3$ coins against $3$.

- If one pan is heavier, the heavy coin is among those $3$. Weigh $1$ of them against another: the heavier one is it, and if they balance it is the third.
- If the pans balance, the heavy coin is one of the remaining $2$. Weigh them against each other.

One weighing is not enough: it has only $3$ outcomes, but there are $8$ possible heavy coins. The answer is $2$.

=== PROBLEM ===
id: ml-wolf-goat-cabbage
type: math
difficulty: 1
category: brainteaser
title: The Wolf, the Goat and the Cabbage
source: Alcuin of York, Propositiones ad Acuendos Juvenes (about 800 AD)
tags: river crossing, logic
time: 3 min
answer: $7$ crossings
accept: 7
--- statement ---
A farmer must take a wolf, a goat and a cabbage across a river. His boat can carry him and at most one of the three. If the farmer is not present, the wolf will eat the goat, and the goat will eat the cabbage. What is the smallest number of one-way crossings needed to get all three safely to the other side? Give a plan that achieves it.
--- hint ---
The first trip is forced. Which item can the farmer safely take first?
--- hint ---
Nothing says that an item, once across, must stay across.
--- solution ---
The first trip must carry the goat: taking the wolf leaves the goat with the cabbage, and taking the cabbage leaves the wolf with the goat. A plan with $7$ crossings:

1. Take the goat across.
2. Return alone.
3. Take the wolf across.
4. Bring the goat back.
5. Take the cabbage across.
6. Return alone.
7. Take the goat across.

(Swapping the wolf and the cabbage in steps 3 and 5 also works.)

Fewer is impossible. The crossings alternate direction, so their number is odd, and at least $3$ forward trips are needed since each carries one item. With $5$ crossings, the $3$ forward trips carry the goat, then the two other items, and the $2$ return trips carry nothing. But then after the second forward trip the goat is left on the far side with the wolf or the cabbage while the farmer goes back. So the minimum is $7$.

=== PROBLEM ===
id: ml-sock-drawer-three-colors
type: math
difficulty: 1
category: brainteaser
title: Matching Socks in the Dark
source: Classic pigeonhole puzzle
tags: pigeonhole principle
time: 1 min
answer: $4$
accept: 4
--- statement ---
A drawer holds $10$ black socks, $10$ white socks and $10$ blue socks, all mixed together. The room is dark, so you cannot see colors. How many socks must you take out to be certain that you have at least two socks of the same color?
--- hint ---
What is the largest number of socks you can take without getting two of the same color?
--- hint ---
There are only three colors.
--- solution ---
Three socks can all have different colors, so $3$ is not enough. Among any $4$ socks, two must share one of the $3$ colors (pigeonhole principle). The answer is $4$.

=== PROBLEM ===
id: ml-father-daughter-ages
type: math
difficulty: 1
category: brainteaser
title: Three Times as Old
source: Original
tags: age puzzle, linear equations
time: 1 min
answer: $12$
accept: 12
--- statement ---
A father is three times as old as his daughter. In $12$ years he will be twice as old as she will be then. How old is the daughter now?
--- hint ---
Let the daughter's age now be $d$, so the father is $3d$.
--- hint ---
The age difference never changes. When the father is twice as old as his daughter, her age equals the difference.
--- solution ---
The age difference is $3d - d = 2d$ and never changes. In $12$ years the father is twice her age, so her age then equals the difference: $d + 12 = 2d$, which gives $d = 12$. Check: now $12$ and $36$; in $12$ years, $24$ and $48$.

=== PROBLEM ===
id: amc8-2024-p1
type: math
difficulty: 1
category: competition
title: Ones Digit of a Long Subtraction
source: AMC 8 2024, Problem 1
url: https://artofproblemsolving.com/wiki/index.php/2024_AMC_8_Problems/Problem_1
tags: arithmetic, units digit
time: 1 min
answer: (B) $2$
accept: B | 2
--- statement ---
What is the ones digit of
$$222{,}222-22{,}222-2{,}222-222-22-2?$$

$$\textbf{(A) }\ 0 \qquad \textbf{(B) }\ 2 \qquad \textbf{(C) }\ 4 \qquad \textbf{(D) }\ 6 \qquad \textbf{(E) }\ 8$$
--- hint ---
Subtracting several numbers is the same as subtracting their sum.
--- hint ---
The five numbers being subtracted all end in $2$. What does their sum end in?
--- solution ---
The expression equals $222{,}222 - (22{,}222 + 2{,}222 + 222 + 22 + 2)$. The five numbers in parentheses each end in $2$, so their sum ends in $0$ (it is $24{,}690$). Subtracting a number that ends in $0$ from $222{,}222$ leaves the ones digit $2$; indeed $222{,}222 - 24{,}690 = 197{,}532$. The answer is $\textbf{(B) }\ 2$.

=== PROBLEM ===
id: amc8-2019-p1
type: math
difficulty: 1
category: competition
title: Sandwiches and Soft Drinks
source: AMC 8 2019, Problem 1
url: https://artofproblemsolving.com/wiki/index.php/2019_AMC_8_Problems/Problem_1
tags: arithmetic, word problem
time: 1 min
answer: (D) $9$
accept: D | 9
--- statement ---
Ike and Mike go into a sandwich shop with a total of \$30.00 to spend. Sandwiches cost \$4.50 each and soft drinks cost \$1.00 each. Ike and Mike plan to buy as many sandwiches as they can, and use any remaining money to buy soft drinks. Counting both sandwiches and soft drinks, how many items will they buy?

$$\textbf{(A) }\ 6 \qquad \textbf{(B) }\ 7 \qquad \textbf{(C) }\ 8 \qquad \textbf{(D) }\ 9 \qquad \textbf{(E) }\ 10$$
--- hint ---
How many \$4.50 sandwiches fit in \$30.00?
--- solution ---
Six sandwiches cost \$27.00, and seven would cost \$31.50, which is too much. The remaining \$3.00 buys $3$ soft drinks. In total they buy $6 + 3 = 9$ items, answer $\textbf{(D) }\ 9$.

=== PROBLEM ===
id: ajhsme-1990-p2
type: math
difficulty: 1
category: competition
title: Changing One Digit to 9
source: AJHSME 1990, Problem 2
url: https://artofproblemsolving.com/wiki/index.php/1990_AJHSME_Problems/Problem_2
tags: place value, decimals
time: 1 min
answer: (A) $1$
accept: A | 1
--- statement ---
Which digit of $.12345$, when changed to $9$, gives the largest number?

$$\textbf{(A) }\ 1 \qquad \textbf{(B) }\ 2 \qquad \textbf{(C) }\ 3 \qquad \textbf{(D) }\ 4 \qquad \textbf{(E) }\ 5$$
--- hint ---
Which place value matters most when comparing decimals?
--- solution ---
Changing the tenths digit gives $.92345$. Any other change leaves the tenths digit equal to $1$, so the number stays below $.2$. The largest result comes from changing the digit $1$, answer $\textbf{(A) }\ 1$.

=== PROBLEM ===
id: ajhsme-1991-p4
type: math
difficulty: 1
category: competition
title: Five Odd Numbers Near 1000
source: AJHSME 1991, Problem 4
url: https://artofproblemsolving.com/wiki/index.php/1991_AJHSME_Problems/Problem_4
tags: arithmetic, mental math
time: 1 min
answer: (E) $25$
accept: E | 25
--- statement ---
If $991+993+995+997+999=5000-N$, then $N=$

$$\textbf{(A) }\ 5 \qquad \textbf{(B) }\ 10 \qquad \textbf{(C) }\ 15 \qquad \textbf{(D) }\ 20 \qquad \textbf{(E) }\ 25$$
--- hint ---
Write each term as $1000$ minus something.
--- solution ---
The terms are $1000 - 9$, $1000 - 7$, $1000 - 5$, $1000 - 3$ and $1000 - 1$, so the sum is $5000 - (9 + 7 + 5 + 3 + 1) = 5000 - 25$. Hence $N = 25$, answer $\textbf{(E) }\ 25$.
