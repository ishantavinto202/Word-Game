# Feature: Board & Tiles

## Overview

6×5 game grid with per-tile state subscriptions for 60fps updates.

## Architecture

```
GameBoard → GameRow[] → GameTile
GameTile → selectTile(row, col) from gameStore
```

`GameBoard` rerenders only on `shakingRow` change.

## UI

| Tile State | Color |
|------------|-------|
| empty | Dark surface + border |
| filled | Gray fill (unsubmitted) |
| correct | Purple |
| misplaced | Yellow |
| incorrect | Dark gray |

Reveal animation via Reanimated flip after submit.

## Logic

- Board created by `createEmptyBoard()` in `utils/board.ts`
- Cloned on each mutation to preserve immutability
- Row shake via `ShakeAnimation` wrapper when `shakingRow` matches

## Related Files

| File | Role |
|------|------|
| `components/board/GameBoard.tsx` | Grid container |
| `components/board/GameRow.tsx` | Row wrapper |
| `components/board/GameTile.tsx` | Individual tile |
| `utils/board.ts` | Board helpers |
| `utils/evaluateGuess.ts` | State assignment |

## Known Issues

- None critical

## Future Roadmap

- Hard mode (no partial reveals)
- Tile bounce on win
