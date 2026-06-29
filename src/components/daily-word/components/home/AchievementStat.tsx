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
  variant?: 'tile' | 'embedded';
  prominent?: boolean;
}

function AchievementStatComponent({
  icon,
  label,
  value,
  scale,
  highlight = false,
  variant = 'tile',
  prominent = false,
}: AchievementStatProps) {
  const isEmbedded = variant === 'embedded';
  const valueScale = prominent ? 1.28 : 1.05;
  const iconBadgeSize = prominent ? 36 : 32;
  const iconBadgeRadius = prominent ? 16 : 14;

  return (
    <View
      style={[
        isEmbedded ? styles.embeddedStat : styles.statCard,
        !isEmbedded && highlight && styles.statCardHighlight,
      ]}
    >
      <View
        style={[
          styles.statIconBadge,
          {
            borderRadius: iconBadgeRadius,
            height: iconBadgeSize,
            width: iconBadgeSize,
          },
          highlight && styles.statIconBadgeHighlight,
        ]}
      >
        {icon}
      </View>
      <Text
        style={[
          styles.statValue,
          prominent && styles.statValueProminent,
          {
            fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale * valueScale,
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
  embeddedStat: {
    alignItems: 'center',
    flex: 1,
    gap: 4,
    justifyContent: 'center',
    minWidth: 0,
    paddingVertical: SPACING.xs,
  },
  statCardHighlight: {
    backgroundColor: `${GAME_COLORS.primary}0A`,
    borderColor: `${GAME_COLORS.primary}33`,
  },
  statIconBadge: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.input,
    justifyContent: 'center',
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
  statValueProminent: {
    letterSpacing: -0.4,
  },
  statValueHighlight: {
    color: GAME_COLORS.white,
  },
  statLabel: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '700',
    letterSpacing: 0.3,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
});
