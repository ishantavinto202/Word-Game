# Daily Word Challenge (Word Nerd)

A production-ready Wordle-style mobile word puzzle built with Expo, React Native, Expo Router, NativeWind, and Zustand.

## Documentation

Full project documentation: **[docs/README.md](./docs/README.md)** — modular sections for maintenance.

**Single-file edition:** **[docs/WORD-NERD-COMPLETE.md](./docs/WORD-NERD-COMPLETE.md)** — everything combined in one document.

## Requirements

- Node.js (LTS)
- npm
- Xcode (iOS) / Android Studio (Android)
- Expo Go (optional quick testing)

---

## Quick Start

```bash
npm install
npm start
```

Press `i` for iOS simulator or scan the QR code with Expo Go.

For a native build:

```bash
npx expo prebuild --clean --platform ios
npx expo run:ios
```

---

## Game Overview

Players guess a hidden 5-letter word in up to 6 attempts. Tile feedback follows true Wordle duplicate-letter rules. Invalid guesses do not consume attempts.

### Game Modes

| Mode | Description |
|------|-------------|
| **Daily** | One puzzle per day, same word for everyone on a given date. Progress persists. Completed puzzles cannot be replayed until the next day. |
| **Practice** | Random puzzles, unlimited sessions, restart anytime. Does not affect streaks. |
| **Archive** | Replay past daily puzzles (last 30 days). Progress stored separately per date. |

### Scoring

- Base: 100 points
- Attempt bonus: 1→+100, 2→+80, 3→+60, 4→+40, 5→+20, 6→+10
- Minimum score: 0

### Statistics (local)

Games Played, Games Won, Win %, Current Streak, Best Streak, Average Attempts, Fastest Solve.

Practice mode does not affect streaks.

---

## Project Structure

```
src/components/daily-word/
├── Header.tsx               # Safe-area header with back, title, timer
├── components/
│   ├── animations/        # Shake, confetti
│   ├── board/             # GameBoard, GameRow, GameTile
│   ├── common/            # ModeButton, StatCard, CountdownDisplay
│   ├── archive/             # ArchiveHeader, ArchiveCalendar, ArchiveCalendarDay, ArchivePuzzleDetailsCard
│   ├── home/              # HomeHeader, TodaysPuzzleCard, ScoresCard, AchievementStat, DailyPuzzleCTA, TestingCard, ActionCard, NextPuzzleCountdown
│   ├── keyboard/          # GameKeyboard, KeyboardKey
│   ├── statistics/        # StreakHeroCard, GuessDistributionChart, PlayHistoryTimeline
│   └── overlays/          # Pause, Victory, Defeat
├── constants/             # Colors, config, keyboard layout, storage keys, typography
├── data/                  # guessDictionary.json, answerList.json
├── hooks/                 # useGameActions, useHydration
├── screens/               # Home, Game, Statistics, Settings, Archive
├── services/
│   ├── interfaces/        # IPuzzleProvider, IDictionaryService, future service stubs
│   ├── dictionaryService.ts
│   ├── puzzleService.ts
│   ├── persistenceService.ts
│   ├── statisticsService.ts
├── stores/                # gameStore, settingsStore, statisticsStore
├── types/
└── utils/                 # evaluateGuess, scoring, dateUtils, keyboardState, board
```

### Routes

| Route | Screen |
|-------|--------|
| `/` | Home — mode selection |
| `/daily-word/play?mode=daily` | Daily game |
| `/daily-word/play?mode=practice` | Practice game |
| `/daily-word/play?mode=archive&date=YYYY-MM-DD` | Archive game |
| `/daily-word/statistics` | Statistics |
| `/daily-word/settings` | Settings |
| `/daily-word/archive` | Archive calendar browser |

---

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Primary | `#3F1CEC` | Correct tiles, buttons, highlights |
| Secondary Dark | `#282828` | Panels, keyboard base, headers |
| Secondary Light | `#878787` | Disabled keys, secondary text |
| Correct | `#3F1CEC` | Correct letters, primary actions |
| Misplaced | `#E9B949` | Misplaced letters |
| Incorrect | `#B8B8B8` | Incorrect letters |
| Background | `#FFFFFF` | Screen background |

---

## Settings

Premium grouped settings panel in `components/settings/`:

| Component | Responsibility |
|-----------|----------------|
| `SettingsHeader` | Light header with safe-area spacing, circular back button, centered title |
| `SettingsGroup` | Single elevated container with Accessibility and System sections |
| `SettingRow` | Icon + label row with custom toggle, separators, and optional helper text |
| `GameToggle` | Spring-animated brand-purple toggle with subtle glow |

