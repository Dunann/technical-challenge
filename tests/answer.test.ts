import { describe, expect, it } from 'vitest';
import { canCheck, checkAnswer, parseNumber } from '../src/lib/answer';

describe('parseNumber', () => {
  it('reads integers, decimals, fractions and LaTeX fractions', () => {
    expect(parseNumber('252')).toBe(252);
    expect(parseNumber(' -3.5 ')).toBe(-3.5);
    expect(parseNumber('3/8')).toBe(0.375);
    expect(parseNumber('$\\frac{3}{8}$')).toBe(0.375);
    expect(parseNumber('1,000,000')).toBe(1_000_000);
    expect(parseNumber('2e3')).toBe(2000);
  });

  it('rejects non-numbers', () => {
    expect(parseNumber('(1,2)')).toBeNull();
    expect(parseNumber('C')).toBeNull();
    expect(parseNumber('1/0')).toBeNull();
  });
});

describe('checkAnswer', () => {
  const aime = { answer: '$252$', accept: ['252'] };
  const amc = { answer: '(B) $12$', accept: ['B', '12'] };
  const fraction = { answer: '$\\frac{3}{8}$', accept: ['3/8', '0.375'] };

  it('compares numbers numerically', () => {
    expect(checkAnswer('252', aime)).toBe('correct');
    expect(checkAnswer('252.0', aime)).toBe('correct');
    expect(checkAnswer('251', aime)).toBe('incorrect');
    expect(checkAnswer('6/16', fraction)).toBe('correct');
    expect(checkAnswer('.375', fraction)).toBe('correct');
  });

  it('accepts multiple-choice letters in any case, with or without parentheses', () => {
    expect(checkAnswer('b', amc)).toBe('correct');
    expect(checkAnswer('(B)', amc)).toBe('correct');
    expect(checkAnswer('12', amc)).toBe('correct');
    expect(checkAnswer('C', amc)).toBe('incorrect');
  });

  it('treats empty input as incorrect', () => {
    expect(checkAnswer('   ', aime)).toBe('incorrect');
  });

  it('evaluates simple expressions', () => {
    const root5 = { answer: '$\\sqrt{5}$', accept: ['sqrt(5)'] };
    expect(checkAnswer('sqrt5', root5)).toBe('correct');
    expect(checkAnswer('\\sqrt{5}', root5)).toBe('correct');
    expect(checkAnswer('√5', root5)).toBe('correct');
    expect(checkAnswer('2.236', root5)).toBe('correct');
    expect(checkAnswer('2.24', root5)).toBe('correct');
    expect(checkAnswer('2.2', root5)).toBe('incorrect');
    const quarterPi = { answer: '$\\frac{\\pi}{4}$', accept: ['pi/4'] };
    expect(checkAnswer('\\frac{\\pi}{4}', quarterPi)).toBe('correct');
    expect(checkAnswer('0.785', quarterPi)).toBe('correct');
    expect(checkAnswer('2sqrt(3)', { answer: '$2\\sqrt{3}$', accept: ['2sqrt(3)'] })).toBe('correct');
    expect(checkAnswer('sqrt(12)', { answer: '$2\\sqrt{3}$', accept: ['2sqrt(3)'] })).toBe('correct');
  });

  it('treats accepted values in scientific notation as approximate', () => {
    const tokens = { answer: '$\\approx 3.2 \\times 10^{10}$', accept: ['3.2e10'] };
    expect(checkAnswer('3.2e10', tokens)).toBe('correct');
    expect(checkAnswer('3.22e10', tokens)).toBe('correct');
    expect(checkAnswer('32000000000', tokens)).toBe('correct');
    expect(checkAnswer('3.0e10', tokens)).toBe('incorrect');
    const half = { answer: '$\\frac12$', accept: ['1/2', '0.5'] };
    expect(checkAnswer('0.54', half)).toBe('incorrect');
  });

  it('compares large integers exactly', () => {
    const big = { answer: '$123456789012345678$', accept: ['123456789012345678'] };
    expect(checkAnswer('123456789012345678', big)).toBe('correct');
    expect(checkAnswer('123,456,789,012,345,678', big)).toBe('correct');
    expect(checkAnswer('123456789012345679', big)).toBe('incorrect');
    expect(checkAnswer('007', { answer: '$7$', accept: ['7'] })).toBe('correct');
  });

  it('keeps integer answers exact', () => {
    expect(checkAnswer('252.4', aime)).toBe('incorrect');
    expect(checkAnswer('251.99', aime)).toBe('incorrect');
  });

  it('compares tuples element by element', () => {
    const pair = { answer: '$(3/35, 6/35)$', accept: ['(3/35, 6/35)'] };
    expect(checkAnswer('(3/35,6/35)', pair)).toBe('correct');
    expect(checkAnswer('(6/70, 12/70)', pair)).toBe('correct');
    expect(checkAnswer('(6/35, 3/35)', pair)).toBe('incorrect');
  });

  it('falls back to a plain numeric answer when accept is missing', () => {
    expect(canCheck({ answer: '$17$' })).toBe(true);
    expect(checkAnswer('17', { answer: '$17$' })).toBe('correct');
    expect(canCheck({ answer: 'All $n \\ge 2$' })).toBe(false);
  });
});
