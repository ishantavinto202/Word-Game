import {
  BASE_SCORE,
  ATTEMPT_BONUSES,
  HINT_PENALTY,
  MIN_SCORE,
} from '../constants/config';
import type { HintUsage } from '../types';

export function countHintsUsed(hintsUsed: HintUsage): number {
  let count = 0;
  if (hintsUsed.category) count += 1;
  if (hintsUsed.firstLetter) count += 1;
  if (hintsUsed.vowel) count += 1;
  return count;
}

export function calculateScore(attempts: number, hintsUsed: HintUsage): number {
  const attemptBonus = ATTEMPT_BONUSES[attempts] ?? 0;
  const hintPenalty = countHintsUsed(hintsUsed) * HINT_PENALTY;
  return Math.max(MIN_SCORE, BASE_SCORE + attemptBonus - hintPenalty);
}

export function calculateWinPercentage(gamesWon: number, gamesPlayed: number): number {
  if (gamesPlayed === 0) return 0;
  return Math.round((gamesWon / gamesPlayed) * 100);
}

export function calculateAverageAttempts(totalAttemptsOnWins: number, gamesWon: number): number {
  if (gamesWon === 0) return 0;
  return Math.round((totalAttemptsOnWins / gamesWon) * 10) / 10;
}
