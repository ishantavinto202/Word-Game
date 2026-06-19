import React, { memo, useCallback, useEffect, useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GAME_COLORS } from '../constants/colors';
import { LARGE_TEXT_SCALE } from '../constants/config';
import {
  SCREEN_HORIZONTAL_PADDING,
  SECTION_LABEL,
  SPACING,
  TYPOGRAPHY,
} from '../constants/typography';
import { Header } from '../Header';
import { GameBoard } from '../components/board/GameBoard';
import { HintSection } from '../components/hints/HintSection';
import { GameKeyboard } from '../components/keyboard/GameKeyboard';
import { VictoryOverlay } from '../components/overlays/VictoryOverlay';
import { DefeatOverlay } from '../components/overlays/DefeatOverlay';
import { useGameStore } from '../stores/gameStore';
import { useGameActions } from '../hooks/useGameActions';
import { useGameTimer } from '../hooks/useGameTimer';
import { useDailyWordHydration } from '../hooks/useHydration';
import { useSettingsStore, selectLargeTextMode } from '../stores/settingsStore';
import type { GameMode } from '../types';
import { puzzleProvider } from '../services/puzzleService';

function GameScreenComponent() {
  const router = useRouter();
  const params = useLocalSearchParams<{ mode?: string; date?: string }>();
  const hydrated = useDailyWordHydration();
  const loadOrCreateGame = useGameStore((s) => s.loadOrCreateGame);
  const gameHydrated = useGameStore((s) => s.hydrated);
  const status = useGameStore((s) => s.status);
  const isSubmitting = useGameStore((s) => s.isSubmitting);
  const lastResult = useGameStore((s) => s.lastResult);
  const clearLastResult = useGameStore((s) => s.clearLastResult);
  const answer = useGameStore((s) => s.answer);
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const { onKeyPress, useHint } = useGameActions();

  const gameMode: GameMode =
    params.mode === 'practice' || params.mode === 'archive' ? params.mode : 'daily';
  const dateKey = params.date;

  const title = useMemo(() => {
    if (gameMode === 'practice') return 'Practice Mode';
    if (gameMode === 'archive' && dateKey) {
      return puzzleProvider.getPuzzle('archive', dateKey).dateLabel;
    }
    return 'Daily Challenge';
  }, [gameMode, dateKey]);

  useEffect(() => {
    if (hydrated) {
      loadOrCreateGame(gameMode, dateKey);
    }
  }, [hydrated, gameMode, dateKey, loadOrCreateGame]);

  const timerActive = status === 'playing';
  useGameTimer(timerActive);

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const handlePlayPractice = useCallback(() => {
    clearLastResult();
    router.replace('/daily-word/play?mode=practice');
  }, [clearLastResult, router]);

  const handleBackHome = useCallback(() => {
    clearLastResult();
    router.replace('/');
  }, [clearLastResult, router]);

  const keyboardDisabled = status !== 'playing' || isSubmitting;

  if (!hydrated || !gameHydrated) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={GAME_COLORS.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <Header title={title} onBack={handleBack} />
      <View style={styles.content}>
        <View style={styles.metaRow}>
          <Text
            style={[
              styles.metaLabel,
              {
                fontSize: TYPOGRAPHY.caption.fontSize * scale,
              },
            ]}
          >
            5 letters · 6 tries
          </Text>
        </View>

        <View style={styles.boardStage}>
          <GameBoard />
        </View>

        <HintSection onUseHint={useHint} />

        {(status === 'won' || status === 'lost') && (
          <Text
            style={[
              styles.answerText,
              {
                fontSize: TYPOGRAPHY.caption.fontSize * scale,
              },
            ]}
          >
            Answer: {answer.toUpperCase()}
          </Text>
        )}

        <GameKeyboard onKeyPress={onKeyPress} disabled={keyboardDisabled} />
      </View>

      <VictoryOverlay
        visible={status === 'won' && lastResult !== null}
        result={lastResult}
        onPlayPractice={handlePlayPractice}
        onBackHome={handleBackHome}
      />
      <DefeatOverlay
        visible={status === 'lost' && lastResult !== null}
        result={lastResult}
        onTryPractice={handlePlayPractice}
        onBackHome={handleBackHome}
      />
    </SafeAreaView>
  );
}

export const GameScreen = memo(GameScreenComponent);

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
  content: {
    flex: 1,
  },
  metaRow: {
    paddingHorizontal: SCREEN_HORIZONTAL_PADDING,
    paddingBottom: SPACING.xs,
  },
  metaLabel: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: SECTION_LABEL.fontWeight,
    letterSpacing: SECTION_LABEL.letterSpacing,
    textAlign: 'center',
    textTransform: SECTION_LABEL.textTransform,
  },
  boardStage: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: SPACING.sm,
  },
  answerText: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: TYPOGRAPHY.caption.fontWeight,
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
});
