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

const PROGRESS_FLEX = 13;
const WINS_FLEX = 7;

function ScoresCardComponent({
  currentStreak,
  bestStreak,
  gamesWon,
  gamesPlayed,
}: ScoresCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const iconSize = 20 * scale;
  const winsIconSize = 22 * scale;

  const winsDisplay = useMemo(
    () => `${gamesWon} / ${gamesPlayed}`,
    [gamesWon, gamesPlayed],
  );

  const streakHighlight = currentStreak > 0;
  const bestHighlight = bestStreak > 0;
  const winsHighlight = gamesWon > 0;

  const panelTitleStyle = useMemo(
    () => [
      styles.panelTitle,
      {
        fontSize: TYPOGRAPHY.caption.fontSize * scale * 0.85,
      },
    ],
    [scale],
  );

  return (
    <View style={styles.section}>
      <View style={styles.dashboardRow}>
        <View style={[styles.panel, styles.progressPanel]}>
          <Text style={panelTitleStyle}>Progress</Text>
          <View style={styles.progressContent}>
            <AchievementStat
              variant="embedded"
              icon={<Fire size={iconSize} color={GAME_COLORS.white} weight="fill" />}
              label="Streak"
              value={String(currentStreak)}
              scale={scale}
              highlight={streakHighlight}
            />
            <View style={styles.divider} />
            <AchievementStat
              variant="embedded"
              icon={<Trophy size={iconSize} color={GAME_COLORS.white} weight="fill" />}
              label="Best"
              value={String(bestStreak)}
              scale={scale}
              highlight={bestHighlight}
            />
          </View>
        </View>

        <View style={[styles.panel, styles.winsPanel]}>
          <Text style={panelTitleStyle}>Wins</Text>
          <View style={styles.winsContent}>
            <AchievementStat
              variant="embedded"
              prominent
              icon={<Lightning size={winsIconSize} color={GAME_COLORS.white} weight="fill" />}
              label="Wins"
              value={winsDisplay}
              scale={scale}
              highlight={winsHighlight}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

export const ScoresCard = memo(ScoresCardComponent);

const styles = StyleSheet.create({
  section: {
    marginTop: SPACING.sm,
  },
  dashboardRow: {
    alignItems: 'stretch',
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  panel: {
    backgroundColor: GAME_COLORS.bottomSheet,
    borderColor: GAME_COLORS.border,
    borderRadius: CARD_RADIUS,
    borderWidth: 1,
    minHeight: 132,
    overflow: 'hidden',
    paddingBottom: SPACING.xs,
    paddingHorizontal: SPACING.xs,
    paddingTop: SPACING.sm,
    ...CARD_ELEVATION,
  },
  progressPanel: {
    flex: PROGRESS_FLEX,
  },
  winsPanel: {
    flex: WINS_FLEX,
  },
  panelTitle: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: SPACING.xs,
    paddingHorizontal: 4,
    textTransform: 'uppercase',
  },
  progressContent: {
    alignItems: 'stretch',
    flex: 1,
    flexDirection: 'row',
  },
  divider: {
    alignSelf: 'center',
    backgroundColor: GAME_COLORS.border,
    height: '62%',
    opacity: 0.65,
    width: StyleSheet.hairlineWidth,
  },
  winsContent: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
});
