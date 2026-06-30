# Word Nerd — Complete Project Documentation

> **Single-document edition.** This file combines all modular docs from `/docs/` into one reference.
> For easier maintenance, individual sections also live in the modular files linked in [docs/README.md](./README.md).

**Version:** 1.0.0 · **Last consolidated:** 2025-06-22

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Architecture](#2-architecture)
3. [Gameplay Systems](#3-gameplay-systems)
4. [UI & Design System](#4-ui--design-system)
5. [Screens](#5-screens)
6. [Data & Storage](#6-data--storage)
7. [Development Guide](#7-development-guide)
8. [Dependencies](#8-dependencies)
9. [Feature Documentation](#9-feature-documentation)
10. [Changelog](#10-changelog)
11. [Roadmap](#11-roadmap)
12. [Code Index](#12-code-index)
13. [AI Development Guide](#13-ai-development-guide)

---


---

# 1. Project Overview

## Vision

Word Nerd delivers a polished, performant daily word puzzle experience on mobile — familiar Wordle mechanics with a premium dark UI, streak-driven progression, and room to grow into social and online features.

## Game Concept

Players guess a hidden **5-letter word** in up to **6 attempts**. After each guess, tiles reveal:

- **Correct** — right letter, right position (purple)
- **Misplaced** — right letter, wrong position (yellow)
- **Incorrect** — letter not in the word (gray)

Three modes share the same core loop:

| Mode | Description |
|------|-------------|
| **Daily Challenge** | One puzzle per calendar day; deterministic answer from date |
| **Practice** | Unlimited random puzzles; no streak impact |
| **Archive** | Replay daily puzzles from the last 30 days |

## Target Audience

- Casual word-puzzle players (Wordle fans)
- Mobile-first users who want quick daily sessions
- Streak-motivated players who return daily

## Core Gameplay Loop

```mermaid
flowchart LR
    A[Open App] --> B[Home Screen]
    B --> C{Today's Status}
    C -->|Not Started| D[Play Daily Puzzle]
    C -->|In Progress| E[Continue Puzzle]
    C -->|Completed| F[View Stats / Countdown]
    D --> G[Game Screen]
    E --> G
    G --> H[Type Guesses]
    H --> I{Valid Word?}
    I -->|No| J[Shake + Haptic]
    I -->|Yes| K[Reveal Tiles]
    K --> L{Win or Loss?}
    L -->|Win| M[Victory Overlay + Stats]
    L -->|Loss| N[Defeat Overlay]
    L -->|Continue| H
    M --> B
    N --> B
```

## Design Philosophy

1. **Performance first** — 60 FPS target; tile and key updates must not rerender the full board.
2. **Dark premium UI** — elevated surfaces, purple accents, minimal noise.
3. **Modular architecture** — swappable services for future backend integration.
4. **Local-first** — full offline play via AsyncStorage; no server required today.
5. **Accessible scaling** — Large Text mode scales typography globally.

## Supported Platforms

| Platform | Support |
|----------|---------|
| iOS | Primary target (Expo) |
| Android | Primary target (Expo) |
| Web | Expo web supported; game optimized for mobile |

Safe area handling via `react-native-safe-area-context` for notch, Dynamic Island, and Android status bars.

## Technology Stack

| Layer | Technology |
|-------|------------|
| Framework | Expo ~53, React 19, React Native 0.79 |
| Routing | Expo Router ~5.1 |
| Styling | React Native StyleSheet + design tokens (NativeWind available in project) |
| State | Zustand ^5 |
| Persistence | AsyncStorage 2.1 |
| Animation | Reanimated ~3.17, Gesture Handler ~2.24 |
| Icons | Phosphor React Native ^3 |
| Dates | date-fns ^4 |
| Haptics | expo-haptics ~14.1 |
| Language | TypeScript ~5.8 |

See [Dependencies](../dependencies/dependencies.md) for the full list and rationale.

## Related Documents

- [Architecture](../architecture/architecture.md)
- [Gameplay Systems](../gameplay/gameplay-systems.md)
- [Design System](../ui/design-system.md)
- [Roadmap](../roadmap/roadmap.md)

---

# 2. Architecture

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

---

# 3. Gameplay Systems

Complete reference for every gameplay system in Word Nerd.

---

## Daily Challenge

**Purpose:** One shared puzzle per calendar day; drives retention and streaks.

**How it works:**

1. Answer selected deterministically: `hash(dateKey) % answerList.length`
2. Session stored at `daily-word:daily:{yyyy-MM-dd}`
3. Completion flag at `daily-word:daily-completed:{dateKey}`
4. Home screen derives badge state:
   - **Completed** → session won/lost or completion flag
   - **In Progress** → `hasSessionProgress(session)` (guesses, typed letters, or row advance)
   - **Play Now** → empty or no meaningful progress

**Files:**

| File | Role |
|------|------|
| `services/puzzleService.ts` | Word selection, completion flags |
| `screens/HomeScreen.tsx` | Status refresh on focus |
| `utils/sessionUtils.ts` | Progress detection |
| `components/home/TodaysPuzzleCard.tsx` | Status badge UI |
| `components/home/DailyPuzzleCTA.tsx` | Sticky bottom action |
| `stores/gameStore.ts` | Play loop, persist, mark complete |

**Dependencies:** `persistenceService`, `statisticsService`, `dateUtils`

**Future improvements:** Remote daily puzzle API via `IDailyPuzzleService`; timezone-aware midnight rollover.

---

## Practice Mode

**Purpose:** Unlimited practice without streak pressure.

**How it works:**

- Route: `/daily-word/play?mode=practice`
- Random answer from `answerList.json`
- Session key: `daily-word:practice`
- Session **deleted** on game over
- Statistics: games played/won increment; **streaks unchanged**

**Files:** `gameStore.ts` (`startNewGame`, `loadOrCreateGame`), `statisticsService.ts`

**Dependencies:** `dictionaryService`, `puzzleProvider`

**Future improvements:** Home screen entry via `ActionCard`; difficulty tiers.

---

## Archive Mode

**Purpose:** Replay past daily puzzles (last 30 days).

**How it works:**

- Route: `/daily-word/archive` → calendar → `/daily-word/play?mode=archive&date=YYYY-MM-DD`
- Same deterministic word as original daily for that date
- Separate storage: `daily-word:archive:{dateKey}`
- Archive range from `puzzleService.getArchiveStartDateKey()`

**Files:**

| File | Role |
|------|------|
| `screens/ArchiveScreen.tsx` | Calendar UI |
| `hooks/useArchiveCalendar.ts` | Month/status logic |
| `services/archiveService.ts` | Load statuses |
| `utils/archiveUtils.ts` | Calendar math, labels |

**Dependencies:** `dateUtils`, `persistenceService`

**Future improvements:** Extended archive window; server-synced history.

---

## Puzzle Generation

**Purpose:** Provide consistent, fair word selection.

**Daily/Archive:** Hash-based index into curated `answerList.json` (~607 words).

**Practice:** Random index at session start.

**Files:** `services/puzzleService.ts`, `utils/hash.ts`, `data/answerList.json`

**Future improvements:** Category tags; difficulty weighting; anti-repeat logic.

---

## Guess Validation

**Purpose:** Reject invalid dictionary words before consuming an attempt.

**How it works:**

- Guess must be 5 letters
- Must exist in `guessDictionary.json` (~14,855 words)
- Invalid → row shake, error haptic, **no row advance**

**Files:** `dictionaryService.ts`, `gameStore.submitGuess`, `components/animations/ShakeAnimation.tsx`

---

## Tile Evaluation

**Purpose:** Wordle-accurate letter scoring (handles duplicate letters).

**How it works:** Two-pass algorithm in `evaluateGuess.ts`:

1. Mark exact matches (correct)
2. Mark remaining letters as misplaced or incorrect

**Files:** `utils/evaluateGuess.ts`, `utils/keyboardState.ts`

---

## Keyboard Logic

**Purpose:** On-screen QWERTY input with per-key state coloring.

**How it works:**

- Layout from `constants/keyboard.ts`
- Each key tracks best-known state: unused → incorrect → misplaced → correct
- `KeyboardKey` subscribes via `selectKeyState(letter)`
- Disabled when game not `playing` or while submitting

**Files:** `components/keyboard/`, `hooks/useGameActions.ts`, `utils/keyboardState.ts`

**Future improvements:** Physical keyboard support on web; key press animations.

---

## Tile Animations

**Purpose:** Feedback during reveal and invalid guesses.

| Animation | Trigger | File |
|-----------|---------|------|
| Row shake | Invalid word | `ShakeAnimation.tsx` |
| Tile flip/reveal | After valid submit | `GameTile.tsx` (Reanimated) |
| Confetti | Victory | `ConfettiCelebration.tsx` |

Reveal stagger: **350ms** per tile (`REVEAL_DELAY_MS` in `gameStore.ts`).

---

## Win / Lose Logic

**Win:** Current guess equals answer → `status: 'won'`, score calculated, stats recorded, daily marked complete.

**Loss:** 6th guess wrong → `status: 'lost'`, stats recorded, daily marked complete.

**Overlays:** `VictoryOverlay` / `DefeatOverlay` shown when `lastResult` set.

**Files:** `gameStore.ts`, `components/overlays/`

---

## Scoring

```
score = max(0, BASE_SCORE + ATTEMPT_BONUS[attemptNumber])
```

| Attempt | Bonus |
|---------|-------|
| 1 | +100 |
| 2 | +80 |
| 3 | +60 |
| 4 | +40 |
| 5 | +20 |
| 6 | +10 |

**Files:** `utils/scoring.ts`, `constants/config.ts`

---

## Statistics

**Tracked metrics:**

- Games played / won
- Current streak / best streak
- Guess distribution (1–6)
- Fastest solve time
- Play history (last 7 entries)

**Practice:** Counts toward games played/won; **does not** update streaks.

**Files:** `statisticsService.ts`, `statisticsStore.ts`, `utils/statisticsUtils.ts`

---

## Streak System

- Increment on daily/archive **win**
- Reset on daily/archive **loss**
- Unchanged in practice mode
- Displayed on Home (`ScoresCard`) and Statistics (`StreakHeroCard`)

---

## Save / Resume

**Auto-save triggers:** Every letter press, delete, and submit via `gameStore.persist()`.

**Resume:** `loadOrCreateGame` loads existing session if not game-over.

**Progress detection:** `hasSessionProgress()` — not merely `status === 'playing'` (empty sessions from opening game don't count as in progress).

**Files:** `persistenceService.ts`, `sessionUtils.ts`, `gameStore.ts`

---

## Timer

**In-game header timer:** Removed — no live elapsed display during play.

**Solve time:** Still computed at game end (`Date.now() - startedAt`) for victory overlay and fastest-solve stat.

**Next puzzle countdown:** Shown on Home when daily completed (`NextPuzzleCountdown`).

---

## Pause

**Store support:** `pauseGame` / `resumeGame` exist in `gameStore`.

**UI:** `PauseOverlay` exists but **not wired** to GameScreen (pause button removed from header).

---

## Haptics

Enabled during gameplay via `gameStore.triggerHaptic`:

| Event | Type |
|-------|------|
| Letter press/delete | light |
| Submit | medium |
| Invalid word | error |
| Win | success |
| Loss | error |

No settings toggle — always on during play.

---

## Audio

**Status:** Removed from gameplay. WAV assets remain in `assets/audio/` but `audioService` was deleted. `expo-audio` remains in `package.json` (unused).

---

## Difficulty

**Current:** Single difficulty — 5 letters, 6 guesses, one answer list.

**Future:** Hard mode (anti-cheat hints off), timed mode, themed word sets.

---

## Future Gameplay Systems

Documented stubs in `IFutureServices.ts`:

- Remote daily puzzles
- Leaderboards
- Friends / party modes
- Push notification for daily reminder

See [Roadmap](../roadmap/roadmap.md).

---

## Related Documents

- [Features](../features/README.md)
- [Data & Storage](../data/storage.md)
- [Screens](../screens/README.md)

---

# 4. UI & Design System

Word Nerd uses a **dark-only**, token-based design system defined in TypeScript constants (not Tailwind classes in game UI).

---

## Color Palette

### Letter States

| Token | Hex | Usage |
|-------|-----|-------|
| Correct | `#3F1CEC` | Correct letter tile, primary accent |
| Misplaced | `#FFCC00` | Wrong position tile, in-progress badge |
| Incorrect | `#5A5A5A` | Absent letter tile |
| Text | `#FFFFFF` | Tile letters |
| Hint text | `#0E0E0E` | Text on yellow surfaces |

### UI Surfaces

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#0E0E0E` | Screen background |
| Bottom sheet / card | `#202020` | Elevated cards |
| Surface | `#202020` | Panels, inputs |
| Surface strong | `#282828` | Disabled buttons, key idle |
| Input | `#282828` | Icon badges |
| Border | `#5A5A5A` | Card borders, dividers |
| Primary | `#3F2CEC` | Buttons, links (UI primary) |
| Primary foreground | `#FFFFFF` | Headings on dark |
| Muted foreground | `#878787` | Secondary text, labels |
| Green | `#00DA52` | Completed badge |
| Yellow | `#FFCC00` | In-progress badge |
| Red | `#FB0000` | Errors (reserved) |
| Keyboard bg | `#181818` | Keyboard container |
| Overlay | `rgba(0,0,0,0.72)` | Modal scrim |

**Source:** `src/components/daily-word/constants/colors.ts`

---

## Typography

| Token | Size | Weight | Letter Spacing | Usage |
|-------|------|--------|----------------|-------|
| `pageTitle` | 36 | 800 | -1 | "Word Nerd" hero |
| `sectionTitle` | 18 | 700 | -0.3 | Card headings, stat values |
| `body` | 16 | 600 | — | Descriptions, buttons |
| `caption` | 13 | 600 | 0.4 | Labels, eyebrows, badges |

**Large Text Mode:** All scaled values multiply by `LARGE_TEXT_SCALE` (1.25) when enabled in Settings.

**Source:** `constants/typography.ts`, `constants/config.ts`

---

## Spacing

| Token | Value |
|-------|-------|
| `xs` | 8px |
| `sm` | 16px |
| `md` | 24px |
| `lg` | 32px |

**Screen horizontal padding:** 24px (`SCREEN_HORIZONTAL_PADDING`)

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `CONTAINER_RADIUS` / `CARD_RADIUS` | 20 | Main cards |
| `BUTTON_RADIUS` | 14 | Primary buttons |
| `CHIP_RADIUS` | 12 | Badges, inner panels |
| Icon badges | 14–16 | Circular icon containers |
| Back button | 22 (44/2) | Circular header buttons |

---

## Shadows / Elevation

```typescript
CARD_ELEVATION = {
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.35,
  shadowRadius: 12,
  elevation: 4,
}
```

Used on home cards, score panels, and elevated surfaces. No gradients.

---

## Component Library

### Buttons

| Component | File | Variants |
|-----------|------|----------|
| `GameButton` | `common/GameButton.tsx` | primary, secondary |
| `DailyPuzzleCTA` | `home/DailyPuzzleCTA.tsx` | Play / Continue / Completed |
| `ModeButton` | `common/ModeButton.tsx` | Mode selection (archive) |

Primary button height: **58px** (`PRIMARY_BUTTON_HEIGHT`)

### Cards

| Component | Purpose |
|-----------|---------|
| `TodaysPuzzleCard` | Daily status + description |
| `ScoresCard` | Progress + Wins dashboard |
| `SurfaceCard` | Generic elevated container |
| `ActionCard` | Practice/Archive mode cards (unused on home) |
| `ArchivePuzzleDetailsCard` | Archive footer details |

### Badges

Status badge states in `TodaysPuzzleCard`:

| State | Icon | Text | Colors |
|-------|------|------|--------|
| Not started | Lightning | Play Now | White text, `#3F1CEC` 1.5px border |
| In progress | Clock | In Progress | Yellow text/icon/border |
| Completed | CheckCircle | Completed Today | Green text/icon/border |

### Navigation

| Component | Purpose |
|-----------|---------|
| `HomeHeader` | Branding + stats/settings icons |
| `ScreenHeader` | Generic back + title + optional right slot |
| `SettingsHeader` | Settings-specific header |
| `ArchiveHeader` | Archive screen header |
| `StatisticsHeader` | Statistics screen header |
| `Header` | Game screen header (title + back only) |

---

## Dark Mode

The app is **dark-only**. There is no light theme toggle.

- React Navigation: `DarkTheme`
- `ThemeStatusBar` sets light-content status bar
- All surfaces use dark tokens from `GAME_COLORS`

---

## Icons

**Library:** [Phosphor React Native](https://phosphoricons.com/) (`phosphor-react-native`)

Common weights: `fill` for badges/stats, `bold` for navigation icons.

---

## Accessibility

| Feature | Implementation |
|---------|----------------|
| Large Text | Settings toggle → `LARGE_TEXT_SCALE` on all screens |
| Touch targets | Back/settings buttons 44×44px minimum |
| Accessibility labels | Buttons include `accessibilityLabel`, `accessibilityRole` |
| Tabular numbers | Stat values use `fontVariant: ['tabular-nums']` |
| Color contrast | White/light text on dark surfaces; hint text on yellow |

**Future:** VoiceOver hints, reduced motion option, high-contrast mode.

---

## Navigation Patterns

1. **Stack navigation** for game flows (Expo Router stacks)
2. **Sticky bottom CTA** on Home for primary daily action
3. **ScrollView** content with bottom padding above fixed CTA
4. **Safe area insets** on headers and bottom CTAs
5. **Back** returns via `router.back()` or `router.replace('/')` after game over

---

## Related Documents

- [UI Feature: Home Dashboard](../features/home-dashboard.md)
- [Screens](../screens/README.md)
- [AI Development Guide](../ai/ai-development-guide.md)

---

# 5. Screens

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

---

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

---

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

---

# Statistics Screen

**Route:** `/daily-word/statistics` (`StatisticsScreen.tsx`)

## Purpose

Display player performance: streaks, win rate, guess distribution, recent history.

## Components

| Component | Role |
|-----------|------|
| `StatisticsHeader` | Back navigation |
| `StreakHeroCard` | Current + best streak highlight |
| `StatMetricCard` | Individual metrics grid |
| `AchievementCard` | Guess distribution bars |
| `PlayHistoryTimeline` | Last 7 games |
| `StatisticsEmptyState` | Zero-state when no games played |

## State Management

- `useStatisticsStore(selectStatistics)` — read-only display
- Hydrated via `useDailyWordHydration()`

## Storage

Reads `daily-word:statistics` (hydrated on app load).

## Edge Cases

| Case | Behavior |
|------|----------|
| No games played | Empty state with CTA messaging |
| Practice games | Count in played/won; excluded from streak |
| Partial corrupt data | Normalized on load via `statisticsUtils` |

## Future Improvements

- Share stats image
- Weekly/monthly summaries
- Compare with friends

## Related

- [Statistics Feature](../features/statistics.md)
- [Gameplay: Statistics](../gameplay/gameplay-systems.md#statistics)

---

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

---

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

---

# 6. Data & Storage

Word Nerd persists all data locally via **AsyncStorage** (`@react-native-async-storage/async-storage`).

---

## Storage Keys

Defined in `constants/storageKeys.ts`:

| Key | Pattern | Type |
|-----|---------|------|
| Settings | `daily-word:settings` | `SettingsData` |
| Statistics | `daily-word:statistics` | `StatisticsData` |
| Daily session | `daily-word:daily:{yyyy-MM-dd}` | `GameSession` |
| Practice session | `daily-word:practice` | `GameSession` |
| Archive session | `daily-word:archive:{yyyy-MM-dd}` | `GameSession` |
| Daily completed | `daily-word:daily-completed:{yyyy-MM-dd}` | `boolean` |

---

## Stored Objects

### SettingsData

```typescript
interface SettingsData {
  largeTextMode: boolean;
  notificationsEnabled: boolean;
}
```

**Default:** `{ largeTextMode: false, notificationsEnabled: false }`

Legacy keys (`soundEnabled`, `musicEnabled`, `hapticsEnabled`) may exist in old saves — ignored on read (JSON merge with defaults).

### StatisticsData

```typescript
interface StatisticsData {
  gamesPlayed: number;
  gamesWon: number;
  currentStreak: number;
  bestStreak: number;
  totalAttemptsOnWins: number;
  fastestSolveMs: number | null;
  guessDistribution: { 1: number; 2: number; 3: number; 4: number; 5: number; 6: number };
  playHistory: PlayHistoryEntry[]; // max 7 entries
}
```

Normalized on load via `normalizeStatisticsData()`.

### GameSession

```typescript
interface GameSession {
  mode: GameMode;
  puzzleKey: string;
  answer: string;
  rows: TileData[][];
  currentRow: number;
  currentCol: number;
  guesses: string[];
  keyboardState: Record<string, KeyState>;
  status: GameStatus;
  score: number;
  startedAt: number;
  elapsedMs: number;
  shakingRow: number | null;
  revealingRow: number | null;
}
```

---

## Save Format

- All values stored as **JSON strings**
- Generic helpers: `loadJson(key, fallback)`, `saveJson(key, value)`
- Errors fall back to defaults (never crash on corrupt data)

---

## Session Key Resolution

```typescript
getSessionStorageKey(mode, puzzleKey):
  daily   → daily-word:daily:{puzzleKey}
  archive → daily-word:archive:{puzzleKey}
  practice → daily-word:practice
```

---

## Persistence Triggers

| Event | Action |
|-------|--------|
| Letter press/delete | `gameStore.persist()` |
| Guess submit | `gameStore.persist()` |
| Game over (practice) | Session **removed** |
| Game over (daily) | Session kept + completion flag set |
| Setting change | `settingsStore.updateSetting()` → save |
| Stats update | `statisticsService` → save |

---

## Daily Puzzle Storage

Two parallel records:

1. **Session** — full game state for resume
2. **Completion flag** — quick check without parsing session

Home badge logic uses both plus `hasSessionProgress()` to distinguish empty sessions from real progress.

---

## Archive Storage

Separate namespace from daily (`archive:` prefix) so replay doesn't overwrite today's live session.

---

## Migration Strategy

**Current approach:** Schema-less JSON with runtime normalization.

| Scenario | Handling |
|----------|----------|
| Missing fields in statistics | `normalizeStatisticsData()` fills defaults |
| Old settings keys | Overwritten on next save with current schema |
| Corrupt JSON | `loadJson` try/catch → fallback default |
| Version field | Not yet implemented |

**Recommended future migration:**

```typescript
interface StoredSettings {
  _version: number;
  // fields...
}
```

Add `_version` to each blob; run migrators in `loadSettings` / `loadStatistics`.

---

## Related

- [Architecture: Storage](../architecture/architecture.md#storage-architecture)
- [Gameplay: Save/Resume](../gameplay/gameplay-systems.md#save--resume)

---

# 7. Development Guide

## Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (via `npx expo`)
- iOS Simulator (Xcode) and/or Android Emulator

## Project Setup

```bash
git clone <repository-url>
cd "Word Game"
npm install
```

Post-install runs `patch-package` automatically.

## Running the App

```bash
# Start Metro with cache clear (recommended)
npm start
# equivalent: npx expo start -c

# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Build Commands

| Command | Purpose |
|---------|---------|
| `npm run ios` | Run on iOS simulator/device |
| `npm run android` | Run on Android emulator/device |
| `npm run lint` | ESLint via Expo |

Production builds use standard Expo EAS workflow (configure `eas.json` as needed).

---

## Folder Conventions

| Path | Contents |
|------|----------|
| `app/` | Expo Router routes only — thin re-exports to screens |
| `src/components/daily-word/screens/` | Screen components |
| `src/components/daily-word/components/{feature}/` | Feature UI |
| `src/components/daily-word/stores/` | Zustand stores |
| `src/components/daily-word/services/` | Business logic + I/O |
| `src/components/daily-word/utils/` | Pure functions |
| `src/components/daily-word/constants/` | Design tokens, config |
| `src/components/daily-word/types/` | Shared TypeScript types |
| `docs/` | Project documentation |

**Rule:** All new game code goes under `src/components/daily-word/`. Do not add parallel architecture.

---

## Naming Conventions

| Entity | Convention | Example |
|--------|------------|---------|
| Components | PascalCase | `TodaysPuzzleCard.tsx` |
| Screens | PascalCase + Screen | `HomeScreen.tsx` |
| Hooks | camelCase, `use` prefix | `useGameActions.ts` |
| Stores | camelCase + Store | `gameStore.ts` |
| Utils | camelCase | `evaluateGuess.ts` |
| Constants | SCREAMING_SNAKE | `WORD_LENGTH` |
| Selectors | `select` prefix | `selectStatistics` |
| Types | PascalCase | `GameSession` |

---

## Component Guidelines

1. Export with `React.memo` for all leaf and screen components
2. Use `useCallback` for event handlers passed as props
3. Use `useMemo` for derived values and style arrays that depend on scale
4. No inline object creation in render for memoized children
5. No anonymous render callbacks
6. Subscribe via Zustand selectors — never `useStore()` without selector

---

## Styling Rules

1. Use `StyleSheet.create` — not inline styles except dynamic values (scale, insets)
2. Import tokens from `constants/colors.ts` and `constants/typography.ts`
3. Do not hardcode hex values when a token exists
4. Respect `LARGE_TEXT_SCALE` when `selectLargeTextMode` is true
5. NativeWind is in the project but game UI uses StyleSheet

---

## Adding a New Screen

1. Create screen in `screens/NewScreen.tsx`
2. Add route in `app/daily-word/new-route.tsx`:
   ```typescript
   import { NewScreen } from '@/src/components/daily-word/screens/NewScreen';
   export default NewScreen;
   ```
3. Register in `app/daily-word/_layout.tsx` if needed
4. Document in `docs/screens/`
5. Add to [Code Index](../index/code-index.md)

---

## Adding a New Feature Module

1. Create folder under `components/{feature}/`
2. Add service/utils if business logic needed
3. Extend store only if global state required
4. Create `docs/features/{feature}.md`
5. Update [Features README](../features/README.md)

---

## Git Workflow

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready |
| `feature/*` | New features |
| `fix/*` | Bug fixes |
| `docs/*` | Documentation updates |

**Commit messages:** Imperative mood, focus on why.

```
fix: treat empty daily sessions as not in progress

Home badge showed In Progress when user opened game without guessing.
```

---

## Testing Checklist (Manual)

- [ ] Fresh daily → Play Now badge + Play CTA
- [ ] Partial game → In Progress + Continue CTA
- [ ] Completed daily → Completed badge + disabled CTA
- [ ] Invalid word → shake, no row advance
- [ ] Win/loss → stats update, streak rules
- [ ] Large text mode → all screens scale
- [ ] Archive calendar → correct statuses
- [ ] Settings reset → clears today

---

## Related

- [AI Development Guide](../ai/ai-development-guide.md)
- [Dependencies](../dependencies/dependencies.md)

---

# 8. Dependencies

Libraries used by Word Nerd. Focus on **game-critical** dependencies; the project scaffold includes additional packages from a broader template.

---

## Core Game Stack

| Package | Version | Purpose | Used In | Why Chosen | Alternatives |
|---------|---------|---------|---------|------------|--------------|
| **expo** | ~53.0.11 | React Native toolchain, builds, APIs | Entire app | Managed workflow, fast iteration | Bare RN, Flutter |
| **react** | 19.0.0 | UI library | All components | Ecosystem standard | — |
| **react-native** | 0.79.6 | Mobile runtime | All components | Expo peer | — |
| **expo-router** | ~5.1.0 | File-based navigation | `app/` | Integrated with Expo, deep links | React Navigation alone |
| **zustand** | ^5.0.11 | Global state | `stores/` | Minimal boilerplate, granular selectors | Redux, Jotai, Context |
| **@react-native-async-storage/async-storage** | 2.1.2 | Local persistence | `persistenceService` | Standard RN storage | MMKV, SQLite |
| **react-native-reanimated** | ~3.17.4 | UI thread animations | Tiles, overlays | 60fps animations | Animated API |
| **react-native-gesture-handler** | ~2.24.0 | Touch handling | Expo requirement | RN best practice | — |
| **react-native-safe-area-context** | 5.4.0 | Safe area insets | Headers, CTAs | Notch/Dynamic Island | Manual padding |
| **expo-haptics** | ~14.1.4 | Tactile feedback | `gameStore.triggerHaptic` | Native feel | — |
| **phosphor-react-native** | ^3.0.0 | Icons | All screens | Consistent icon set, fill weights | Lucide, SF Symbols |
| **date-fns** | ^4.1.0 | Date math | Calendar, countdown | Tree-shakeable | moment, dayjs |
| **typescript** | ~5.8.3 | Type safety | Entire codebase | Required for scale | — |
| **nativewind** | 4.1.23 | Tailwind for RN | Project config | Available; game uses StyleSheet | — |

---

## Navigation (via Expo)

| Package | Purpose |
|---------|---------|
| `@react-navigation/native` | Navigation core |
| `@react-navigation/native-stack` | Stack navigator |
| `@react-navigation/bottom-tabs` | Tab layout (hidden bar) |

---

## Present but Unused by Game Code

| Package | Notes |
|---------|-------|
| `expo-audio` | In package.json; audio playback removed from game |
| `@tanstack/react-query` | Scaffold; game uses Zustand + AsyncStorage |
| `@gorhom/bottom-sheet` | Scaffold |
| `lottie-react-native` | Scaffold |
| `react-native-track-player` | Scaffold |

Do not add new gameplay dependencies without updating `.cursor/rules/Tech-Rules.mdc` and this document.

---

## Dev Dependencies

| Package | Purpose |
|---------|---------|
| `eslint` + `eslint-config-expo` | Linting |
| `babel-plugin-module-resolver` | Path aliases (`@/`) |
| `patch-package` | Dependency patches |
| `@welldone-software/why-did-you-render` | Render debugging (optional) |

---

## Dependency Rules (from Tech Rules)

**Must use (game stack):**

```
expo ~53, react 19, react-native 0.79.6, expo-router ~5.1,
nativewind 4.1.23, zustand ^5, reanimated ~3.17, gesture-handler ~2.24,
safe-area-context 5.4, expo-haptics ~14.1, async-storage 2.1.2,
date-fns ^4, phosphor-react-native ^3, typescript ~5.8
```

**No additional dependencies** without explicit approval.

---

## Related

- [Architecture](../architecture/architecture.md)
- [Development Guide](../development/development-guide.md)

---

# 9. Feature Documentation

Deep dives for each major Word Nerd feature. Each document covers overview, architecture, UI, logic, data flow, files, known issues, and roadmap.

| Feature | Document |
|---------|----------|
| Daily Challenge | [daily-challenge.md](./daily-challenge.md) |
| Practice Mode | [practice-mode.md](./practice-mode.md) |
| Archive Mode | [archive-mode.md](./archive-mode.md) |
| Home Dashboard | [home-dashboard.md](./home-dashboard.md) |
| Board & Tiles | [board-and-tiles.md](./board-and-tiles.md) |
| Keyboard | [keyboard.md](./keyboard.md) |
| Statistics | [statistics.md](./statistics.md) |
| Settings | [settings.md](./settings.md) |

Cross-cutting systems: [Gameplay Systems](../gameplay/gameplay-systems.md)

---

# Feature: Daily Challenge

## Overview

The signature mode — one puzzle per day, shared answer for all players (locally deterministic), streak-eligible.

## Architecture

```
HomeScreen → puzzleProvider + persistenceService
GameScreen → gameStore → puzzleProvider, statisticsService
```

Completion tracked separately from session state.

## UI

- Home: `TodaysPuzzleCard` badge + `DailyPuzzleCTA`
- Game: Header title "Daily Challenge"
- Post-complete: `NextPuzzleCountdown` on home

## Logic

1. Answer = `answerList[hash(dateKey) % length]`
2. Session saved per date
3. `hasSessionProgress()` determines badge (not raw session status)
4. Win/loss → `markDailyCompleted(dateKey)`

## Data Flow

```mermaid
sequenceDiagram
    participant H as HomeScreen
    participant P as puzzleProvider
    participant S as persistenceService
    participant G as gameStore

    H->>P: isDailyCompleted(today)
    H->>S: loadGameSession(daily:today)
    H->>H: derive badge + CTA state
    G->>S: persist on each action
    G->>P: markDailyCompleted on game over
```

## Related Files

| File | Role |
|------|------|
| `services/puzzleService.ts` | Word + completion |
| `utils/sessionUtils.ts` | Progress detection |
| `screens/HomeScreen.tsx` | Status refresh |
| `components/home/TodaysPuzzleCard.tsx` | Badge UI |
| `components/home/DailyPuzzleCTA.tsx` | Sticky CTA |
| `stores/gameStore.ts` | Gameplay |

## Known Issues

- Opening game creates empty `playing` session (handled by `hasSessionProgress`)
- Debug `console.log` in TodaysPuzzleCard (temporary)

## Future Roadmap

- Remote daily word API
- Timezone-aware midnight
- Share daily result

---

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

---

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

---

# Feature: Home Dashboard

## Overview

Premium game-style home hub combining daily status, scores, countdown, and sticky CTA.

## Architecture

```
HomeScreen
├── HomeHeader
├── ScrollView
│   ├── TodaysPuzzleCard
│   ├── ScoresCard (Progress + Wins panels)
│   └── NextPuzzleCountdown (conditional)
└── DailyPuzzleCTA (fixed bottom)
```

## UI

### TodaysPuzzleCard
- Puzzle icon + "Today's Puzzle" title
- Status badge (Play Now / In Progress / Completed Today)
- Description text

### ScoresCard
- **Progress panel (~65%):** Streak + Best with vertical divider
- **Wins panel (~35%):** Prominent wins display (`won / played`)

### DailyPuzzleCTA
- Sticky bottom, safe area padded
- Full width with horizontal margins

## Logic

- `refreshDailyStatus` on mount + focus
- Scroll bottom padding = CTA height + insets
- Statistics from `statisticsStore`

## Data Flow

HomeScreen reads session + completion flag → passes props to child components. CTA and badge share same `dailyCompleted` / `dailyInProgress` state.

## Related Files

| File | Role |
|------|------|
| `screens/HomeScreen.tsx` | Layout + state |
| `components/home/*` | All home UI |
| `utils/sessionUtils.ts` | Progress detection |

## Known Issues

- Practice/Archive not linked from home

## Future Roadmap

- Action cards for other modes
- Daily streak animation
- Social share strip

---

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

---

# Feature: Keyboard

## Overview

On-screen QWERTY keyboard with per-key color state reflecting best-known letter status.

## Architecture

```
GameKeyboard → KeyboardKey (×28+) → selectKeyState(letter)
useGameActions → pressLetter | deleteLetter | submitGuess
```

## UI

- Three rows from `constants/keyboard.ts`
- Special keys: ENTER (wider), DELETE
- States: unused (dark) → incorrect → misplaced → correct

## Logic

1. Key press → `useGameActions.onKeyPress`
2. Store updates letter or submits
3. After reveal: `updateKeyboardFromEvaluation()` merges states (correct > misplaced > incorrect)

## Related Files

| File | Role |
|------|------|
| `components/keyboard/GameKeyboard.tsx` | Layout |
| `components/keyboard/KeyboardKey.tsx` | Single key |
| `hooks/useGameActions.ts` | Input routing |
| `utils/keyboardState.ts` | State merge logic |
| `constants/keyboard.ts` | Row layout |

## Known Issues

- Disabled during `isSubmitting` — may feel unresponsive during long reveal

## Future Roadmap

- Key press scale animation
- Haptic per key (already in store)

---

# Feature: Statistics

## Overview

Persistent player metrics with streak hero, distribution chart, and play history.

## Architecture

```
gameStore (game over) → statisticsService → statisticsStore → AsyncStorage
StatisticsScreen → read-only display components
```

## UI

- `StreakHeroCard` — current + best streak
- `StatMetricCard` grid — played, won, win %, avg attempts, fastest time
- `AchievementCard` — guess distribution bars
- `PlayHistoryTimeline` — last 7 games
- `StatisticsEmptyState` — zero games

## Logic

| Event | Streak | Games | Distribution |
|-------|--------|-------|----------------|
| Daily/archive win | +1 | +1 played/won | +1 at attempt count |
| Daily/archive loss | reset | +1 played | — |
| Practice win/loss | unchanged | +1 played (+won if win) | — |

## Related Files

| File | Role |
|------|------|
| `services/statisticsService.ts` | Recording logic |
| `stores/statisticsStore.ts` | State + hydrate |
| `utils/statisticsUtils.ts` | Normalization |
| `components/statistics/*` | UI |

## Known Issues

- Play history capped at 7 (by design)

## Future Roadmap

- Export/share stats
- Weekly summaries
- Leaderboard integration

---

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

---

# 10. Changelog

Chronological record of significant Word Nerd changes. Update this file when shipping features or refactors.

---

## 2025-06-22 — Documentation System

**Feature added:** Complete `/docs` documentation structure

**Files modified:** `docs/**` (new), `Readme.md` (link to docs)

**Reason:** Establish single source of truth for developers and AI assistants.

**Breaking changes:** None

**Notes:** Living documentation — keep in sync with code changes.

---

## 2025-06-22 — Scores Dashboard Refactor

**Feature added:** Two-panel Progress + Wins layout

**Files modified:**
- `components/home/ScoresCard.tsx`
- `components/home/AchievementStat.tsx`

**Reason:** Premium game dashboard emphasizing progression vs achievement.

**Breaking changes:** None (UI only)

---

## 2025-06-22 — Daily Badge State Fix

**Feature added:** Correct Play Now / In Progress / Completed badge logic

**Files modified:**
- `utils/sessionUtils.ts` (new)
- `screens/HomeScreen.tsx`
- `components/home/TodaysPuzzleCard.tsx`

**Reason:** Empty `playing` sessions incorrectly showed In Progress.

**Breaking changes:** None

**Notes:** `hasSessionProgress()` requires guesses, row advance, or typed letters.

---

## 2025-06-22 — Home Screen Split Cards

**Feature added:** Separate TodaysPuzzleCard and ScoresCard

**Files modified:**
- `components/home/TodaysPuzzleCard.tsx`
- `components/home/ScoresCard.tsx` (new)
- `components/home/AchievementStat.tsx` (new)
- `screens/HomeScreen.tsx`

**Reason:** Clearer information hierarchy on home.

---

## 2025-06-22 — Sticky Bottom CTA

**Feature added:** `DailyPuzzleCTA` pinned above safe area

**Files modified:**
- `components/home/DailyPuzzleCTA.tsx` (new)
- `screens/HomeScreen.tsx`
- `components/home/TodaysPuzzleCard.tsx`

**Reason:** Modern mobile game pattern — primary action always accessible.

---

## 2025-06-22 — Audio & Settings Cleanup

**Feature removed:** In-game sound playback; Sound/Music/Haptics settings

**Files modified:**
- `services/audioService.ts` (deleted)
- `stores/gameStore.ts`
- `screens/SettingsScreen.tsx`
- `types/index.ts`

**Reason:** Simplify UX; haptics remain in gameplay only.

---

## 2025-06-22 — In-Game Timer Removed

**Feature removed:** Live timer in game header

**Files modified:**
- `Header.tsx`
- `hooks/useGameTimer.ts` (deleted)
- `screens/GameScreen.tsx`

**Reason:** Reduce distraction during play; solve time still recorded at game end.

---

## Earlier — Core Game (v1.0.0 baseline)

**Features:**
- Daily, practice, archive modes
- Wordle evaluation + keyboard
- Statistics + streaks
- Archive calendar (30 days)
- Dark theme UI
- AsyncStorage persistence
- Zustand per-tile/per-key performance architecture
- Large text accessibility mode
- Victory/defeat overlays with confetti

**Files:** Initial `src/components/daily-word/` implementation

**Reason:** MVP Word Nerd release

---

## How to Add Entries

```markdown
## YYYY-MM-DD — Short Title

**Feature added / removed / fixed:** Description

**Files modified:** list

**Reason:** Why

**Breaking changes:** None | describe

**Notes:** Optional
```

---

# 11. Roadmap

Living roadmap for Word Nerd. Priorities shift based on product goals — update as decisions are made.

---

## Current Priorities

| Priority | Item | Status |
|----------|------|--------|
| P0 | Fix daily badge state for fresh puzzles | ✅ Done |
| P0 | Sticky home CTA | ✅ Done |
| P1 | Home links to Practice + Archive | 🔲 Not started |
| P1 | Remove debug console.log from TodaysPuzzleCard | 🔲 Not started |
| P2 | Documentation maintenance | 🔄 Ongoing |

---

## Planned Features

### Near Term

- [ ] Render `ActionCard` on Home for Practice and Archive
- [ ] Share daily result (text/image)
- [ ] Notifications for daily reminder (Settings placeholder exists)
- [ ] Storage schema versioning (`_version` field)

### Medium Term

- [ ] Remote daily puzzle API (`IDailyPuzzleService`)
- [ ] Extended archive beyond 30 days
- [ ] Account sync (settings + stats cloud backup)
- [ ] Hard mode

### Long Term

- [ ] Leaderboards (`ILeaderboardService`)
- [ ] Friends / party modes (`IFriendService`, `IPartyService`)
- [ ] Themed word packs / categories
- [ ] Achievements system beyond stats

---

## Technical Debt

| Item | Impact | Effort |
|------|--------|--------|
| Unused scaffold dependencies (react-query, track-player, etc.) | Bundle size | Medium |
| `expo-audio` in package.json but unused | Confusion | Low |
| Archive status uses session existence, not `hasSessionProgress` | Inconsistent with home | Low |
| No automated tests | Regression risk | High |
| Legacy audio WAV assets in repo | Repo size | Low |
| Expo template remnants (`modal.tsx`, `two.tsx`) | Clutter | Low |
| Debug logs in TodaysPuzzleCard | Console noise | Low |
| Primary color mismatch (`#3F2CEC` vs `#3F1CEC`) | Design consistency | Low |

---

## UI Improvements

- [ ] Practice/Archive entry on home
- [ ] Victory share card redesign
- [ ] Keyboard key press animation
- [ ] Streak milestone celebrations
- [ ] Skeleton loading states on home
- [ ] Reduced motion accessibility option

---

## Performance Improvements

- [ ] Profile board reveal on low-end Android
- [ ] Lazy load statistics history
- [ ] Memoize calendar month renders
- [ ] Consider MMKV for faster storage reads

---

## Future Game Modes

| Mode | Description |
|------|-------------|
| **Timed Daily** | Optional countdown solve |
| **Hard Mode** | No invalid word hints; stricter rules |
| **Themed Weeks** | Category-based answer lists |
| **Duel** | Async head-to-head (requires backend) |
| **Mini** | 4-letter variant |

---

## Related

- [Gameplay Systems](../gameplay/gameplay-systems.md)
- [Changelog](../changelog/changelog.md)
- [IFutureServices.ts](../../src/components/daily-word/services/interfaces/IFutureServices.ts)

---

# 12. Code Index

Searchable reference for all Word Nerd source files. Paths relative to `src/components/daily-word/`.

---

## Screens

| File | Purpose | Used By |
|------|---------|---------|
| `screens/HomeScreen.tsx` | Daily hub, scores, sticky CTA | `app/(tabs)/index.tsx` |
| `screens/GameScreen.tsx` | Board + keyboard + overlays | `app/daily-word/play.tsx` |
| `screens/StatisticsScreen.tsx` | Stats dashboard | `app/daily-word/statistics.tsx` |
| `screens/SettingsScreen.tsx` | Preferences + dev reset | `app/daily-word/settings.tsx` |
| `screens/ArchiveScreen.tsx` | Calendar browser | `app/daily-word/archive.tsx` |

---

## Components — Home

| File | Purpose | Used By |
|------|---------|---------|
| `components/home/HomeHeader.tsx` | Title, stats/settings nav | HomeScreen |
| `components/home/TodaysPuzzleCard.tsx` | Daily status card | HomeScreen |
| `components/home/ScoresCard.tsx` | Progress + Wins panels | HomeScreen |
| `components/home/AchievementStat.tsx` | Stat metric (tile/embedded) | ScoresCard |
| `components/home/DailyPuzzleCTA.tsx` | Sticky bottom button | HomeScreen |
| `components/home/NextPuzzleCountdown.tsx` | Midnight countdown | HomeScreen |
| `components/home/ActionCard.tsx` | Mode entry card | **Unused** |

---

## Components — Board

| File | Purpose | Used By |
|------|---------|---------|
| `components/board/GameBoard.tsx` | 6×5 grid | GameScreen |
| `components/board/GameRow.tsx` | Single row | GameBoard |
| `components/board/GameTile.tsx` | Single tile + animation | GameRow |

---

## Components — Keyboard

| File | Purpose | Used By |
|------|---------|---------|
| `components/keyboard/GameKeyboard.tsx` | QWERTY layout | GameScreen |
| `components/keyboard/KeyboardKey.tsx` | Single key | GameKeyboard |

---

## Components — Overlays

| File | Purpose | Used By |
|------|---------|---------|
| `components/overlays/VictoryOverlay.tsx` | Win modal | GameScreen |
| `components/overlays/DefeatOverlay.tsx` | Loss modal | GameScreen |
| `components/overlays/PauseOverlay.tsx` | Pause modal | **Not wired** |
| `components/overlays/overlayStyles.ts` | Shared overlay styles | Overlays |

---

## Components — Archive

| File | Purpose | Used By |
|------|---------|---------|
| `components/archive/ArchiveHeader.tsx` | Header | ArchiveScreen |
| `components/archive/ArchiveCalendar.tsx` | Month grid | ArchiveScreen |
| `components/archive/ArchiveCalendarDay.tsx` | Day cell | ArchiveCalendar |
| `components/archive/ArchivePuzzleDetailsCard.tsx` | Footer details | ArchiveScreen |

---

## Components — Statistics

| File | Purpose | Used By |
|------|---------|---------|
| `components/statistics/StatisticsHeader.tsx` | Header | StatisticsScreen |
| `components/statistics/StreakHeroCard.tsx` | Streak hero | StatisticsScreen |
| `components/statistics/StatMetricCard.tsx` | Metric tile | StatisticsScreen |
| `components/statistics/AchievementCard.tsx` | Distribution chart | StatisticsScreen |
| `components/statistics/PlayHistoryTimeline.tsx` | Recent games | StatisticsScreen |
| `components/statistics/StatisticsEmptyState.tsx` | Zero state | StatisticsScreen |

---

## Components — Settings

| File | Purpose | Used By |
|------|---------|---------|
| `components/settings/SettingsHeader.tsx` | Header | SettingsScreen |
| `components/settings/SettingsGroup.tsx` | Grouped container | SettingsScreen |
| `components/settings/SettingRow.tsx` | Toggle row | SettingsScreen |
| `components/settings/GameToggle.tsx` | Switch | SettingRow |

---

## Components — Common

| File | Purpose | Used By |
|------|---------|---------|
| `components/common/GameButton.tsx` | Primary/secondary button | Settings, overlays |
| `components/common/ScreenHeader.tsx` | Back + title header | Multiple screens |
| `components/common/SurfaceCard.tsx` | Elevated card | Various |
| `components/common/ModeButton.tsx` | Mode selector | Archive |
| `components/common/CountdownDisplay.tsx` | Generic countdown | **Unused** |
| `components/common/ThemeStatusBar.tsx` | Status bar style | Layout |

---

## Components — Animations

| File | Purpose | Used By |
|------|---------|---------|
| `components/animations/ShakeAnimation.tsx` | Row shake | GameRow |
| `components/animations/ConfettiCelebration.tsx` | Win confetti | VictoryOverlay |

---

## Root Component

| File | Purpose | Used By |
|------|---------|---------|
| `Header.tsx` | Game screen header | GameScreen |

---

## Hooks

| File | Purpose | Used By |
|------|---------|---------|
| `hooks/useHydration.ts` | Hydrate settings + stats | All screens |
| `hooks/useGameActions.ts` | Keyboard → store | GameScreen |
| `hooks/useArchiveCalendar.ts` | Archive calendar state | ArchiveScreen |

---

## Stores

| File | Purpose | Key Exports |
|------|---------|-------------|
| `stores/gameStore.ts` | Active game session | `useGameStore`, `selectTile`, `selectKeyState` |
| `stores/settingsStore.ts` | User settings | `useSettingsStore`, `selectSettings`, `selectLargeTextMode` |
| `stores/statisticsStore.ts` | Player statistics | `useStatisticsStore`, `selectStatistics` |

---

## Services

| File | Purpose | Used By |
|------|---------|---------|
| `services/persistenceService.ts` | AsyncStorage I/O | All stores, HomeScreen |
| `services/puzzleService.ts` | Word selection, completion | gameStore, HomeScreen |
| `services/dictionaryService.ts` | Guess validation | gameStore |
| `services/statisticsService.ts` | Record results | gameStore |
| `services/archiveService.ts` | Archive statuses | useArchiveCalendar |

---

## Service Interfaces

| File | Purpose |
|------|---------|
| `services/interfaces/IPuzzleProvider.ts` | Puzzle contract |
| `services/interfaces/IDictionaryService.ts` | Dictionary contract |
| `services/interfaces/IStatisticsService.ts` | Statistics contract |
| `services/interfaces/IFutureServices.ts` | Future backend stubs |

---

## Utils

| File | Purpose | Used By |
|------|---------|---------|
| `utils/evaluateGuess.ts` | Wordle evaluation | gameStore |
| `utils/scoring.ts` | Score calculation | gameStore |
| `utils/board.ts` | Board create/clone | gameStore |
| `utils/keyboardState.ts` | Key state merge | gameStore |
| `utils/dateUtils.ts` | Dates, countdown, formatting | Multiple |
| `utils/archiveUtils.ts` | Calendar math, labels | Archive |
| `utils/sessionUtils.ts` | Progress detection | HomeScreen |
| `utils/statisticsUtils.ts` | Stats normalization | persistenceService |
| `utils/hash.ts` | Deterministic hash | puzzleService |

---

## Constants

| File | Purpose |
|------|---------|
| `constants/colors.ts` | `GAME_COLORS`, `LETTER_STATE_COLORS` |
| `constants/typography.ts` | Typography, spacing, radii, elevation |
| `constants/config.ts` | Word length, guesses, scoring, large text scale |
| `constants/keyboard.ts` | Keyboard row layout |
| `constants/storageKeys.ts` | AsyncStorage key patterns |

---

## Types

| File | Purpose |
|------|---------|
| `types/index.ts` | All shared TypeScript interfaces |

---

## Data

| File | Purpose |
|------|---------|
| `data/answerList.json` | ~607 curated answer words |
| `data/guessDictionary.json` | ~14,855 valid guess words |

---

## Assets

| Path | Purpose |
|------|---------|
| `assets/audio/*.wav` | Legacy sound files (playback removed) |
| `../../assets/images/` | App icon, splash |
| `../../assets/fonts/SpaceMono-Regular.ttf` | Loaded in root layout |

---

## Routes (app/)

| File | Exports |
|------|---------|
| `app/(tabs)/index.tsx` | HomeScreen |
| `app/daily-word/play.tsx` | GameScreen |
| `app/daily-word/statistics.tsx` | StatisticsScreen |
| `app/daily-word/settings.tsx` | SettingsScreen |
| `app/daily-word/archive.tsx` | ArchiveScreen |

---

## Related

- [Architecture](../architecture/architecture.md)
- [AI Development Guide](../ai/ai-development-guide.md)

---

# 13. AI Development Guide

Instructions for AI assistants working on Word Nerd. Read this before making changes.

---

## Project Identity

- **Name:** Word Nerd (Daily Word Challenge)
- **Type:** Mobile Wordle clone (Expo / React Native)
- **Theme:** Dark-only premium UI
- **All game code:** `src/components/daily-word/`

---

## Non-Negotiable Architecture Rules

1. **Folder structure must match** the hierarchy under `src/components/daily-word/` — no omissions, no parallel architectures.
2. **Zustand only** for global state — no Context providers for game data.
3. **Granular selectors** — tiles use `selectTile(row,col)`, keys use `selectKeyState(key)`.
4. **React.memo** on all appropriate components.
5. **useCallback / useMemo** for handlers and derived values passed to memoized children.
6. **No inline objects** in render for memoized children.
7. **No placeholder implementations** — build complete, maintainable code.
8. **No new dependencies** without explicit approval (see Tech Rules).

---

## Performance Requirements

| Area | Rule |
|------|------|
| Board | Single tile change must NOT rerender entire board |
| Keyboard | Only affected keys rerender |
| Timer/countdown | Isolated components; ticks must not rerender screen tree |
| Target | 60 FPS, low memory |

---

## Design Principles

### Colors

- Primary accent: `#3F1CEC` (correct letters, buttons, highlights)
- Background: `#0E0E0E`
- Surfaces: `#202020` / `#282828`
- Muted text: `#878787`
- Use `GAME_COLORS` tokens — avoid hardcoded hex

### Typography

Import from `constants/typography.ts`. Scale with `LARGE_TEXT_SCALE` when large text enabled.

### Spacing

Use `SPACING` tokens (8/16/24/32). Screen padding: `SCREEN_HORIZONTAL_PADDING` (24).

---

## Common Patterns

### Adding a Zustand selector

```typescript
export function selectMyValue(state: MyStore) {
  return state.myValue;
}

// In component:
const value = useMyStore(selectMyValue);
```

### Stable navigation handler

```typescript
const handlePress = useCallback(() => {
  router.push('/daily-word/play?mode=daily');
}, [router]);
```

### Large text scaling

```typescript
const largeText = useSettingsStore(selectLargeTextMode);
const scale = largeText ? LARGE_TEXT_SCALE : 1;
// Apply to fontSize: TYPOGRAPHY.body.fontSize * scale
```

### Persisting game state

Never call AsyncStorage directly from components. Use `gameStore.persist()` or services.

---

## Daily Status Logic (Critical)

**Do NOT** use `session.status === 'playing'` alone for "In Progress".

Use `hasSessionProgress(session)` from `utils/sessionUtils.ts`:

```typescript
completed → Completed Today
hasProgress → In Progress
otherwise → Play Now
```

Empty sessions are created when user opens game without guessing.

---

## Do's

✅ Read existing component before creating new ones  
✅ Reuse `AchievementStat`, `GameButton`, `ScreenHeader`, etc.  
✅ Update relevant `docs/` files when changing architecture  
✅ Use service interfaces for backend-ready abstractions  
✅ Test all three daily badge states after home changes  
✅ Keep sticky CTA padding in sync with `PRIMARY_BUTTON_HEIGHT`  
✅ Export components with `memo`  
✅ Use phosphor-react-native for icons  

---

## Don'ts

❌ Don't rerender full board on tile updates  
❌ Don't use `useGameStore()` without a selector in leaf components  
❌ Don't add Context providers for game state  
❌ Don't create placeholder TODO implementations  
❌ Don't add dependencies outside Tech Rules  
❌ Don't redesign cards when asked to fix logic only  
❌ Don't assume light theme — app is dark-only  
❌ Don't re-add audio without explicit request  
❌ Don't commit unless user asks  

---

## How to Implement New Features

1. **Read** [Architecture](../architecture/architecture.md) and relevant [Feature doc](../features/README.md)
2. **Plan** which layer: screen → component → store → service
3. **Check** if service interface exists or needs extension
4. **Implement** following memo/selector patterns
5. **Document** in `docs/features/` and [Code Index](../index/code-index.md)
6. **Add** [Changelog](../changelog/changelog.md) entry
7. **Verify** with `npx tsc --noEmit`

---

## How to Extend Existing Systems

### New game mode

1. Add to `GameMode` type
2. Extend `puzzleService.getPuzzle()`
3. Add storage key pattern in `storageKeys.ts`
4. Branch in `gameStore.loadOrCreateGame`
5. Add route/query param handling in `GameScreen`
6. Document in `docs/features/`

### New statistic

1. Extend `StatisticsData` type
2. Update `statisticsService.recordResult`
3. Update `normalizeStatisticsData`
4. Add UI in statistics components

### New settings toggle

1. Extend `SettingsData` type
2. Update `DEFAULT_SETTINGS`
3. Add `SettingRow` in `SettingsScreen`
4. Apply via selector where needed

---

## Key Files to Read First

| Priority | File | Why |
|----------|------|-----|
| 1 | `stores/gameStore.ts` | Core game loop |
| 2 | `screens/HomeScreen.tsx` | Daily status derivation |
| 3 | `utils/sessionUtils.ts` | Progress detection |
| 4 | `constants/colors.ts` + `typography.ts` | Design tokens |
| 5 | `services/persistenceService.ts` | Storage patterns |
| 6 | `types/index.ts` | All data shapes |

---

## Documentation Maintenance

When you change code, update:

| Change Type | Update |
|-------------|--------|
| New screen | `docs/screens/`, `docs/index/code-index.md` |
| New feature | `docs/features/{name}.md` |
| Storage schema | `docs/data/storage.md` |
| Architecture shift | `docs/architecture/architecture.md` |
| Shipped work | `docs/changelog/changelog.md` |
| Planned work | `docs/roadmap/roadmap.md` |

---

## Related

- [Development Guide](../development/development-guide.md)
- [Architecture](../architecture/architecture.md)
- [Code Index](../index/code-index.md)
- [.cursor/rules/Tech-Rules.mdc](../../.cursor/rules/Tech-Rules.mdc)
