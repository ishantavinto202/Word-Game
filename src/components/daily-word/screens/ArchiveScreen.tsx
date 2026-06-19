import React, { memo, useCallback, useMemo } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft } from 'phosphor-react-native';
import { GAME_COLORS } from '../constants/colors';
import {
  formatDisplayDate,
  getArchiveDateKeys,
  getTodayKey,
} from '../utils/dateUtils';
import { puzzleProvider } from '../services/puzzleService';
import { useDailyWordHydration } from '../hooks/useHydration';
import { useSettingsStore, selectLargeTextMode } from '../stores/settingsStore';
import { LARGE_TEXT_SCALE } from '../constants/config';

function ArchiveScreenComponent() {
  const router = useRouter();
  const hydrated = useDailyWordHydration();
  const largeText = useSettingsStore(selectLargeTextMode);
  const scale = largeText ? LARGE_TEXT_SCALE : 1;

  const dateKeys = useMemo(() => {
    const end = getTodayKey();
    const start = puzzleProvider.getArchiveStartDateKey();
    return getArchiveDateKeys(start, end).reverse();
  }, []);

  const openPuzzle = useCallback(
    (dateKey: string) => {
      router.push(`/daily-word/play?mode=archive&date=${dateKey}`);
    },
    [router],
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
          Archive
        </Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text
          style={{
            color: GAME_COLORS.secondaryLight,
            fontSize: 14 * scale,
            marginBottom: 12,
          }}
        >
          Select a date to replay its daily puzzle
        </Text>
        {dateKeys.map((dateKey) => (
          <Pressable
            key={dateKey}
            onPress={() => openPuzzle(dateKey)}
            style={{
              backgroundColor: GAME_COLORS.secondaryDark,
              borderRadius: 10,
              padding: 14,
              marginBottom: 8,
            }}
          >
            <Text style={{ color: GAME_COLORS.white, fontSize: 16 * scale, fontWeight: '600' }}>
              {formatDisplayDate(dateKey)}
            </Text>
            <Text style={{ color: GAME_COLORS.secondaryLight, fontSize: 13 * scale, marginTop: 2 }}>
              {dateKey}
            </Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

export const ArchiveScreen = memo(ArchiveScreenComponent);
