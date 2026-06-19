export type TileState = 'empty' | 'filled' | 'correct' | 'misplaced' | 'incorrect';

export type KeyState = 'unused' | 'correct' | 'misplaced' | 'incorrect';

export type GameMode = 'daily' | 'practice' | 'archive';

export type GameStatus = 'playing' | 'won' | 'lost' | 'paused';

export type HintType = 'category' | 'firstLetter' | 'vowel';

export type HintCategory = 'Animal' | 'Country' | 'Food' | 'Object' | 'Profession';

export interface HintUsage {
  category: boolean;
  firstLetter: boolean;
  vowel: boolean;
}

export interface HintReveals {
  category?: HintCategory;
  firstLetter?: string;
  vowel?: string;
}

export interface TileData {
  letter: string;
  state: TileState;
  revealed: boolean;
}

export interface GameSession {
  mode: GameMode;
  puzzleKey: string;
  answer: string;
  rows: TileData[][];
  currentRow: number;
  currentCol: number;
  guesses: string[];
  keyboardState: Record<string, KeyState>;
  hintsUsed: HintUsage;
  hintsRevealed: HintReveals;
  status: GameStatus;
  score: number;
  startedAt: number;
  elapsedMs: number;
  shakingRow: number | null;
  revealingRow: number | null;
}

export interface GuessDistribution {
  1: number;
  2: number;
  3: number;
  4: number;
  5: number;
  6: number;
}

export interface PlayHistoryEntry {
  won: boolean;
  attempts: number;
  puzzleKey: string;
  completedAt: number;
  mode: GameMode;
}

export interface StatisticsData {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  bestStreak: number;
  totalAttemptsOnWins: number;
  fastestSolveMs: number | null;
  guessDistribution: GuessDistribution;
  playHistory: PlayHistoryEntry[];
}

export interface SettingsData {
  soundEnabled: boolean;
  musicEnabled: boolean;
  hapticsEnabled: boolean;
  largeTextMode: boolean;
  notificationsEnabled: boolean;
}

export interface PuzzleMetadata {
  puzzleKey: string;
  answer: string;
  mode: GameMode;
  dateLabel: string;
}

export interface CompletedGameResult {
  won: boolean;
  answer: string;
  attempts: number;
  score: number;
  elapsedMs: number;
  mode: GameMode;
  puzzleKey: string;
}
