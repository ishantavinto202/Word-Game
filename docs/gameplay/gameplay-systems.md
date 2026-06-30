# Gameplay Systems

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
