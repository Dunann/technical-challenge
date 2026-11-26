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

  it('falls back to a plain numeric answer when accept is missing', () => {
    expect(canCheck({ answer: '$17$' })).toBe(true);
    expect(checkAnswer('17', { answer: '$17$' })).toBe('correct');
    expect(canCheck({ answer: 'All $n \\ge 2$' })).toBe(false);
  });
});
