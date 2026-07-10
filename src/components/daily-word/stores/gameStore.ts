import { create } from 'zustand';
import * as Haptics from 'expo-haptics';
import { WORD_LENGTH, MAX_GUESSES } from '../constants/config';
import { evaluateGuess } from '../utils/evaluateGuess';
import { calculateScore } from '../utils/scoring';
import { createEmptyBoard, cloneBoard } from '../utils/board';
import { normalizeKeyState, updateKeyboardFromEvaluation } from '../utils/keyboardState';
import { dictionaryService } from '../services/dictionaryService';
import {
  getSessionStorageKey,
  loadGameSession,
  saveGameSession,
  removeGameSession,
} from '../services/persistenceService';
import { puzzleProvider } from '../services/puzzleService';
import { statisticsService } from '../services/statisticsService';
import { getTodayKey } from '../utils/dateUtils';
import { useStatisticsStore } from './statisticsStore';
import { useSettingsStore } from './settingsStore';
import type {
  GameMode,
  GameSession,
  GameStatus,
  TileData,
  CompletedGameResult,
} from '../types';

const REVEAL_DELAY_MS = 350;
const SHAKE_DURATION_MS = 500;

interface GameStoreState extends GameSession {
  hydrated: boolean;
  isSubmitting: boolean;
  lastResult: CompletedGameResult | null;
}

interface GameStoreActions {
  hydrate: (session: GameSession) => void;
  startNewGame: (mode: GameMode, dateKey?: string, answer?: string, puzzleKey?: string) => void;
  loadOrCreateGame: (mode: GameMode, dateKey?: string) => Promise<GameSession | null>;
  pressLetter: (letter: string) => void;
  deleteLetter: () => void;
  submitGuess: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  restartGame: () => void;
  resetTodayDaily: () => Promise<void>;
  replayUnlimitedDaily: () => Promise<void>;
  clearLastResult: () => void;
  persist: () => Promise<void>;
  setElapsedMs: (ms: number) => void;
  triggerHaptic: (type: 'light' | 'medium' | 'error' | 'success') => void;
}

type GameStore = GameStoreState & GameStoreActions;

function createInitialSession(
  mode: GameMode,
  puzzleKey: string,
  answer: string,
): GameSession {
  return {
    mode,
    puzzleKey,
    answer: answer.toLowerCase(),
    rows: createEmptyBoard(),
    currentRow: 0,
    currentCol: 0,
    guesses: [],
    keyboardState: {},
    status: 'playing',
    score: 0,
    startedAt: Date.now(),
    elapsedMs: 0,
    shakingRow: null,
    revealingRow: null,
  };
}

function buildCurrentGuess(rows: TileData[][], row: number): string {
  return rows[row]
    .map((tile) => tile.letter)
    .join('')
    .toLowerCase();
}

function isGameOver(status: GameStatus): boolean {
  return status === 'won' || status === 'lost';
}

