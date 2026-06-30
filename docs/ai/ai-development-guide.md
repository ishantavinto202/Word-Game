# AI Development Guide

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
