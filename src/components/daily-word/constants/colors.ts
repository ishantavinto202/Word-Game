export const LETTER_STATE_COLORS = {
  correct: '#3F1CEC',
  misplaced: '#FFCC00',
  incorrect: '#5A5A5A',
  text: '#FFFFFF',
  /** High-contrast text on yellow hint surfaces */
  hintText: '#0E0E0E',
} as const;

export const GAME_COLORS = {
  primary: '#3F2CEC',
  primaryForeground: '#FFFFFF',
  mutedForeground: '#878787',
  secondary: '#0E0E0E',
  secondaryDark: '#282828',
  input: '#282828',
  border: '#5A5A5A',
  green: '#00DA52',
  yellow: '#FFCC00',
  red: '#FB0000',
  bottomSheet: '#202020',

  /** @deprecated Use mutedForeground */
  secondaryLight: '#878787',
  correct: '#3F1CEC',
  misplaced: '#FFCC00',
  incorrect: '#5A5A5A',
  completed: '#3F1CEC',

  background: '#0E0E0E',
  surface: '#202020',
  surfaceStrong: '#282828',
  tileEmpty: '#202020',
  tileBorder: '#5A5A5A',
  tileFilled: '#5A5A5A',

  keyboardBg: '#181818',
  keyboardIdleKey: '#282828',
  keyboardText: '#FFFFFF',

  /** @deprecated Use primaryForeground for text or bottomSheet for surfaces */
  white: '#FFFFFF',

  overlay: 'rgba(0, 0, 0, 0.72)',
} as const;
