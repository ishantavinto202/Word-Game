# Architecture

This document describes the complete technical architecture of Word Nerd.

## High-Level Architecture

```mermaid
flowchart TB
    subgraph Routes["Expo Router (app/)"]
        Home["/ (tabs)/index"]
        Play["/daily-word/play"]
        Stats["/daily-word/statistics"]
        Settings["/daily-word/settings"]
        Archive["/daily-word/archive"]
    end

    subgraph Screens["Screens"]
        HomeScreen
        GameScreen
        StatisticsScreen
        SettingsScreen
        ArchiveScreen
    end

    subgraph State["Zustand Stores"]
        gameStore
        settingsStore
        statisticsStore
    end

    subgraph Services["Services"]
        puzzleService
        dictionaryService
        persistenceService
        statisticsService
        archiveService
    end

    subgraph Storage["AsyncStorage"]
        AS[(Local JSON)]
    end

    Home --> HomeScreen
    Play --> GameScreen
    Stats --> StatisticsScreen
    Settings --> SettingsScreen
    Archive --> ArchiveScreen

    HomeScreen --> settingsStore
    HomeScreen --> statisticsStore
    HomeScreen --> persistenceService
    HomeScreen --> puzzleService

    GameScreen --> gameStore
    gameStore --> persistenceService
    gameStore --> dictionaryService
    gameStore --> puzzleService
    gameStore --> statisticsService

    persistenceService --> AS
    puzzleService --> AS
    statisticsService --> statisticsStore
```

---

## Folder Structure

All game code is under `src/components/daily-word/`:

```
src/components/daily-word/
├── Header.tsx                 # Game screen header (back + title)
├── assets/audio/              # WAV assets (legacy; playback removed)
├── components/
│   ├── animations/            # Confetti, shake
│   ├── archive/               # Calendar, day cells, details card
│   ├── board/                 # GameBoard, GameRow, GameTile
│   ├── common/                # Shared UI primitives
│   ├── home/                  # Home dashboard components
│   ├── keyboard/              # GameKeyboard, KeyboardKey
│   ├── overlays/              # Victory, defeat, pause
│   ├── settings/              # Settings rows and groups
│   └── statistics/            # Stats dashboard components
├── constants/                 # colors, typography, config, storage keys
├── data/                      # answerList.json, guessDictionary.json
├── hooks/                     # useHydration, useGameActions, useArchiveCalendar
├── screens/                   # Top-level screen components
├── services/                  # Business logic + persistence
│   └── interfaces/            # Swappable service contracts
├── stores/                    # Zustand stores
├── types/                     # Shared TypeScript types
└── utils/                     # Pure helpers
```

Expo Router lives in `app/`:

```
app/
├── _layout.tsx                # Root stack
├── (tabs)/
│   ├── _layout.tsx            # Tab layout (bar hidden)
│   └── index.tsx              # → HomeScreen
└── daily-word/
    ├── _layout.tsx            # Game stack
    ├── play.tsx               # → GameScreen
    ├── statistics.tsx
    ├── settings.tsx
    └── archive.tsx
```

---

## Navigation Flow

```mermaid
flowchart TD
    Home[Home /] -->|Play / Continue| Play["/daily-word/play?mode=daily"]
    Home -->|Statistics icon| Stats["/daily-word/statistics"]
    Home -->|Settings icon| Settings["/daily-word/settings"]
    Stats -->|Back| Home
    Settings -->|Back| Home
    Play -->|Back| Home
    Archive["/daily-word/archive"] -->|Select date + Play| PlayArchive["/daily-word/play?mode=archive&date=YYYY-MM-DD"]
    PlayArchive -->|Back| Archive
    PlayPractice["/daily-word/play?mode=practice"] -->|Back| Home
```

**Note:** Practice and Archive routes are implemented. `ActionCard` components exist for home navigation but are **not currently rendered** on `HomeScreen`. Archive is reachable via direct route; Practice via deep link or manual navigation.

---

## Screen Hierarchy

| Screen | Route | Primary Store(s) | Key Services |
|--------|-------|------------------|--------------|
| Home | `/` | `statisticsStore`, local state | `puzzleService`, `persistenceService` |
| Game | `/daily-word/play` | `gameStore` | All game services |
| Statistics | `/daily-word/statistics` | `statisticsStore` | — |
| Settings | `/daily-word/settings` | `settingsStore`, `gameStore` | `persistenceService` |
| Archive | `/daily-word/archive` | — | `archiveService`, `puzzleService` |

---

## Component Architecture

### Layering

1. **Screens** — compose layout, navigation, hydration gates
2. **Feature components** — home, board, keyboard, overlays, etc.
3. **Common primitives** — `GameButton`, `ScreenHeader`, `SurfaceCard`
4. **Stores** — global mutable game/settings/stats state
5. **Services** — I/O, puzzle logic, statistics recording

