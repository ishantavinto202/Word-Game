import React, { memo, useCallback } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArchiveCalendar } from '../components/archive/ArchiveCalendar';
import { ArchiveHeader } from '../components/archive/ArchiveHeader';
import { ArchivePuzzleDetailsCard } from '../components/archive/ArchivePuzzleDetailsCard';
import { GAME_COLORS } from '../constants/colors';
import {
  CARD_ELEVATION,
  CONTAINER_RADIUS,
  SCREEN_HORIZONTAL_PADDING,
  SPACING,
} from '../constants/typography';
import { useArchiveCalendar } from '../hooks/useArchiveCalendar';
import { useDailyWordHydration } from '../hooks/useHydration';

function ArchiveScreenComponent() {
  const router = useRouter();
  useDailyWordHydration();

  const {
    todayKey,
    visibleMonth,
    selectedDateKey,
    selectedStatus,
    statuses,
    weeks,
    loading,
    canGoPrevious,
    canGoNext,
    monthHasPuzzles,
    goToPreviousMonth,
    goToNextMonth,
    selectDate,
    isDateAvailable,
  } = useArchiveCalendar();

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
        <View style={styles.panel}>
          <ArchiveCalendar
            visibleMonth={visibleMonth}
            weeks={weeks}
            todayKey={todayKey}
            selectedDateKey={selectedDateKey}
            statuses={statuses}
            loading={loading}
            canGoPrevious={canGoPrevious}
            canGoNext={canGoNext}
            isDateAvailable={isDateAvailable}
            onPreviousMonth={goToPreviousMonth}
            onNextMonth={goToNextMonth}
            onSelectDate={selectDate}
          />

          <View style={styles.divider} />

          <ArchivePuzzleDetailsCard
            dateKey={selectedDateKey}
            status={selectedStatus}
            monthHasPuzzles={monthHasPuzzles}
            onAction={openPuzzle}
          />
        </View>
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
    paddingBottom: SPACING.lg,
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
  },
  panel: {
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: CONTAINER_RADIUS,
    borderWidth: 1,
    overflow: 'hidden',
    ...CARD_ELEVATION,
  },
  divider: {
    backgroundColor: GAME_COLORS.border,
    height: 1,
    marginHorizontal: SPACING.sm,
  },
});
