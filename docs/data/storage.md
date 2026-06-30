# Data & Storage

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
