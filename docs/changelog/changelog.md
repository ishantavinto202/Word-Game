# Changelog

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
