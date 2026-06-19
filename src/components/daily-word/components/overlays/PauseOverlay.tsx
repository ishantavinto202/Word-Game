import React, { memo } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';
import { LARGE_TEXT_SCALE } from '../../constants/config';

interface OverlayButtonProps {
  label: string;
  onPress: () => void;
  primary?: boolean;
  scale: number;
}

const OverlayButton = memo(function OverlayButton({
  label,
  onPress,
  primary,
  scale,
}: OverlayButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{
        backgroundColor: primary ? GAME_COLORS.primary : GAME_COLORS.secondaryDark,
        borderRadius: 10,
        paddingVertical: 14,
        marginBottom: 10,
        alignItems: 'center',
      }}
    >
      <Text style={{ color: GAME_COLORS.white, fontSize: 16 * scale, fontWeight: '600' }}>
        {label}
      </Text>
    </Pressable>
  );
});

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
      <View
        style={{
          flex: 1,
          backgroundColor: GAME_COLORS.overlay,
          justifyContent: 'center',
          alignItems: 'center',
          padding: 24,
        }}
      >
        <View
          style={{
            backgroundColor: GAME_COLORS.white,
            borderRadius: 16,
            padding: 24,
            width: '100%',
            maxWidth: 320,
          }}
        >
          <Text
            style={{
              fontSize: 22 * scale,
              fontWeight: '700',
              color: GAME_COLORS.secondaryDark,
              textAlign: 'center',
              marginBottom: 20,
            }}
          >
            Paused
          </Text>
          <OverlayButton label="Resume" onPress={onResume} primary scale={scale} />
          <OverlayButton label="Restart" onPress={onRestart} scale={scale} />
          <OverlayButton label="Settings" onPress={onSettings} scale={scale} />
          <OverlayButton label="Exit" onPress={onExit} scale={scale} />
        </View>
      </View>
    </Modal>
  );
}

export const PauseOverlay = memo(PauseOverlayComponent);
