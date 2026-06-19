import React, { memo, useCallback, useEffect, useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Fire, Lightning } from 'phosphor-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GAME_COLORS } from '../constants/colors';
import { LARGE_TEXT_SCALE } from '../constants/config';
import { SCREEN_HORIZONTAL_PADDING, SPACING, TYPOGRAPHY } from '../constants/typography';
import { StatisticsHeader } from '../components/statistics/StatisticsHeader';
import { StreakHeroCard } from '../components/statistics/StreakHeroCard';
import { StatMetricCard } from '../components/statistics/StatMetricCard';
import { AchievementCard } from '../components/statistics/AchievementCard';
import { GuessDistributionChart } from '../components/statistics/GuessDistributionChart';
import { PlayHistoryTimeline } from '../components/statistics/PlayHistoryTimeline';
import { StatisticsEmptyState } from '../components/statistics/StatisticsEmptyState';
import { useStatisticsStore, selectStatistics } from '../stores/statisticsStore';
import { useDailyWordHydration } from '../hooks/useHydration';
import {
  calculateAverageAttempts,
  calculateWinPercentage,
} from '../utils/scoring';
import { formatSolveTime } from '../utils/dateUtils';
import { useSettingsStore, selectLargeTextMode } from '../stores/settingsStore';

function StatisticsScreenComponent() {
  const router = useRouter();
  const hydrated = useDailyWordHydration();
  const statistics = useStatisticsStore(selectStatistics);
  const refresh = useStatisticsStore((s) => s.refresh);
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  useEffect(() => {
    if (hydrated) {
      refresh();
    }
  }, [hydrated, refresh]);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const winPct = useMemo(
    () => calculateWinPercentage(statistics.gamesWon, statistics.gamesPlayed),
    [statistics.gamesWon, statistics.gamesPlayed],
  );

  const avgAttempts = useMemo(
    () => calculateAverageAttempts(statistics.totalAttemptsOnWins, statistics.gamesWon),
    [statistics.totalAttemptsOnWins, statistics.gamesWon],
  );

  const fastestSolveLabel = useMemo(() => {
    if (statistics.fastestSolveMs === null) {
      return '—';
    }
    return formatSolveTime(statistics.fastestSolveMs);
  }, [statistics.fastestSolveMs]);

  const hasPlayed = statistics.gamesPlayed > 0;

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <StatisticsHeader onBack={handleBack} />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {hasPlayed ? (
          <>
            <StreakHeroCard
              streak={statistics.currentStreak}
              gamesPlayed={statistics.gamesPlayed}
            />

            <Text
              style={[
                styles.sectionTitle,
                {
                  fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
                },
              ]}
            >
              Overview
            </Text>
            <View style={styles.metricRow}>
              <StatMetricCard
                label="Games Played"
                value={String(statistics.gamesPlayed)}
                delay={80}
              />
              <StatMetricCard
                label="Games Won"
                value={String(statistics.gamesWon)}
                delay={120}
              />
            </View>
            <View style={styles.metricRow}>
              <StatMetricCard
                label="Win Rate"
                value={`${winPct}%`}
                delay={160}
              />
              <StatMetricCard
                label="Avg Attempts"
                value={String(avgAttempts)}
                delay={200}
              />
            </View>

            <Text
              style={[
                styles.sectionTitle,
                {
                  fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
                },
              ]}
            >
              Best Achievements
            </Text>
            <View style={styles.metricRow}>
              <AchievementCard
                label="Best Streak"
                value={String(statistics.bestStreak)}
                icon={Fire}
                delay={240}
              />
              <AchievementCard
                label="Fastest Solve"
                value={fastestSolveLabel}
                icon={Lightning}
                delay={280}
              />
            </View>

            <GuessDistributionChart
              distribution={statistics.guessDistribution}
              gamesWon={statistics.gamesWon}
            />

            <PlayHistoryTimeline history={statistics.playHistory} />
          </>
        ) : (
          <>
            <StreakHeroCard streak={0} gamesPlayed={0} />
            <StatisticsEmptyState />
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

export const StatisticsScreen = memo(StatisticsScreenComponent);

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
  metricRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
});
