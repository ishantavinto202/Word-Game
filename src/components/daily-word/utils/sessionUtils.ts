import type { GameSession } from '../types';

export function getSessionGuessCount(session: GameSession | null): number {
  return session?.guesses.length ?? 0;
}

export function hasSessionProgress(session: GameSession | null): boolean {
  if (!session) return false;

  if (session.guesses.length > 0) return true;
  if (session.currentRow > 0) return true;
  if (session.currentCol > 0) return true;

  const activeRow = session.rows[session.currentRow];
  return activeRow?.some((tile) => tile.letter !== '') ?? false;
}

export function isSessionCompleted(session: GameSession | null): boolean {
  return session?.status === 'won' || session?.status === 'lost';
}
