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
  lg: 32,
} as const;

export const CONTAINER_RADIUS = 20;
export const BUTTON_RADIUS = 14;
export const CHIP_RADIUS = 12;
export const BACK_BUTTON_SIZE = 44;
export const PRIMARY_BUTTON_HEIGHT = 52;
export const SCREEN_TITLE_SIZE = 30;
export const SCREEN_HORIZONTAL_PADDING = 24;

/** @deprecated Use CONTAINER_RADIUS */
export const CARD_RADIUS = CONTAINER_RADIUS;
export const CARD_PADDING = 20;
export const HERO_CARD_PADDING = 24;

export const CARD_ELEVATION = {
  shadowColor: '#000000',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.35,
  shadowRadius: 12,
  elevation: 4,
} as const;

export const SECTION_LABEL = {
  fontWeight: '700' as const,
  letterSpacing: 0.8,
  textTransform: 'uppercase' as const,
};

export const SURFACE_STYLE = {
  backgroundColor: '#202020',
  borderRadius: CONTAINER_RADIUS,
  ...CARD_ELEVATION,
} as const;
