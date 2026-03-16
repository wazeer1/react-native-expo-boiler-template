import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSequence,
  withDelay,
  Easing 
} from 'react-native-reanimated';
import { Typography } from './Typography';
import { Icon } from './Icon';

export type ToastVariant = 'success' | 'error' | 'info' | 'warning';

export interface ToastProps {
  message: string;
  variant?: ToastVariant;
  visible: boolean;
  onHide?: () => void;
  duration?: number;
}

export function Toast({ message, variant = 'info', visible, onHide, duration = 3000 }: ToastProps) {
  const translateY = useSharedValue(-100);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateY.value = withTiming(0, { duration: 300, easing: Easing.out(Easing.ease) });
      opacity.value = withTiming(1, { duration: 300 });

      // Auto-hide after duration
      const timeout = setTimeout(() => {
        translateY.value = withTiming(-100, { duration: 300 });
        opacity.value = withTiming(0, { duration: 300 });
        if (onHide) setTimeout(onHide, 300);
      }, duration);

      return () => clearTimeout(timeout);
    } else {
      translateY.value = withTiming(-100, { duration: 300 });
      opacity.value = withTiming(0, { duration: 300 });
    }
  }, [visible, duration, translateY, opacity, onHide]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
      opacity: opacity.value,
    };
  });

  const getVariantStyles = () => {
    switch (variant) {
      case 'success':
        return { bg: 'bg-success', icon: 'CheckCircle' as const };
      case 'error':
        return { bg: 'bg-error', icon: 'XCircle' as const };
      case 'warning':
        return { bg: 'bg-warning', icon: 'AlertTriangle' as const };
      case 'info':
      default:
        return { bg: 'bg-slate-800 dark:bg-slate-200', icon: 'Info' as const };
    }
  };

  const styles = getVariantStyles();

  if (!visible && opacity.value === 0) return null;

  return (
    <Animated.View 
      style={[
        { position: 'absolute', top: 50, left: 16, right: 16, zIndex: 9999 },
        animatedStyle
      ]}
      className={`flex-row items-center px-4 py-3 rounded-xl shadow-md ${styles.bg}`}
    >
      <Icon name={styles.icon} size={20} color={variant === 'info' ? '#ffffff' : '#ffffff'} className="mr-3" />
      <Typography 
        variant="body" 
        weight="medium" 
        className={variant === 'info' ? 'text-white dark:text-slate-900 flex-1' : 'text-white flex-1'}
      >
        {message}
      </Typography>
    </Animated.View>
  );
}
