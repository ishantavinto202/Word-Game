import type { StatisticsData, GameMode } from '../../types';

export interface IStatisticsService {
  getStatistics(): Promise<StatisticsData>;
  recordGameResult(
    won: boolean,
    attempts: number,
    elapsedMs: number,
    mode?: GameMode,
    puzzleKey?: string,
  ): Promise<StatisticsData>;
}
