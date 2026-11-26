// cs / exercise: trace code by hand. Each snippet is built from a template, and its
// output is computed by running the same logic in TypeScript (with Python semantics
// for //, % and printing).

import type { Rng } from '../lib/rng';
import type { ProblemGenerator } from './types';
import { codeBlock, gcd, m, minutes, pyFloorDiv, pyMod, range, sum } from './helpers';

const code = (s: string) => `\`${s}\``;

/** Python's repr of a list of integers. */
export const pyList = (xs: number[]) => `[${xs.join(', ')}]`;

export interface Snippet {
  code: string;
  /** Exactly what Python prints (one line). */
  output: string;
  explanation: string;
}

type SnippetTemplate = (rng: Rng) => Snippet;

// ---------- Level 1 snippets ----------

const sumWithFilter: SnippetTemplate = (rng) => {
  const a = rng.int(1, 10);
  const b = a + rng.int(8, 20);
  const mod = rng.int(2, 5);
  const r = rng.int(0, mod - 1);
  const picked = range(a, b).filter((i) => i % mod === r);
  return {
    code: `total = 0\nfor i in range(${a}, ${b}):\n    if i % ${mod} == ${r}:\n        total += i\nprint(total)`,
    output: String(sum(picked)),
    explanation: `The loop visits ${code('i')} from ${a} to ${b - 1} (the stop value ${b} is excluded) and adds the values with ${code(`i % ${mod} == ${r}`)}: ${m(`${picked.join(' + ')} = ${sum(picked)}`)}.`,
  };
};

const digitLoop: SnippetTemplate = (rng) => {
  let n = rng.int(1000, 99999);
  const reverse = rng.chance(0.5);
  if (reverse && rng.chance(0.5)) n = 10 * Math.floor(n / 10); // a trailing zero disappears when reversed
  const digits: number[] = [];
  let acc = 0;
  for (let x = n; x > 0; x = pyFloorDiv(x, 10)) {
    digits.push(x % 10);
    acc = reverse ? acc * 10 + (x % 10) : acc + (x % 10);
  }
  return {
    code: reverse
      ? `n = ${n}\nr = 0\nwhile n > 0:\n    r = r * 10 + n % 10\n    n //= 10\nprint(r)`
      : `n = ${n}\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)`,
    output: String(acc),
    explanation: reverse
      ? `Each pass takes the last digit of ${code('n')} (${digits.join(', ')}) and appends it to ${code('r')}, so ${code('r')} ends up as the digits in reverse order, read as a number: ${acc}.${n % 10 === 0 ? ' The leading zero of the reversed digits does not appear.' : ''}`
      : `Each pass adds the last digit of ${code('n')} and removes it: ${m(`${digits.join(' + ')} = ${acc}`)}.`,
  };
};

const listOperations: SnippetTemplate = (rng) => {
  const xs = Array.from({ length: 5 }, () => rng.int(1, 9));
  const v = rng.int(1, 9);
  const i = rng.int(0, 4);
  const j = rng.int(0, 4);
  const start = rng.int(0, 2);
  const stop = rng.int(start + 2, 6);
  const work = [...xs, v];
  work[i] = work[j] + work[work.length - 1];
  const out = work.slice(start, stop);
  return {
    code: `xs = ${pyList(xs)}\nxs.append(${v})\nxs[${i}] = xs[${j}] + xs[-1]\nprint(xs[${start}:${stop}])`,
    output: pyList(out),
    explanation: `After ${code(`append(${v})`)} the list is ${code(pyList([...xs, v]))}. Then ${code(`xs[${i}]`)} becomes ${code(`xs[${j}] + xs[-1]`)} = ${xs[j]} + ${v} = ${xs[j] + v}, giving ${code(pyList(work))}. The slice ${code(`xs[${start}:${stop}]`)} takes indices ${start} through ${stop - 1}: ${code(pyList(out))}.`,
  };
};

