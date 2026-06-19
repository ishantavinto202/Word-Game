import React, { memo, useCallback } from 'react';
import { Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'phosphor-react-native';
import { GAME_COLORS } from '../constants/colors';
import { useSettingsStore, selectSettings, selectLargeTextMode } from '../stores/settingsStore';
import { useDailyWordHydration } from '../hooks/useHydration';
import { LARGE_TEXT_SCALE } from '../constants/config';

interface SettingRowProps {
  label: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  scale: number;
  subtitle?: string;
}

const SettingRow = memo(function SettingRow({
  label,
  value,
  onValueChange,
  scale,
  subtitle,
}: SettingRowProps) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E5E5',
      }}
    >
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 16 * scale, color: GAME_COLORS.secondaryDark, fontWeight: '600' }}>
          {label}
        </Text>
        {subtitle && (
          <Text style={{ fontSize: 13 * scale, color: GAME_COLORS.secondaryLight, marginTop: 2 }}>
            {subtitle}
          </Text>
        )}
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: GAME_COLORS.secondaryLight, true: GAME_COLORS.primary }}
      />
    </View>
  );
});

function SettingsScreenComponent() {
  const router = useRouter();
  useDailyWordHydration();
  const settings = useSettingsStore(selectSettings);
  const updateSetting = useSettingsStore((s) => s.updateSetting);
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const toggle = useCallback(
    (key: keyof typeof settings) => (value: boolean) => {
      updateSetting(key, value);
    },
    [updateSetting],
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: GAME_COLORS.background }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
          backgroundColor: GAME_COLORS.secondaryDark,
        }}
      >
        <Pressable onPress={() => router.back()}>
          <ArrowLeft size={24 * scale} color={GAME_COLORS.white} />
        </Pressable>
        <Text
          style={{
            flex: 1,
            textAlign: 'center',
            color: GAME_COLORS.white,
            fontSize: 18 * scale,
            fontWeight: '700',
            marginRight: 24,
          }}
        >
          Settings
        </Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <SettingRow
          label="Sound"
          value={settings.soundEnabled}
          onValueChange={toggle('soundEnabled')}
          scale={scale}
        />
        <SettingRow
          label="Music"
          value={settings.musicEnabled}
          onValueChange={toggle('musicEnabled')}
          scale={scale}
        />
        <SettingRow
          label="Haptics"
          value={settings.hapticsEnabled}
          onValueChange={toggle('hapticsEnabled')}
          scale={scale}
        />
        <SettingRow
          label="Large Text"
          value={settings.largeTextMode}
          onValueChange={toggle('largeTextMode')}
          scale={scale}
        />
        <SettingRow
          label="Notifications"
          value={settings.notificationsEnabled}
          onValueChange={toggle('notificationsEnabled')}
          scale={scale}
          subtitle="Requires backend integration"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

export const SettingsScreen = memo(SettingsScreenComponent);
