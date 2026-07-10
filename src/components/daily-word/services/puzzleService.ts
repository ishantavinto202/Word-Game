import { dictionaryService } from './dictionaryService';
import { unlimitedDailyPoolService } from './unlimitedDailyPoolService';
import { hashString } from '../utils/hash';
import { formatHeaderDate, getTodayKey, parseDateKey } from '../utils/dateUtils';
import type { GameMode, PuzzleMetadata } from '../types';
import type { IPuzzleProvider } from './interfaces/IPuzzleProvider';
import { loadJson, removeGameSession, saveJson } from './persistenceService';
import { STORAGE_KEYS } from '../constants/storageKeys';
import AsyncStorage from '@react-native-async-storage/async-storage';

class LocalPuzzleProvider implements IPuzzleProvider {
  private getAnswerForKey(puzzleKey: string): string {
    const answers = dictionaryService.getAnswerWords();
    const index = hashString(puzzleKey) % answers.length;
    return answers[index];
  }

  getPuzzle(mode: GameMode, dateKey?: string): PuzzleMetadata {
    const puzzleKey =
      mode === 'practice' ? `practice-${Date.now()}` : dateKey ?? getTodayKey();
    const answer = this.getAnswerForKey(mode === 'practice' ? puzzleKey : dateKey ?? getTodayKey());

    const dateLabel =
      mode === 'practice'
        ? 'Practice Mode'
        : mode === 'archive'
          ? formatHeaderDate(dateKey ?? getTodayKey())
          : 'Daily Challenge';

    return {
      puzzleKey,
      answer,
      mode,
      dateLabel,
    };
  }

  async isDailyCompleted(dateKey: string): Promise<boolean> {
    const completed = await loadJson<boolean>(STORAGE_KEYS.dailyCompleted(dateKey), false);
    return completed;
  }

  async markDailyCompleted(dateKey: string): Promise<void> {
    await saveJson(STORAGE_KEYS.dailyCompleted(dateKey), true);
  }

  async getUnlimitedDailyPuzzle(dateKey: string): Promise<PuzzleMetadata> {
    const answer = await unlimitedDailyPoolService.drawNextWord(dateKey);

    return {
      puzzleKey: dateKey,
      answer,
      mode: 'daily',
      dateLabel: 'Daily Challenge',
    };
  }

  async consumeUnlimitedDailyWord(dateKey: string, word: string): Promise<void> {
    await unlimitedDailyPoolService.consumeWord(dateKey, word);
  }

  async clearUnlimitedDailyPool(dateKey: string): Promise<void> {
    await unlimitedDailyPoolService.clearPool(dateKey);
  }

  async clearDailySession(dateKey: string): Promise<void> {
    await removeGameSession(STORAGE_KEYS.daily(dateKey));
  }

  async resetDailyPuzzle(dateKey: string): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEYS.dailyCompleted(dateKey));
    await removeGameSession(STORAGE_KEYS.daily(dateKey));
    await unlimitedDailyPoolService.clearPool(dateKey);
  }

  getArchiveStartDateKey(): string {
    const today = getTodayKey();
    const parsed = parseDateKey(today);
    parsed.setDate(parsed.getDate() - 30);
    const year = parsed.getFullYear();
    const month = String(parsed.getMonth() + 1).padStart(2, '0');
    const day = String(parsed.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}

export const puzzleProvider: IPuzzleProvider = new LocalPuzzleProvider();
