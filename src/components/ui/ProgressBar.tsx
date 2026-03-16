import React, { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  Easing 
} from 'react-native-reanimated';

export interface ProgressBarProps {
  progress: number; // 0 to 1
  height?: number;
  color?: string; // Hex color for the filled part
  trackColor?: string; // Hex color for the background
  duration?: number;
  className?: string; // Apply to the wrapper view
}

export function ProgressBar({
  progress,
  height = 8,
  color = '#007AFF', // Primary color
  trackColor,
  duration = 500,
  className = ''
}: ProgressBarProps) {
  
  // ensure progress is bounded between 0 and 1
  const safeProgress = Math.max(0, Math.min(1, progress));
  
  const animatedWidth = useSharedValue(0);

  useEffect(() => {
    animatedWidth.value = withTiming(safeProgress * 100, {
      duration,
      easing: Easing.out(Easing.ease),
    });
  }, [safeProgress, duration, animatedWidth]);

  const progressStyle = useAnimatedStyle(() => {
    return {
      width: `${animatedWidth.value}%`,
      height: '100%',
      backgroundColor: color,
      borderRadius: height / 2,
    };
  });

  return (
    <View 
      className={`w-full overflow-hidden ${
        // If trackColor is undefined, provide default tailwind class inside classname, 
        // else we apply it as style layer underneath.
        !trackColor ? 'bg-slate-200 dark:bg-slate-800' : ''
      } ${className}`}
      style={{ height, borderRadius: height / 2, backgroundColor: trackColor }}
    >
      <Animated.View style={progressStyle} />
    </View>
  );
}
