import React, { memo } from 'react';
import { Modal, ScrollView, Text, View } from 'react-native';
import { formatSolveTime } from '../../utils/dateUtils';
import type { CompletedGameResult } from '../../types';
import { ConfettiCelebration } from '../animations/ConfettiCelebration';
import { GameButton } from '../common/GameButton';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';
import { useStatisticsStore, selectStatistics } from '../../stores/statisticsStore';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { overlayStyles as styles } from './overlayStyles';

interface VictoryOverlayProps {
  visible: boolean;
  result: CompletedGameResult | null;
  onPlayPractice: () => void;
  onBackHome: () => void;
}

function VictoryOverlayComponent({
  visible,
  result,
  onPlayPractice,
  onBackHome,
}: VictoryOverlayProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const statistics = useStatisticsStore(selectStatistics);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  if (!result) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <ConfettiCelebration active={visible} />
        <ScrollView
          bounces={false}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.card}>
            <Text style={[styles.eyebrow, { fontSize: 12 * scale }]}>Solved Word</Text>
            <Text style={[styles.wordPrimary, { fontSize: 40 * scale }]}>
              {result.answer.toUpperCase()}
            </Text>

            <View style={styles.results}>
              <ResultRow label="Score" value={String(result.score)} scale={scale} />
              <ResultRow label="Attempts" value={String(result.attempts)} scale={scale} />
              <ResultRow label="Streak" value={String(statistics.currentStreak)} scale={scale} />
              <ResultRow label="Time" value={formatSolveTime(result.elapsedMs)} scale={scale} />
            </View>

            <View style={styles.buttonStack}>
              <GameButton label="Play Again" onPress={onPlayPractice} scale={scale} />
              <GameButton
                label="Home"
                onPress={onBackHome}
                variant="secondary"
                scale={scale}
              />
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const ResultRow = memo(function ResultRow({
  label,
  value,
  scale,
}: {
  label: string;
  value: string;
  scale: number;
}) {
  return (
    <View style={styles.resultRow}>
      <Text style={[styles.resultLabel, { fontSize: 14 * scale }]}>{label}</Text>
      <Text style={[styles.resultValue, { fontSize: 16 * scale }]}>{value}</Text>
    </View>
  );
});

export const VictoryOverlay = memo(VictoryOverlayComponent);
