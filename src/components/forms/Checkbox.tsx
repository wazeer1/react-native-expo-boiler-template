import React, { useEffect } from 'react';
import { TouchableOpacity, View } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, interpolateColor } from 'react-native-reanimated';
import { Typography } from '../ui/Typography';
import { Icon } from '../ui/Icon';

export interface CheckboxProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export function Checkbox({
  checked,
  onCheckedChange,
  label,
  disabled = false,
  className = ''
}: CheckboxProps) {
  
  const scaleValue = useSharedValue(checked ? 1 : 0);
  
  useEffect(() => {
    scaleValue.value = withSpring(checked ? 1 : 0, {
      damping: 14,
      stiffness: 200,
    });
  }, [checked, scaleValue]);

  const animatedCheckStyle = useAnimatedStyle(() => {
    return {
      transform: [{ scale: scaleValue.value }],
      opacity: scaleValue.value,
    };
  });

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={disabled}
      onPress={() => onCheckedChange(!checked)}
      className={`flex-row items-center my-2 ${disabled ? 'opacity-50' : 'opacity-100'} ${className}`}
    >
      <View 
        className={`w-6 h-6 rounded border items-center justify-center mr-3
        ${checked ? 'bg-primary border-primary' : 'bg-transparent border-slate-400 dark:border-slate-500'}`}
      >
        <Animated.View style={animatedCheckStyle}>
          <Icon name="Check" size={16} color="#ffffff" />
        </Animated.View>
      </View>
      
      {label && (
        <Typography variant="body" className="flex-1">
          {label}
        </Typography>
      )}
    </TouchableOpacity>
  );
}
