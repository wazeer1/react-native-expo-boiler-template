import React from 'react';
import { View, ViewProps } from 'react-native';

export interface DividerProps extends ViewProps {
  orientation?: 'horizontal' | 'vertical';
  thickness?: number;
  className?: string;
}

export function Divider({ 
  orientation = 'horizontal', 
  thickness = 1, 
  className = '', 
  style, 
  ...props 
}: DividerProps) {
  const isHorizontal = orientation === 'horizontal';

  return (
    <View
      className={`bg-slate-200 dark:bg-slate-800 ${className}`}
      style={[
        isHorizontal ? { height: thickness, width: '100%' } : { width: thickness, height: '100%' },
        style,
      ]}
      {...props}
    />
  );
}
