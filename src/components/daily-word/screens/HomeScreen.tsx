import React, { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { CalendarBlank, Rows } from 'phosphor-react-native';
import { GAME_COLORS } from '../constants/colors';
import { SPACING } from '../constants/typography';
import { HomeHeader } from '../components/home/HomeHeader';
import { TodaysPuzzleCard } from '../components/home/TodaysPuzzleCard';
import { ActionCard } from '../components/home/ActionCard';
import { useDailyWordHydration } from '../hooks/useHydration';
import { puzzleProvider } from '../services/puzzleService';
import { getTodayKey } from '../utils/dateUtils';
import { loadGameSession } from '../services/persistenceService';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { useStatisticsStore, selectStatistics } from '../stores/statisticsStore';

function HomeScreenComponent() {
  const router = useRouter();
  const hydrated = useDailyWordHydration();
  const statistics = useStatisticsStore(selectStatistics);
  const [dailyCompleted, setDailyCompleted] = useState(false);
  const [dailyInProgress, setDailyInProgress] = useState(false);
  const [loading, setLoading] = useState(true);
  const today = useMemo(() => getTodayKey(), []);

  useEffect(() => {
    async function checkDaily() {
      const completed = await puzzleProvider.isDailyCompleted(today);
      const session = await loadGameSession(STORAGE_KEYS.daily(today));
      setDailyCompleted(completed || session?.status === 'won' || session?.status === 'lost');
      setDailyInProgress(
        session !== null && (session.status === 'playing' || session.status === 'paused'),
      );
      setLoading(false);
    }
    if (hydrated) {
      checkDaily();
    }
  }, [hydrated, today]);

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
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <HomeHeader
          subtitle={subtitle}
          onStatistics={goToStatistics}
          onSettings={goToSettings}
        />

        <TodaysPuzzleCard
          dailyCompleted={dailyCompleted}
          dailyInProgress={dailyInProgress}
          currentStreak={statistics.currentStreak}
          gamesWon={statistics.gamesWon}
          onPressDaily={goToDaily}
        />

        <View style={styles.actionRow}>
          <ActionCard
            title="Practice"
            subtitle="Random games"
            icon={Rows}
            onPress={goToPractice}
          />
          <ActionCard
            title="Archive"
            subtitle="Past puzzles"
            icon={CalendarBlank}
            onPress={goToArchive}
          />
        </View>
      </ScrollView>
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
    paddingBottom: SPACING.md,
    paddingHorizontal: SPACING.md,
  },
  actionRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    marginTop: SPACING.sm,
  },
});
