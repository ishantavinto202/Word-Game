# Feature: Archive Mode

## Overview

Calendar browser for replaying daily puzzles from the last 30 days.

## Architecture

```
ArchiveScreen → useArchiveCalendar → archiveService → persistenceService
              → ArchivePuzzleDetailsCard → GameScreen (archive mode)
```

## UI

- Month navigation with Monday-first grid
- Day cells with status colors
- Footer details card with Play/Resume/Replay

## Logic

- Archive window: `getArchiveStartDateKey()` to today
- Status from `sessionToArchiveStatus(session)`
- Separate storage namespace: `daily-word:archive:{date}`

## Data Flow

Select date → load archive session status → navigate with `?mode=archive&date=` → `loadOrCreateGame`

## Related Files

| File | Role |
|------|------|
| `screens/ArchiveScreen.tsx` | Main screen |
| `hooks/useArchiveCalendar.ts` | Calendar state |
| `services/archiveService.ts` | Status loading |
| `utils/archiveUtils.ts` | Calendar helpers |
| `components/archive/*` | UI components |

## Known Issues

- No home navigation link
- 30-day limit hardcoded

## Future Roadmap

- Home `ActionCard` link
- Extended history
- Server-synced archive
