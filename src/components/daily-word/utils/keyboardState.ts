import type { KeyState } from '../types';
import type { TileState } from '../types';

const KEY_PRIORITY: Record<KeyState, number> = {
  unused: 0,
  incorrect: 1,
  misplaced: 2,
  correct: 3,
};

const VALID_KEY_STATES = new Set<KeyState>(['unused', 'incorrect', 'misplaced', 'correct']);

export function tileStateToKeyState(tileState: TileState): KeyState | null {
  if (tileState === 'correct') return 'correct';
  if (tileState === 'misplaced') return 'misplaced';
  if (tileState === 'incorrect') return 'incorrect';
  return null;
}

export function isKeyboardLetter(key: string): boolean {
  return /^[A-Z]$/.test(key);
}

export function normalizeKeyState(value: unknown): KeyState {
  return VALID_KEY_STATES.has(value as KeyState) ? (value as KeyState) : 'unused';
}

/**
 * Merge keyboard state — never downgrade priority (correct > misplaced > incorrect).
 */
export function mergeKeyState(current: KeyState, incoming: KeyState): KeyState {
  const currentState = normalizeKeyState(current);
  const incomingState = normalizeKeyState(incoming);

  if (KEY_PRIORITY[incomingState] > KEY_PRIORITY[currentState]) {
    return incomingState;
  }
  return currentState;
}

export function updateKeyboardFromEvaluation(
  keyboardState: Record<string, KeyState>,
  guess: string,
  tileStates: TileState[],
): Record<string, KeyState> {
  const next = { ...keyboardState };
  const upperGuess = guess.toUpperCase();

  for (let i = 0; i < upperGuess.length; i++) {
    const letter = upperGuess[i];
    if (!isKeyboardLetter(letter)) continue;

    const keyState = tileStateToKeyState(tileStates[i]);
    if (!keyState) continue;
    const current = normalizeKeyState(next[letter]);
    next[letter] = mergeKeyState(current, keyState);
  }

  return next;
}
