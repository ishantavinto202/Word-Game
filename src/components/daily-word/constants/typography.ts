export const TYPOGRAPHY = {
  pageTitle: {
    fontSize: 36,
    fontWeight: '800' as const,
    letterSpacing: -1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    letterSpacing: -0.3,
  },
  body: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
  caption: {
    fontSize: 13,
    fontWeight: '600' as const,
    letterSpacing: 0.4,
  },
} as const;

export const SPACING = {
  xs: 8,
  sm: 16,
  md: 24,
} as const;

export const CARD_RADIUS = 24;
export const CARD_PADDING = 24;

export const CARD_SHADOW = {
  shadowColor: '#282828',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.06,
  shadowRadius: 12,
  elevation: 3,
} as const;
