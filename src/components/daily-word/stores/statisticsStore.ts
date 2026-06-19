import { create } from 'zustand';
import { statisticsService } from '../services/statisticsService';
import type { StatisticsData } from '../types';
import { normalizeStatisticsData } from '../utils/statisticsUtils';

interface StatisticsStoreState {
  statistics: StatisticsData;
  hydrated: boolean;
}

interface StatisticsStoreActions {
  hydrate: () => Promise<void>;
  refresh: () => Promise<void>;
}

type StatisticsStore = StatisticsStoreState & StatisticsStoreActions;

const EMPTY_STATS: StatisticsData = normalizeStatisticsData({});

export const useStatisticsStore = create<StatisticsStore>((set) => ({
  statistics: EMPTY_STATS,
  hydrated: false,

  hydrate: async () => {
    const statistics = await statisticsService.getStatistics();
    set({ statistics, hydrated: true });
  },

  refresh: async () => {
    const statistics = await statisticsService.getStatistics();
    set({ statistics });
  },
}));

export function selectStatistics(state: StatisticsStore) {
  return state.statistics;
}
