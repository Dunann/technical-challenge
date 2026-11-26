// cs / exercise: number representations and bit manipulation.

import type { Rng } from '../lib/rng';
import type { GeneratedProblem, ProblemGenerator } from './types';
import { aligned, codeBlock, m, minutes, pyFloorDiv, texNumber } from './helpers';

const t = texNumber;

export const toBinary = (n: number, width = 0) => n.toString(2).padStart(width, '0');
export const toHex = (n: number, width = 0) => n.toString(16).toUpperCase().padStart(width, '0');
/** "10110110" -> "1011 0110" */
const groupBits = (bits: string) => bits.replace(/\B(?=(\d{4})+$)/g, ' ');
const code = (s: string) => `\`${s}\``;

function binaryAnswer(bits: string): Pick<GeneratedProblem, 'answer' | 'accept'> {
  const padded = bits.padStart(Math.ceil(bits.length / 4) * 4, '0');
  return { answer: code(groupBits(bits)), accept: [...new Set([bits, `0b${bits}`, `0b${padded}`])] };
}

function hexAnswer(hex: string): Pick<GeneratedProblem, 'answer' | 'accept'> {
  return { answer: code(`0x${hex}`), accept: [hex, `0x${hex}`] };
}

function decimalAnswer(n: number): Pick<GeneratedProblem, 'answer' | 'accept'> {
  return { answer: m(t(n)), accept: [String(n)] };
}

/** "182 = 128 + 32 + 16 + 4 + 2" as TeX. */
function powersOfTwo(n: number): string {
  const parts: number[] = [];
  for (let p = 1 << 30; p >= 1; p = Math.floor(p / 2)) if (n & p) parts.push(p);
  return parts.map((p) => t(p)).join(' + ');
}

// ---------- Binary, hex and decimal ----------

export const binaryHexConversion: ProblemGenerator = {
  id: 'binary-hex-conversion',
  type: 'cs',
  category: 'exercise',
  difficulties: [1, 2],
  generate(rng, difficulty) {
    const variant = rng.pick(difficulty === 1 ? ['dec-to-bin', 'bin-to-dec', 'bin-to-hex', 'hex-to-dec'] : ['dec-to-hex', 'hex-to-bin', 'hex-to-dec', 'bin-to-hex']);
    const n = difficulty === 1 ? rng.int(20, 255) : rng.int(300, 65535);
    const bits = toBinary(n);
    const hex = toHex(n);
    const base = { tags: ['number representation', 'binary', 'hexadecimal'], time: minutes(difficulty + 1) };
    const nibbles = (s: string) =>
      s
        .padStart(Math.ceil(s.length / 4) * 4, '0')
        .match(/.{4}/g)!
        .map((g) => `${g} → ${toHex(parseInt(g, 2))}`)
        .join(', ');

    switch (variant) {
      case 'dec-to-bin':
        return {
          ...base,
          title: 'Decimal to Binary',
          statement: `Write the decimal number ${m(String(n))} in binary.`,
          ...binaryAnswer(bits),
          hints: ['Find the largest power of 2 that fits, subtract it, and repeat.'],
          solution: `${m(`${n} = ${powersOfTwo(n)}`)}. Writing a 1 for each power of 2 used (from ${m(`2^{${bits.length - 1}}`)} down to ${m('2^0')}) gives ${code(bits)}.`,
        };
      case 'bin-to-dec':
        return {
          ...base,
          title: 'Binary to Decimal',
          statement: `Write the binary number ${code(groupBits(bits))} in decimal.`,
          ...decimalAnswer(n),
          hints: ['The bits have place values 1, 2, 4, 8, ... from the right.'],
          solution: `Add the place values of the 1 bits: ${m(`${powersOfTwo(n)} = ${n}`)}.`,
        };
      case 'bin-to-hex': {
        const shownBits = difficulty === 1 ? toBinary(n, 8) : bits;
        return {
          ...base,
          title: 'Binary to Hexadecimal',
          statement: `Write the binary number ${code(groupBits(shownBits))} in hexadecimal.`,
          ...hexAnswer(hex),
          hints: ['Each hexadecimal digit stands for exactly 4 bits. Group the bits in fours from the right.'],
          solution: `Group the bits in fours from the right: ${nibbles(shownBits)}. So the number is ${code(`0x${hex}`)}.`,
        };
      }
      case 'hex-to-dec': {
        const digits = hex.split('');
        const terms = digits.map((d, i) => `${parseInt(d, 16)} \\cdot 16^{${digits.length - 1 - i}}`).join(' + ');
        return {
          ...base,
          title: 'Hexadecimal to Decimal',
          statement: `Write the hexadecimal number ${code(`0x${hex}`)} in decimal.`,
          ...decimalAnswer(n),
          hints: ['A = 10, B = 11, ..., F = 15, and the place values are powers of 16.'],
          solution: m(`\\texttt{0x${hex}} = ${terms} = ${t(n)}`) + '.',
        };
      }
      case 'dec-to-hex': {
        const lines: string[] = [];
        for (let x = n; x > 0; x = Math.floor(x / 16)) lines.push(`${t(x)} &= 16 \\cdot ${t(Math.floor(x / 16))} + ${x % 16}${x % 16 >= 10 ? ` \\ (\\texttt{${toHex(x % 16)}})` : ''}`);
        return {
          ...base,
          title: 'Decimal to Hexadecimal',
          statement: `Write the decimal number ${m(t(n))} in hexadecimal.`,
          ...hexAnswer(hex),
          hints: ['Divide by 16 repeatedly; the remainders are the hex digits from right to left.'],
          solution: `${aligned(lines)}\n\nReading the remainders from bottom to top gives ${code(`0x${hex}`)}.`,
        };
      }
      default: {
        // hex-to-bin
        const digits = hex.split('');
        return {
          ...base,
          title: 'Hexadecimal to Binary',
          statement: `Write the hexadecimal number ${code(`0x${hex}`)} in binary.`,
          ...binaryAnswer(bits),
          hints: ['Replace each hex digit by its 4-bit pattern.'],
          solution: `Each hex digit becomes 4 bits: ${digits.map((d) => `${d} → ${toBinary(parseInt(d, 16), 4)}`).join(', ')}. Joining them${parseInt(digits[0], 16) < 8 ? ' and dropping leading zeros' : ''} gives ${code(groupBits(bits))}.`,
        };
      }
    }
  },
};

