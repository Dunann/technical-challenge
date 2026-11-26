// cs / exercise: small algorithm drills (loop complexity, binary search, BFS on a grid,
// Dijkstra, sorting traces, hashing). Every answer is computed by running the algorithm.

import type { Rng } from '../lib/rng';
import type { ProblemGenerator } from './types';
import { codeBlock, intAnswer, isPrime, listAccept, m, minutes, range } from './helpers';

const code = (s: string) => `\`${s}\``;
const pyList = (xs: number[]) => `[${xs.join(', ')}]`;

// ---------- Loop complexity ----------

type Growth = 'n' | 'n^2' | 'n^3' | 'log n' | 'n log n' | 'sqrt n' | 'log log n';

const GROWTH_TEX: Record<Growth, string> = {
  n: 'n',
  'n^2': 'n^2',
  'n^3': 'n^3',
  'log n': '\\log n',
  'n log n': 'n \\log n',
  'sqrt n': '\\sqrt{n}',
  'log log n': '\\log \\log n',
};

const GROWTH_FORMS: Record<Growth, string[]> = {
  n: ['n'],
  'n^2': ['n^2', 'n**2', 'n²', 'n*n'],
  'n^3': ['n^3', 'n**3', 'n³'],
  'log n': ['log n', 'log(n)', 'lg n', 'log2 n', 'log_2 n', 'log2(n)', 'ln n'],
  'n log n': ['n log n', 'n log(n)', 'n*log(n)', 'n*log n', 'n lg n', 'n log2 n', 'n ln n'],
  'sqrt n': ['sqrt n', 'sqrt(n)', '√n', 'n^0.5', 'n^(1/2)', 'n^{1/2}'],
  'log log n': ['log log n', 'log(log(n))', 'log(log n)', 'lg lg n'],
};

export function growthAccept(growth: Growth): string[] {
  const out: string[] = [];
  for (const form of GROWTH_FORMS[growth]) {
    out.push(form, `O(${form})`, `Θ(${form})`, `theta(${form})`, `\\Theta(${form})`);
  }
  return out;
}

interface LoopTemplate {
  code: string;
  growth: Growth;
  explanation: string;
}

