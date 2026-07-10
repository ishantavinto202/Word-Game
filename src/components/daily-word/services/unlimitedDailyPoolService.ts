import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { shuffleArray } from '../utils/shuffle';
import { dictionaryService } from './dictionaryService';
import { loadJson, saveJson } from './persistenceService';

interface UnlimitedDailyPoolState {
  remaining: string[];
}

function createShuffledPool(): string[] {
  return shuffleArray(dictionaryService.getAnswerWords());
}

async function loadPool(dateKey: string): Promise<UnlimitedDailyPoolState | null> {
  return loadJson<UnlimitedDailyPoolState | null>(
    STORAGE_KEYS.unlimitedDailyPool(dateKey),
    null,
  );
}

async function savePool(dateKey: string, state: UnlimitedDailyPoolState): Promise<void> {
  await saveJson(STORAGE_KEYS.unlimitedDailyPool(dateKey), state);
}

async function ensureRemainingPool(dateKey: string): Promise<string[]> {
  const state = await loadPool(dateKey);
  if (state && state.remaining.length > 0) {
    return state.remaining;
  }

  const remaining = createShuffledPool();
  await savePool(dateKey, { remaining });
  return remaining;
}

export const unlimitedDailyPoolService = {
  async drawNextWord(dateKey: string): Promise<string> {
    let remaining = await ensureRemainingPool(dateKey);

    if (remaining.length === 0) {
      remaining = createShuffledPool();
    }

    const [word, ...rest] = remaining;
    await savePool(dateKey, { remaining: rest });
    return word;
  },

  async consumeWord(dateKey: string, word: string): Promise<void> {
    const normalized = word.toLowerCase();
    let remaining = await ensureRemainingPool(dateKey);
    remaining = remaining.filter((candidate) => candidate !== normalized);
    await savePool(dateKey, { remaining });
  },

  async clearPool(dateKey: string): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEYS.unlimitedDailyPool(dateKey));
  },
};