const fibonacciPairs: SnippetTemplate = (rng) => {
  const n = rng.int(6, 14);
  let [a, b] = [0, 1];
  const seen = [a];
  for (let k = 0; k < n; k++) {
    [a, b] = [b, a + b];
    seen.push(a);
  }
  return {
    code: `a, b = 0, 1\nfor _ in range(${n}):\n    a, b = b, a + b\nprint(a)`,
    output: String(a),
    explanation: `The tuple assignment updates both variables at once, so ${code('a')} runs through the Fibonacci numbers ${seen.join(', ')}. After ${n} steps it is ${a}.`,
  };
};

// ---------- Level 2 snippets ----------

const nestedCount: SnippetTemplate = (rng) => {
  const n = rng.int(5, 9);
  const k = rng.int(2, 4);
  const perRow: string[] = [];
  let count = 0;
  for (let i = 0; i < n; i++) {
    const js = range(i + 1, n).filter((j) => (i + j) % k === 0);
    count += js.length;
    if (js.length > 0) perRow.push(`${code(`i = ${i}`)}: ${js.length}`);
  }
  return {
    code: `count = 0\nfor i in range(${n}):\n    for j in range(i + 1, ${n}):\n        if (i + j) % ${k} == 0:\n            count += 1\nprint(count)`,
    output: String(count),
    explanation: `The loops visit each pair ${m('i < j')} below ${n} once and count the pairs with ${m(`i + j`)} divisible by ${k}. By ${code('i')}: ${perRow.join(', ')}. Total: ${count}.`,
  };
};

const recursion: SnippetTemplate = (rng) => {
  const c = rng.int(0, 2);
  const a = rng.int(1, 3);
  const top = rng.int(4, 7);
  const values: number[] = [];
  for (let n = 0; n <= top; n++) values.push(n <= 1 ? n + c : values[n - 1] + a * values[n - 2]);
  return {
    code: `def f(n):\n    if n <= 1:\n        return n + ${c}\n    return f(n - 1) + ${a} * f(n - 2)\n\nprint(f(${top}))`,
    output: String(values[top]),
    explanation: `Build the values from the bottom up: ${values.map((v, n) => code(`f(${n}) = ${v}`)).join(', ')}.`,
  };
};

const collatz: SnippetTemplate = (rng) => {
  for (;;) {
    const start = rng.int(6, 60);
    const path = [start];
    for (let n = start; n !== 1; ) {
      n = n % 2 === 0 ? n / 2 : 3 * n + 1;
      path.push(n);
    }
    const steps = path.length - 1;
    if (steps < 6 || steps > 20) continue;
    return {
      code: `n = ${start}\nsteps = 0\nwhile n != 1:\n    if n % 2 == 0:\n        n //= 2\n    else:\n        n = 3 * n + 1\n    steps += 1\nprint(steps)`,
      output: String(steps),
      explanation: `The values of ${code('n')} are ${path.join(', ')}: that is ${steps} steps.`,
    };
  }
};

const stringBuilding: SnippetTemplate = (rng) => {
  const word = rng.pick(['python', 'binary', 'stack', 'queue', 'matrix', 'vector', 'graph', 'kernel', 'tensor', 'cursor', 'buffer', 'socket', 'pointer', 'compile']);
  let s = '';
  const steps: string[] = [];
  word.split('').forEach((ch, i) => {
    s = i % 2 === 0 ? ch + s : s + ch;
    steps.push(s);
  });
  return {
    code: `s = "${word}"\nt = ""\nfor i, ch in enumerate(s):\n    if i % 2 == 0:\n        t = ch + t\n    else:\n        t = t + ch\nprint(t)`,
    output: s,
    explanation: `Characters at even indices go to the front and characters at odd indices go to the back. The value of ${code('t')} after each step: ${steps.map((x) => code(x)).join(', ')}.`,
  };
};