function loopTemplates(rng: Rng, difficulty: number): LoopTemplate[] {
  const c = rng.int(2, 5);
  const step = rng.int(2, 4);
  if (difficulty === 1) {
    return [
      {
        code: `count = 0\nfor i in range(0, n, ${step}):\n    count += 1`,
        growth: 'n',
        explanation: `The loop runs about ${m(`n/${step}`)} times, and constant factors do not matter.`,
      },
      {
        code: `count = 0\nfor i in range(n):\n    for j in range(n):\n        count += 1`,
        growth: 'n^2',
        explanation: `The inner loop runs ${m('n')} times for each of the ${m('n')} outer iterations: ${m('n \\cdot n')}.`,
      },
      {
        code: `count = 0\ni = n\nwhile i > 1:\n    i //= ${c}\n    count += 1`,
        growth: 'log n',
        explanation: `Each pass divides ${code('i')} by ${c}, so the loop stops after about ${m(`\\log_{${c}} n`)} passes.`,
      },
      {
        code: `count = 0\nfor i in range(n):\n    count += 1\nfor j in range(${c} * n):\n    count += 1`,
        growth: 'n',
        explanation: `Two loops one after the other: ${m(`n + ${c}n`)}, which is linear.`,
      },
      {
        code: `count = 0\nfor i in range(n):\n    for j in range(n):\n        for k in range(n):\n            count += 1`,
        growth: 'n^3',
        explanation: `Three nested loops of ${m('n')} iterations each: ${m('n^3')}.`,
      },
    ];
  }
  if (difficulty === 2) {
    return [
      {
        code: `count = 0\nfor i in range(n):\n    for j in range(i):\n        count += 1`,
        growth: 'n^2',
        explanation: `The count is ${m('0 + 1 + \\cdots + (n - 1) = n(n - 1)/2')}.`,
      },
      {
        code: `count = 0\nfor i in range(n):\n    j = 1\n    while j < n:\n        j *= ${c}\n        count += 1`,
        growth: 'n log n',
        explanation: `The inner loop multiplies ${code('j')} by ${c} until it reaches ${m('n')}: about ${m(`\\log_{${c}} n`)} passes, for each of the ${m('n')} outer iterations.`,
      },
      {
        code: `count = 0\ni = 1\nwhile i * i <= n:\n    i += 1\n    count += 1`,
        growth: 'sqrt n',
        explanation: `The loop stops once ${m('i^2 > n')}, that is after about ${m('\\sqrt{n}')} passes.`,
      },
      {
        code: `count = 0\nfor i in range(n):\n    for j in range(${c * 3}):\n        count += 1`,
        growth: 'n',
        explanation: `The inner loop has a constant number of iterations (${c * 3}), so the total is ${m(`${c * 3}n`)}.`,
      },
      {
        code: `count = 0\nfor i in range(n):\n    for j in range(i, n):\n        for k in range(${c}):\n            count += 1`,
        growth: 'n^2',
        explanation: `The two outer loops visit about ${m('n^2/2')} pairs, and the innermost loop is constant: ${m(`${c} \\cdot n(n+1)/2`)}.`,
      },
    ];
  }
  return [
    {
      code: `count = 0\nfor i in range(1, n + 1):\n    for j in range(0, n, i):\n        count += 1`,
      growth: 'n log n',
      explanation: `The inner loop runs about ${m('n/i')} times, and ${m('\\sum_{i=1}^{n} n/i = n H_n \\approx n \\ln n')}.`,
    },
    {
      code: `count = 0\ni = 1\nwhile i < n:\n    for j in range(i):\n        count += 1\n    i *= 2`,
      growth: 'n',
      explanation: `The inner loop runs ${m('1 + 2 + 4 + \\cdots')} times up to about ${m('n')}; this geometric sum is less than ${m('2n')}.`,
    },
    {
      code: `count = 0\ni = 2\nwhile i < n:\n    i = i * i\n    count += 1`,
      growth: 'log log n',
      explanation: `After ${m('k')} passes ${m('i = 2^{2^k}')}, which reaches ${m('n')} when ${m('2^k \\approx \\log_2 n')}, that is ${m('k \\approx \\log_2 \\log_2 n')}.`,
    },
    {
      code: `count = 0\n\ndef f(n):\n    global count\n    if n <= 1:\n        return\n    for i in range(n):\n        count += 1\n    f(n // 2)\n    f(n // 2)\n\nf(n)`,
      growth: 'n log n',
      explanation: `The work satisfies ${m('T(n) = 2T(n/2) + n')}: each of the ${m('\\log_2 n')} levels of recursion does ${m('n')} work in total.`,
    },
    {
      code: `count = 0\n\ndef f(n):\n    global count\n    count += 1\n    if n <= 1:\n        return\n    f(n // 2)\n    f(n // 2)\n\nf(n)`,
      growth: 'n',
      explanation: `The calls form a binary tree of depth ${m('\\log_2 n')} with about ${m('2^{\\log_2 n} = n')} leaves, so there are about ${m('2n')} calls.`,
    },
    {
      code: `count = 0\nfor i in range(1, n):\n    j = i\n    while j > 0:\n        j //= 2\n        count += 1`,
      growth: 'n log n',
      explanation: `For each ${code('i')} the inner loop runs about ${m('\\log_2 i')} times, and ${m('\\sum_{i<n} \\log_2 i = \\log_2 (n-1)! = \\Theta(n \\log n)')}.`,
    },
  ];
}

