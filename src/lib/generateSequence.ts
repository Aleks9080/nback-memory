function pickRandom(values: number[]): number {
  return values[Math.floor(Math.random() * values.length)];
}

function chooseTargetIndices(
  nBack: number,
  trials: number,
  targetCount: number,
): Set<number> {
  const scored = Array.from({ length: trials }, (_, index) => nBack + index);

  for (let gap = 3; gap >= 1; gap--) {
    const chosen = new Set<number>();
    let attempts = 0;

    while (chosen.size < targetCount && attempts < 200) {
      attempts++;
      const candidate = pickRandom(scored);
      let fits = true;

      chosen.forEach((value) => {
        if (Math.abs(value - candidate) < gap) {
          fits = false;
        }
      });

      if (fits) {
        chosen.add(candidate);
      }
    }

    if (chosen.size === targetCount) {
      return chosen;
    }
  }

  return new Set(scored.slice(0, targetCount));
}

export function generateSequence(
  nBack: number,
  trials: number,
  positionsCount: number,
): number[] {
  if (trials <= 0 || positionsCount <= 0) {
    return [];
  }

  const total = trials + nBack;
  const targetCount = Math.round(trials * 0.25);
  const targets = chooseTargetIndices(nBack, trials, targetCount);
  const sequence: number[] = [];

  for (let i = 0; i < total; i++) {
    if (targets.has(i)) {
      sequence.push(sequence[i - nBack]);
      continue;
    }

    const candidates: number[] = [];

    for (let position = 0; position < positionsCount; position++) {
      if (position === sequence[i - 1]) {
        continue;
      }
      if (i >= nBack && position === sequence[i - nBack]) {
        continue;
      }
      if (
        nBack > 1 &&
        targets.has(i + 1) &&
        position === sequence[i + 1 - nBack]
      ) {
        continue;
      }
      candidates.push(position);
    }

    if (candidates.length === 0) {
      candidates.push(pickRandom(sequence));
    }

    sequence.push(pickRandom(candidates));
  }

  return sequence;
}
