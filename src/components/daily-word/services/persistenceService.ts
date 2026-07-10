import AsyncStorage from '@react-native-async-storage/async-storage';
import type { GameSession, SettingsData, StatisticsData } from '../types';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { normalizeStatisticsData } from '../utils/statisticsUtils';

const DEFAULT_STATISTICS: StatisticsData = normalizeStatisticsData({});

const DEFAULT_SETTINGS: SettingsData = {
  largeTextMode: false,
  notificationsEnabled: false,
  unlimitedDailyPlays: false,
};

export async function loadJson<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function saveJson<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

export async function loadGameSession(key: string): Promise<GameSession | null> {
  return loadJson<GameSession | null>(key, null);
}

export async function saveGameSession(key: string, session: GameSession): Promise<void> {
  await saveJson(key, session);
}

export async function removeGameSession(key: string): Promise<void> {
  await AsyncStorage.removeItem(key);
}

export async function loadSettings(): Promise<SettingsData> {
  const loaded = await loadJson<Partial<SettingsData>>(STORAGE_KEYS.settings, {});
  return { ...DEFAULT_SETTINGS, ...loaded };
}

export async function saveSettings(settings: SettingsData): Promise<void> {
  await saveJson(STORAGE_KEYS.settings, settings);
}

export async function loadStatistics(): Promise<StatisticsData> {
  const loaded = await loadJson<Partial<StatisticsData>>(STORAGE_KEYS.statistics, DEFAULT_STATISTICS);
  return normalizeStatisticsData(loaded);
}

export async function saveStatistics(stats: StatisticsData): Promise<void> {
  await saveJson(STORAGE_KEYS.statistics, stats);
}

export function getSessionStorageKey(mode: GameSession['mode'], puzzleKey: string): string {
  if (mode === 'daily') return STORAGE_KEYS.daily(puzzleKey);
  if (mode === 'archive') return STORAGE_KEYS.archive(puzzleKey);
  return STORAGE_KEYS.practice;
}

export { DEFAULT_SETTINGS, DEFAULT_STATISTICS };
