export const STORAGE_KEYS = {
  settings: 'daily-word:settings',
  statistics: 'daily-word:statistics',
  daily: (dateKey: string) => `daily-word:daily:${dateKey}`,
  practice: 'daily-word:practice',
  archive: (dateKey: string) => `daily-word:archive:${dateKey}`,
  dailyCompleted: (dateKey: string) => `daily-word:daily-completed:${dateKey}`,
  unlimitedDailyPool: (dateKey: string) => `daily-word:unlimited-pool:${dateKey}`,
} as const;
