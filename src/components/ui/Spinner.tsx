import React from 'react';
import { ActivityIndicator, ActivityIndicatorProps } from 'react-native';

export interface SpinnerProps extends ActivityIndicatorProps {
  color?: string;
}

export function Spinner({ color = '#007AFF', size = 'small', className, ...props }: SpinnerProps) {
  // Expose color explicitly or allow overriding through ActivityIndicator props
  return (
    <ActivityIndicator
      color={color}
      size={size}
      className={className}
      {...props}
    />
  );
}
