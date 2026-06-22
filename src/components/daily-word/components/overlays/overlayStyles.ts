import { StyleSheet } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import {
  CARD_PADDING,
  CONTAINER_RADIUS,
  SECTION_LABEL,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/typography';

export const overlayStyles = StyleSheet.create({
  backdrop: {
    backgroundColor: GAME_COLORS.overlay,
    flex: 1,
  },
  scrollContent: {
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center',
    padding: SPACING.md,
  },
  centeredContent: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.overlay,
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.md,
  },
  card: {
    alignSelf: 'stretch',
    backgroundColor: GAME_COLORS.bottomSheet,
    borderColor: GAME_COLORS.border,
    borderRadius: CONTAINER_RADIUS,
    borderWidth: 1,
    maxWidth: 350,
    padding: CARD_PADDING,
    width: '100%',
    zIndex: 1,
  },
  eyebrow: {
    color: GAME_COLORS.mutedForeground,
    fontWeight: SECTION_LABEL.fontWeight,
    letterSpacing: SECTION_LABEL.letterSpacing,
    textAlign: 'center',
    textTransform: SECTION_LABEL.textTransform,
  },
  wordPrimary: {
    color: GAME_COLORS.primary,
    fontWeight: '800',
    letterSpacing: 3,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  wordNeutral: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: '800',
    letterSpacing: 3,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  results: {
    backgroundColor: GAME_COLORS.input,
    borderColor: GAME_COLORS.border,
    borderRadius: CONTAINER_RADIUS,
    borderWidth: 1,
    gap: SPACING.sm,
    marginTop: SPACING.sm,
    padding: SPACING.sm,
  },
  resultRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resultLabel: {
    color: GAME_COLORS.mutedForeground,
    fontWeight: TYPOGRAPHY.body.fontWeight,
  },
  resultValue: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: '800',
  },
  buttonStack: {
    gap: SPACING.xs,
    marginTop: SPACING.sm,
    width: '100%',
  },
  modalTitle: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: '700',
    letterSpacing: TYPOGRAPHY.sectionTitle.letterSpacing,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
});
