import { Fire, Lightning, Trophy } from 'phosphor-react-native';
import React, { memo, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import {
  CARD_ELEVATION,
  CARD_RADIUS,
  SPACING,
  TYPOGRAPHY,
} from '../../constants/typography';
import { selectLargeTextMode, useSettingsStore } from '../../stores/settingsStore';
import { AchievementStat } from './AchievementStat';

interface ScoresCardProps {
  currentStreak: number;
  bestStreak: number;
  gamesWon: number;
  gamesPlayed: number;
}

function ScoresCardComponent({
  currentStreak,
  bestStreak,
  gamesWon,
  gamesPlayed,
}: ScoresCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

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
            <Trophy size={22 * scale} color={GAME_COLORS.white} weight="fill" />
          </View>
          <Text
            style={[
              styles.heroTitle,
              {
                fontSize: TYPOGRAPHY.caption.fontSize * scale,
              },
            ]}
          >
            Scores
          </Text>
        </View>
      </View>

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
    </View>
  );
}

export const ScoresCard = memo(ScoresCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: GAME_COLORS.bottomSheet,
    borderColor: GAME_COLORS.border,
    borderRadius: CARD_RADIUS,
    borderWidth: 1,
    marginTop: SPACING.sm,
    overflow: 'hidden',
    paddingBottom: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.sm,
    ...CARD_ELEVATION,
  },
  heroHeader: {
    marginBottom: SPACING.sm,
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
  heroTitle: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: SPACING.xs,
  },
});
