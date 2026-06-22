import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { CalendarBlank, DiceFive } from 'phosphor-react-native';
import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { ActionCard } from '../components/home/ActionCard';
import { HomeHeader } from '../components/home/HomeHeader';
import { TodaysPuzzleCard } from '../components/home/TodaysPuzzleCard';
import { GAME_COLORS } from '../constants/colors';
import { LARGE_TEXT_SCALE } from '../constants/config';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { SCREEN_HORIZONTAL_PADDING, SPACING, TYPOGRAPHY } from '../constants/typography';
import { useDailyWordHydration } from '../hooks/useHydration';
import { loadGameSession } from '../services/persistenceService';
import { puzzleProvider } from '../services/puzzleService';
import { selectStatistics, useStatisticsStore } from '../stores/statisticsStore';
import { selectLargeTextMode, useSettingsStore } from '../stores/settingsStore';
import { getTodayKey } from '../utils/dateUtils';

function HomeScreenComponent() {
  const router = useRouter();
  const hydrated = useDailyWordHydration();
  const statistics = useStatisticsStore(selectStatistics);
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;
  const [dailyCompleted, setDailyCompleted] = useState(false);
  const [dailyInProgress, setDailyInProgress] = useState(false);
  const [loading, setLoading] = useState(true);
  const today = useMemo(() => getTodayKey(), []);

  const refreshDailyStatus = useCallback(async () => {
    const completed = await puzzleProvider.isDailyCompleted(today);
    const session = await loadGameSession(STORAGE_KEYS.daily(today));
    setDailyCompleted(completed || session?.status === 'won' || session?.status === 'lost');
    setDailyInProgress(
      session !== null && (session.status === 'playing' || session.status === 'paused'),
    );
    setLoading(false);
  }, [today]);

  useEffect(() => {
    if (hydrated) {
      void refreshDailyStatus();
    }
  }, [hydrated, refreshDailyStatus]);

  useFocusEffect(
    useCallback(() => {
      if (hydrated) {
        void refreshDailyStatus();
      }
    }, [hydrated, refreshDailyStatus]),
  );

  const goToDaily = useCallback(() => {
    router.push('/daily-word/play?mode=daily');
  }, [router]);

  const goToPractice = useCallback(() => {
    router.push('/daily-word/play?mode=practice');
  }, [router]);

  const goToArchive = useCallback(() => {
    router.push('/daily-word/archive');
  }, [router]);

  const goToStatistics = useCallback(() => {
    router.push('/daily-word/statistics');
  }, [router]);

  const goToSettings = useCallback(() => {
    router.push('/daily-word/settings');
  }, [router]);

  const subtitle = useMemo(() => {
    if (dailyCompleted) {
      return 'Great work today.';
    }
    return 'Keep your streak alive.';
  }, [dailyCompleted]);

  if (!hydrated || loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={GAME_COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.container}>
        <HomeHeader
          subtitle={subtitle}
          onStatistics={goToStatistics}
          onSettings={goToSettings}
        />

        <TodaysPuzzleCard
          dailyCompleted={dailyCompleted}
          dailyInProgress={dailyInProgress}
          currentStreak={statistics.currentStreak}
          bestStreak={statistics.bestStreak}
          gamesWon={statistics.gamesWon}
          gamesPlayed={statistics.gamesPlayed}
          onPressDaily={goToDaily}
        />

        <View style={styles.modesSection}>
          <Text
            style={[
              styles.sectionLabel,
              {
                fontSize: TYPOGRAPHY.caption.fontSize * scale,
              },
            ]}
          >
            Game Modes
          </Text>
          <View style={styles.actionRow}>
            <ActionCard
              title="Practice Mode"
              subtitle=""
              icon={DiceFive}
              onPress={goToPractice}
              variant="button"
            />
            <ActionCard
              title="Archive Mode"
              subtitle=""
              icon={CalendarBlank}
              onPress={goToArchive}
              variant="button"
            />
          </View>
        </View>
      </View>
    </View>
  );
}

export const HomeScreen = memo(HomeScreenComponent);

const styles = StyleSheet.create({
  screen: {
    backgroundColor: GAME_COLORS.background,
    flex: 1,
  },
  loading: {
    alignItems: 'center',
    backgroundColor: GAME_COLORS.background,
    flex: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    paddingBottom: SPACING.sm,
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
  },
  modesSection: {
    gap: SPACING.xs,
    marginTop: SPACING.md,
  },
  sectionLabel: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  actionRow: {
    alignSelf: 'stretch',
    gap: SPACING.xs,
    width: '100%',
  },
});
