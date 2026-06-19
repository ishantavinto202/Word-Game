import React, { memo, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { CARD_PADDING, CARD_RADIUS, CARD_SHADOW, SPACING, TYPOGRAPHY } from '../../constants/typography';
import type { GuessDistribution } from '../../types';
import { GUESS_BUCKETS, getGuessDistributionMax } from '../../utils/statisticsUtils';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

interface DistributionBarProps {
  guess: number;
  count: number;
  maxCount: number;
  delay: number;
  scale: number;
}

function DistributionBarComponent({ guess, count, maxCount, delay, scale }: DistributionBarProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = 0;
    progress.value = withDelay(
      delay,
      withTiming(maxCount > 0 ? count / maxCount : 0, { duration: 650 }),
    );
  }, [count, delay, maxCount, progress]);

  const fillStyle = useAnimatedStyle(() => ({
    width: `${Math.max(progress.value * 100, count > 0 ? 8 : 0)}%`,
  }));

  return (
    <View style={styles.barRow}>
      <Text style={[styles.barLabel, { fontSize: TYPOGRAPHY.caption.fontSize * scale }]}>
        {guess}
      </Text>
      <View style={styles.track}>
        <Animated.View style={[styles.fill, fillStyle]} />
      </View>
      <Text style={[styles.barCount, { fontSize: TYPOGRAPHY.caption.fontSize * scale }]}>
        {count}
      </Text>
    </View>
  );
}

const DistributionBar = memo(DistributionBarComponent);

interface GuessDistributionChartProps {
  distribution: GuessDistribution;
  gamesWon: number;
}

function GuessDistributionChartComponent({
  distribution,
  gamesWon,
}: GuessDistributionChartProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;
  const maxCount = getGuessDistributionMax(distribution);

  return (
    <Animated.View entering={FadeInDown.duration(450).delay(320)} style={styles.card}>
      <Text
        style={[
          styles.title,
          {
            fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
          },
        ]}
      >
        Guess Distribution
      </Text>
      {gamesWon === 0 ? (
        <Text
          style={[
            styles.emptyText,
            {
              fontSize: TYPOGRAPHY.body.fontSize * scale,
            },
          ]}
        >
          Win a puzzle to see your solve patterns.
        </Text>
      ) : (
        <View style={styles.bars}>
          {GUESS_BUCKETS.map((guess, index) => (
            <DistributionBar
              key={guess}
              guess={guess}
              count={distribution[guess]}
              maxCount={maxCount}
              delay={400 + index * 70}
              scale={scale}
            />
          ))}
        </View>
      )}
    </Animated.View>
  );
}

export const GuessDistributionChart = memo(GuessDistributionChartComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: GAME_COLORS.background,
    borderColor: GAME_COLORS.border,
    borderRadius: CARD_RADIUS,
    borderWidth: 1,
    padding: CARD_PADDING,
    ...CARD_SHADOW,
  },
  title: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: TYPOGRAPHY.sectionTitle.fontWeight,
    letterSpacing: TYPOGRAPHY.sectionTitle.letterSpacing,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.body.fontWeight,
  },
  bars: {
    gap: SPACING.xs,
  },
  barRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  barLabel: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '800',
    textAlign: 'center',
    width: 16,
  },
  track: {
    backgroundColor: GAME_COLORS.surfaceStrong,
    borderRadius: 8,
    flex: 1,
    height: 24,
    overflow: 'hidden',
  },
  fill: {
    backgroundColor: GAME_COLORS.primary,
    borderRadius: 8,
    height: 24,
    minWidth: 0,
  },
  barCount: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '800',
    textAlign: 'right',
    width: 24,
  },
});
