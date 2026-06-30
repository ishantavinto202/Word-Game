# Design System

Word Nerd uses a **dark-only**, token-based design system defined in TypeScript constants (not Tailwind classes in game UI).

---

## Color Palette

### Letter States

| Token | Hex | Usage |
|-------|-----|-------|
| Correct | `#3F1CEC` | Correct letter tile, primary accent |
| Misplaced | `#FFCC00` | Wrong position tile, in-progress badge |
| Incorrect | `#5A5A5A` | Absent letter tile |
| Text | `#FFFFFF` | Tile letters |
| Hint text | `#0E0E0E` | Text on yellow surfaces |

### UI Surfaces

| Token | Hex | Usage |
|-------|-----|-------|
| Background | `#0E0E0E` | Screen background |
| Bottom sheet / card | `#202020` | Elevated cards |
| Surface | `#202020` | Panels, inputs |
| Surface strong | `#282828` | Disabled buttons, key idle |
| Input | `#282828` | Icon badges |
| Border | `#5A5A5A` | Card borders, dividers |
| Primary | `#3F2CEC` | Buttons, links (UI primary) |
| Primary foreground | `#FFFFFF` | Headings on dark |
| Muted foreground | `#878787` | Secondary text, labels |
| Green | `#00DA52` | Completed badge |
| Yellow | `#FFCC00` | In-progress badge |
| Red | `#FB0000` | Errors (reserved) |
| Keyboard bg | `#181818` | Keyboard container |
| Overlay | `rgba(0,0,0,0.72)` | Modal scrim |

**Source:** `src/components/daily-word/constants/colors.ts`

---

## Typography

| Token | Size | Weight | Letter Spacing | Usage |
|-------|------|--------|----------------|-------|
| `pageTitle` | 36 | 800 | -1 | "Word Nerd" hero |
| `sectionTitle` | 18 | 700 | -0.3 | Card headings, stat values |
| `body` | 16 | 600 | — | Descriptions, buttons |
| `caption` | 13 | 600 | 0.4 | Labels, eyebrows, badges |

**Large Text Mode:** All scaled values multiply by `LARGE_TEXT_SCALE` (1.25) when enabled in Settings.

**Source:** `constants/typography.ts`, `constants/config.ts`

---

## Spacing

| Token | Value |
|-------|-------|
| `xs` | 8px |
| `sm` | 16px |
| `md` | 24px |
| `lg` | 32px |

**Screen horizontal padding:** 24px (`SCREEN_HORIZONTAL_PADDING`)

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `CONTAINER_RADIUS` / `CARD_RADIUS` | 20 | Main cards |
| `BUTTON_RADIUS` | 14 | Primary buttons |
| `CHIP_RADIUS` | 12 | Badges, inner panels |
| Icon badges | 14–16 | Circular icon containers |
| Back button | 22 (44/2) | Circular header buttons |

---

## Shadows / Elevation

```typescript
CARD_ELEVATION = {
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.35,
  shadowRadius: 12,
  elevation: 4,
}
```

Used on home cards, score panels, and elevated surfaces. No gradients.

---

## Component Library

### Buttons

| Component | File | Variants |
|-----------|------|----------|
| `GameButton` | `common/GameButton.tsx` | primary, secondary |
| `DailyPuzzleCTA` | `home/DailyPuzzleCTA.tsx` | Play / Continue / Completed |
| `ModeButton` | `common/ModeButton.tsx` | Mode selection (archive) |

Primary button height: **58px** (`PRIMARY_BUTTON_HEIGHT`)

### Cards

| Component | Purpose |
|-----------|---------|
| `TodaysPuzzleCard` | Daily status + description |
| `ScoresCard` | Progress + Wins dashboard |
| `SurfaceCard` | Generic elevated container |
| `ActionCard` | Practice/Archive mode cards (unused on home) |
| `ArchivePuzzleDetailsCard` | Archive footer details |

### Badges

Status badge states in `TodaysPuzzleCard`:

| State | Icon | Text | Colors |
|-------|------|------|--------|
| Not started | Lightning | Play Now | White text, `#3F1CEC` 1.5px border |
| In progress | Clock | In Progress | Yellow text/icon/border |
| Completed | CheckCircle | Completed Today | Green text/icon/border |

### Navigation

| Component | Purpose |
|-----------|---------|
| `HomeHeader` | Branding + stats/settings icons |
| `ScreenHeader` | Generic back + title + optional right slot |
| `SettingsHeader` | Settings-specific header |
| `ArchiveHeader` | Archive screen header |
| `StatisticsHeader` | Statistics screen header |
| `Header` | Game screen header (title + back only) |

---

## Dark Mode

The app is **dark-only**. There is no light theme toggle.

- React Navigation: `DarkTheme`
- `ThemeStatusBar` sets light-content status bar
- All surfaces use dark tokens from `GAME_COLORS`

---

## Icons

**Library:** [Phosphor React Native](https://phosphoricons.com/) (`phosphor-react-native`)

Common weights: `fill` for badges/stats, `bold` for navigation icons.

---

## Accessibility

| Feature | Implementation |
|---------|----------------|
| Large Text | Settings toggle → `LARGE_TEXT_SCALE` on all screens |
| Touch targets | Back/settings buttons 44×44px minimum |
| Accessibility labels | Buttons include `accessibilityLabel`, `accessibilityRole` |
| Tabular numbers | Stat values use `fontVariant: ['tabular-nums']` |
| Color contrast | White/light text on dark surfaces; hint text on yellow |

**Future:** VoiceOver hints, reduced motion option, high-contrast mode.

---

## Navigation Patterns

1. **Stack navigation** for game flows (Expo Router stacks)
2. **Sticky bottom CTA** on Home for primary daily action
3. **ScrollView** content with bottom padding above fixed CTA
4. **Safe area insets** on headers and bottom CTAs
5. **Back** returns via `router.back()` or `router.replace('/')` after game over

---

## Related Documents

- [UI Feature: Home Dashboard](../features/home-dashboard.md)
- [Screens](../screens/README.md)
- [AI Development Guide](../ai/ai-development-guide.md)
