import type { PuzzleMetadata } from '../../types';

/**
 * Abstraction for remote daily puzzle delivery.
 * Replace LocalPuzzleProvider with a RemotePuzzleProvider when backend is ready.
 */
export interface IDailyPuzzleService {
  fetchDailyPuzzle(dateKey: string): Promise<PuzzleMetadata>;
  syncCompletion(dateKey: string, won: boolean, score: number): Promise<void>;
}

/**
 * Abstraction for social / competitive features (future).
 */
export interface ILeaderboardService {
  submitScore(score: number, puzzleKey: string): Promise<void>;
  fetchGlobalRankings(): Promise<{ rank: number; score: number; playerName: string }[]>;
}

export interface IFriendService {
  fetchFriends(): Promise<{ id: string; name: string }[]>;
  shareResult(puzzleKey: string, score: number): Promise<void>;
}

export interface IPartyService {
  createParty(): Promise<string>;
  joinParty(partyId: string): Promise<void>;
}
