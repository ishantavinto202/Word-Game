# Feature: Home Dashboard

## Overview

Premium game-style home hub combining daily status, scores, countdown, and sticky CTA.

## Architecture

```
HomeScreen
├── HomeHeader
├── ScrollView
│   ├── TodaysPuzzleCard
│   ├── ScoresCard (Progress + Wins panels)
│   └── NextPuzzleCountdown (conditional)
└── DailyPuzzleCTA (fixed bottom)
```

## UI

### TodaysPuzzleCard
- Puzzle icon + "Today's Puzzle" title
- Status badge (Play Now / In Progress / Completed Today)
- Description text

### ScoresCard
- **Progress panel (~65%):** Streak + Best with vertical divider
- **Wins panel (~35%):** Prominent wins display (`won / played`)

### DailyPuzzleCTA
- Sticky bottom, safe area padded
- Full width with horizontal margins

## Logic

- `refreshDailyStatus` on mount + focus
- Scroll bottom padding = CTA height + insets
- Statistics from `statisticsStore`

## Data Flow

HomeScreen reads session + completion flag → passes props to child components. CTA and badge share same `dailyCompleted` / `dailyInProgress` state.

## Related Files

| File | Role |
|------|------|
| `screens/HomeScreen.tsx` | Layout + state |
| `components/home/*` | All home UI |
| `utils/sessionUtils.ts` | Progress detection |

## Known Issues

- Practice/Archive not linked from home

## Future Roadmap

- Action cards for other modes
- Daily streak animation
- Social share strip
