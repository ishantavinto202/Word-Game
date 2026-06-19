import { Check, Fire, Play, Trophy } from 'phosphor-react-native';
import React, { memo, useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import {
    BACK_BUTTON_SIZE,
    BUTTON_RADIUS,
    CARD_ELEVATION,
    CARD_RADIUS,
    CHIP_RADIUS,
    HERO_CARD_PADDING,
    PRIMARY_BUTTON_HEIGHT,
    SPACING,
    TYPOGRAPHY,
} from '../../constants/typography';
import { selectLargeTextMode, useSettingsStore } from '../../stores/settingsStore';
import { NextPuzzleCountdown } from './NextPuzzleCountdown';

interface TodaysPuzzleCardProps {
  dailyCompleted: boolean;
  dailyInProgress: boolean;
  currentStreak: number;
  bestStreak: number;
  gamesWon: number;
  gamesPlayed: number;
  onPressDaily: () => void;
}

interface StatChipProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  scale: number;
}

function StatChipComponent({ icon, label, value, scale }: StatChipProps) {
  return (
    <View style={styles.statChip}>
      <View style={styles.statChipHeader}>
        {icon}
        <Text
          style={[
            styles.statChipValue,
            {
              fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
            },
          ]}
        >
          {value}
        </Text>
      </View>
      <Text
        style={[
          styles.statChipLabel,
          {
            fontSize: TYPOGRAPHY.caption.fontSize * scale,
          },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const StatChip = memo(StatChipComponent);

function TodaysPuzzleCardComponent({
  dailyCompleted,
  dailyInProgress,
  currentStreak,
  bestStreak,
  gamesWon,
  gamesPlayed,
  onPressDaily,
}: TodaysPuzzleCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const handlePress = useCallback(() => {
    onPressDaily();
  }, [onPressDaily]);

  const description = useMemo(() => {
    if (dailyCompleted) {
      return 'You solved today\u2019s puzzle. Nice work!';
    }
    if (dailyInProgress) {
      return 'Pick up where you left off.';
    }
    return 'Solve today\u2019s word in 6 tries.';
  }, [dailyCompleted, dailyInProgress]);

  const buttonLabel = useMemo(() => {
    if (dailyCompleted) return 'Completed Today';
    if (dailyInProgress) return 'Continue Daily Puzzle';
    return 'Play Daily Puzzle';
  }, [dailyCompleted, dailyInProgress]);

  const iconSize = 18 * scale;

  const winsDisplay = useMemo(
    () => `${gamesWon} / ${gamesPlayed}`,
    [gamesWon, gamesPlayed],
  );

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
        Today&apos;s Puzzle
      </Text>

      <Text
        style={[
          styles.description,
          {
            fontSize: TYPOGRAPHY.body.fontSize * scale,
          },
        ]}
      >
        {description}
      </Text>

      <View style={styles.statsRow}>
        <StatChip
          icon={<Fire size={iconSize} color={GAME_COLORS.primary} weight="fill" />}
          label="Streak"
          value={String(currentStreak)}
          scale={scale}
        />
        <StatChip
          icon={<Trophy size={iconSize} color={GAME_COLORS.primary} weight="fill" />}
          label="Longest Streak"
          value={String(bestStreak)}
          scale={scale}
        />
        <StatChip
          icon={<Check size={iconSize} color={GAME_COLORS.primary} weight="bold" />}
          label="Wins"
          value={winsDisplay}
          scale={scale}
        />
      </View>

      <Pressable
        onPress={handlePress}
        disabled={dailyCompleted}
        accessibilityRole="button"
        accessibilityLabel={buttonLabel}
        accessibilityState={{ disabled: dailyCompleted }}
        style={({ pressed }) => [
          styles.primaryButton,
          pressed && !dailyCompleted && styles.primaryButtonPressed,
        ]}
      >
        <View
          style={[
            styles.primaryButtonContent,
            dailyCompleted && styles.primaryButtonContentDisabled,
          ]}
        >
          <Play
            size={20 * scale}
            color={dailyCompleted ? GAME_COLORS.secondaryLight : GAME_COLORS.white}
            weight="fill"
          />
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
        </View>
      </Pressable>

      {dailyCompleted && <NextPuzzleCountdown />}
    </View>
  );
}

export const TodaysPuzzleCard = memo(TodaysPuzzleCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: GAME_COLORS.white,
    borderRadius: CARD_RADIUS,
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
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
    marginTop: SPACING.sm,
  },
  statChip: {
    backgroundColor: GAME_COLORS.surface,
    borderRadius: CHIP_RADIUS,
    flex: 1,
    minHeight: BACK_BUTTON_SIZE,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
  },
  statChipHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  statChipValue: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '800',
  },
  statChipLabel: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    marginTop: 4,
  },
  primaryButton: {
    width: '100%',
  },
  primaryButtonContent: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.primary,
    borderRadius: BUTTON_RADIUS,
    flexDirection: 'row',
    gap: SPACING.xs,
    height: PRIMARY_BUTTON_HEIGHT,
    justifyContent: 'center',
  },
  primaryButtonContentDisabled: {
    backgroundColor: GAME_COLORS.surfaceStrong,
  },
  primaryButtonPressed: {
    opacity: 0.88,
  },
  primaryButtonText: {
    color: GAME_COLORS.white,
    fontWeight: '700',
  },
  primaryButtonTextDisabled: {
    color: GAME_COLORS.secondaryLight,
  },
});
