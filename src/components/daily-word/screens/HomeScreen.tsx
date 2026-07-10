import { useRouter } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DailyPuzzleCTA } from '../components/home/DailyPuzzleCTA';
import { HomeHeader } from '../components/home/HomeHeader';
import { NextPuzzleCountdown } from '../components/home/NextPuzzleCountdown';
import { ScoresCard } from '../components/home/ScoresCard';
import { TestingCard } from '../components/home/TestingCard';
import { TodaysPuzzleCard } from '../components/home/TodaysPuzzleCard';
import { GAME_COLORS } from '../constants/colors';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { SCREEN_HORIZONTAL_PADDING, SPACING, PRIMARY_BUTTON_HEIGHT } from '../constants/typography';
import { useDailyWordHydration } from '../hooks/useHydration';
import { loadGameSession } from '../services/persistenceService';
import { puzzleProvider } from '../services/puzzleService';
import { selectStatistics, useStatisticsStore } from '../stores/statisticsStore';
import { selectUnlimitedDailyPlays, useSettingsStore } from '../stores/settingsStore';
import { useGameStore } from '../stores/gameStore';
import { getTodayKey } from '../utils/dateUtils';
import {
  getSessionGuessCount,
  hasSessionProgress,
  isSessionCompleted,
} from '../utils/sessionUtils';

function HomeScreenComponent() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const hydrated = useDailyWordHydration();
  const statistics = useStatisticsStore(selectStatistics);
  const unlimitedDailyPlays = useSettingsStore(selectUnlimitedDailyPlays);
  const replayUnlimitedDaily = useGameStore((s) => s.replayUnlimitedDaily);
  const [dailyCompleted, setDailyCompleted] = useState(false);
  const [dailyInProgress, setDailyInProgress] = useState(false);
  const [dailyGuessCount, setDailyGuessCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const today = useMemo(() => getTodayKey(), []);

  const refreshDailyStatus = useCallback(async () => {
    const completed = await puzzleProvider.isDailyCompleted(today);
    const session = await loadGameSession(STORAGE_KEYS.daily(today));
    const guessCount = getSessionGuessCount(session);
    const isCompleted = completed || isSessionCompleted(session);
    const hasProgress = !isCompleted && hasSessionProgress(session);

    setDailyCompleted(isCompleted);
    setDailyInProgress(hasProgress);
    setDailyGuessCount(guessCount);
    setLoading(false);
  }, [today]);

  useEffect(() => {
    if (hydrated) {
      void refreshDailyStatus();
    }
  }, [hydrated, refreshDailyStatus, unlimitedDailyPlays]);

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

  const handleDailyCTA = useCallback(async () => {
    if (unlimitedDailyPlays && dailyCompleted) {
      await replayUnlimitedDaily();
      router.push('/daily-word/play?mode=daily');
      return;
    }
    goToDaily();
  }, [unlimitedDailyPlays, dailyCompleted, replayUnlimitedDaily, router, goToDaily]);

  const goToStatistics = useCallback(() => {
    router.push('/daily-word/statistics');
  }, [router]);

  const goToSettings = useCallback(() => {
    router.push('/daily-word/settings');
  }, [router]);

  const subtitle = useMemo(() => {
    if (dailyCompleted && unlimitedDailyPlays) {
      return 'Ready for another round.';
    }
    if (dailyCompleted) {
      return 'Great work today.';
    }
    return 'Keep your streak alive.';
  }, [dailyCompleted, unlimitedDailyPlays]);

  const scrollBottomPadding = useMemo(
    () => PRIMARY_BUTTON_HEIGHT + SPACING.sm * 2 + insets.bottom,
    [insets.bottom],
  );

  const ctaBottomPadding = useMemo(
    () => insets.bottom + SPACING.sm,
    [insets.bottom],
  );

  if (!hydrated || loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={GAME_COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: scrollBottomPadding }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <HomeHeader
            subtitle={subtitle}
            onStatistics={goToStatistics}
            onSettings={goToSettings}
          />

          <TodaysPuzzleCard
            dailyCompleted={dailyCompleted}
            dailyInProgress={dailyInProgress}
            guessCount={dailyGuessCount}
            unlimitedDailyPlays={unlimitedDailyPlays}
          />

          <ScoresCard
            currentStreak={statistics.currentStreak}
            bestStreak={statistics.bestStreak}
            gamesWon={statistics.gamesWon}
            gamesPlayed={statistics.gamesPlayed}
          />

          <TestingCard />

          {dailyCompleted && !unlimitedDailyPlays && <NextPuzzleCountdown />}
        </View>
      </ScrollView>

      <View style={[styles.ctaContainer, { paddingBottom: ctaBottomPadding }]}>
        <DailyPuzzleCTA
          dailyCompleted={dailyCompleted}
          dailyInProgress={dailyInProgress}
          unlimitedDailyPlays={unlimitedDailyPlays}
          onPress={handleDailyCTA}
        />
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
  },
  ctaContainer: {
    backgroundColor: GAME_COLORS.background,
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
    paddingTop: SPACING.sm,
  },
});
