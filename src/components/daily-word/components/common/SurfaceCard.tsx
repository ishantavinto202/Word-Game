import React, { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import { GAME_COLORS } from '../../constants/colors';
import { CONTAINER_RADIUS } from '../../constants/typography';

interface SurfaceCardProps {
  children: React.ReactNode;
  padding?: number;
}

function SurfaceCardComponent({ children, padding = 0 }: SurfaceCardProps) {
  return <View style={[styles.card, padding > 0 && { padding }]}>{children}</View>;
}

export const SurfaceCard = memo(SurfaceCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: GAME_COLORS.surface,
    borderColor: GAME_COLORS.border,
    borderRadius: CONTAINER_RADIUS,
    borderWidth: 1,
    overflow: 'hidden',
  },
});
