# Feature: Practice Mode

## Overview

Unlimited random puzzles for skill building without affecting streaks.

## Architecture

Single shared session key `daily-word:practice`. Cleared on game over.

## UI

- Game header: "Practice Mode"
- No home entry point currently (`ActionCard` exists but not rendered)

## Logic

- Random answer from `answerList.json`
- `puzzleKey`: `practice-{timestamp}`
- Statistics: increments games played/won only

## Data Flow

`loadOrCreateGame('practice')` → random word → play → on win/loss → `removeGameSession(practice)`

## Related Files

| File | Role |
|------|------|
| `stores/gameStore.ts` | Mode branching |
| `services/statisticsService.ts` | Streak exclusion |
| `components/home/ActionCard.tsx` | Unused home entry |

## Known Issues

- No navigation from home screen

## Future Roadmap

- Enable `ActionCard` on home
- Difficulty selection
- Endless streak (practice-only)
