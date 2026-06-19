import React, { memo, useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CheckCircle, Play } from 'phosphor-react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { CARD_PADDING, CARD_RADIUS, CARD_SHADOW, SPACING, TYPOGRAPHY } from '../../constants/typography';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';
import { NextPuzzleCountdown } from './NextPuzzleCountdown';

interface TodaysPuzzleCardProps {
  dailyCompleted: boolean;
  dailyInProgress: boolean;
  currentStreak: number;
  gamesWon: number;
  onPressDaily: () => void;
}

interface MetricProps {
  label: string;
  value: number;
  scale: number;
}

function MetricComponent({ label, value, scale }: MetricProps) {
  return (
    <View style={styles.metric}>
      <Text
        style={[
          styles.metricLabel,
          {
            fontSize: TYPOGRAPHY.caption.fontSize * scale,
          },
        ]}
      >
        {label}
      </Text>
      <Text
        style={[
          styles.metricValue,
          {
            fontSize: TYPOGRAPHY.body.fontSize * scale,
          },
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

const Metric = memo(MetricComponent);

function TodaysPuzzleCardComponent({
  dailyCompleted,
  dailyInProgress,
  currentStreak,
  gamesWon,
  onPressDaily,
}: TodaysPuzzleCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const handlePress = useCallback(() => {
    onPressDaily();
  }, [onPressDaily]);

  const statusContent = useMemo(() => {
    if (dailyCompleted) {
      return (
        <View style={styles.statusRow}>
          <CheckCircle size={20 * scale} color={GAME_COLORS.primary} weight="fill" />
          <Text
            style={[
              styles.statusText,
              {
                fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
              },
            ]}
          >
            Solved
          </Text>
        </View>
      );
    }

    const statusLabel = dailyInProgress ? 'In Progress' : 'Ready to play';
    return (
      <Text
        style={[
          styles.statusText,
          {
            fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
          },
        ]}
      >
        {statusLabel}
      </Text>
    );
  }, [dailyCompleted, dailyInProgress, scale]);

  const buttonLabel = useMemo(() => {
    if (dailyCompleted) return 'Completed Today';
    if (dailyInProgress) return 'Continue Daily';
    return 'Daily Puzzle';
  }, [dailyCompleted, dailyInProgress]);

  return (
    <View style={styles.card}>
      <Text
        style={[
          styles.eyebrow,
          {
            fontSize: TYPOGRAPHY.caption.fontSize * scale,
          },
        ]}
      >
        TODAY&apos;S PUZZLE
      </Text>

      <View style={styles.statusBlock}>{statusContent}</View>

      <View style={styles.metricsRow}>
        <Metric label="Streak" value={currentStreak} scale={scale} />
        <View style={styles.metricDivider} />
        <Metric label="Wins" value={gamesWon} scale={scale} />
      </View>

      {dailyCompleted && <NextPuzzleCountdown />}

      <Pressable
        onPress={handlePress}
        disabled={dailyCompleted}
        style={({ pressed }) => [
          styles.primaryButton,
          dailyCompleted && styles.primaryButtonDisabled,
          pressed && !dailyCompleted && styles.primaryButtonPressed,
        ]}
      >
        {!dailyCompleted && (
          <Play size={18 * scale} color={GAME_COLORS.white} weight="fill" />
        )}
        <Text
          style={[
            styles.primaryButtonText,
            dailyCompleted && styles.primaryButtonTextDisabled,
            {
              fontSize: TYPOGRAPHY.body.fontSize * scale,
            },
          ]}
        >
          {buttonLabel}
        </Text>
      </Pressable>
    </View>
  );
}

export const TodaysPuzzleCard = memo(TodaysPuzzleCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: GAME_COLORS.background,
    borderColor: GAME_COLORS.border,
    borderRadius: CARD_RADIUS,
    borderWidth: 1,
    padding: CARD_PADDING,
    ...CARD_SHADOW,
  },
  eyebrow: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    letterSpacing: TYPOGRAPHY.caption.letterSpacing,
  },
  statusBlock: {
    marginTop: SPACING.sm,
  },
  statusRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  statusText: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: TYPOGRAPHY.sectionTitle.fontWeight,
    letterSpacing: TYPOGRAPHY.sectionTitle.letterSpacing,
  },
  metricsRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: SPACING.sm,
  },
  metric: {
    flex: 1,
  },
  metricLabel: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
  },
  metricValue: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '800',
    marginTop: 4,
  },
  metricDivider: {
    backgroundColor: GAME_COLORS.border,
    height: 32,
    marginHorizontal: SPACING.sm,
    width: 1,
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.primary,
    borderRadius: 16,
    flexDirection: 'row',
    gap: SPACING.xs,
    justifyContent: 'center',
    marginTop: SPACING.sm,
    minHeight: 52,
  },
  primaryButtonDisabled: {
    backgroundColor: GAME_COLORS.surfaceStrong,
  },
  primaryButtonPressed: {
    opacity: 0.9,
  },
  primaryButtonText: {
    color: GAME_COLORS.white,
    fontWeight: '800',
  },
  primaryButtonTextDisabled: {
    color: GAME_COLORS.secondaryLight,
  },
});
