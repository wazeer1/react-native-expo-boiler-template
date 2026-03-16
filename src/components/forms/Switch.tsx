import React, { useEffect } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, interpolateColor } from 'react-native-reanimated';
import { Typography } from '../ui/Typography';

export interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export function Switch({
  checked,
  onCheckedChange,
  label,
  disabled = false,
  className = ''
}: SwitchProps) {
  
  const progress = useSharedValue(checked ? 1 : 0);
  
  useEffect(() => {
    progress.value = withSpring(checked ? 1 : 0, {
      damping: 15,
      stiffness: 250,
    });
  }, [checked, progress]);

  const trackStyle = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      progress.value,
      [0, 1],
      ['#cbd5e1', '#007AFF'] // slate-300 to primary
    );
    return { backgroundColor };
  });

  const thumbStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: progress.value * 20 }], // 44px width - 20px thumb - 4px padding
    };
  });

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled}
      onPress={() => onCheckedChange(!checked)}
      className={`flex-row items-center justify-between my-2 py-1 ${disabled ? 'opacity-50' : 'opacity-100'} ${className}`}
    >
      {label && (
        <Typography variant="body" className="mr-4">
          {label}
        </Typography>
      )}
      
      <Animated.View 
        style={[trackStyle]}
        className="w-11 h-6 rounded-full px-1 justify-center"
      >
        <Animated.View 
          style={[thumbStyle]}
          className="w-4 h-4 rounded-full bg-white shadow-sm"
        />
      </Animated.View>
    </TouchableOpacity>
  );
}
