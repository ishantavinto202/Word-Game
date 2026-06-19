import type { TileState } from '../types';

/**
 * Wordle-style two-pass tile evaluation.
 * First pass marks exact matches; second pass marks misplaced letters
 * against remaining answer letters only.
 */
export function evaluateGuess(guess: string, answer: string): TileState[] {
  const length = guess.length;
  const results: TileState[] = Array(length).fill('incorrect');
  const answerChars = answer.toUpperCase().split('');
  const guessChars = guess.toUpperCase().split('');
  const answerRemaining: string[] = [];

  for (let i = 0; i < length; i++) {
    if (guessChars[i] === answerChars[i]) {
      results[i] = 'correct';
    } else {
      answerRemaining.push(answerChars[i]);
    }
  }

  for (let i = 0; i < length; i++) {
    if (results[i] === 'correct') {
      continue;
    }

    const letter = guessChars[i];
    const matchIndex = answerRemaining.indexOf(letter);
    if (matchIndex !== -1) {
      results[i] = 'misplaced';
      answerRemaining.splice(matchIndex, 1);
    }
  }

  return results;
}