export const useGameStore = create<GameStore>((set, get) => ({
  ...createInitialSession('daily', getTodayKey(), ''),
  hydrated: false,
  isSubmitting: false,
  lastResult: null,

  hydrate: (session) => {
    set({
      ...session,
      hydrated: true,
      isSubmitting: false,
      lastResult: null,
    });
  },

  startNewGame: (mode, dateKey, answer, puzzleKey) => {
    let meta;
    if (answer && puzzleKey) {
      meta = {
        puzzleKey,
        answer,
        mode,
        dateLabel: mode === 'practice' ? 'Practice Mode' : 'Daily Challenge',
      };
    } else if (mode === 'practice') {
      const key = `practice-${Date.now()}`;
      const answers = dictionaryService.getAnswerWords();
      const idx = Math.floor(Math.random() * answers.length);
      meta = {
        puzzleKey: key,
        answer: answers[idx],
        mode,
        dateLabel: 'Practice Mode',
      };
    } else {
      meta = puzzleProvider.getPuzzle(mode, dateKey ?? getTodayKey());
    }

    const session = createInitialSession(mode, meta.puzzleKey, meta.answer);
    set({
      ...session,
      hydrated: true,
      isSubmitting: false,
      lastResult: null,
    });
    get().persist();
  },

  loadOrCreateGame: async (mode, dateKey) => {
    const key = dateKey ?? getTodayKey();
    const storageKey = getSessionStorageKey(mode, mode === 'practice' ? 'practice' : key);
    const { loadGameSession } = await import('../services/persistenceService');
    const existing = await loadGameSession(storageKey);

    if (existing && !isGameOver(existing.status)) {
      get().hydrate(existing);
      return existing;
    }

    if (mode === 'daily') {
      const completed = await puzzleProvider.isDailyCompleted(key);
      if (completed && existing && isGameOver(existing.status)) {
        get().hydrate(existing);
        return existing;
      }
      if (completed && !existing) {
        const meta = puzzleProvider.getPuzzle('daily', key);
        const completedSession: GameSession = {
          ...createInitialSession('daily', meta.puzzleKey, meta.answer),
          status: 'won',
          guesses: [],
        };
        get().hydrate(completedSession);
        return completedSession;
      }
    }

    if (existing && isGameOver(existing.status) && mode !== 'practice') {
      get().hydrate(existing);
      return existing;
    }

    get().startNewGame(mode, key);
    return get();
  },

  pressLetter: (letter) => {
    const state = get();
    if (state.status !== 'playing' || state.isSubmitting) return;
    if (state.currentCol >= WORD_LENGTH) return;

    const upper = letter.toUpperCase();
    const rows = cloneBoard(state.rows);
    const row = state.currentRow;
    rows[row][state.currentCol] = {
      letter: upper,
      state: 'filled',
      revealed: true,
    };

    set({
      rows,
      currentCol: state.currentCol + 1,
    });
    get().triggerHaptic('light');
    get().persist();
  },

  deleteLetter: () => {
    const state = get();
    if (state.status !== 'playing' || state.isSubmitting) return;
    if (state.currentCol === 0) return;

    const rows = cloneBoard(state.rows);
    const row = state.currentRow;
    const newCol = state.currentCol - 1;
    rows[row][newCol] = { letter: '', state: 'empty', revealed: true };

    set({
      rows,
      currentCol: newCol,
    });
    get().triggerHaptic('light');
    get().persist();
  },

  submitGuess: () => {
    const state = get();
    if (state.status !== 'playing' || state.isSubmitting) return;
    if (state.currentCol !== WORD_LENGTH) return;

    const guess = buildCurrentGuess(state.rows, state.currentRow);
    if (!dictionaryService.isValidWord(guess)) {
      set({ shakingRow: state.currentRow });
      get().triggerHaptic('error');
      setTimeout(() => set({ shakingRow: null }), SHAKE_DURATION_MS);
      return;
    }

    set({ isSubmitting: true });
    get().triggerHaptic('medium');

    const evaluation = evaluateGuess(guess, state.answer);
    const rowIndex = state.currentRow;
    const rows = cloneBoard(state.rows);

    for (let i = 0; i < WORD_LENGTH; i++) {
      rows[rowIndex][i].state = evaluation[i];
      rows[rowIndex][i].revealed = false;
    }

    const guesses = [...state.guesses, guess];
    set({ rows, guesses, revealingRow: rowIndex });

    let col = 0;
    const revealNext = () => {
      if (col < WORD_LENGTH) {
        const currentRows = cloneBoard(get().rows);
        currentRows[rowIndex][col].revealed = true;
        set({ rows: currentRows });
        col += 1;
        setTimeout(revealNext, REVEAL_DELAY_MS);
      } else {
        const finalState = get();
        const keyboardState = updateKeyboardFromEvaluation(
          finalState.keyboardState,
          guess,
          evaluation,
        );
        const won = guess === finalState.answer.toLowerCase();
        const lost = !won && rowIndex >= MAX_GUESSES - 1;
        const attempts = guesses.length;
        const score = won ? calculateScore(attempts) : 0;
        const elapsedMs = Date.now() - finalState.startedAt;
        const status: GameStatus = won ? 'won' : lost ? 'lost' : 'playing';

        const updates: Partial<GameStoreState> = {
          keyboardState,
          revealingRow: null,
          isSubmitting: false,
          score,
          elapsedMs,
          status,
        };

        if (!won && !lost) {
          updates.currentRow = rowIndex + 1;
          updates.currentCol = 0;
        }

        set(updates);
        get().persist();

        if (won || lost) {
          const result: CompletedGameResult = {
            won,
            answer: finalState.answer,
            attempts,
            score,
            elapsedMs,
            mode: finalState.mode,
            puzzleKey: finalState.puzzleKey,
          };
          set({ lastResult: result });

          if (won) {
            get().triggerHaptic('success');
          } else {
            get().triggerHaptic('error');
          }

          useStatisticsStore.getState().refresh();

          statisticsService.recordGameResult(
            won,
            attempts,
            elapsedMs,
            finalState.mode,
            finalState.puzzleKey,
          );

          if (finalState.mode === 'daily' && (won || lost)) {
            const unlimitedDailyPlays = useSettingsStore.getState().settings.unlimitedDailyPlays;
            if (!unlimitedDailyPlays) {
              puzzleProvider.markDailyCompleted(finalState.puzzleKey);
            } else {
              void puzzleProvider.consumeUnlimitedDailyWord(
                finalState.puzzleKey,
                finalState.answer,
              );
            }
          }
        }
      }
    };

    setTimeout(revealNext, REVEAL_DELAY_MS);
  },

  pauseGame: () => {
    const state = get();
    if (state.status === 'playing') {
      set({ status: 'paused', elapsedMs: Date.now() - state.startedAt });
      get().persist();
    }
  },

  resumeGame: () => {
    const state = get();
    if (state.status === 'paused') {
      set({
        status: 'playing',
        startedAt: Date.now() - state.elapsedMs,
      });
      get().persist();
    }
  },

  restartGame: () => {
    const state = get();
    get().startNewGame(state.mode, state.mode !== 'practice' ? state.puzzleKey : undefined);
  },

  resetTodayDaily: async () => {
    const today = getTodayKey();
    await puzzleProvider.resetDailyPuzzle(today);
    get().startNewGame('daily', today);
  },

  replayUnlimitedDaily: async () => {
    const today = getTodayKey();
    const storageKey = getSessionStorageKey('daily', today);
    const existing = await loadGameSession(storageKey);

    if (existing && isGameOver(existing.status)) {
      await puzzleProvider.consumeUnlimitedDailyWord(today, existing.answer);
    }

    await puzzleProvider.clearDailySession(today);
    const meta = await puzzleProvider.getUnlimitedDailyPuzzle(today);
    get().startNewGame('daily', today, meta.answer, meta.puzzleKey);
  },

  clearLastResult: () => set({ lastResult: null }),

  persist: async () => {
    const state = get();
    if (!state.hydrated) return;

    const storageKey = getSessionStorageKey(
      state.mode,
      state.mode === 'practice' ? 'practice' : state.puzzleKey,
    );

    const session: GameSession = {
      mode: state.mode,
      puzzleKey: state.puzzleKey,
      answer: state.answer,
      rows: state.rows,
      currentRow: state.currentRow,
      currentCol: state.currentCol,
      guesses: state.guesses,
      keyboardState: state.keyboardState,
      status: state.status,
      score: state.score,
      startedAt: state.startedAt,
      elapsedMs: state.elapsedMs,
      shakingRow: null,
      revealingRow: null,
    };

    if (state.mode === 'practice' && isGameOver(state.status)) {
      await removeGameSession(storageKey);
      return;
    }

    await saveGameSession(storageKey, session);
  },

  setElapsedMs: (ms) => set({ elapsedMs: ms }),

  triggerHaptic: (type) => {
    if (type === 'light') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else if (type === 'medium') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else if (type === 'error') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } else if (type === 'success') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  },
}));

export function selectTile(row: number, col: number) {
  return (state: GameStore) => state.rows[row][col];
}

export function selectKeyState(key: string) {
  return (state: GameStore) => normalizeKeyState(state.keyboardState[key]);
}
