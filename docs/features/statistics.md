# Feature: Statistics

## Overview

Persistent player metrics with streak hero, distribution chart, and play history.

## Architecture

```
gameStore (game over) → statisticsService → statisticsStore → AsyncStorage
StatisticsScreen → read-only display components
```

## UI

- `StreakHeroCard` — current + best streak
- `StatMetricCard` grid — played, won, win %, avg attempts, fastest time
- `AchievementCard` — guess distribution bars
- `PlayHistoryTimeline` — last 7 games
- `StatisticsEmptyState` — zero games

## Logic

| Event | Streak | Games | Distribution |
|-------|--------|-------|----------------|
| Daily/archive win | +1 | +1 played/won | +1 at attempt count |
| Daily/archive loss | reset | +1 played | — |
| Practice win/loss | unchanged | +1 played (+won if win) | — |

## Related Files

| File | Role |
|------|------|
| `services/statisticsService.ts` | Recording logic |
| `stores/statisticsStore.ts` | State + hydrate |
| `utils/statisticsUtils.ts` | Normalization |
| `components/statistics/*` | UI |

## Known Issues

- Play history capped at 7 (by design)

## Future Roadmap

- Export/share stats
- Weekly summaries
- Leaderboard integration
