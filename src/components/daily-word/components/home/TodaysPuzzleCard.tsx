import {
  CheckCircle,
  Clock,
  Fire,
  Lightning,
  Play,
  PuzzlePiece,
  Trophy,
} from 'phosphor-react-native';
import React, { memo, useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import {
  BUTTON_RADIUS,
  CARD_ELEVATION,
  CARD_RADIUS,
  CHIP_RADIUS,
  PRIMARY_BUTTON_HEIGHT,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/typography';
import { selectLargeTextMode, useSettingsStore } from '../../stores/settingsStore';
import { NextPuzzleCountdown } from './NextPuzzleCountdown';

type DailyStatus = 'completed' | 'in_progress' | 'ready';

interface TodaysPuzzleCardProps {
  dailyCompleted: boolean;
  dailyInProgress: boolean;
  currentStreak: number;
  bestStreak: number;
  gamesWon: number;
  gamesPlayed: number;
  onPressDaily: () => void;
}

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

const AchievementStat = memo(AchievementStatComponent);

interface StatusBadgeProps {
  status: DailyStatus;
  scale: number;
}

interface StatusBadgeConfig {
  label: string;
  color: string;
  iconColor: string;
  borderColor: string;
  Icon: typeof CheckCircle;
}

function StatusBadgeComponent({ status, scale }: StatusBadgeProps) {
  const config = useMemo((): StatusBadgeConfig => {
    switch (status) {
      case 'completed':
        return {
          label: 'Completed Today',
          color: GAME_COLORS.secondaryLight,
          iconColor: GAME_COLORS.primary,
          borderColor: `${GAME_COLORS.primary}55`,
          Icon: CheckCircle,
        };
      case 'in_progress':
        return {
          label: 'In Progress',
          color: GAME_COLORS.misplaced,
          iconColor: GAME_COLORS.misplaced,
          borderColor: `${GAME_COLORS.misplaced}55`,
          Icon: Clock,
        };
      default:
        return {
          label: 'Ready to Play',
          color: GAME_COLORS.primary,
          iconColor: GAME_COLORS.primary,
          borderColor: `${GAME_COLORS.primary}55`,
          Icon: PuzzlePiece,
        };
    }
  }, [status]);

  const Icon = config.Icon;

  return (
    <View style={[styles.statusBadge, { borderColor: config.borderColor }]}>
      <Icon size={14 * scale} color={config.iconColor} weight="fill" />
      <Text
        style={[
          styles.statusBadgeText,
          {
            color: config.color,
            fontSize: TYPOGRAPHY.caption.fontSize * scale * 0.85,
          },
        ]}
      >
        {config.label}
      </Text>
    </View>
  );
}

const StatusBadge = memo(StatusBadgeComponent);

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

  const dailyStatus: DailyStatus = useMemo(() => {
    if (dailyCompleted) return 'completed';
    if (dailyInProgress) return 'in_progress';
    return 'ready';
  }, [dailyCompleted, dailyInProgress]);

  const description = useMemo(() => {
    if (dailyCompleted) {
      return 'You conquered today\u2019s puzzle. Come back tomorrow for a new challenge!';
    }
    if (dailyInProgress) {
      return 'Your game is waiting. Finish today\u2019s word to keep your streak alive.';
    }
    return 'One puzzle. Six guesses. Can you solve today\u2019s word?';
  }, [dailyCompleted, dailyInProgress]);

  const buttonLabel = useMemo(() => {
    if (dailyCompleted) return 'Completed Today';
    if (dailyInProgress) return 'Continue Daily Puzzle';
    return 'Play Daily Puzzle';
  }, [dailyCompleted, dailyInProgress]);

  const iconSize = 20 * scale;

  const winsDisplay = useMemo(
    () => `${gamesWon} / ${gamesPlayed}`,
    [gamesWon, gamesPlayed],
  );

  const streakHighlight = currentStreak > 0;

  return (
    <View style={styles.card}>
      <View style={styles.heroHeader}>
        <View style={styles.heroTitleRow}>
          <View style={styles.heroIconBadge}>
            <PuzzlePiece size={22 * scale} color={GAME_COLORS.white} weight="fill" />
          </View>
          <View style={styles.heroCopy}>
            <Text
              style={[
                styles.heroEyebrow,
                {
                  fontSize: TYPOGRAPHY.caption.fontSize * scale,
                },
              ]}
            >
              Today&apos;s Puzzle
            </Text>
            <StatusBadge status={dailyStatus} scale={scale} />
          </View>
        </View>
      </View>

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
        <AchievementStat
          icon={<Fire size={iconSize} color={GAME_COLORS.white} weight="fill" />}
          label="Streak"
          value={String(currentStreak)}
          scale={scale}
          highlight={streakHighlight}
        />
        <AchievementStat
          icon={<Trophy size={iconSize} color={GAME_COLORS.white} weight="fill" />}
          label="Best"
          value={String(bestStreak)}
          scale={scale}
          highlight={bestStreak > 0}
        />
        <AchievementStat
          icon={<Lightning size={iconSize} color={GAME_COLORS.white} weight="fill" />}
          label="Wins"
          value={winsDisplay}
          scale={scale}
          highlight={gamesWon > 0}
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
    backgroundColor: GAME_COLORS.bottomSheet,
    borderColor: GAME_COLORS.border,
    borderRadius: CARD_RADIUS,
    borderWidth: 1,
    overflow: 'hidden',
    paddingBottom: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.sm,
    ...CARD_ELEVATION,
  },
  heroHeader: {
    marginBottom: SPACING.xs,
  },
  heroTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  heroIconBadge: {
    alignItems: 'center',
    backgroundColor: `${GAME_COLORS.primary}14`,
    borderRadius: 16,
    height: 52,
    justifyContent: 'center',
    width: 52,
  },
  heroCopy: {
    flex: 1,
    gap: 6,
    minWidth: 0,
  },
  heroEyebrow: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  statusBadge: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: GAME_COLORS.surface,
    borderRadius: CHIP_RADIUS,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusBadgeText: {
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  description: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.body.fontWeight,
    lineHeight: 22,
    marginBottom: SPACING.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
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
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  primaryButtonTextDisabled: {
    color: GAME_COLORS.secondaryLight,
  },
});