- Large Text Mode (Accessibility section; scales board, keyboard, overlays, statistics, results)
- Notifications row (System section; visually disabled with “Coming soon” until backend is ready)
- Unlimited Daily Plays (testing toggle on Home screen; persisted here)
- Compact version footer anchors the bottom of the screen
All settings persist via AsyncStorage.

---

## Performance

- `React.memo` on board tiles and keyboard keys
- Zustand selectors per tile/key — no full-board re-renders
- Solve time is computed at game end for statistics and the victory overlay
- `useCallback` / `useMemo` on handlers and derived values
- Header uses `useSafeAreaInsets()` for Dynamic Island, notch, and Android status bar spacing

---

## Home Screen

The home screen uses a modular layout in `components/home/` with a shared typography and spacing system in `constants/typography.ts`.

| Component | Responsibility |
|-----------|----------------|
| `HomeHeader` | Game-branded title, subtitle, Stats/Settings icon buttons |
| `TodaysPuzzleCard` | Daily puzzle card with status badge and description |
| `ScoresCard` | Two-panel dashboard: Progress (Streak + Best) and Wins |
| `TestingCard` | Developer testing toggle for Unlimited Daily Plays |
| `AchievementStat` | Shared stat metric with tile and embedded variants |
| `DailyPuzzleCTA` | Sticky bottom primary action (Play / Continue / Play Again / Completed Today) |
| `ActionCard` | Large game mode cards for Practice and Archive |

---

## Archive Screen

Calendar-based puzzle browser in a unified panel matching Settings and Statistics styling.

| Component | Responsibility |
|-----------|----------------|
| `ArchiveHeader` | Shared `ScreenHeader` with back navigation |
| `ArchiveCalendar` | Month navigation and Monday-first calendar grid |
| `ArchiveCalendarDay` | Circular day cells with status indicators |
| `ArchivePuzzleDetailsCard` | Embedded details footer with icon, status copy, and action |

Archive logic, navigation, persistence, and replay behavior are unchanged — only the UI/UX was redesigned.

Typography scale:

| Token | Size | Usage |
|-------|------|-------|
| Page Title | 36 | "Daily Word" |
| Section Title | 18 | Card headings, status |
| Body | 16 | Subtitle, metrics, buttons |
| Caption | 13 | Labels, eyebrows |

Card styling: 24px radius, 24px padding, subtle shadow, 8/16/24 spacing system. Primary color (`#3F1CEC`) reserved for active icons, timer, and primary actions.

Performance:

- `NextPuzzleCountdown` is memoized and self-contained — timer ticks do not rerender header, hero card, or sticky CTA
- `DailyPuzzleCTA` is pinned above the safe area; scroll content includes bottom padding so it never overlaps the button
- All home subcomponents use `React.memo` with stable callback props from `HomeScreen`
- Tab navigator header hidden to eliminate duplicate "Daily Word" title

---

## Header & Safe Area

The game header lives in `src/components/daily-word/Header.tsx` and is kept outside `GameScreen` layout logic.

| Element | Behavior |
|---------|----------|
| **Back button** | Left-aligned, vertically centered with title |
| **Title** | Centered in a three-column row (equal-width side slots keep title centered) |
| **Timer** | Right-aligned in the header row, baseline-aligned with title |
| **Pause button** | Removed — no pause UI entry point |

Safe area handling:

- `useSafeAreaInsets()` applies `insets.top + 16px` so content sits below the status bar / Dynamic Island
- Supports iPhone 14/15/16 Pro, standard notch devices, and Android status bars
- Header row height: 56px with 20px horizontal padding
- No absolute positioning — flexbox three-column layout only

Performance:

- `Header` is memoized and only receives stable `title` / `onBack` props
- Board and keyboard do not rerender the header shell

---

## Word Data

- **Guess dictionary**: 14,855 valid 5-letter words
- **Answer list**: 607 curated common words (no proper nouns, balanced selection)
- **Categories**: mapped per answer word

Word selection is abstracted via `IPuzzleProvider` / `IDictionaryService` for future backend replacement.

---

## Future Integration

Interfaces prepared (no backend required today):

- `IDailyPuzzleService` — remote daily puzzle delivery
- `ILeaderboardService` — global rankings
- `IFriendService` — friend system
- `IPartyService` — party mode

---

## Tech Stack

