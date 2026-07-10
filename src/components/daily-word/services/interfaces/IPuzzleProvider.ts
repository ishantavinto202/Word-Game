import type { GameMode, PuzzleMetadata } from '../../types';

export interface IPuzzleProvider {
  getPuzzle(mode: GameMode, dateKey?: string): PuzzleMetadata;
  getUnlimitedDailyPuzzle(dateKey: string): Promise<PuzzleMetadata>;
  consumeUnlimitedDailyWord(dateKey: string, word: string): Promise<void>;
  clearUnlimitedDailyPool(dateKey: string): Promise<void>;
  clearDailySession(dateKey: string): Promise<void>;
  isDailyCompleted(dateKey: string): Promise<boolean>;
  markDailyCompleted(dateKey: string): Promise<void>;
  resetDailyPuzzle(dateKey: string): Promise<void>;
  getArchiveStartDateKey(): string;
}
