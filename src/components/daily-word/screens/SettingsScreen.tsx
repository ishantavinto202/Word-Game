import React, { memo, useCallback } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Bell,
  MusicNote,
  SpeakerHigh,
  TextAa,
  Vibrate,
} from 'phosphor-react-native';
import { GAME_COLORS } from '../constants/colors';
import { LARGE_TEXT_SCALE } from '../constants/config';
import { TYPOGRAPHY } from '../constants/typography';
import { SettingsHeader } from '../components/settings/SettingsHeader';
import { SettingRow, SETTING_ICON_SIZE } from '../components/settings/SettingRow';
import { SettingsGroup, SETTINGS_CONTAINER_MARGIN } from '../components/settings/SettingsGroup';
import { useSettingsStore, selectSettings, selectLargeTextMode } from '../stores/settingsStore';
import { useDailyWordHydration } from '../hooks/useHydration';

const APP_VERSION = '1.0.0';

function SettingsScreenComponent() {
  const router = useRouter();
  useDailyWordHydration();
  const settings = useSettingsStore(selectSettings);
  const updateSetting = useSettingsStore((s) => s.updateSetting);
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const handleBack = useCallback(() => {
    router.back();
  }, [router]);

  const toggle = useCallback(
    (key: keyof typeof settings) => (value: boolean) => {
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      updateSetting(key, value);
    },
    [updateSetting],
  );

  const iconColor = GAME_COLORS.secondaryLight;
  const iconSize = SETTING_ICON_SIZE * scale;

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <SettingsHeader onBack={handleBack} />
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <SettingsGroup
          scale={scale}
          audioSection={
            <>
              <SettingRow
                label="Sound"
                icon={<SpeakerHigh size={iconSize} color={iconColor} weight="regular" />}
                value={settings.soundEnabled}
                onValueChange={toggle('soundEnabled')}
                scale={scale}
              />
              <SettingRow
                label="Music"
                icon={<MusicNote size={iconSize} color={iconColor} weight="regular" />}
                value={settings.musicEnabled}
                onValueChange={toggle('musicEnabled')}
                scale={scale}
              />
              <SettingRow
                label="Haptics"
                icon={<Vibrate size={iconSize} color={iconColor} weight="regular" />}
                value={settings.hapticsEnabled}
                onValueChange={toggle('hapticsEnabled')}
                scale={scale}
                isLast
              />
            </>
          }
          accessibilitySection={
            <SettingRow
              label="Large Text"
              icon={<TextAa size={iconSize} color={iconColor} weight="regular" />}
              value={settings.largeTextMode}
              onValueChange={toggle('largeTextMode')}
              scale={scale}
              isLast
            />
          }
          systemSection={
            <SettingRow
              label="Notifications"
              icon={<Bell size={iconSize} color={iconColor} weight="regular" />}
              value={settings.notificationsEnabled}
              onValueChange={toggle('notificationsEnabled')}
              scale={scale}
              disabled
              helperText="Coming soon"
              isLast
            />
          }
        />

        <View style={styles.footer}>
          <Text
            style={[
              styles.footerText,
              {
                fontSize: TYPOGRAPHY.caption.fontSize * scale,
              },
            ]}
          >
            Word Game · v{APP_VERSION}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export const SettingsScreen = memo(SettingsScreenComponent);

const styles = StyleSheet.create({
  screen: {
    backgroundColor: GAME_COLORS.background,
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 32,
    paddingHorizontal: SETTINGS_CONTAINER_MARGIN,
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 32,
  },
  footerText: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '500',
    letterSpacing: 0.2,
    opacity: 0.7,
  },
});
