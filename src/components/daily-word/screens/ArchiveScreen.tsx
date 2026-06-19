import React, { memo, useCallback, useMemo } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArchiveHeader } from '../components/archive/ArchiveHeader';
import { ArchivePuzzleList } from '../components/archive/ArchivePuzzleList';
import { ArchiveSummaryCard } from '../components/archive/ArchiveSummaryCard';
import { GAME_COLORS } from '../constants/colors';
import { LARGE_TEXT_SCALE } from '../constants/config';
import { SCREEN_HORIZONTAL_PADDING, SPACING, TYPOGRAPHY } from '../constants/typography';
import {
  formatDisplayDate,
  getArchiveDateKeys,
  getTodayKey,
} from '../utils/dateUtils';
import { puzzleProvider } from '../services/puzzleService';
import { useDailyWordHydration } from '../hooks/useHydration';
import { useSettingsStore, selectLargeTextMode } from '../stores/settingsStore';

function ArchiveScreenComponent() {
  const router = useRouter();
  useDailyWordHydration();
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const dateKeys = useMemo(() => {
    const end = getTodayKey();
    const start = puzzleProvider.getArchiveStartDateKey();
    return getArchiveDateKeys(start, end).reverse();
  }, []);

  const displayDates = useMemo(() => {
    const map: Record<string, string> = {};
    for (const dateKey of dateKeys) {
      map[dateKey] = formatDisplayDate(dateKey);
    }
    return map;
  }, [dateKeys]);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const openPuzzle = useCallback(
    (dateKey: string) => {
      router.push(`/daily-word/play?mode=archive&date=${dateKey}`);
    },
    [router],
  );

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <ArchiveHeader onBack={handleBack} />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <ArchiveSummaryCard puzzleCount={dateKeys.length} />

        <Text
          style={[
            styles.sectionTitle,
            {
              fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
            },
          ]}
        >
          All Puzzles
        </Text>

        <ArchivePuzzleList
          dateKeys={dateKeys}
          displayDates={displayDates}
          onPressPuzzle={openPuzzle}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

export const ArchiveScreen = memo(ArchiveScreenComponent);

const styles = StyleSheet.create({
  screen: {
    backgroundColor: GAME_COLORS.background,
    flex: 1,
  },
  content: {
    gap: SPACING.sm,
    paddingBottom: SPACING.lg,
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
  },
  sectionTitle: {
    color: GAME_COLORS.secondaryDark,
    fontWeight: TYPOGRAPHY.sectionTitle.fontWeight,
    letterSpacing: TYPOGRAPHY.sectionTitle.letterSpacing,
    marginTop: SPACING.xs,
  },
});
