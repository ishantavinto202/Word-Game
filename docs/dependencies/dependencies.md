# Dependencies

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