const letterCounts: SnippetTemplate = (rng) => {
  const word = rng.pick(['mississippi', 'bookkeeper', 'committee', 'balloon', 'banana', 'statistics', 'assessment', 'abracadabra', 'parallel', 'referee', 'tennessee', 'coffee']);
  const counts = new Map<string, number>();
  for (const ch of word) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  const most = Math.max(...counts.values());
  return {
    code: `text = "${word}"\ncounts = {}\nfor ch in text:\n    counts[ch] = counts.get(ch, 0) + 1\nprint(len(counts), max(counts.values()))`,
    output: `${counts.size} ${most}`,
    explanation: `The dictionary ends up as ${code(`{${[...counts.entries()].map(([k, v]) => `'${k}': ${v}`).join(', ')}}`)}: ${counts.size} distinct letters, and the largest count is ${most}. ${code('print')} separates its arguments with a space.`,
  };
};

// ---------- Level 3 snippets ----------

const aliasing: SnippetTemplate = (rng) => {
  const [x, y, z] = [rng.int(1, 9), rng.int(1, 9), rng.int(1, 9)];
  const [p, q, r] = [rng.int(1, 9), rng.int(10, 20), rng.int(10, 30)];
  const a = [r, y, z, p];
  const c = [x, y, z, q];
  return {
    code: `a = [${x}, ${y}, ${z}]\nb = a\nc = a[:]\nb.append(${p})\nc.append(${q})\na[0] = ${r}\nprint(sum(a), sum(c))`,
    output: `${sum(a)} ${sum(c)}`,
    explanation: `${code('b = a')} makes ${code('b')} another name for the same list, while ${code('a[:]')} makes a copy. So ${code(`b.append(${p})`)} and ${code(`a[0] = ${r}`)} change ${code('a')}, which becomes ${code(pyList(a))}, and ${code('c')} is ${code(pyList(c))}. The sums are ${sum(a)} and ${sum(c)}.`,
  };
};

const negativeDivision: SnippetTemplate = (rng) => {
  const a = rng.int(3, 9);
  let x = -rng.int(7, 60);
  while (x % a === 0) x = -rng.int(7, 60);
  const values = [pyFloorDiv(x, a), pyMod(x, a), pyFloorDiv(-x, a), pyMod(x, -a)];
  return {
    code: `x = ${x}\nprint(x // ${a}, x % ${a}, -x // ${a}, x % -${a})`,
    output: values.join(' '),
    explanation: `Python's ${code('//')} rounds toward minus infinity, and ${code('%')} takes the sign of the divisor, so that ${code('x == (x // d) * d + x % d')}. ${code(`${x} // ${a}`)} is ${values[0]} and ${code(`${x} % ${a}`)} is ${values[1]}; ${code(`-x // ${a}`)} is ${code(`${-x} // ${a}`)} = ${values[2]} (unary minus binds tighter than ${code('//')}); and ${code(`${x} % -${a}`)} is ${values[3]}.`,
  };
};

const breakContinue: SnippetTemplate = (rng) => {
  const n = rng.int(15, 30);
  const a = rng.int(3, 5);
  const limit = rng.int(20, 60);
  let total = 0;
  const added: number[] = [];
  let stoppedAt: number | null = null;
  for (let i = 1; i < n; i++) {
    if (i % a === 0) continue;
    if (total > limit) {
      stoppedAt = i;
      break;
    }
    total += i;
    added.push(i);
  }
  return {
    code: `total = 0\nfor i in range(1, ${n}):\n    if i % ${a} == 0:\n        continue\n    if total > ${limit}:\n        break\n    total += i\nprint(total)`,
    output: String(total),
    explanation: `Multiples of ${a} are skipped. The values added are ${added.join(', ')}, giving ${total}.${stoppedAt !== null ? ` At ${code(`i = ${stoppedAt}`)} the total already exceeds ${limit}, so the loop breaks.` : ' The total never exceeds the limit before the loop ends.'}`,
  };
};

