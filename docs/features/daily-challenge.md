# Feature: Daily Challenge

## Overview

The signature mode — one puzzle per day, shared answer for all players (locally deterministic), streak-eligible.

## Architecture

```
HomeScreen → puzzleProvider + persistenceService
GameScreen → gameStore → puzzleProvider, statisticsService
```

Completion tracked separately from session state.

## UI

- Home: `TodaysPuzzleCard` badge + `DailyPuzzleCTA`
- Game: Header title "Daily Challenge"
- Post-complete: `NextPuzzleCountdown` on home

## Logic

1. Answer = `answerList[hash(dateKey) % length]`
2. Session saved per date
3. `hasSessionProgress()` determines badge (not raw session status)
4. Win/loss → `markDailyCompleted(dateKey)`

## Data Flow

```mermaid
sequenceDiagram
    participant H as HomeScreen
    participant P as puzzleProvider
    participant S as persistenceService
    participant G as gameStore

    H->>P: isDailyCompleted(today)
    H->>S: loadGameSession(daily:today)
    H->>H: derive badge + CTA state
    G->>S: persist on each action
    G->>P: markDailyCompleted on game over
```

## Related Files

| File | Role |
|------|------|
| `services/puzzleService.ts` | Word + completion |
| `utils/sessionUtils.ts` | Progress detection |
| `screens/HomeScreen.tsx` | Status refresh |
| `components/home/TodaysPuzzleCard.tsx` | Badge UI |
| `components/home/DailyPuzzleCTA.tsx` | Sticky CTA |
| `stores/gameStore.ts` | Gameplay |

## Known Issues

- Opening game creates empty `playing` session (handled by `hasSessionProgress`)
- Debug `console.log` in TodaysPuzzleCard (temporary)

## Future Roadmap

- Remote daily word API
- Timezone-aware midnight
- Share daily result
