import { Clock, Timer } from 'phosphor-react-native';
import React, { memo, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { CHIP_RADIUS, SPACING, TYPOGRAPHY } from '../../constants/typography';
import { formatCountdown, getMsUntilNextPuzzle } from '../../utils/dateUtils';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

function NextPuzzleCountdownComponent() {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;
  const [remaining, setRemaining] = useState(getMsUntilNextPuzzle());

  useEffect(() => {
    const interval = setInterval(() => {
      setRemaining(getMsUntilNextPuzzle());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.iconBadge}>
        <Timer size={18 * scale} color={GAME_COLORS.primary} weight="fill" />
      </View>
      <View style={styles.copy}>
        <Text
          style={[
            styles.eyebrow,
            {
              fontSize: TYPOGRAPHY.caption.fontSize * scale * 0.85,
            },
          ]}
        >
          Next Daily Puzzle
        </Text>
        <Text
          style={[
            styles.timer,
            {
              fontSize: TYPOGRAPHY.pageTitle.fontSize * scale * 0.72,
            },
          ]}
        >
          {formatCountdown(remaining)}
        </Text>
        <View style={styles.liveRow}>
          <Clock size={12 * scale} color={GAME_COLORS.secondaryLight} weight="fill" />
          <Text
            style={[
              styles.liveLabel,
              {
                fontSize: TYPOGRAPHY.caption.fontSize * scale * 0.85,
              },
            ]}
          >
            Unlocks at midnight
          </Text>
        </View>
      </View>
    </View>
  );
}

export const NextPuzzleCountdown = memo(NextPuzzleCountdownComponent);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.primary,
    borderRadius: CHIP_RADIUS,
    borderWidth: 1.5,
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.sm,
  },
  iconBadge: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.white,
    borderRadius: 14,
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  copy: {
    flex: 1,
    minWidth: 0,
  },
  eyebrow: {
    color: GAME_COLORS.primary,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  timer: {
    color: GAME_COLORS.secondaryDark,
    fontVariant: ['tabular-nums'],
    fontWeight: '900',
    letterSpacing: -0.5,
    marginTop: 2,
  },
  liveRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
    marginTop: 4,
  },
  liveLabel: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
  },
});