const comprehension: SnippetTemplate = (rng) => {
  const n = rng.int(8, 20);
  const mod = rng.int(7, 13);
  const xs = range(1, n)
    .filter((x) => x % 2 === 1)
    .map((x) => (x * x) % mod);
  const distinct = new Set(xs).size;
  return {
    code: `xs = [x * x % ${mod} for x in range(1, ${n}) if x % 2 == 1]\nprint(len(set(xs)), max(xs))`,
    output: `${distinct} ${Math.max(...xs)}`,
    explanation: `The odd ${code('x')} below ${n} give ${code('xs')} = ${code(pyList(xs))} (note that ${code('*')} and ${code('%')} have equal precedence and group left to right, so this is ${code(`(x * x) % ${mod}`)}). It has ${distinct} distinct values, and the largest is ${Math.max(...xs)}.`,
  };
};

const euclidSteps: SnippetTemplate = (rng) => {
  const b = rng.int(50, 900);
  const a = b + rng.int(20, 1100);
  const pairs: [number, number][] = [];
  let [x, y] = [a, b];
  while (y !== 0) {
    pairs.push([x, y]);
    [x, y] = [y, x % y];
  }
  const d = x;
  if (d !== gcd(a, b)) throw new Error('gcd check failed');
  return {
    code: `def g(a, b):\n    if b == 0:\n        return a, 0\n    d, k = g(b, a % b)\n    return d, k + 1\n\nprint(g(${a}, ${b}))`,
    output: `(${d}, ${pairs.length})`,
    explanation: `The calls are ${[...pairs, [d, 0] as [number, number]].map(([p, q]) => code(`g(${p}, ${q})`)).join(' → ')}. The last call returns ${code(`(${d}, 0)`)}, and each of the ${pairs.length} calls above it adds 1 to the count. Python prints the tuple as ${code(`(${d}, ${pairs.length})`)}.`,
  };
};

export const SNIPPETS_BY_LEVEL: Record<number, SnippetTemplate[]> = {
  1: [sumWithFilter, digitLoop, listOperations, fibonacciPairs],
  2: [nestedCount, recursion, collatz, stringBuilding, letterCounts],
  3: [aliasing, negativeDivision, breakContinue, comprehension, euclidSteps],
};

/** Answer-checker inputs for printed output: exact text, plus comma-separated forms. */
function outputAccept(output: string): string[] {
  const out = [output];
  if (output.includes(' ') && !output.includes('[')) out.push(output.split(' ').join(', '));
  if (output.startsWith('[') || output.startsWith('(')) out.push(output.slice(1, -1));
  return [...new Set(out)];
}

export const pythonOutputTrace: ProblemGenerator = {
  id: 'python-output-trace',
  type: 'cs',
  category: 'exercise',
  difficulties: [1, 2, 3],
  generate(rng, difficulty) {
    const snippet = rng.pick(SNIPPETS_BY_LEVEL[difficulty])(rng);
    const isNumber = /^-?\d+$/.test(snippet.output);
    return {
      title: 'Predict the Output',
      statement: `What does this Python program print?\n\n${codeBlock('python', snippet.code)}`,
      answer: isNumber ? m(snippet.output) : code(snippet.output),
      accept: outputAccept(snippet.output),
      hints: ['Trace the variables by hand, one line at a time.', difficulty === 3 ? 'Watch for Python-specific rules: references versus copies, floor division, operator precedence.' : 'Write down the value of each variable after every loop iteration.'],
      solution: `${snippet.explanation}\n\nThe program prints ${code(snippet.output)}.`,
      tags: ['code tracing', 'python'],
      time: minutes(difficulty + 1),
    };
  },
};

// ---------- Stack and queue operations ----------

interface Operation {
  line: string;
  /** Contents after the operation, written as a Python list. */
  state: string;
  removed?: number;
}