// ---------- Two's complement ----------

/** Wrap an integer into the signed range of the given bit width. */
export function wrapSigned(value: number, bits: number): number {
  const size = 2 ** bits;
  const wrapped = ((value % size) + size) % size;
  return wrapped >= size / 2 ? wrapped - size : wrapped;
}

export const twosComplement: ProblemGenerator = {
  id: 'twos-complement',
  type: 'cs',
  category: 'exercise',
  difficulties: [1, 2, 3],
  generate(rng, difficulty) {
    const base = { tags: ['number representation', "two's complement"], time: minutes(difficulty + 1) };

    if (difficulty === 1) {
      if (rng.chance(0.5)) {
        const n = rng.int(2, 127);
        const pattern = toBinary(256 - n, 8);
        const positive = toBinary(n, 8);
        const inverted = toBinary(255 - n, 8);
        return {
          ...base,
          title: "Negative Number in Two's Complement",
          statement: `Write ${m(`-${n}`)} as an 8-bit two's complement bit pattern.`,
          ...binaryAnswer(pattern),
          hints: [`Write ${m(String(n))} in 8 bits, flip every bit, then add 1.`],
          solution: `${m(String(n))} is ${code(groupBits(positive))}. Flipping the bits gives ${code(groupBits(inverted))}, and adding 1 gives ${code(groupBits(pattern))}. (Check: as an unsigned number this is ${m(`256 - ${n} = ${256 - n}`)}.)`,
        };
      }
      const unsigned = rng.int(129, 254);
      const value = unsigned - 256;
      return {
        ...base,
        title: "Reading a Two's Complement Byte",
        statement: `What signed integer does the 8-bit two's complement pattern ${code(groupBits(toBinary(unsigned, 8)))} represent?`,
        ...decimalAnswer(value),
        hints: ['In 8-bit two\'s complement the top bit has place value -128 instead of +128.'],
        solution: `The top bit counts ${m('-128')} and the other bits count ${m(String(unsigned - 128))}, so the value is ${m(`-128 + ${unsigned - 128} = ${value}`)}. (Equivalently, ${m(`${unsigned} - 256 = ${value}`)}.)`,
      };
    }

    if (difficulty === 2) {
      const n = rng.int(100, 30000);
      const unsigned = 65536 - n;
      const hex = toHex(unsigned, 4);
      if (rng.chance(0.5)) {
        return {
          ...base,
          title: "16-Bit Two's Complement in Hex",
          statement: `What signed integer does the 16-bit two's complement pattern ${code(`0x${hex}`)} represent?`,
          ...decimalAnswer(-n),
          hints: ['The top bit is set, so the number is negative.', `Subtract ${m('2^{16} = 65536')} from the unsigned value.`],
          solution: `As an unsigned number, ${code(`0x${hex}`)} is ${m(t(unsigned))}. The top bit is set, so the signed value is ${m(`${t(unsigned)} - ${t(65536)} = ${t(-n)}`)}.`,
        };
      }
      return {
        ...base,
        title: "16-Bit Two's Complement in Hex",
        statement: `Write ${m(t(-n))} as a 16-bit two's complement pattern in hexadecimal.`,
        ...hexAnswer(hex),
        hints: [`The pattern for ${m('-n')} is the unsigned number ${m('2^{16} - n')}.`],
        solution: `${m(`2^{16} - ${t(n)} = ${t(65536)} - ${t(n)} = ${t(unsigned)}`)}, which is ${code(`0x${hex}`)} in hexadecimal.`,
      };
    }

    const variant = rng.pick(['add', 'multiply', 'shift', 'unsigned-subtract']);
    if (variant === 'add') {
      const positive = rng.chance(0.6);
      // Choose b so that a + b falls just outside [-128, 127].
      const a = positive ? rng.int(50, 127) : -rng.int(50, 128);
      const b = positive ? rng.int(128 - a, 127) : -rng.int(129 + a, 128);
      const exact = a + b;
      const result = wrapSigned(exact, 8);
      return {
        ...base,
        title: 'Signed Overflow',
        statement: `In 8-bit two's complement arithmetic, where results wrap around modulo ${m('2^8')}, what is ${m(`${a} + ${b < 0 ? `(${b})` : b}`)}?`,
        ...decimalAnswer(result),
        hints: ['Compute the exact sum, then add or subtract 256 until it lies in [-128, 127].'],
        solution: `The exact sum is ${m(String(exact))}, which is outside ${m('[-128, 127]')}. Wrapping modulo ${m('256')} gives ${m(`${exact} ${exact > 0 ? '-' : '+'} 256 = ${result}`)}.`,
      };
    }
    if (variant === 'multiply') {
      let a = rng.int(5, 40);
      let b = rng.int(5, 40);
      while (a * b <= 127) [a, b] = [rng.int(5, 40), rng.int(5, 40)];
      const exact = a * b;
      const low = exact % 256;
      const result = wrapSigned(exact, 8);
      return {
        ...base,
        title: 'Signed Multiplication Overflow',
        statement: `In 8-bit two's complement arithmetic, where results wrap around modulo ${m('2^8')}, what is ${m(`${a} \\times ${b}`)}?`,
        ...decimalAnswer(result),
        hints: ['Keep only the low 8 bits of the exact product, then read them as a signed byte.'],
        solution: `The exact product is ${m(t(exact))}, and ${m(`${t(exact)} \\bmod 256 = ${low}`)}. ${low >= 128 ? `Since ${m(`${low} \\ge 128`)}, the signed value is ${m(`${low} - 256 = ${result}`)}.` : `Since ${m(`${low} < 128`)}, the signed value is ${m(String(result))}.`}`,
      };
    }
    if (variant === 'shift') {
      const k = rng.int(1, 4);
      let x = -rng.int(10, 500);
      while (x % 2 ** k === 0) x = -rng.int(10, 500);
      const result = pyFloorDiv(x, 2 ** k);
      return {
        ...base,
        title: 'Arithmetic Right Shift',
        statement: `What does the Python expression ${code(`${x} >> ${k}`)} evaluate to?`,
        ...decimalAnswer(result),
        hints: ["Python integers behave like infinitely wide two's complement numbers, and >> shifts in copies of the sign bit.", `So ${code(`x >> k`)} equals ${m('\\lfloor x / 2^k \\rfloor')}, which rounds toward minus infinity.`],
        solution: `${code(`x >> ${k}`)} is ${m(`\\lfloor x / ${2 ** k} \\rfloor`)}. Here ${m(`${x} / ${2 ** k} = ${(x / 2 ** k).toString()}`)}, and rounding down (toward minus infinity, not toward zero) gives ${m(String(result))}.`,
      };
    }
    const a = rng.int(0, 120);
    const b = rng.int(a + 10, 255);
    const result = a - b + 256;
    return {
      ...base,
      title: 'Unsigned Underflow',
      statement: `Two 8-bit unsigned integers hold ${m(String(a))} and ${m(String(b))}. What 8-bit unsigned result does ${m(`${a} - ${b}`)} produce, if results wrap around modulo ${m('2^8')}?`,
      ...decimalAnswer(result),
      hints: ['The exact result is negative; add 256.'],
      solution: `The exact difference is ${m(String(a - b))}; adding ${m('256')} gives ${m(String(result))}.`,
    };
  },
};

