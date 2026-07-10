import { create } from 'zustand';
import {
  loadSettings,
  saveSettings,
  DEFAULT_SETTINGS,
} from '../services/persistenceService';
import type { SettingsData } from '../types';

interface SettingsStoreState {
  settings: SettingsData;
  hydrated: boolean;
}

interface SettingsStoreActions {
  hydrate: () => Promise<void>;
  updateSetting: <K extends keyof SettingsData>(key: K, value: SettingsData[K]) => Promise<void>;
}

type SettingsStore = SettingsStoreState & SettingsStoreActions;

export const useSettingsStore = create<SettingsStore>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  hydrated: false,

  hydrate: async () => {
    const settings = await loadSettings();
    set({ settings, hydrated: true });
  },

  updateSetting: async (key, value) => {
    const settings = { ...get().settings, [key]: value };
    await saveSettings(settings);
    set({ settings });
  },
}));

export function selectLargeTextMode(state: SettingsStore) {
  return state.settings.largeTextMode;
}

export function selectSettings(state: SettingsStore) {
  return state.settings;
}

export function selectUnlimitedDailyPlays(state: SettingsStore) {
  return state.settings.unlimitedDailyPlays;
}