export function simulateStackQueue(rng: Rng, kind: 'stack' | 'queue' | 'deque', count: number): { ops: Operation[]; removed: number[]; final: number[] } {
  const items: number[] = [];
  const removed: number[] = [];
  const ops: Operation[] = [];
  const name = kind === 'stack' ? 'stack' : kind === 'queue' ? 'queue' : 'd';
  for (let k = 0; k < count; k++) {
    const mustAdd = items.length === 0;
    const add = mustAdd || rng.chance(items.length < 2 ? 0.75 : 0.5);
    if (add) {
      const v = rng.int(1, 30);
      if (kind === 'deque' && rng.chance(0.5)) {
        items.unshift(v);
        ops.push({ line: `${name}.appendleft(${v})`, state: pyList(items) });
      } else {
        items.push(v);
        ops.push({ line: `${name}.append(${v})`, state: pyList(items) });
      }
    } else {
      let v: number;
      let call: string;
      if (kind === 'stack' || (kind === 'deque' && rng.chance(0.5))) {
        v = items.pop()!;
        call = `${name}.pop()`;
      } else {
        v = items.shift()!;
        call = `${name}.popleft()`;
      }
      removed.push(v);
      ops.push({ line: `removed.append(${call})`, state: pyList(items), removed: v });
    }
  }
  return { ops, removed, final: items };
}

export const stackQueueOperations: ProblemGenerator = {
  id: 'stack-queue-operations',
  type: 'cs',
  category: 'exercise',
  difficulties: [1, 2],
  generate(rng, difficulty) {
    const kind = difficulty === 1 ? rng.pick(['stack', 'queue'] as const) : 'deque';
    let sim = simulateStackQueue(rng, kind, difficulty === 1 ? rng.int(8, 10) : rng.int(12, 14));
    while (sim.removed.length < 3 || sim.final.length === 0) sim = simulateStackQueue(rng, kind, difficulty === 1 ? rng.int(8, 10) : rng.int(12, 14));
    const header = kind === 'stack' ? 'stack = []' : kind === 'queue' ? 'from collections import deque\n\nqueue = deque()' : 'from collections import deque\n\nd = deque()';
    const printLine = difficulty === 1 ? 'print(removed)' : 'print(removed, list(d))';
    const program = `${header}\nremoved = []\n${sim.ops.map((o) => o.line).join('\n')}\n${printLine}`;
    const output = difficulty === 1 ? pyList(sim.removed) : `${pyList(sim.removed)} ${pyList(sim.final)}`;
    const width = Math.max(...sim.ops.map((o) => o.line.length));
    const trace = codeBlock('text', sim.ops.map((o) => `${o.line.padEnd(width)}   ${kind === 'stack' ? 'stack' : kind === 'queue' ? 'queue' : 'd'} = ${o.state}${o.removed !== undefined ? `   removed ${o.removed}` : ''}`).join('\n'));
    const rule = kind === 'stack' ? 'A stack is last in, first out: `pop()` removes the most recently added value.' : kind === 'queue' ? 'A queue is first in, first out: `popleft()` removes the oldest value.' : 'A deque supports both ends: `append` and `pop` work on the right, `appendleft` and `popleft` on the left.';
    return {
      title: kind === 'stack' ? 'Stack Operations' : kind === 'queue' ? 'Queue Operations' : 'Deque Operations',
      statement: `What does this Python program print?\n\n${codeBlock('python', program)}`,
      answer: code(output),
      accept: difficulty === 1 ? outputAccept(output) : [output],
      hints: [rule, 'Write down the contents after every line.'],
      solution: `${rule}\n\n${trace}\n\nThe program prints ${code(output)}.`,
      tags: ['data structures', 'stacks and queues', 'code tracing'],
      time: minutes(difficulty + 1),
    };
  },
};

// ---------- Postfix evaluation ----------

type Expression = { kind: 'number'; value: number } | { kind: 'op'; op: '+' | '-' | '*' | '/'; left: Expression; right: Expression };

function randomExpression(rng: Rng, operators: number, ops: ('+' | '-' | '*' | '/')[], maxLeaf: number): Expression {
  if (operators === 0) return { kind: 'number', value: rng.int(1, maxLeaf) };
  const leftCount = rng.int(0, operators - 1);
  return { kind: 'op', op: rng.pick(ops), left: randomExpression(rng, leftCount, ops, maxLeaf), right: randomExpression(rng, operators - 1 - leftCount, ops, maxLeaf) };
}

