# Settings Screen

**Route:** `/daily-word/settings` (`SettingsScreen.tsx`)

## Purpose

User preferences and developer testing tools.

## Components

| Component | Role |
|-----------|------|
| `SettingsHeader` | Back navigation |
| `SettingsGroup` | Grouped settings container |
| `SettingRow` | Toggle row with icon |
| `GameToggle` | Switch control |
| `GameButton` | Reset today's puzzle (dev) |

## Current Settings

| Setting | Key | Default | Status |
|---------|-----|---------|--------|
| Large Text | `largeTextMode` | `false` | Active |
| Notifications | `notificationsEnabled` | `false` | Disabled UI ("Coming soon") |

**Removed from UI:** Sound, Music, Haptics toggles (haptics still active in gameplay).

## State Management

- `useSettingsStore(selectSettings)` + `updateSetting`
- `resetTodayDaily` from `gameStore` (dev reset)

## Storage

- Reads/writes `daily-word:settings`
- Reset clears today's session + completion flag

## Dev: Reset Today's Puzzle

Clears completion, saved session, and navigates to fresh daily game.

## Future Improvements

- Enable notifications when backend ready
- Theme options (unlikely — dark-only by design)
- Account linking

## Related

- [Settings Feature](../features/settings.md)
