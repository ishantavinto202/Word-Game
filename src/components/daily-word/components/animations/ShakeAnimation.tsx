import React, { memo, useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

interface ShakeAnimationProps {
  active: boolean;
  children: React.ReactNode;
}

function ShakeAnimationComponent({ active, children }: ShakeAnimationProps) {
  const translateX = useSharedValue(0);

  useEffect(() => {
    if (active) {
      translateX.value = withSequence(
        withTiming(-8, { duration: 50 }),
        withRepeat(withTiming(8, { duration: 100 }), 4, true),
        withTiming(0, { duration: 50 }),
      );
    }
  }, [active, translateX]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      {children}
    </Animated.View>
  );
}

export const ShakeAnimation = memo(ShakeAnimationComponent);
