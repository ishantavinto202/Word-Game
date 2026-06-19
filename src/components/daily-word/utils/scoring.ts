import {
  BASE_SCORE,
  ATTEMPT_BONUSES,
  MIN_SCORE,
} from '../constants/config';

export function calculateScore(attempts: number): number {
  const attemptBonus = ATTEMPT_BONUSES[attempts] ?? 0;
  return Math.max(MIN_SCORE, BASE_SCORE + attemptBonus);
}

export function calculateWinPercentage(gamesWon: number, gamesPlayed: number): number {
  if (gamesPlayed === 0) return 0;
  return Math.round((gamesWon / gamesPlayed) * 100);
}

export function calculateAverageAttempts(totalAttemptsOnWins: number, gamesWon: number): number {
  if (gamesWon === 0) return 0;
  return Math.round((totalAttemptsOnWins / gamesWon) * 10) / 10;
}
