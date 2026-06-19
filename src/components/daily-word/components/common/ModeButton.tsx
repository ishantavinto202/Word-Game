import React, { memo } from 'react';
import { Pressable, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { useSettingsStore, selectLargeTextMode } from '../../stores/settingsStore';
import { LARGE_TEXT_SCALE } from '../../constants/config';

interface ModeButtonProps {
  title: string;
  subtitle: string;
  onPress: () => void;
  disabled?: boolean;
}

function ModeButtonComponent({ title, subtitle, onPress, disabled }: ModeButtonProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => ({
        backgroundColor: GAME_COLORS.secondaryDark,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        opacity: disabled ? 0.5 : pressed ? 0.85 : 1,
      })}
    >
      <Text
        style={{
          color: GAME_COLORS.white,
          fontSize: 18 * scale,
          fontWeight: '700',
        }}
      >
        {title}
      </Text>
      <Text
        style={{
          color: GAME_COLORS.secondaryLight,
          fontSize: 14 * scale,
          marginTop: 4,
        }}
      >
        {subtitle}
      </Text>
    </Pressable>
  );
}

export const ModeButton = memo(ModeButtonComponent);

interface StatCardProps {
  label: string;
  value: string;
}

function StatCardComponent({ label, value }: StatCardProps) {
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: GAME_COLORS.secondaryDark,
        borderRadius: 10,
        padding: 12,
        margin: 4,
        alignItems: 'center',
      }}
    >
      <Text style={{ color: GAME_COLORS.white, fontSize: 22 * scale, fontWeight: '700' }}>
        {value}
      </Text>
      <Text style={{ color: GAME_COLORS.secondaryLight, fontSize: 12 * scale, marginTop: 4 }}>
        {label}
      </Text>
    </View>
  );
}

export const StatCard = memo(StatCardComponent);
