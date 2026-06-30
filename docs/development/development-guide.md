# Development Guide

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
