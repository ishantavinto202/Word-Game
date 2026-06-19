import { useEffect } from 'react';
import { audioService } from '../services/audioService';
import { useSettingsStore } from '../stores/settingsStore';
import { useStatisticsStore } from '../stores/statisticsStore';

export function useDailyWordHydration() {
  const hydrateSettings = useSettingsStore((s) => s.hydrate);
  const hydrateStats = useStatisticsStore((s) => s.hydrate);
  const settingsHydrated = useSettingsStore((s) => s.hydrated);
  const statsHydrated = useStatisticsStore((s) => s.hydrated);

  useEffect(() => {
    hydrateSettings();
    hydrateStats();
    audioService.preload();
  }, [hydrateSettings, hydrateStats]);

  return settingsHydrated && statsHydrated;
}