export const loopComplexity: ProblemGenerator = {
  id: 'loop-complexity',
  type: 'cs',
  category: 'exercise',
  difficulties: [1, 2, 3],
  generate(rng, difficulty) {
    const template = rng.pick(loopTemplates(rng, difficulty));
    return {
      title: 'Running Time of Loops',
      statement: `As a function of ${code('n')}, how many times does ${code('count += 1')} run in this Python code? Give a tight bound ${m('\\Theta(\\cdot)')}, for example ${code('n^2')} or ${code('n log n')}.\n\n${codeBlock('python', template.code)}`,
      answer: m(`\\Theta(${GROWTH_TEX[template.growth]})`),
      accept: growthAccept(template.growth),
      hints: ['Count how many times each loop runs, from the innermost loop outward.', difficulty === 3 ? 'Look for a sum (harmonic or geometric) or a recurrence.' : 'Constant factors and lower-order terms do not matter.'],
      solution: `${template.explanation} So the count is ${m(`\\Theta(${GROWTH_TEX[template.growth]})`)}.`,
      tags: ['complexity', 'big o'],
      time: minutes(difficulty + 1),
    };
  },
};

// ---------- Binary search ----------

const BINARY_SEARCH_CODE = `def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    probes = 0
    while lo <= hi:
        mid = (lo + hi) // 2
        probes += 1
        if a[mid] == target:
            return mid, probes
        elif a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1, probes`;

export interface Probe {
  lo: number;
  hi: number;
  mid: number;
}

