import type { GameMode, StatisticsData } from '../types';
import { loadStatistics, saveStatistics } from './persistenceService';
import type { IStatisticsService } from './interfaces/IStatisticsService';

const MAX_PLAY_HISTORY = 7;

class StatisticsService implements IStatisticsService {
  async getStatistics(): Promise<StatisticsData> {
    return loadStatistics();
  }

  async recordGameResult(
    won: boolean,
    attempts: number,
    elapsedMs: number,
    mode: GameMode = 'daily',
    puzzleKey?: string,
  ): Promise<StatisticsData> {
    const stats = await loadStatistics();
    const next: StatisticsData = {
      ...stats,
      gamesPlayed: stats.gamesPlayed + 1,
      guessDistribution: { ...stats.guessDistribution },
      playHistory: [...stats.playHistory],
    };

    if (won) {
      next.gamesWon += 1;
      next.totalAttemptsOnWins += attempts;
      if (attempts >= 1 && attempts <= 6) {
        const bucket = attempts as 1 | 2 | 3 | 4 | 5 | 6;
        next.guessDistribution[bucket] += 1;
      }
      if (mode !== 'practice') {
        next.currentStreak += 1;
        next.bestStreak = Math.max(next.bestStreak, next.currentStreak);
      }
      if (next.fastestSolveMs === null || elapsedMs < next.fastestSolveMs) {
        next.fastestSolveMs = elapsedMs;
      }
    } else if (mode !== 'practice') {
      next.currentStreak = 0;
    }

    next.playHistory = [
      {
        won,
        attempts,
        puzzleKey: puzzleKey ?? `${mode}-${Date.now()}`,
        completedAt: Date.now(),
        mode,
      },
      ...next.playHistory,
    ].slice(0, MAX_PLAY_HISTORY);

    await saveStatistics(next);
    return next;
  }
}

export const statisticsService = new StatisticsService();
