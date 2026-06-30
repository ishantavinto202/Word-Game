# Home Screen

**Route:** `/` (`app/(tabs)/index.tsx` → `HomeScreen.tsx`)

## Purpose

Primary hub for the daily puzzle: status, scores, and the main call-to-action to play or continue.

## User Flow

```mermaid
flowchart TD
    A[Land on Home] --> B{Hydrated?}
    B -->|No| C[Loading spinner]
    B -->|Yes| D[Refresh daily status]
    D --> E[Show dashboard]
    E --> F{CTA tap}
    F --> G["/daily-word/play?mode=daily"]
    E --> H[Stats icon → Statistics]
    E --> I[Settings icon → Settings]
```

## Layout

```
┌─────────────────────────────┐
│ HomeHeader                  │
│  - Word Nerd title          │
│  - Stats / Settings icons   │
├─────────────────────────────┤
│ TodaysPuzzleCard            │
│  - Status badge             │
│  - Description              │
├─────────────────────────────┤
│ ScoresCard                  │
│  - Progress | Wins panels   │
├─────────────────────────────┤
│ NextPuzzleCountdown (if done)│
├─────────────────────────────┤
│ (scroll padding)            │
├─────────────────────────────┤
│ DailyPuzzleCTA (sticky)     │
└─────────────────────────────┘
```

## Components

| Component | Role |
|-----------|------|
| `HomeHeader` | Branding, subtitle, navigation icons |
| `TodaysPuzzleCard` | Daily status badge + description |
| `ScoresCard` | Streak/Best + Wins dashboard |
| `NextPuzzleCountdown` | Timer until next daily (when completed) |
| `DailyPuzzleCTA` | Sticky Play / Continue / Completed button |

## State Management

| State | Source |
|-------|--------|
| `dailyCompleted` | Local `useState`, refreshed from puzzle + session |
| `dailyInProgress` | `hasSessionProgress(session)` when not completed |
| `dailyGuessCount` | `session.guesses.length` (debug logging) |
| Statistics | `useStatisticsStore(selectStatistics)` |

**Refresh triggers:** `useEffect` on hydrate, `useFocusEffect` on screen focus.

## Navigation

| Action | Destination |
|--------|-------------|
| CTA press | `/daily-word/play?mode=daily` |
| Statistics | `/daily-word/statistics` |
| Settings | `/daily-word/settings` |

## Storage Interaction

- Reads `daily-word:daily:{today}` session
- Reads `daily-word:daily-completed:{today}` via `puzzleProvider.isDailyCompleted`
- Reads statistics store (hydrated from `daily-word:statistics`)

## Edge Cases

| Case | Behavior |
|------|----------|
| Empty session (opened game, 0 guesses) | Badge: **Play Now**, CTA: **Play Daily Puzzle** |
| Partial typing, no submit | Badge: **In Progress**, CTA: **Continue** |
| Completed today | Badge: **Completed Today**, CTA disabled |
| First launch | Default stats (zeros), Play Now badge |
| Large text enabled | All components scale via `LARGE_TEXT_SCALE` |

## Future Improvements

- Render `ActionCard` for Practice and Archive entry
- Pull-to-refresh daily status
- Remove debug `console.log` from `TodaysPuzzleCard` when stable

## Related

- [Home Dashboard Feature](../features/home-dashboard.md)
- [Daily Challenge](../features/daily-challenge.md)