/** Run the binary search above; returns the probes made. */
export function binarySearchProbes(a: number[], target: number): Probe[] {
  const probes: Probe[] = [];
  let [lo, hi] = [0, a.length - 1];
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    probes.push({ lo, hi, mid });
    if (a[mid] === target) return probes;
    if (a[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return probes;
}

/** Largest number of probes for a sorted list of length n: 1 + worst(size of the larger half). */
export function worstCaseProbes(n: number): number {
  return n === 0 ? 0 : 1 + worstCaseProbes(n - 1 - Math.floor((n - 1) / 2));
}

export const binarySearchProbesGenerator: ProblemGenerator = {
  id: 'binary-search-probes',
  type: 'cs',
  category: 'exercise',
  difficulties: [1, 2, 3],
  generate(rng, difficulty) {
    const base = { title: 'Counting Binary Search Probes', tags: ['binary search', 'code tracing'], time: minutes(difficulty + 1) };

    if (difficulty <= 2) {
      const size = difficulty === 1 ? rng.int(7, 15) : rng.int(16, 31);
      const a: number[] = [];
      let value = rng.int(1, 10);
      for (let i = 0; i < size; i++) {
        a.push(value);
        value += rng.int(1, 6);
      }
      const absent = difficulty === 2 && rng.chance(0.5);
      let target = rng.pick(a);
      if (absent) {
        const candidates = range(a[0] - 2, a[a.length - 1] + 3).filter((x) => !a.includes(x));
        target = rng.pick(candidates);
      }
      const probes = binarySearchProbes(a, target);
      const trace = codeBlock('text', ['lo  hi  mid  a[mid]', ...probes.map((p) => `${String(p.lo).padEnd(4)}${String(p.hi).padEnd(4)}${String(p.mid).padEnd(5)}${a[p.mid]}`)].join('\n'));
      return {
        ...base,
        statement: `Using this function,\n\n${codeBlock('python', BINARY_SEARCH_CODE)}\n\nhow many probes does ${code(`binary_search(a, ${target})`)} make (the second value it returns), where\n\n${codeBlock('python', `a = ${pyList(a)}`)}`,
        ...intAnswer(probes.length),
        hints: ['Track lo, hi and mid by hand.', `The list has ${size} elements, so indices run from 0 to ${size - 1}.`],
        solution: `${trace}\n\n${absent ? `The value ${target} is not in the list, and the loop ends when ${code('lo > hi')}` : `The search finds ${target} at index ${probes[probes.length - 1].mid}`} after ${m(String(probes.length))} probes.`,
      };
    }

    if (rng.chance(0.5)) {
      const n = rng.int(100, 5000);
      const worst = worstCaseProbes(n);
      const sizes: number[] = [];
      for (let s = n; s > 0; s = s - 1 - Math.floor((s - 1) / 2)) sizes.push(s);
      return {
        ...base,
        statement: `Using this function,\n\n${codeBlock('python', BINARY_SEARCH_CODE)}\n\nwhat is the largest number of probes it can make on a sorted list of ${m(String(n))} distinct numbers, over all possible targets (present or not)?`,
        ...intAnswer(worst),
        hints: ['After a probe, the search continues in at most the larger half of the remaining range.', `How many times can you halve ${m(String(n))} before nothing is left?`],
        solution: `If ${m('s')} elements remain, a probe leaves at most ${m('\\lceil (s - 1)/2 \\rceil')} of them. In the worst case the remaining sizes are ${m(sizes.join(', '))}: that is ${m(String(worst))} probes, which equals ${m(`\\lfloor \\log_2 ${n} \\rfloor + 1`)}.`,
      };
    }
    const n = rng.int(20, 100);
    const maxDepth = worstCaseProbes(n);
    const k = rng.int(3, maxDepth);
    const a = range(0, n).map((i) => 2 * i + 1);
    const depths = a.map((x) => binarySearchProbes(a, x).length);
    const count = depths.filter((d) => d === k).length;
    const perLevel = range(1, maxDepth + 1).map((d) => depths.filter((x) => x === d).length);
    return {
      ...base,
      statement: `Using this function,\n\n${codeBlock('python', BINARY_SEARCH_CODE)}\n\non a sorted list of ${m(String(n))} distinct numbers, for how many of the elements of the list does a search make exactly ${m(String(k))} probes?`,
      ...intAnswer(count),
      hints: ['The probes form a binary tree: the first probe is the root, and each probe has at most two children.', 'Level k of a complete binary tree holds at most 2^(k-1) nodes; the last level may be partly filled.'],
      solution: `The elements found with exactly ${m('d')} probes are the nodes at depth ${m('d')} of the search tree. Counting by depth ${m('d = 1, 2, \\ldots')} gives ${m(perLevel.join(', '))} (these add up to ${m(String(n))}). So ${m(String(count))} elements need exactly ${m(String(k))} probes.`,
    };
  },
};

// ---------- BFS on a grid ----------

export type Grid = string[][];

/** BFS from S; returns the distance to E (or -1) and the predecessor map for path reconstruction. */
export function gridDistance(grid: Grid): { distance: number; path: [number, number][] } {
  const rows = grid.length;
  const cols = grid[0].length;
  let start: [number, number] = [0, 0];
  let end: [number, number] = [0, 0];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 'S') start = [r, c];
      if (grid[r][c] === 'E') end = [r, c];
    }
  }
  const dist = grid.map((row) => row.map(() => -1));
  const prev = new Map<string, [number, number]>();
  const queue: [number, number][] = [start];
  dist[start[0]][start[1]] = 0;
  for (let head = 0; head < queue.length; head++) {
    const [r, c] = queue[head];
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const [nr, nc] = [r + dr, c + dc];
      if (nr < 0 || nc < 0 || nr >= rows || nc >= cols || grid[nr][nc] === '#' || dist[nr][nc] >= 0) continue;
      dist[nr][nc] = dist[r][c] + 1;
      prev.set(`${nr},${nc}`, [r, c]);
      queue.push([nr, nc]);
    }
  }
  const distance = dist[end[0]][end[1]];
  const path: [number, number][] = [];
  if (distance >= 0) {
    for (let cell: [number, number] | undefined = end; cell; cell = prev.get(`${cell[0]},${cell[1]}`)) path.unshift(cell);
  }
  return { distance, path };
}

const gridText = (grid: Grid) => grid.map((row) => row.join(' ')).join('\n');

