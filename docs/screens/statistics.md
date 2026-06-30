# Statistics Screen

**Route:** `/daily-word/statistics` (`StatisticsScreen.tsx`)

## Purpose

Display player performance: streaks, win rate, guess distribution, recent history.

## Components

| Component | Role |
|-----------|------|
| `StatisticsHeader` | Back navigation |
| `StreakHeroCard` | Current + best streak highlight |
| `StatMetricCard` | Individual metrics grid |
| `AchievementCard` | Guess distribution bars |
| `PlayHistoryTimeline` | Last 7 games |
| `StatisticsEmptyState` | Zero-state when no games played |

## State Management

- `useStatisticsStore(selectStatistics)` — read-only display
- Hydrated via `useDailyWordHydration()`

## Storage

Reads `daily-word:statistics` (hydrated on app load).

## Edge Cases

| Case | Behavior |
|------|----------|
| No games played | Empty state with CTA messaging |
| Practice games | Count in played/won; excluded from streak |
| Partial corrupt data | Normalized on load via `statisticsUtils` |

## Future Improvements

- Share stats image
- Weekly/monthly summaries
- Compare with friends

## Related

- [Statistics Feature](../features/statistics.md)
- [Gameplay: Statistics](../gameplay/gameplay-systems.md#statistics)
