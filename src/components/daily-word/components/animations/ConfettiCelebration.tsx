import React, { memo, useEffect } from 'react';
import { Dimensions, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { GAME_COLORS } from '../../constants/colors';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const PARTICLE_COUNT = 24;
const COLORS = [
  GAME_COLORS.primary,
  GAME_COLORS.yellow,
  GAME_COLORS.green,
  GAME_COLORS.red,
  GAME_COLORS.primaryForeground,
];

interface ParticleProps {
  index: number;
  active: boolean;
}

function Particle({ index, active }: ParticleProps) {
  const progress = useSharedValue(0);
  const startX = (index % 8) * (SCREEN_WIDTH / 8) + 20;
  const startY = SCREEN_HEIGHT * 0.3;
  const endX = startX + (Math.random() - 0.5) * 120;
  const endY = startY + Math.random() * SCREEN_HEIGHT * 0.4;
  const color = COLORS[index % COLORS.length];
  const size = 6 + (index % 4) * 2;

  useEffect(() => {
    if (active) {
      progress.value = 0;
      progress.value = withDelay(
        index * 40,
        withTiming(1, { duration: 1200, easing: Easing.out(Easing.quad) }),
      );
    }
  }, [active, index, progress]);

  const style = useAnimatedStyle(() => ({
    position: 'absolute',
    left: startX + (endX - startX) * progress.value,
    top: startY + (endY - startY) * progress.value,
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: color,
    opacity: 1 - progress.value,
    transform: [{ rotate: `${progress.value * 360}deg` }],
  }));

  return <Animated.View style={style} />;
}

interface ConfettiCelebrationProps {
  active: boolean;
}

function ConfettiCelebrationComponent({ active }: ConfettiCelebrationProps) {
  if (!active) return null;

  return (
    <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
        <Particle key={i} index={i} active={active} />
      ))}
    </View>
  );
}

export const ConfettiCelebration = memo(ConfettiCelebrationComponent);
