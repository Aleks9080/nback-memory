import { describe, expect, it } from 'vitest';
import { calcAccuracy } from './scoring';

describe('calcAccuracy', () => {
  it('возвращает 0, если стимулов не было', () => {
    expect(calcAccuracy(0, 0, 0)).toBe(0);
  });

  it('возвращает 100 при полностью верной сессии', () => {
    expect(calcAccuracy(5, 15, 20)).toBe(100);
  });

  it('считает половину верных ответов', () => {
    expect(calcAccuracy(5, 5, 20)).toBe(50);
  });
});
