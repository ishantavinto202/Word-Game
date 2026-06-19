import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';

const CONTAINER_RADIUS = 20;
const CONTAINER_MARGIN = 20;

interface SettingsSectionProps {
  title: string;
  scale: number;
  children: React.ReactNode;
  isFirst?: boolean;
}

const SettingsSection = memo(function SettingsSection({
  title,
  scale,
  children,
  isFirst = false,
}: SettingsSectionProps) {
  return (
    <View style={!isFirst ? styles.sectionSpacing : undefined}>
      <Text
        style={[
          styles.sectionTitle,
          {
            fontSize: TYPOGRAPHY.caption.fontSize * scale,
          },
        ]}
      >
        {title}
      </Text>
      <View>{children}</View>
    </View>
  );
});

interface SettingsGroupProps {
  scale: number;
  audioSection: React.ReactNode;
  accessibilitySection: React.ReactNode;
  systemSection: React.ReactNode;
}

function SettingsGroupComponent({
  scale,
  audioSection,
  accessibilitySection,
  systemSection,
}: SettingsGroupProps) {
  return (
    <View style={styles.container}>
      <SettingsSection title="Audio" scale={scale} isFirst>
        {audioSection}
      </SettingsSection>
      <SettingsSection title="Accessibility" scale={scale}>
        {accessibilitySection}
      </SettingsSection>
      <SettingsSection title="System" scale={scale}>
        {systemSection}
      </SettingsSection>
    </View>
  );
}

export const SettingsGroup = memo(SettingsGroupComponent);

export const SETTINGS_CONTAINER_MARGIN = CONTAINER_MARGIN;

const styles = StyleSheet.create({
  container: {
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: CONTAINER_RADIUS,
    borderWidth: 1,
    overflow: 'hidden',
    paddingBottom: 4,
    paddingTop: 16,
  },
  sectionSpacing: {
    marginTop: 16,
  },
  sectionTitle: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 4,
    paddingHorizontal: 16,
    textTransform: 'uppercase',
  },
});
