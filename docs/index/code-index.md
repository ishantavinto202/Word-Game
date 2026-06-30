# Code Index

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
