import React, { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { TYPOGRAPHY } from '../../constants/typography';
import { GameToggle } from './GameToggle';

const ROW_HEIGHT = 62;
const ICON_SIZE = 20;

interface SettingRowProps {
  label: string;
  icon: React.ReactNode;
  value: boolean;
  onValueChange: (value: boolean) => void;
  scale: number;
  disabled?: boolean;
  helperText?: string;
  isLast?: boolean;
}

function SettingRowComponent({
  label,
  icon,
  value,
  onValueChange,
  scale,
  disabled = false,
  helperText,
  isLast = false,
}: SettingRowProps) {
  return (
    <View
      style={[
        styles.row,
        !isLast && styles.rowBorder,
        disabled && styles.rowDisabled,
      ]}
      accessibilityState={{ disabled }}
    >
      <View style={styles.left}>
        <View style={styles.iconSlot}>{icon}</View>
        <View style={styles.labelGroup}>
          <Text
            style={[
              styles.label,
              {
                fontSize: TYPOGRAPHY.body.fontSize * scale,
              },
              disabled && styles.labelDisabled,
            ]}
          >
            {label}
          </Text>
          {helperText ? (
            <Text
              style={[
                styles.helperText,
                {
                  fontSize: TYPOGRAPHY.caption.fontSize * scale,
                },
              ]}
            >
              {helperText}
            </Text>
          ) : null}
        </View>
      </View>
      <GameToggle
        value={value}
        onValueChange={onValueChange}
        disabled={disabled}
        accessibilityLabel={label}
      />
    </View>
  );
}

export const SettingRow = memo(SettingRowComponent);

export const SETTING_ICON_SIZE = ICON_SIZE;

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    height: ROW_HEIGHT,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },
  rowBorder: {
    borderBottomColor: GAME_COLORS.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowDisabled: {
    opacity: 0.55,
  },
  left: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    marginRight: 12,
  },
  iconSlot: {
    alignItems: 'center',
    height: 24,
    justifyContent: 'center',
    marginRight: 12,
    width: 24,
  },
  labelGroup: {
    flex: 1,
    justifyContent: 'center',
  },
  label: {
    color: GAME_COLORS.primaryForeground,
    fontWeight: TYPOGRAPHY.body.fontWeight,
  },
  labelDisabled: {
    color: GAME_COLORS.secondaryLight,
  },
  helperText: {
    color: GAME_COLORS.secondaryLight,
    fontWeight: '500',
    marginTop: 2,
    opacity: 0.85,
  },
});
