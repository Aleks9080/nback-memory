export type NBackLevel = 1 | 2 | 3;

export type GridSize = 2 | 3 | 4 | 5;

export interface GameSettings {
  nBack: NBackLevel;
  intervalMs: number;
  trials: number;
  soundOn: boolean;
  gridSize: GridSize;
}

export interface SessionResult {
  id: string;
  date: string;
  nBack: NBackLevel;
  gridSize: GridSize;
  intervalMs: number;
  trials: number;
  hits: number;
  misses: number;
  falseAlarms: number;
  correctRejections: number;
  accuracy: number;
}