export const gridShortestPath: ProblemGenerator = {
  id: 'grid-bfs-shortest-path',
  type: 'cs',
  category: 'exercise',
  difficulties: [2, 3],
  generate(rng, difficulty) {
    const rows = difficulty === 2 ? rng.int(6, 7) : rng.int(9, 10);
    const cols = difficulty === 2 ? rng.int(8, 9) : rng.int(12, 14);
    const detour = difficulty === 2 ? 2 : 4;
    let best: { grid: Grid; distance: number; path: [number, number][] } | null = null;
    for (let attempt = 0; attempt < 3000; attempt++) {
      const density = difficulty === 2 ? 0.28 : 0.32;
      const grid: Grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (rng.chance(density) ? '#' : '.')));
      const start: [number, number] = [rng.int(0, Math.floor(rows / 3)), rng.int(0, Math.floor(cols / 3))];
      const end: [number, number] = [rng.int(Math.ceil((2 * rows) / 3), rows - 1), rng.int(Math.ceil((2 * cols) / 3), cols - 1)];
      grid[start[0]][start[1]] = 'S';
      grid[end[0]][end[1]] = 'E';
      const { distance, path } = gridDistance(grid);
      if (distance < 0) continue;
      const manhattan = Math.abs(end[0] - start[0]) + Math.abs(end[1] - start[1]);
      best = { grid, distance, path };
      if (distance >= manhattan + detour) break;
    }
    if (!best) throw new Error('no maze with a path found');
    const { grid, distance, path } = best;
    const marked = grid.map((row) => [...row]);
    for (const [r, c] of path) if (marked[r][c] === '.') marked[r][c] = '*';
    return {
      title: 'Shortest Path in a Grid',
      statement: `In the grid below, ${code('#')} is a wall and ${code('.')} is open. Each move goes one cell up, down, left or right, never into a wall or off the grid. What is the minimum number of moves from ${code('S')} to ${code('E')}?\n\n${codeBlock('text', gridText(grid))}`,
      ...intAnswer(distance),
      hints: ['Breadth-first search from S finds the shortest path: label each cell with its distance from S, one layer at a time.', 'Walls force a detour; the straight-line (Manhattan) distance is only a lower bound.'],
      solution: `Breadth-first search labels the cells with their distance from ${code('S')}; ${code('E')} gets label ${m(String(distance))}. One shortest path (marked ${code('*')}):\n\n${codeBlock('text', gridText(marked))}`,
      tags: ['graphs', 'bfs', 'shortest path'],
      time: minutes(difficulty === 2 ? 4 : 7),
    };
  },
};

// ---------- Dijkstra ----------

export type Edge = [number, number, number];

export function dijkstra(nodeCount: number, edges: Edge[], source: number): { dist: number[]; prev: number[]; order: number[] } {
  const dist = new Array(nodeCount).fill(Infinity);
  const prev = new Array(nodeCount).fill(-1);
  const done = new Array(nodeCount).fill(false);
  const order: number[] = [];
  dist[source] = 0;
  for (let round = 0; round < nodeCount; round++) {
    let u = -1;
    for (let v = 0; v < nodeCount; v++) if (!done[v] && dist[v] < Infinity && (u < 0 || dist[v] < dist[u])) u = v;
    if (u < 0) break;
    done[u] = true;
    order.push(u);
    for (const [a, b, w] of edges) {
      for (const [x, y] of [[a, b], [b, a]]) {
        if (x === u && dist[u] + w < dist[y]) {
          dist[y] = dist[u] + w;
          prev[y] = u;
        }
      }
    }
  }
  return { dist, prev, order };
}

/** Fewest edges from source to every node (ignoring weights). */
function hopCounts(nodeCount: number, edges: Edge[], source: number): number[] {
  const hops = new Array(nodeCount).fill(-1);
  hops[source] = 0;
  const queue = [source];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    for (const [a, b] of edges) {
      for (const [x, y] of [[a, b], [b, a]]) {
        if (x === u && hops[y] < 0) {
          hops[y] = hops[u] + 1;
          queue.push(y);
        }
      }
    }
  }
  return hops;
}

const NODE_NAMES = 'ABCDEFGHIJ';