// ---------- Bitwise operations ----------

interface BitRow {
  label: string;
  value: number;
}

/** A text block with the binary forms of several values aligned on the right. */
function bitTable(rows: BitRow[]): string {
  const width = Math.max(...rows.map((r) => toBinary(Math.max(r.value, 0)).length));
  const labelWidth = Math.max(...rows.map((r) => r.label.length));
  return codeBlock('text', rows.map((r) => `${r.label.padEnd(labelWidth)} = ${toBinary(r.value, width)}  (${r.value})`).join('\n'));
}

type BitTemplate = (rng: Rng) => { expression: string; value: number; explanation: string; table: BitRow[] };

const LEVEL_1_BITS: BitTemplate[] = [
  (rng) => {
    const [a, b] = [rng.int(5, 63), rng.int(5, 63)];
    const op = rng.pick(['&', '|', '^']);
    const value = op === '&' ? a & b : op === '|' ? a | b : a ^ b;
    const name = op === '&' ? 'AND keeps the bits set in both' : op === '|' ? 'OR keeps the bits set in either' : 'XOR keeps the bits set in exactly one';
    return { expression: `${a} ${op} ${b}`, value, explanation: `Line up the bits; ${name}.`, table: [{ label: 'a', value: a }, { label: 'b', value: b }, { label: `a ${op} b`, value }] };
  },
  (rng) => {
    const a = rng.int(3, 31);
    const k = rng.int(1, 3);
    return { expression: `${a} << ${k}`, value: a << k, explanation: `Shifting left by ${k} appends ${k} zero bits, which multiplies by ${2 ** k}.`, table: [{ label: 'a', value: a }, { label: `a << ${k}`, value: a << k }] };
  },
  (rng) => {
    const a = rng.int(20, 255);
    const k = rng.int(1, 3);
    return { expression: `${a} >> ${k}`, value: a >> k, explanation: `Shifting right by ${k} drops the last ${k} bits, which is floor division by ${2 ** k}.`, table: [{ label: 'a', value: a }, { label: `a >> ${k}`, value: a >> k }] };
  },
];

