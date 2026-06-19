export const WORD_LENGTH = 5;
export const MAX_GUESSES = 6;
export const BASE_SCORE = 100;
export const HINT_PENALTY = 25;
export const MIN_SCORE = 0;

export const ATTEMPT_BONUSES: Record<number, number> = {
  1: 100,
  2: 80,
  3: 60,
  4: 40,
  5: 20,
  6: 10,
};

export const VOWELS = new Set(['A', 'E', 'I', 'O', 'U']);

export const LARGE_TEXT_SCALE = 1.25;