export const dijkstraShortestPath: ProblemGenerator = {
  id: 'dijkstra-shortest-path',
  type: 'cs',
  category: 'exercise',
  difficulties: [2, 3],
  generate(rng, difficulty) {
    const n = difficulty === 2 ? 6 : 8;
    const extra = difficulty === 2 ? rng.int(3, 4) : rng.int(5, 7);
    const maxWeight = difficulty === 2 ? 9 : 12;
    let edges: Edge[] = [];
    let result = dijkstra(1, [], 0);
    for (let attempt = 0; attempt < 3000; attempt++) {
      edges = [];
      const has = (a: number, b: number) => edges.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
      // A random spanning tree keeps the graph connected; then add extra edges.
      for (let v = 1; v < n; v++) edges.push([rng.int(0, v - 1), v, rng.int(1, maxWeight)]);
      for (let k = 0; k < extra; k++) {
        const [a, b] = rng.sample(range(0, n), 2);
        if (!has(a, b)) edges.push([a, b, rng.int(1, maxWeight)]);
      }
      result = dijkstra(n, edges, 0);
      const hops = hopCounts(n, edges, 0);
      let pathEdges = 0;
      for (let v = n - 1; v !== 0; v = result.prev[v]) pathEdges++;
      // The answer should need more edges than the fewest-hop route, so that guessing by hops fails.
      if (pathEdges > hops[n - 1] && hops[n - 1] >= 2) break;
    }
    const { dist, prev, order } = result;
    const target = n - 1;
    const path: number[] = [];
    for (let v = target; v !== -1; v = prev[v]) path.unshift(v);
    const weightOf = (a: number, b: number) => edges.find(([x, y]) => (x === a && y === b) || (x === b && y === a))![2];
    const sorted = rng.shuffle(edges).map(([a, b, w]): Edge => (a < b ? [a, b, w] : [b, a, w]));
    const edgeList = sorted.map(([a, b, w]) => `${NODE_NAMES[a]} - ${NODE_NAMES[b]}  ${w}`).join('\n');
    const steps = path.slice(1).map((v, i) => weightOf(path[i], v));
    return {
      title: "Shortest Path With Dijkstra's Algorithm",
      statement: `An undirected graph has nodes ${NODE_NAMES.slice(0, n).split('').join(', ')} and these weighted edges (one per line: endpoints, then weight):\n\n${codeBlock('text', edgeList)}\n\nWhat is the length of the shortest path from A to ${NODE_NAMES[target]}?`,
      ...intAnswer(dist[target]),
      hints: ["Run Dijkstra's algorithm from A: repeatedly finalize the unvisited node with the smallest tentative distance and relax its edges.", 'The path with the fewest edges is not necessarily the shortest.'],
      solution: `Dijkstra's algorithm finalizes the nodes in the order ${order.map((v) => `${NODE_NAMES[v]} (${dist[v]})`).join(', ')}. The shortest path is ${path.map((v) => NODE_NAMES[v]).join(' → ')}, with length ${m(`${steps.join(' + ')} = ${dist[target]}`)}.`,
      tags: ['graphs', 'dijkstra', 'shortest path'],
      time: minutes(difficulty === 2 ? 5 : 8),
    };
  },
};

// ---------- Sorting traces ----------

export function countInversions(a: number[]): number {
  let count = 0;
  for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] > a[j]) count++;
  return count;
}

/** Bubble sort with early exit; returns comparisons per pass. */
export function bubbleSortComparisons(input: number[]): number[] {
  const a = [...input];
  const perPass: number[] = [];
  for (let i = 0; i < a.length - 1; i++) {
    let swapped = false;
    let comparisons = 0;
    for (let j = 0; j < a.length - 1 - i; j++) {
      comparisons++;
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
      }
    }
    perPass.push(comparisons);
    if (!swapped) break;
  }
  return perPass;
}

/** The list after `passes` passes of selection sort (swap the minimum of the rest into place). */
export function selectionSortPasses(input: number[], passes: number): number[] {
  const a = [...input];
  for (let i = 0; i < passes; i++) {
    let best = i;
    for (let j = i + 1; j < a.length; j++) if (a[j] < a[best]) best = j;
    [a[i], a[best]] = [a[best], a[i]];
  }
  return a;
}

const BUBBLE_SWAPS_CODE = `def bubble_sort(a):
    swaps = 0
    for i in range(len(a) - 1):
        for j in range(len(a) - 1 - i):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swaps += 1
    return swaps`;

const BUBBLE_EARLY_EXIT_CODE = `def bubble_sort(a):
    comparisons = 0
    for i in range(len(a) - 1):
        swapped = False
        for j in range(len(a) - 1 - i):
            comparisons += 1
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            break
    return comparisons`;

