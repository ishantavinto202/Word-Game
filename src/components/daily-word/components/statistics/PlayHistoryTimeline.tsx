import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { format } from 'date-fns';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { CheckCircle, XCircle } from 'phosphor-react-native';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { CARD_PADDING, CARD_RADIUS, CARD_SHADOW, SPACING, TYPOGRAPHY } from '../../constants/typography';
import type { PlayHistoryEntry } from '../../types';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

interface PlayHistoryItemProps {
  entry: PlayHistoryEntry;
  isLast: boolean;
  scale: number;
}

function PlayHistoryItemComponent({ entry, isLast, scale }: PlayHistoryItemProps) {
  const Icon = entry.won ? CheckCircle : XCircle;
  const iconColor = entry.won ? GAME_COLORS.primary : GAME_COLORS.secondaryLight;
  const resultLabel = entry.won ? 'Win' : 'Loss';
  const attemptsLabel = entry.won
    ? `${entry.attempts} ${entry.attempts === 1 ? 'guess' : 'guesses'}`
    : `${entry.attempts} tries`;
  const dateLabel = format(new Date(entry.completedAt), 'MMM d');

  return (
    <View style={styles.itemRow}>
      <View style={styles.timelineCol}>
        <View style={[styles.dot, entry.won ? styles.dotWin : styles.dotLoss]} />
        {!isLast && <View style={styles.line} />}
      </View>
      <View style={styles.itemContent}>
        <View style={styles.itemHeader}>
          <View style={styles.resultBadge}>
            <Icon size={16 * scale} color={iconColor} weight="fill" />
            <Text style={[styles.resultText, { fontSize: TYPOGRAPHY.body.fontSize * scale }]}>
              {resultLabel}
            </Text>
          </View>
          <Text style={[styles.dateText, { fontSize: TYPOGRAPHY.caption.fontSize * scale }]}>
            {dateLabel}
          </Text>
        </View>
        <Text style={[styles.attemptsText, { fontSize: TYPOGRAPHY.caption.fontSize * scale }]}>
          {attemptsLabel}
        </Text>
      </View>
    </View>
  );
}

const PlayHistoryItem = memo(PlayHistoryItemComponent);

interface PlayHistoryTimelineProps {
  history: PlayHistoryEntry[];
}

function PlayHistoryTimelineComponent({ history }: PlayHistoryTimelineProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <Animated.View entering={FadeInDown.duration(450).delay(400)} style={styles.card}>
      <Text
        style={[
          styles.title,
          {
            fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
          },
        ]}
      >
        Recent Games
      </Text>
      {history.length === 0 ? (
        <Text
          style={[
            styles.emptyText,
            {
              fontSize: TYPOGRAPHY.body.fontSize * scale,
            },
          ]}
        >
          Your last 7 games will appear here.
        </Text>
      ) : (
        <View style={styles.list}>
          {history.map((entry, index) => (
            <PlayHistoryItem
              key={`${entry.completedAt}-${entry.puzzleKey}`}
              entry={entry}
              isLast={index === history.length - 1}
              scale={scale}
            />
          ))}
        </View>
      )}
    </Animated.View>
  );
}

export const PlayHistoryTimeline = memo(PlayHistoryTimelineComponent);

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
  list: {
    gap: SPACING.xs,
  },
  itemRow: {
    flexDirection: 'row',
    minHeight: 52,
  },
  timelineCol: {
    alignItems: 'center',
    marginRight: SPACING.sm,
    width: 16,
  },
  dot: {
    borderRadius: 6,
    height: 12,
    marginTop: 4,
    width: 12,
  },
  dotWin: {
    backgroundColor: GAME_COLORS.primary,
  },
  dotLoss: {
    backgroundColor: GAME_COLORS.secondaryLight,
  },
  line: {
    backgroundColor: GAME_COLORS.border,
    flex: 1,
    marginTop: 4,
    width: 2,
  },
  itemContent: {
    flex: 1,
    paddingBottom: SPACING.sm,
  },
  itemHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resultBadge: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  resultText: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '800',
  },
  dateText: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
  },
  attemptsText: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    marginTop: 2,
  },
});
