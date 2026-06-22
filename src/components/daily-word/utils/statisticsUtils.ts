import type { GuessDistribution, StatisticsData } from '../types';

export const EMPTY_GUESS_DISTRIBUTION: GuessDistribution = {
  1: 0,
  2: 0,
  3: 0,
  4: 0,
  5: 0,
  6: 0,
};

export function normalizeStatisticsData(data: Partial<StatisticsData>): StatisticsData {
  return {
    gamesPlayed: data.gamesPlayed ?? 0,
    gamesWon: data.gamesWon ?? 0,
    currentStreak: data.currentStreak ?? 0,
    bestStreak: data.bestStreak ?? 0,
    totalAttemptsOnWins: data.totalAttemptsOnWins ?? 0,
    fastestSolveMs: data.fastestSolveMs ?? null,
    guessDistribution: {
      ...EMPTY_GUESS_DISTRIBUTION,
      ...(data.guessDistribution ?? {}),
    },
    playHistory: data.playHistory ?? [],
  };
}

export function getStreakMessage(streak: number, gamesPlayed: number): string {
  if (gamesPlayed === 0) {
    return 'Play your first daily puzzle to start a streak.';
  }
  if (streak === 0) {
    return 'Win today to start a new streak.';
  }
  if (streak === 1) {
    return 'Keep your streak alive tomorrow.';
  }
  return `${streak} days strong — keep it going tomorrow.`;
}
