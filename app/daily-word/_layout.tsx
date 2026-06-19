import { Stack } from 'expo-router';

export default function DailyWordLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="play" />
      <Stack.Screen name="statistics" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="archive" />
    </Stack>
  );
}
