# Archive Screen

**Route:** `/daily-word/archive` (`ArchiveScreen.tsx`)

## Purpose

Browse and replay daily puzzles from the last 30 days via calendar UI.

## User Flow

1. View month calendar with status indicators
2. Select a date
3. Review details in footer card
4. Tap Play / Resume / Replay → game screen

## Components

| Component | Role |
|-----------|------|
| `ArchiveHeader` | Back + title |
| `ArchiveCalendar` | Month grid, weekday headers |
| `ArchiveCalendarDay` | Day cell with status dot |
| `ArchivePuzzleDetailsCard` | Status copy + action button |

## State Management

- `useArchiveCalendar()` — month, selected date, statuses map
- No global store; local hook state + async loads

## Storage Interaction

- Reads `daily-word:archive:{dateKey}` sessions
- Status derived via `sessionToArchiveStatus()` in `archiveUtils.ts`

## Navigation

```
/archive → /daily-word/play?mode=archive&date=YYYY-MM-DD
```

## Edge Cases

| Case | Behavior |
|------|----------|
| Future dates | Not selectable |
| Before archive window | Grayed / out of range |
| Not started | "Play" action |
| In progress | "Resume" (any saved session) |
| Won/lost | "Replay" |

## Future Improvements

- Home screen link via `ActionCard`
- Search by date
- Extended history beyond 30 days

## Related

- [Archive Mode Feature](../features/archive-mode.md)
