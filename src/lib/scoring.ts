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
