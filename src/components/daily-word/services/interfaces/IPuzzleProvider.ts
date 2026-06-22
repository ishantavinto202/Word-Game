import type { GameMode, PuzzleMetadata } from '../../types';

export interface IPuzzleProvider {
  getPuzzle(mode: GameMode, dateKey?: string): PuzzleMetadata;
  isDailyCompleted(dateKey: string): Promise<boolean>;
  markDailyCompleted(dateKey: string): Promise<void>;
  resetDailyPuzzle(dateKey: string): Promise<void>;
  getArchiveStartDateKey(): string;
}