const SELECTION_CODE = `def selection_sort(a, passes):
    for i in range(passes):
        best = i
        for j in range(i + 1, len(a)):
            if a[j] < a[best]:
                best = j
        a[i], a[best] = a[best], a[i]
    return a`;

export const sortingTrace: ProblemGenerator = {
  id: 'sorting-trace',
  type: 'cs',
  category: 'exercise',
  difficulties: [1, 2, 3],
  generate(rng, difficulty) {
    const base = { tags: ['sorting', 'code tracing'], time: minutes(difficulty + 2) };
    const distinct = (count: number) => rng.sample(range(1, 50), count);

    if (difficulty === 1 || (difficulty === 2 && rng.chance(0.5))) {
      const a = distinct(difficulty === 1 ? 6 : 8);
      const inversions = countInversions(a);
      const pairs: string[] = [];
      for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) if (a[i] > a[j]) pairs.push(`(${a[i]}, ${a[j]})`);
      return {
        ...base,
        title: 'Counting Bubble Sort Swaps',
        statement: `How many swaps does this function make on ${code(`a = ${pyList(a)}`)}?\n\n${codeBlock('python', BUBBLE_SWAPS_CODE)}`,
        ...intAnswer(inversions),
        hints: ['Each swap exchanges two neighbors that are out of order.', 'Each swap removes exactly one inversion: a pair of positions i < j with a[i] > a[j].'],
        solution: `Every swap fixes exactly one inversion, and the list ends sorted, so the number of swaps equals the number of inversions. The inversions are ${pairs.length ? pairs.join(', ') : 'none'}: ${m(String(inversions))} in all.`,
      };
    }

    if (difficulty === 2) {
      const a = distinct(7);
      const passes = rng.int(2, 3);
      const after = selectionSortPasses(a, passes);
      const steps = range(1, passes + 1).map((p) => `after pass ${p}: ${code(pyList(selectionSortPasses(a, p)))}`);
      return {
        ...base,
        title: 'Selection Sort Passes',
        statement: `What does ${code(`selection_sort(${pyList(a)}, ${passes})`)} return?\n\n${codeBlock('python', SELECTION_CODE)}`,
        answer: code(pyList(after)),
        accept: listAccept(after),
        hints: ['Each pass finds the smallest value in the unsorted part and swaps it into position i.'],
        solution: `${steps.join('; ')}. So the function returns ${code(pyList(after))}.`,
      };
    }

    // Level 3: bubble sort with early exit on a nearly sorted list.
    const size = rng.int(8, 10);
    const work = distinct(size).sort((x, y) => x - y);
    // Move a small element several places to the right (it then moves left only one step
    // per pass), and sometimes swap one more neighboring pair.
    const from = rng.int(0, Math.floor(size / 2) - 1);
    const to = rng.int(from + 2, size - 1);
    const [moved] = work.splice(from, 1);
    work.splice(to, 0, moved);
    if (rng.chance(0.5)) {
      const i = rng.int(0, size - 2);
      [work[i], work[i + 1]] = [work[i + 1], work[i]];
    }
    const perPass = bubbleSortComparisons(work);
    const total = perPass.reduce((x, y) => x + y, 0);
    return {
      ...base,
      title: 'Bubble Sort With Early Exit',
      statement: `How many comparisons does this function make on ${code(`a = ${pyList(work)}`)}?\n\n${codeBlock('python', BUBBLE_EARLY_EXIT_CODE)}`,
      ...intAnswer(total),
      hints: ['Pass i compares the first len(a) - 1 - i neighboring pairs.', 'The function stops after the first pass that makes no swap. A small value far to the right moves left only one step per pass.'],
      solution: `The passes make ${m(perPass.join(', '))} comparisons; the last of these passes makes no swap, so the function stops. The total is ${m(`${perPass.join(' + ')} = ${total}`)}.`,
    };
  },
};

// ---------- Hash table probing ----------

export interface Insertion {
  key: number;
  slots: number[];
}

