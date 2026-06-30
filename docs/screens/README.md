# Screens

Index of all Word Nerd screens. Each screen has a dedicated document with purpose, flow, components, state, and edge cases.

| Screen | Route | Document |
|--------|-------|----------|
| Home | `/` | [home.md](./home.md) |
| Game | `/daily-word/play` | [game.md](./game.md) |
| Statistics | `/daily-word/statistics` | [statistics.md](./statistics.md) |
| Settings | `/daily-word/settings` | [settings.md](./settings.md) |
| Archive | `/daily-word/archive` | [archive.md](./archive.md) |

## Screen Map

```mermaid
flowchart TB
    subgraph Main["Primary Flow"]
        Home[Home]
        Game[Game]
    end
    subgraph Secondary["Secondary"]
        Stats[Statistics]
        Settings[Settings]
        Archive[Archive]
    end
    Home --> Game
    Home --> Stats
    Home --> Settings
    Archive --> Game
    Game --> Home
    Stats --> Home
    Settings --> Home
    Archive --> Home
```

## Shared Patterns

- All screens use `React.memo` at export
- Hydration gate: `useDailyWordHydration()` before reading persisted data
- Large text: `selectLargeTextMode` + `LARGE_TEXT_SCALE`
- Safe areas: `useSafeAreaInsets` or `SafeAreaView`
