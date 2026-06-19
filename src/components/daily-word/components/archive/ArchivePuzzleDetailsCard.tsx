import {
  CalendarBlank,
  CheckCircle,
  Clock,
  PuzzlePiece,
  XCircle,
} from 'phosphor-react-native';
import React, { memo, useCallback, useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GameButton } from '../common/GameButton';
import { GAME_COLORS } from '../../constants/colors';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { SPACING, TYPOGRAPHY } from '../../constants/typography';
import type { ArchivePuzzleStatus } from '../../types';
import {
  getArchiveActionLabel,
  getArchiveStatusDescription,
  getArchiveStatusHeadline,
} from '../../utils/archiveUtils';
import { formatDisplayDate } from '../../utils/dateUtils';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';

interface ArchivePuzzleDetailsCardProps {
  dateKey: string | null;
  status: ArchivePuzzleStatus | null;
  monthHasPuzzles: boolean;
  onAction: (dateKey: string) => void;
}

function StatusIcon({
  status,
  scale,
}: {
  status: ArchivePuzzleStatus;
  scale: number;
}) {
  const size = 28 * scale;

  switch (status) {
    case 'won':
      return <CheckCircle size={size} color={GAME_COLORS.primary} weight="fill" />;
    case 'lost':
      return <XCircle size={size} color={GAME_COLORS.secondaryLight} weight="fill" />;
    case 'in_progress':
      return <Clock size={size} color={GAME_COLORS.misplaced} weight="fill" />;
    default:
      return <PuzzlePiece size={size} color={GAME_COLORS.secondaryLight} weight="fill" />;
  }
}

function ArchivePuzzleDetailsCardComponent({
  dateKey,
  status,
  monthHasPuzzles,
  onAction,
}: ArchivePuzzleDetailsCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const handleAction = useCallback(() => {
    if (dateKey) {
      onAction(dateKey);
    }
  }, [dateKey, onAction]);

  const emptyContent = useMemo(() => {
    if (!monthHasPuzzles) {
      return {
        title: 'No puzzles this month',
        body: 'Browse another month to find available daily puzzles.',
      };
    }

    return {
      title: 'Select a date',
      body: 'Choose a day on the calendar to preview and play a past daily puzzle.',
    };
  }, [monthHasPuzzles]);

  if (!dateKey || !status) {
    return (
      <View style={styles.section}>
        <View style={styles.emptyRow}>
          <CalendarBlank
            size={22 * scale}
            color={GAME_COLORS.secondaryLight}
            weight="fill"
          />
          <View style={styles.emptyCopy}>
            <Text
              style={[
                styles.emptyTitle,
                {
                  fontSize: TYPOGRAPHY.body.fontSize * scale,
                },
              ]}
            >
              {emptyContent.title}
            </Text>
            <Text
              style={[
                styles.emptyBody,
                {
                  fontSize: TYPOGRAPHY.caption.fontSize * scale,
                },
              ]}
            >
              {emptyContent.body}
            </Text>
          </View>
        </View>
      </View>
    );
  }

  const actionLabel = getArchiveActionLabel(status);
  const headline = getArchiveStatusHeadline(status);
  const description = getArchiveStatusDescription(status);
  const displayDate = formatDisplayDate(dateKey);

  return (
    <View style={styles.section}>
      <View style={styles.detailsRow}>
        <StatusIcon status={status} scale={scale} />
        <View style={styles.detailsCopy}>
          <Text
            style={[
              styles.dateTitle,
              {
                fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
              },
            ]}
          >
            {displayDate}
          </Text>
          <Text
            style={[
              styles.statusHeadline,
              {
                fontSize: TYPOGRAPHY.body.fontSize * scale * 0.94,
              },
            ]}
          >
            {headline}
            <Text style={styles.statusMeta}>{' · Daily Puzzle'}</Text>
          </Text>
          <Text
            style={[
              styles.statusDescription,
              {
                fontSize: TYPOGRAPHY.caption.fontSize * scale,
              },
            ]}
          >
            {description}
          </Text>
        </View>
      </View>

      <View style={styles.actionWrap}>
        <GameButton
          label={actionLabel}
          onPress={handleAction}
          scale={scale}
          accessibilityLabel={`${actionLabel} puzzle for ${displayDate}`}
        />
      </View>
    </View>
  );
}

export const ArchivePuzzleDetailsCard = memo(ArchivePuzzleDetailsCardComponent);

const styles = StyleSheet.create({
  section: {
    paddingBottom: SPACING.sm,
    paddingHorizontal: SPACING.sm,
    paddingTop: SPACING.xs,
  },
  detailsRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  detailsCopy: {
    flex: 1,
    minWidth: 0,
  },
  dateTitle: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: TYPOGRAPHY.sectionTitle.fontWeight,
    letterSpacing: TYPOGRAPHY.sectionTitle.letterSpacing,
  },
  statusHeadline: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '700',
    marginTop: 2,
  },
  statusMeta: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.body.fontWeight,
  },
  statusDescription: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    lineHeight: 18,
    marginTop: 4,
  },
  actionWrap: {
    marginTop: SPACING.sm,
  },
  emptyRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: SPACING.xs,
  },
  emptyCopy: {
    flex: 1,
    minWidth: 0,
  },
  emptyTitle: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: '700',
  },
  emptyBody: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    lineHeight: 18,
    marginTop: 2,
  },
});
