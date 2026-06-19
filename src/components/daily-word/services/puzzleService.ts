import wordCategories from '../data/wordCategories.json';
import { dictionaryService } from './dictionaryService';
import { hashString } from '../utils/hash';
import { formatDisplayDate, getTodayKey, parseDateKey } from '../utils/dateUtils';
import type { GameMode, HintCategory, PuzzleMetadata } from '../types';
import type { IPuzzleProvider } from './interfaces/IPuzzleProvider';
import { loadJson, saveJson } from './persistenceService';
import { STORAGE_KEYS } from '../constants/storageKeys';

const CATEGORY_MAP = wordCategories as Record<string, HintCategory>;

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
          ? `Archive · ${formatDisplayDate(puzzleKey)}`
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

export function getWordCategory(word: string): HintCategory {
  return CATEGORY_MAP[word.toLowerCase()] ?? 'Object';
}

export function getVowelHint(answer: string): string {
  const vowels = ['A', 'E', 'I', 'O', 'U'].filter((v) =>
    answer.toUpperCase().includes(v),
  );
  if (vowels.length === 0) {
    return 'This word contains no vowels.';
  }
  if (vowels.length === 1) {
    return `This word contains the vowel ${vowels[0]}.`;
  }
  return `This word contains vowels: ${vowels.join(', ')}.`;
}