### Performance Pattern (Board + Keyboard)

```mermaid
flowchart LR
    GameBoard --> GameRow
    GameRow --> GameTile
    GameTile -->|"selectTile(row,col)"| gameStore
    GameKeyboard --> KeyboardKey
    KeyboardKey -->|"selectKeyState(key)"| gameStore
```

- Every tile subscribes to **one cell** via `selectTile(row, col)`.
- Every key subscribes to **one letter** via `selectKeyState(key)`.
- Board container only rerenders on `shakingRow` changes.
- All leaf components use `React.memo`.

---

## Feature Modules

| Module | Location | Responsibility |
|--------|----------|----------------|
| Home Dashboard | `components/home/`, `screens/HomeScreen.tsx` | Daily status, scores, sticky CTA |
| Game Core | `components/board/`, `components/keyboard/`, `stores/gameStore.ts` | Play loop |
| Overlays | `components/overlays/` | Win/lose/pause UI |
| Archive | `components/archive/`, `hooks/useArchiveCalendar.ts` | Calendar browser |
| Statistics | `components/statistics/`, `screens/StatisticsScreen.tsx` | Player metrics |
| Settings | `components/settings/`, `screens/SettingsScreen.tsx` | Preferences |

---

## Hooks

| Hook | File | Purpose |
|------|------|---------|
| `useDailyWordHydration` | `hooks/useHydration.ts` | Hydrates settings + statistics on mount |
| `useGameActions` | `hooks/useGameActions.ts` | Keyboard → store actions (press, delete, submit) |
| `useArchiveCalendar` | `hooks/useArchiveCalendar.ts` | Month navigation, date selection, status loading |

---

## Services

| Service | File | Interface |
|---------|------|-----------|
| `puzzleProvider` | `services/puzzleService.ts` | `IPuzzleProvider` |
| `dictionaryService` | `services/dictionaryService.ts` | `IDictionaryService` |
| `statisticsService` | `services/statisticsService.ts` | `IStatisticsService` |
| Persistence helpers | `services/persistenceService.ts` | — |
| Archive loader | `services/archiveService.ts` | — |

Future stubs: `IFutureServices.ts` (`IDailyPuzzleService`, `ILeaderboardService`, etc.)

---

## State Management

### Stores

| Store | State | Persistence |
|-------|-------|-------------|
| `gameStore` | Active `GameSession`, overlays, submit lock | Per-session AsyncStorage |
| `settingsStore` | `SettingsData` | `daily-word:settings` |
| `statisticsStore` | `StatisticsData` | `daily-word:statistics` |

### Selector Rules

- Use **named selector functions** exported from store files.
- Never subscribe to the entire store in leaf components.
- Pass **stable callbacks** from screens (`useCallback`).

---

## Storage Architecture

See [Data & Storage](../data/storage.md) for keys and schemas.

Summary:

- Settings and statistics: single JSON blobs
- Daily/archive: one session per date key
- Practice: single rolling session key
- Daily completion: boolean flag per date

---

## Data Flow (Submit Guess)

```mermaid
sequenceDiagram
    participant K as KeyboardKey
    participant GA as useGameActions
    participant GS as gameStore
    participant DS as dictionaryService
    participant EG as evaluateGuess
    participant PS as persistenceService
    participant SS as statisticsService

    K->>GA: onKeyPress("ENTER")
    GA->>GS: submitGuess()
    GS->>DS: isValidWord(guess)
    alt Invalid
        GS->>GS: shake row, haptic error
    else Valid
        GS->>EG: evaluateGuess(guess, answer)
        GS->>GS: animate reveal (350ms stagger)
        GS->>PS: persist()
        alt Won or Lost
            GS->>SS: recordResult()
            GS->>GS: set lastResult for overlay
        end
    end
```

---

## Theme System

Design tokens live in `constants/colors.ts` and `constants/typography.ts`. There is **no runtime theme switch** — the app is dark-only. `ThemeStatusBar` and React Navigation `DarkTheme` align the system UI.

See [Design System](../ui/design-system.md).

---

## Asset Organization

| Location | Contents |
|----------|----------|
| `assets/images/` | App icon, splash, favicon |
| `assets/fonts/` | SpaceMono (loaded in root layout) |
| `src/components/daily-word/assets/audio/` | Legacy sound WAV files (playback removed) |
| `src/components/daily-word/data/` | Word lists JSON |

---

## Related Documents

- [Gameplay Systems](../gameplay/gameplay-systems.md)
- [Code Index](../index/code-index.md)
- [AI Development Guide](../ai/ai-development-guide.md)