/** Insert keys into an open-addressing table; probe(key, i) gives the i-th slot to try. */
export function insertAll(size: number, keys: number[], probe: (key: number, i: number) => number): { table: (number | null)[]; insertions: Insertion[] } {
  const table: (number | null)[] = new Array(size).fill(null);
  const insertions: Insertion[] = [];
  for (const key of keys) {
    const slots: number[] = [];
    for (let i = 0; i < size; i++) {
      const s = probe(key, i);
      slots.push(s);
      if (table[s] === null) {
        table[s] = key;
        break;
      }
    }
    if (table[slots[slots.length - 1]] !== key) throw new Error('table full');
    insertions.push({ key, slots });
  }
  return { table, insertions };
}

export const hashTableProbing: ProblemGenerator = {
  id: 'hash-table-probing',
  type: 'cs',
  category: 'exercise',
  difficulties: [2, 3],
  generate(rng, difficulty) {
    const size = difficulty === 2 ? rng.pick([7, 11]) : rng.pick([11, 13]);
    const scheme = difficulty === 2 ? 'linear' : rng.pick(['quadratic', 'double']);
    const q = scheme === 'double' ? Math.max(...range(2, size).filter(isPrime)) : 0;
    const probe = (key: number, i: number) =>
      scheme === 'linear' ? (key + i) % size : scheme === 'quadratic' ? (key + i * i) % size : (key + i * (q - (key % q))) % size;
    // Leave free slots, so the last key is not forced into the only empty one. Quadratic
    // probing with a prime table size always finds a slot while the table is at most half full.
    const count = difficulty === 2 ? (size === 7 ? 5 : rng.int(6, 8)) : rng.int(5, Math.floor(size / 2));
    let keys: number[] = [];
    let result = insertAll(size, [], probe);
    for (let attempt = 0; attempt < 3000; attempt++) {
      keys = rng.sample(range(10, 100), count);
      result = insertAll(size, keys, probe);
      const last = result.insertions[result.insertions.length - 1];
      if (last.slots.length >= 3) break;
    }
    const last = result.insertions[result.insertions.length - 1];
    const rule =
      scheme === 'linear'
        ? `${m(`h(k) = k \\bmod ${size}`)} and linear probing: if slot ${m('s')} is taken, try ${m(`s + 1, s + 2, \\ldots`)} (wrapping around modulo ${m(String(size))})`
        : scheme === 'quadratic'
          ? `quadratic probing: the ${m('i')}-th attempt (starting from ${m('i = 0')}) uses slot ${m(`(k + i^2) \\bmod ${size}`)}`
          : `double hashing: the ${m('i')}-th attempt (starting from ${m('i = 0')}) uses slot ${m(`(k + i \\cdot d(k)) \\bmod ${size}`)} with step ${m(`d(k) = ${q} - (k \\bmod ${q})`)}`;
    const lines = result.insertions.map((ins) => `${String(ins.key).padEnd(4)} tries ${ins.slots.join(', ')}  ->  slot ${ins.slots[ins.slots.length - 1]}`);
    const finalTable = result.table.map((v, i) => `${i}: ${v ?? '-'}`).join('   ');
    return {
      title: 'Open Addressing in a Hash Table',
      statement: `Keys are inserted in the order ${keys.join(', ')} into an empty hash table with slots ${m(`0, 1, \\ldots, ${size - 1}`)}, using ${rule}. In which slot does the last key, ${m(String(last.key))}, end up?`,
      ...intAnswer(last.slots[last.slots.length - 1]),
      hints: ['Insert the keys one at a time and keep the table up to date.', 'A key takes the first free slot in its probe sequence.'],
      solution: `${codeBlock('text', `${lines.join('\n')}\n\n${finalTable}`)}\n\nThe key ${m(String(last.key))} lands in slot ${m(String(last.slots[last.slots.length - 1]))}.`,
      tags: ['hashing', 'data structures'],
      time: minutes(difficulty === 2 ? 4 : 6),
    };
  },
};

export const CS_ALGORITHM_GENERATORS = [loopComplexity, binarySearchProbesGenerator, gridShortestPath, dijkstraShortestPath, sortingTrace, hashTableProbing];