const LEVEL_2_BITS: BitTemplate[] = [
  (rng) => {
    const [a, b, c] = [rng.int(16, 255), rng.int(16, 255), rng.int(1, 63)];
    const ab = a & b;
    return { expression: `(${a} & ${b}) | ${c}`, value: ab | c, explanation: 'Compute the AND first, then OR it with the third number.', table: [{ label: 'a', value: a }, { label: 'b', value: b }, { label: 'a & b', value: ab }, { label: 'c', value: c }, { label: '(a & b) | c', value: ab | c }] };
  },
  (rng) => {
    const [a, b, c] = [rng.int(16, 255), rng.int(16, 255), rng.int(16, 255)];
    const ab = a ^ b;
    return { expression: `(${a} ^ ${b}) & ${c}`, value: ab & c, explanation: 'Compute the XOR first, then AND it with the third number.', table: [{ label: 'a', value: a }, { label: 'b', value: b }, { label: 'a ^ b', value: ab }, { label: 'c', value: c }, { label: '(a ^ b) & c', value: ab & c }] };
  },
  (rng) => {
    const [a, b] = [rng.int(5, 63), rng.int(16, 255)];
    const shifted = a << 2;
    return { expression: `(${a} << 2) ^ ${b}`, value: shifted ^ b, explanation: 'Shift first (it is in parentheses), then XOR.', table: [{ label: 'a', value: a }, { label: 'a << 2', value: shifted }, { label: 'b', value: b }, { label: '(a << 2) ^ b', value: shifted ^ b }] };
  },
  (rng) => {
    const [a, b] = [rng.int(64, 255), rng.int(5, 127)];
    const value = a & ~b;
    return { expression: `${a} & ~${b}`, value, explanation: `${code('a & ~b')} clears from ${code('a')} every bit that is set in ${code('b')}.`, table: [{ label: 'a', value: a }, { label: 'b', value: b }, { label: 'a & ~b', value }] };
  },
];

