import {
    CheckCircle,
    Clock,
    Lightning,
    PuzzlePiece,
} from 'phosphor-react-native';
import React, { memo, useEffect, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import {
    CARD_ELEVATION,
    CARD_RADIUS,
    CHIP_RADIUS,
    SPACING,
    TYPOGRAPHY,
} from '../../constants/typography';
import { selectLargeTextMode, useSettingsStore } from '../../stores/settingsStore';

type DailyStatus = 'completed' | 'in_progress' | 'ready';

interface TodaysPuzzleCardProps {
  dailyCompleted: boolean;
  dailyInProgress: boolean;
  guessCount: number;
  unlimitedDailyPlays: boolean;
}

interface StatusBadgeProps {
  status: DailyStatus;
  scale: number;
}

interface StatusBadgeConfig {
  label: string;
  color: string;
  iconColor: string;
  borderColor: string;
  borderWidth: number;
  Icon: typeof CheckCircle;
}

function StatusBadgeComponent({ status, scale }: StatusBadgeProps) {
  const config = useMemo((): StatusBadgeConfig => {
    switch (status) {
      case 'completed':
        return {
          label: 'Completed Today',
          color: GAME_COLORS.green,
          iconColor: GAME_COLORS.green,
          borderColor: GAME_COLORS.green,
          borderWidth: 1,
          Icon: CheckCircle,
        };
      case 'in_progress':
        return {
          label: 'In Progress',
          color: GAME_COLORS.yellow,
          iconColor: GAME_COLORS.yellow,
          borderColor: GAME_COLORS.yellow,
          borderWidth: 1,
          Icon: Clock,
        };
      default:
        return {
          label: 'Play Now',
          color: GAME_COLORS.white,
          iconColor: GAME_COLORS.white,
          borderColor: '#3F1CEC',
          borderWidth: 1.5,
          Icon: Lightning,
        };
    }
  }, [status]);

  const Icon = config.Icon;

  return (
    <View
      style={[
        styles.statusBadge,
        {
          borderColor: config.borderColor,
          borderWidth: config.borderWidth,
        },
      ]}
    >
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
  guessCount,
  unlimitedDailyPlays,
}: TodaysPuzzleCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const dailyStatus: DailyStatus = useMemo(() => {
    if (dailyCompleted) return 'completed';
    if (dailyInProgress) return 'in_progress';
    return 'ready';
  }, [dailyCompleted, dailyInProgress]);

  useEffect(() => {
    console.log('[TodaysPuzzleCard] badge state', {
      isCompleted: dailyCompleted,
      hasProgress: dailyInProgress,
      guessCount,
      selectedBadgeState: dailyStatus,
    });
  }, [dailyCompleted, dailyInProgress, guessCount, dailyStatus]);

  const description = useMemo(() => {
    if (dailyCompleted && unlimitedDailyPlays) {
      return 'You conquered today\u2019s puzzle. Tap Play Again for a new random word.';
    }
    if (dailyCompleted) {
      return 'You conquered today\u2019s puzzle. Come back tomorrow for a new challenge!';
    }
    if (dailyInProgress) {
      return 'Your game is waiting. Finish today\u2019s word to keep your streak alive.';
    }
    return 'One puzzle. Six guesses. Can you solve today\u2019s word?';
  }, [dailyCompleted, dailyInProgress, unlimitedDailyPlays]);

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
  },
});
