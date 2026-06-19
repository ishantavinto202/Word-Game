import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { CalendarBlank } from 'phosphor-react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import {
  BACK_BUTTON_SIZE,
  CARD_ELEVATION,
  CARD_RADIUS,
  CHIP_RADIUS,
  HERO_CARD_PADDING,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/typography';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

interface ArchiveSummaryCardProps {
  puzzleCount: number;
}

function ArchiveSummaryCardComponent({ puzzleCount }: ArchiveSummaryCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;
  const iconSize = 22 * scale;

  return (
    <View style={styles.card}>
      <Text
        style={[
          styles.title,
          {
            fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
          },
        ]}
      >
        Past Puzzles
      </Text>
      <Text
        style={[
          styles.description,
          {
            fontSize: TYPOGRAPHY.body.fontSize * scale,
          },
        ]}
      >
        Replay any previous daily puzzle.
      </Text>
      <View style={styles.statChip}>
        <CalendarBlank size={iconSize} color={GAME_COLORS.primary} weight="fill" />
        <Text
          style={[
            styles.statChipValue,
            {
              fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
            },
          ]}
        >
          {puzzleCount}
        </Text>
        <Text
          style={[
            styles.statChipLabel,
            {
              fontSize: TYPOGRAPHY.caption.fontSize * scale,
            },
          ]}
        >
          Available
        </Text>
      </View>
    </View>
  );
}

export const ArchiveSummaryCard = memo(ArchiveSummaryCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: GAME_COLORS.white,
    borderColor: GAME_COLORS.tileBorder,
    borderRadius: CARD_RADIUS,
    borderWidth: 1.5,
    padding: HERO_CARD_PADDING,
    ...CARD_ELEVATION,
  },
  title: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: TYPOGRAPHY.sectionTitle.fontWeight,
    letterSpacing: TYPOGRAPHY.sectionTitle.letterSpacing,
  },
  description: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.body.fontWeight,
    lineHeight: 22,
    marginTop: SPACING.xs,
  },
  statChip: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: GAME_COLORS.surface,
    borderRadius: CHIP_RADIUS,
    gap: 4,
    marginTop: SPACING.sm,
    minHeight: BACK_BUTTON_SIZE,
    minWidth: 96,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  statChipValue: {
    color: GAME_COLORS.secondaryDark,
    fontVariant: ['tabular-nums'],
    fontWeight: '800',
  },
  statChipLabel: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    textAlign: 'center',
  },
});
