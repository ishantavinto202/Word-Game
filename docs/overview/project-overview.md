# Project Overview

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