/** Exact integer value, or null when a division is not exact or a value gets too large. */
export function evaluateExpression(e: Expression): number | null {
  if (e.kind === 'number') return e.value;
  const a = evaluateExpression(e.left);
  const b = evaluateExpression(e.right);
  if (a === null || b === null) return null;
  let v: number;
  if (e.op === '+') v = a + b;
  else if (e.op === '-') v = a - b;
  else if (e.op === '*') v = a * b;
  else {
    // Only exact divisions, and no dividing by 1 (or 0).
    if (Math.abs(b) < 2 || a % b !== 0) return null;
    v = a / b;
  }
  return Math.abs(v) > 300 ? null : v + 0;
}

export function postfixTokens(e: Expression): string[] {
  return e.kind === 'number' ? [String(e.value)] : [...postfixTokens(e.left), ...postfixTokens(e.right), e.op];
}

function infix(e: Expression, top = true): string {
  if (e.kind === 'number') return String(e.value);
  const s = `${infix(e.left, false)} ${e.op} ${infix(e.right, false)}`;
  return top ? s : `(${s})`;
}

/** Evaluate postfix tokens with a stack, recording the stack after each token. */
export function evaluatePostfix(tokens: string[]): { value: number; states: number[][] } {
  const stack: number[] = [];
  const states: number[][] = [];
  for (const token of tokens) {
    if (/^-?\d+$/.test(token)) stack.push(Number(token));
    else {
      const b = stack.pop()!;
      const a = stack.pop()!;
      stack.push(token === '+' ? a + b : token === '-' ? a - b : token === '*' ? a * b : a / b);
    }
    states.push([...stack]);
  }
  if (stack.length !== 1) throw new Error('malformed postfix expression');
  return { value: stack[0], states };
}

export const postfixEvaluation: ProblemGenerator = {
  id: 'postfix-evaluation',
  type: 'cs',
  category: 'exercise',
  difficulties: [1, 2, 3],
  generate(rng, difficulty) {
    const operators = difficulty === 1 ? 3 : difficulty === 2 ? rng.int(4, 5) : rng.int(6, 7);
    const ops: ('+' | '-' | '*' | '/')[] = difficulty === 1 ? ['+', '-', '*'] : ['+', '-', '*', '/'];
    let expression = randomExpression(rng, operators, ops, 9);
    for (let attempt = 0; evaluateExpression(expression) === null || (difficulty > 1 && !postfixTokens(expression).includes('/') && attempt < 50); attempt++) {
      expression = randomExpression(rng, operators, ops, 9);
    }
    const value = evaluateExpression(expression);
    if (value === null) throw new Error('no valid expression');
    const tokens = postfixTokens(expression);
    const { value: check, states } = evaluatePostfix(tokens);
    if (check !== value) throw new Error('postfix check failed');
    const width = Math.max(...tokens.map((tk) => tk.length), 5);
    const trace = codeBlock('text', [`${'token'.padEnd(width)}  stack`, ...tokens.map((tk, i) => `${tk.padEnd(width)}  ${pyList(states[i])}`)].join('\n'));
    return {
      title: 'Evaluate a Postfix Expression',
      statement: `Evaluate this postfix (reverse Polish) expression. Each operator applies to the two values before it; ${difficulty === 1 ? '' : 'here every division `/` comes out exact, and '}${code('a b -')} means ${m('a - b')}.\n\n${codeBlock('text', tokens.join(' '))}`,
      answer: m(String(value)),
      accept: [String(value)],
      hints: ['Read left to right. Push numbers onto a stack; an operator pops two values and pushes the result.', 'The first value popped is the right operand.'],
      solution: `${trace}\n\nThe expression is ${code(infix(expression))}, and its value is ${m(String(value))}.`,
      tags: ['stacks', 'expression evaluation'],
      time: minutes(difficulty + 1),
    };
  },
};

export const CS_TRACING_GENERATORS = [pythonOutputTrace, stackQueueOperations, postfixEvaluation];