const LEVEL_3_BITS: BitTemplate[] = [
  (rng) => {
    const x = rng.int(100, 4000);
    return { expression: `${x} & (${x} - 1)`, value: x & (x - 1), explanation: `${code('x - 1')} flips the lowest set bit of ${code('x')} and every bit below it, so ${code('x & (x - 1)')} clears the lowest set bit.`, table: [{ label: 'x', value: x }, { label: 'x - 1', value: x - 1 }, { label: 'x & (x - 1)', value: x & (x - 1) }] };
  },
  (rng) => {
    // An even number with a few trailing zeros, so the answer is not just 1.
    const x = (2 * rng.int(3, 60) + 1) * 2 ** rng.int(2, 6);
    return { expression: `${x} & -${x}`, value: x & -x, explanation: `In two's complement, ${code('-x')} is ${code('~x + 1')}, so ${code('x & -x')} keeps only the lowest set bit of ${code('x')}.`, table: [{ label: 'x', value: x }, { label: 'x & -x', value: x & -x }] };
  },
  (rng) => {
    const x = rng.int(100, 4000);
    const value = x ^ (x >> 1);
    return { expression: `${x} ^ (${x} >> 1)`, value, explanation: 'XOR the number with itself shifted right by one bit (this is the Gray code of x).', table: [{ label: 'x', value: x }, { label: 'x >> 1', value: x >> 1 }, { label: 'x ^ (x >> 1)', value }] };
  },
  (rng) => {
    // A number ending in a few 1 bits.
    const k = rng.int(2, 5);
    const x = rng.int(4, 120) * 2 ** (k + 1) + 2 ** k - 1;
    const value = x & (x + 1);
    return { expression: `${x} & (${x} + 1)`, value, explanation: `${code('x + 1')} turns the trailing 1 bits of ${code('x')} into 0s and the next 0 into a 1, so ${code('x & (x + 1)')} clears the trailing 1 bits.`, table: [{ label: 'x', value: x }, { label: 'x + 1', value: x + 1 }, { label: 'x & (x + 1)', value }] };
  },
  (rng) => {
    const [x, y] = [rng.int(100, 4000), rng.int(100, 4000)];
    const z = x ^ y;
    const value = toBinary(z).split('').filter((c) => c === '1').length;
    return { expression: `bin(${x} ^ ${y}).count("1")`, value, explanation: 'XOR marks the positions where the two numbers differ; counting the 1s gives the Hamming distance.', table: [{ label: 'x', value: x }, { label: 'y', value: y }, { label: 'x ^ y', value: z }] };
  },
];

export const bitwiseOperations: ProblemGenerator = {
  id: 'bitwise-operations',
  type: 'cs',
  category: 'exercise',
  difficulties: [1, 2, 3],
  generate(rng, difficulty) {
    const templates = difficulty === 1 ? LEVEL_1_BITS : difficulty === 2 ? LEVEL_2_BITS : LEVEL_3_BITS;
    // Avoid degenerate results such as 0.
    let problem = rng.pick(templates)(rng);
    for (let attempt = 0; attempt < 100 && problem.value === 0; attempt++) problem = rng.pick(templates)(rng);
    const { expression, value, explanation, table } = problem;
    return {
      title: 'Bitwise Operations',
      statement: `What does the Python expression ${code(expression)} evaluate to? Give a decimal integer.`,
      ...decimalAnswer(value),
      hints: ['Write the numbers in binary and line them up on the right.', difficulty === 3 ? 'Think about what the expression does to the lowest bits.' : 'Python evaluates the parenthesized part first.'],
      solution: `${explanation}\n\n${bitTable(table)}\n\nThe result is ${m(String(value))}.`,
      tags: ['bit manipulation'],
      time: minutes(difficulty + 1),
    };
  },
};

export const CS_BITS_GENERATORS = [binaryHexConversion, twosComplement, bitwiseOperations];
