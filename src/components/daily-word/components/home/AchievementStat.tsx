import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { CHIP_RADIUS, SPACING, TYPOGRAPHY } from '../../constants/typography';

interface AchievementStatProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  scale: number;
  highlight?: boolean;
}

function AchievementStatComponent({
  icon,
  label,
  value,
  scale,
  highlight = false,
}: AchievementStatProps) {
  return (
    <View style={[styles.statCard, highlight && styles.statCardHighlight]}>
      <View style={[styles.statIconBadge, highlight && styles.statIconBadgeHighlight]}>
        {icon}
      </View>
      <Text
        style={[
          styles.statValue,
          {
            fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale * 1.05,
          },
          highlight && styles.statValueHighlight,
        ]}
        numberOfLines={1}
      >
        {value}
      </Text>
      <Text
        style={[
          styles.statLabel,
          {
            fontSize: TYPOGRAPHY.caption.fontSize * scale * 0.82,
          },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

export const AchievementStat = memo(AchievementStatComponent);

const styles = StyleSheet.create({
  statCard: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: CHIP_RADIUS,
    borderWidth: 1,
    flex: 1,
    gap: 4,
    minWidth: 0,
    paddingBottom: SPACING.xs,
    paddingHorizontal: 6,
    paddingTop: SPACING.xs,
  },
  statCardHighlight: {
    backgroundColor: `${GAME_COLORS.primary}0A`,
    borderColor: `${GAME_COLORS.primary}33`,
  },
  statIconBadge: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.input,
    borderRadius: 14,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  statIconBadgeHighlight: {
    backgroundColor: `${GAME_COLORS.primary}18`,
  },
  statValue: {
    color: GAME_COLORS.primaryForeground,
    fontVariant: ['tabular-nums'],
    fontWeight: '900',
    letterSpacing: -0.3,
    textAlign: 'center',
  },
  statValueHighlight: {
    color: GAME_COLORS.white,
  },
  statLabel: {
    color: GAME_COLORS.white,
    fontWeight: '700',
    letterSpacing: 0.3,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});
