# Game Screen

**Route:** `/daily-word/play` (`app/daily-word/play.tsx` → `GameScreen.tsx`)

**Query params:**

| Param | Values | Default |
|-------|--------|---------|
| `mode` | `daily`, `practice`, `archive` | `daily` |
| `date` | `YYYY-MM-DD` | today (daily/archive) |

## Purpose

Core gameplay: board, keyboard, win/lose overlays.

## User Flow

1. Hydrate global stores
2. `loadOrCreateGame(mode, dateKey)`
3. Player inputs guesses via keyboard
4. Win or loss → overlay → back to home

## Components

| Component | Role |
|-----------|------|
| `Header` | Back button + mode title |
| `GameBoard` | 6×5 tile grid |
| `GameKeyboard` | On-screen QWERTY |
| `VictoryOverlay` | Win summary (time, score, attempts) |
| `DefeatOverlay` | Loss + answer reveal |
| `ConfettiCelebration` | Victory animation |

## State Management

**Primary:** `gameStore`

| Selector / Field | Usage |
|------------------|-------|
| `selectTile(row, col)` | Per-tile subscription |
| `selectKeyState(key)` | Per-key subscription |
| `status` | playing / won / lost |
| `isSubmitting` | Disables keyboard during reveal |
| `lastResult` | Overlay content |
| `shakingRow` | Triggers shake animation |

**Hook:** `useGameActions()` → `onKeyPress`

## Navigation

| Action | Destination |
|--------|-------------|
| Back (during play) | Previous screen |
| Back home (overlay) | `router.replace('/')` |

## Storage Interaction

- Load/save session via `getSessionStorageKey(mode, puzzleKey)`
- On daily win/loss: mark `daily-word:daily-completed:{date}`
- Practice session removed on game over
- Statistics updated via `statisticsService`

## Edge Cases

| Case | Behavior |
|------|----------|
| Invalid word | Shake row, no attempt consumed |
| Resume mid-game | Restores board, keyboard state, row index |
| Daily already completed | Loads read-only won state |
| Submit during animation | Blocked by `isSubmitting` |
| Archive invalid date | Falls back via puzzle provider |

## Future Improvements

- Wire pause overlay to header
- Share result card
- Undo last guess (practice only)

## Related

- [Board & Tiles](../features/board-and-tiles.md)
- [Keyboard](../features/keyboard.md)
