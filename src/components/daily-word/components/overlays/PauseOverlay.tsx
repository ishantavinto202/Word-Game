import React, { memo } from 'react';
import { Modal, Text, View } from 'react-native';
import { GameButton } from '../common/GameButton';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';
import { LARGE_TEXT_SCALE } from '../../constants/config';
import { TYPOGRAPHY } from '../../constants/typography';
import { overlayStyles as styles } from './overlayStyles';

interface PauseOverlayProps {
  visible: boolean;
  onResume: () => void;
  onRestart: () => void;
  onSettings: () => void;
  onExit: () => void;
}

function PauseOverlayComponent({
  visible,
  onResume,
  onRestart,
  onSettings,
  onExit,
}: PauseOverlayProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.centeredContent}>
        <View style={styles.card}>
          <Text
            style={[
              styles.modalTitle,
              {
                fontSize: TYPOGRAPHY.sectionTitle.fontSize * scale,
              },
            ]}
          >
            Paused
          </Text>
          <View style={styles.buttonStack}>
            <GameButton label="Resume" onPress={onResume} scale={scale} />
            <GameButton label="Restart" onPress={onRestart} variant="secondary" scale={scale} />
            <GameButton label="Settings" onPress={onSettings} variant="secondary" scale={scale} />
            <GameButton label="Exit" onPress={onExit} variant="secondary" scale={scale} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

export const PauseOverlay = memo(PauseOverlayComponent);
