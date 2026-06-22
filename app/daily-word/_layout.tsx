import { Stack } from 'expo-router';
import { ThemeStatusBar } from '@/src/components/daily-word/components/common/ThemeStatusBar';

export default function DailyWordLayout() {
  return (
    <>
      <ThemeStatusBar />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="play" />
        <Stack.Screen name="statistics" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="archive" />
      </Stack>
    </>
  );
}
