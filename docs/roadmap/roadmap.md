# Roadmap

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
