import React, { useEffect } from 'react';
import { View, ViewProps } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence,
  Easing 
} from 'react-native-reanimated';

export interface SkeletonLoaderProps extends ViewProps {
  width?: number | string;
  height?: number | string;
  borderRadius?: number;
  className?: string; // Additional classes
}

export function SkeletonLoader({
  width = '100%',
  height = 20,
  borderRadius = 4,
  className = '',
  style,
  ...props
}: SkeletonLoaderProps) {
  
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(0.7, { duration: 800, easing: Easing.ease }),
        withTiming(0.3, { duration: 800, easing: Easing.ease })
      ),
      -1,
      false
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  return (
    <Animated.View
      className={`bg-slate-300 dark:bg-slate-700 ${className}`}
      style={[
        { width: width as any, height: height as any, borderRadius },
        animatedStyle,
        style
      ]}
      {...props}
    />
  );
}
