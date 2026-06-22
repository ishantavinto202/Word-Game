import React, { memo } from 'react';
import { StatusBar } from 'expo-status-bar';

function ThemeStatusBarComponent() {
  return <StatusBar style="light" />;
}

export const ThemeStatusBar = memo(ThemeStatusBarComponent);