- Expo SDK 53
- React Native 0.79
- React 19
- Expo Router 5
- NativeWind 4
- Zustand 5
- Reanimated 3
- expo-haptics
- phosphor-react-native
- date-fns
- TypeScript 5.8

---

## Common Commands

```bash
npm start              # Start dev server (clears cache)
npx expo run:ios       # Native iOS build
npx expo run:android   # Native Android build
npx expo prebuild      # Regenerate native folders
```

### Troubleshooting

```bash
npx expo start -c      # Clear Metro cache
rm -rf node_modules package-lock.json && npm install
```

---

## Changelog

### 2026-07-10 — Unlimited Daily Plays testing toggle

- Added a compact **Testing** card on the Home screen (below Progress/Wins, above the bottom CTA) with an **Unlimited Daily Plays** toggle.
- Setting persists via `settingsStore`; when enabled, today's Daily Challenge can be replayed with a **Play Again** CTA that draws the next word from a shuffled pool (no repeats until every answer word has been used, then the pool reshuffles).
- Countdown is hidden while unlimited plays is on; streaks, wins, statistics, archive, and other settings are untouched.

### 2026-06-19 — Home screen game dashboard redesign

- Rebuilt Today's Puzzle as a hero card with status badges, achievement stat cards, and premium countdown.
- Redesigned Practice and Archive as large interactive game mode cards.
- Enhanced header branding and visual hierarchy for a mobile game feel.

### 2026-06-19 — Archive calendar polish

- Unified calendar and details into a single cohesive panel instead of stacked cards.
- Replaced floating day numbers with circular date buttons and Settings-style month navigation.
- Removed the summary row; enriched the details footer with status icons and descriptive copy.

### 2026-06-19 — Archive calendar redesign

- Replaced the vertical puzzle button list with a month calendar, compact summary row, and puzzle details card.
- Added status indicators for won, lost, in progress, today, and selected dates.
- Play / Resume / Replay actions now appear after selecting a date; navigation and persistence unchanged.

### 2026-06-19 — Remove hint system

- Removed the hint UI, store actions, scoring penalties, and `wordCategories.json` data.
- Gameplay screen now flows directly from the board to the keyboard.

### 2026-06-19 — Daily Word UI consistency pass

- Introduced shared design tokens in `constants/typography.ts` (`CONTAINER_RADIUS`, `BUTTON_RADIUS`, `SCREEN_HORIZONTAL_PADDING`, `SECTION_LABEL`, etc.).
- Added reusable primitives: `ScreenHeader`, `GameButton`, `SurfaceCard`, and shared `overlayStyles`.
- **Gameplay (priority):** aligned header with 44px back/timer pills, 24px horizontal rhythm, surface-styled hint panel, 12px key/tile radii, and 20px keyboard shell radius.
- **Overlays:** unified Victory, Defeat, and Pause modals with consistent card styling, result panels, and primary/secondary `GameButton` actions.
- **Archive:** replaced dark legacy header/list with premium `ScreenHeader`, grouped `SurfaceCard` rows, and footer density matching Settings.
- **Statistics & Home:** removed drop shadows, aligned cards to surface + border treatment, and matched header/spacing to the Settings benchmark.
- Settings screen left unchanged.

### 2026-06-18 — Project renamed to Word Game

- Renamed project folder from `mark0` to `Word Game`.
- Updated Expo app display name, slug (`word-game`), and URL scheme (`wordgame`).

### 2026-06-18 — Statistics screen premium redesign

- Rebuilt Statistics into an achievement-focused progression screen with streak hero, overview metrics, and animated sections.
- Added guess distribution chart with animated horizontal bars (1–6 guesses).
- Added recent play history timeline (last 7 games) with win/loss, attempts, and date.
- Extended persisted statistics with `guessDistribution` and `playHistory` fields.
- Added lightweight Reanimated entrance animations for cards, bars, and timeline items.
- Added meaningful empty states for no games played and no wins.

### 2026-06-18 — Answer overlay Home button fix

Improved Answer Overlay UI:

- Home button now spans available overlay width
- Button height standardized to 44px
- Home action centered and styled as primary CTA
- Responsive layout across all supported device sizes
- Fixed Victory Overlay HOME button rendering issue by resolving the actual root cause discovered during code inspection: the overlay card was vertically centered without scroll support, clipping the second action button on constrained viewports; button dimensions moved to inner `View` containers for reliable layout.

### 2026-06-18 — Letter state color system update

Updated Daily Word color system:

- Correct letters remain Blue (`#3F1CEC`)
- Misplaced letters changed to Yellow (`#E9B949`)
- Incorrect letters changed to Light Grey (`#B8B8B8`)
- Applied consistently across board tiles, keyboard, archive replay, statistics, and result screens

