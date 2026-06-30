# Feature: Settings

## Overview

Minimal settings screen for accessibility and future system preferences.

## Architecture

```
SettingsScreen → settingsStore → persistenceService
Dev reset → gameStore.resetTodayDaily
```

## UI

- **Accessibility:** Large Text toggle
- **System:** Notifications (disabled, coming soon)
- **Testing:** Reset Today's Puzzle button

Removed: Sound, Music, Haptics toggles.

## Logic

- `largeTextMode` → `LARGE_TEXT_SCALE` (1.25×) applied via `selectLargeTextMode` on each screen
- Reset clears today's session + completion + navigates to fresh game

## Related Files

| File | Role |
|------|------|
| `screens/SettingsScreen.tsx` | Main screen |
| `stores/settingsStore.ts` | State |
| `components/settings/*` | UI primitives |

## Known Issues

- Notifications UI is placeholder

## Future Roadmap

- Push notification for daily reminder
- Account/settings sync
