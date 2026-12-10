import { describe, expect, it } from 'vitest';
import { calcAccuracy, scoreSession } from './scoring';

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

describe('scoreSession', () => {
  it('считает попадания и пропуски', () => {
    const result = scoreSession([1, 2, 1, 2], [false, false, true, false], 2);
    expect(result.hits).toBe(1);
    expect(result.misses).toBe(1);
    expect(result.falseAlarms).toBe(0);
    expect(result.correctRejections).toBe(0);
    expect(result.accuracy).toBe(50);
  });

  it('считает ложные срабатывания и верные пропуски', () => {
    const result = scoreSession([1, 2, 3, 4], [false, false, true, false], 2);
    expect(result.hits).toBe(0);
    expect(result.misses).toBe(0);
    expect(result.falseAlarms).toBe(1);
    expect(result.correctRejections).toBe(1);
    expect(result.accuracy).toBe(50);
  });

  it('игнорирует ответы в начальной части', () => {
    const result = scoreSession([1, 1, 2, 1], [true, true, false, true], 2);
    expect(result.hits).toBe(1);
    expect(result.correctRejections).toBe(1);
    expect(result.accuracy).toBe(100);
  });

  it('возвращает нулевую точность для пустой последовательности', () => {
    const result = scoreSession([], [], 2);
    expect(result.hits).toBe(0);
    expect(result.accuracy).toBe(0);
  });
});
