export const LETTER_STATE_COLORS = {
  correct: '#3F1CEC',
  misplaced: '#E9B949',
  incorrect: '#B8B8B8',
  text: '#FFFFFF',
} as const;

export const GAME_COLORS = {
  primary: '#3F1CEC',
  secondaryDark: '#282828',
  secondaryLight: '#878787',
  correct: LETTER_STATE_COLORS.correct,
  misplaced: LETTER_STATE_COLORS.misplaced,
  completed: '#34A853',
  incorrect: LETTER_STATE_COLORS.incorrect,
  background: '#FFFFFF',
  surface: '#F7F7FA',
  surfaceStrong: '#EFEFF6',
  tileEmpty: '#FFFFFF',
  tileBorder: '#D3D6DA',
  tileFilled: '#878787',
  keyboardBg: '#282828',
  keyboardIdleKey: '#F1F1F4',
  keyboardText: '#282828',
  border: '#E2E2EA',
  white: '#FFFFFF',
  overlay: 'rgba(0, 0, 0, 0.6)',
} as const;
