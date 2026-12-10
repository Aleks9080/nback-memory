import { describe, expect, it } from 'vitest';
import { generateSequence } from './generateSequence';

function countMatches(sequence: number[], nBack: number): number {
  let count = 0;
  for (let i = nBack; i < sequence.length; i++) {
    if (sequence[i] === sequence[i - nBack]) {
      count++;
    }
  }
  return count;
}

function hasAdjacentEqual(sequence: number[]): boolean {
  for (let i = 1; i < sequence.length; i++) {
    if (sequence[i] === sequence[i - 1]) {
      return true;
    }
  }
  return false;
}

describe('generateSequence', () => {
  it('длина равна числу стимулов плюс n', () => {
    const sequence = generateSequence(2, 20, 9);
    expect(sequence).toHaveLength(22);
  });

  it('позиции не выходят за пределы сетки', () => {
    const sequence = generateSequence(3, 40, 16);
    sequence.forEach((position) => {
      expect(position).toBeGreaterThanOrEqual(0);
      expect(position).toBeLessThan(16);
    });
  });

  it('число совпадений в зачётной части примерно четверть', () => {
    expect(countMatches(generateSequence(2, 20, 9), 2)).toBe(5);
    expect(countMatches(generateSequence(1, 40, 9), 1)).toBe(10);
  });

  it('при n больше 1 нет одинаковых позиций подряд', () => {
    expect(hasAdjacentEqual(generateSequence(2, 20, 9))).toBe(false);
    expect(hasAdjacentEqual(generateSequence(3, 20, 9))).toBe(false);
  });

  it('работает на сетке 2x2', () => {
    const sequence = generateSequence(2, 20, 4);
    expect(sequence).toHaveLength(22);
    expect(countMatches(sequence, 2)).toBe(5);
    sequence.forEach((position) => {
      expect(position).toBeGreaterThanOrEqual(0);
      expect(position).toBeLessThan(4);
    });
  });
});
