import React from 'react';
import { Tabs } from 'expo-router';
import { ThemeStatusBar } from '@/src/components/daily-word/components/common/ThemeStatusBar';

export default function TabLayout() {
  return (
    <>
      <ThemeStatusBar />
      <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Word Nerd',
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          href: null,
        }}
      />
    </Tabs>
    </>
  );
}
