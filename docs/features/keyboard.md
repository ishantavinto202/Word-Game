# Feature: Keyboard

## Overview

On-screen QWERTY keyboard with per-key color state reflecting best-known letter status.

## Architecture

```
GameKeyboard → KeyboardKey (×28+) → selectKeyState(letter)
useGameActions → pressLetter | deleteLetter | submitGuess
```

## UI

- Three rows from `constants/keyboard.ts`
- Special keys: ENTER (wider), DELETE
- States: unused (dark) → incorrect → misplaced → correct

## Logic

1. Key press → `useGameActions.onKeyPress`
2. Store updates letter or submits
3. After reveal: `updateKeyboardFromEvaluation()` merges states (correct > misplaced > incorrect)

## Related Files

| File | Role |
|------|------|
| `components/keyboard/GameKeyboard.tsx` | Layout |
| `components/keyboard/KeyboardKey.tsx` | Single key |
| `hooks/useGameActions.ts` | Input routing |
| `utils/keyboardState.ts` | State merge logic |
| `constants/keyboard.ts` | Row layout |

## Known Issues

- Disabled during `isSubmitting` — may feel unresponsive during long reveal

## Future Roadmap

- Key press scale animation
- Haptic per key (already in store)
