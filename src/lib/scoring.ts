export interface ScoreResult {
  hits: number;
  misses: number;
  falseAlarms: number;
  correctRejections: number;
  accuracy: number;
}

export function calcAccuracy(
  hits: number,
  correctRejections: number,
  trials: number,
): number {
  if (trials <= 0) {
    return 0;
  }
  return Math.round(((hits + correctRejections) / trials) * 100);
}

export function scoreSession(
  sequence: number[],
  responses: boolean[],
  nBack: number,
): ScoreResult {
  let hits = 0;
  let misses = 0;
  let falseAlarms = 0;
  let correctRejections = 0;

  for (let i = nBack; i < sequence.length; i++) {
    const isTarget = sequence[i] === sequence[i - nBack];
    const pressed = responses[i] ?? false;

    if (isTarget && pressed) {
      hits++;
    } else if (isTarget) {
      misses++;
    } else if (pressed) {
      falseAlarms++;
    } else {
      correctRejections++;
    }
  }

  const trials = Math.max(sequence.length - nBack, 0);

  return {
    hits,
    misses,
    falseAlarms,
    correctRejections,
    accuracy: calcAccuracy(hits, correctRejections, trials),
  };
}