Centralized in `LETTER_STATE_COLORS` within `constants/colors.ts`.

### 2026-06-19 — Archive screen UI unification

- Rebuilt Archive with `ArchiveHeader`, `ArchiveSummaryCard`, and `ArchivePuzzleList` to match Home and Statistics patterns.
- White elevated cards with visible border, primary icons, section titles, and consistent spacing.

### 2026-06-19 — Premium home screen redesign

- Redesigned home as a hero-first layout: Today's Puzzle card with title, contextual description, compact stat chips, and a filled primary CTA.
- Replaced bordered containers with elevated white cards (20px radius, soft shadows, 24px hero padding).
- Practice and Archive are equal-width feature cards with neutral icons/titles and full-card tap targets.
- Primary color reserved for CTAs and active countdown; header icons and card content use neutral tones.
- Spacing aligned to 8pt grid with 24px section gaps.

### 2026-06-19 — Home screen button hierarchy

- Refactored Today's Puzzle card: Daily Puzzle is now a single full-width button with icon and label horizontally centered (44pt minimum touch target).
- Practice and Archive are equal-width card buttons with icon, title, and subtitle as one tappable unit; icons and titles use primary color consistently.
- Unified padding, icon sizing, text alignment, and accessibility labels across all home actions.

### 2026-06-18 — Home screen premium UI refactor

- Rebuilt the home screen with modular components: `HomeHeader`, `TodaysPuzzleCard`, `ActionCard`, `NextPuzzleCountdown`.
- Removed duplicate navigation title — tab header hidden, single 36px page title remains.
- Tightened vertical spacing with safe-area-aware header and 16px content gaps.
- Redesigned Today's Puzzle card: ~25% shorter, single status message, cleaner streak/wins row.
- Moved countdown into a dedicated section with primary-color timer emphasis.
- Converted Practice and Archive into equal-width side-by-side action cards.
- Added shared typography/spacing constants (`constants/typography.ts`) for 36/18/16/13 scale.
- Isolated countdown rerenders so timer ticks do not update the screen tree.

### 2026-06-18 — Header safe-area refactor

- Added `src/components/daily-word/Header.tsx` with safe-area-aware layout using `useSafeAreaInsets()`.
- Removed the pause button and moved the solve timer into the header row beside the title.
- Header sits below the status bar / Dynamic Island with 16px breathing room and a 56px row height.
- Three-column flex layout keeps the title perfectly centered without absolute positioning.
- Isolated `HeaderTimer` so timer ticks do not rerender the header shell, board, or keyboard.
- Removed `GameHeader.tsx`; game screen now composes the shared `Header` component only.

### 2026-06-18 — Keyboard stability bug fix

- Refactored the custom keyboard to render permanently from the static `KEYBOARD_ROWS` layout.
- Fixed the actual positioning root cause: key `Pressable` boxes were measuring at intrinsic text size because the state-callback style was not applying the assigned width/height in the runtime render tree.
- Applied keyboard key dimensions through a normal style array so keys render at fixed coordinates inside the keyboard container.
- Added a temporary keyboard debug mode that reports row counts, visible key count, missing keys, and per-key local/screen coordinates when enabled.
- Hardened keyboard state normalization and upgrade-only merging so key feedback only changes colors and never affects structure.
- Verified repeated `APPLE`, `ALERT`, `LILAC`, `QUEUE`, `SPOON`, and `BANJO` submissions keep the static 10 / 9 / 9 row shape.

### 2026-06-18 — Premium puzzle-first UI redesign

- Reworked the Daily Word landing screen into a compact game hub with prominent daily status, streak, countdown, and primary CTA.
- Increased gameplay focus with a lighter header, larger responsive tiles, compact hints, and a dark bottom-anchored keyboard.
- Updated victory and defeat overlays to emphasize the solved/revealed word, score, attempts/streak, and clear primary/secondary actions.
- Aligned keyboard and action styling more closely with the required color palette.

### 2026-06-17 — Daily Word Challenge (initial release)

- Complete Wordle-style gameplay with duplicate-letter evaluation
- Daily, Practice, and Archive modes with AsyncStorage persistence
- Hint system (category, first letter, vowel)
- Scoring, statistics, streak tracking
- Custom keyboard with state feedback
- Pause / Victory / Defeat overlays
- Settings (large text)
- Tile flip, shake, confetti animations
- Future service abstraction interfaces
# Word-Game
