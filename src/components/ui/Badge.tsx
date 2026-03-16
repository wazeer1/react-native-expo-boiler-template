import React from 'react';
import { View, Text, ViewProps } from 'react-native';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'outline';

export interface BadgeProps extends ViewProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ label, variant = 'default', className = '', ...props }: BadgeProps) {
  const getBadgeStyle = () => {
    switch (variant) {
      case 'success':
        return 'bg-success/20';
      case 'warning':
        return 'bg-warning/20';
      case 'error':
        return 'bg-error/20';
      case 'outline':
        return 'bg-transparent border border-slate-300 dark:border-slate-700';
      case 'default':
      default:
        return 'bg-slate-200 dark:bg-slate-800';
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case 'success':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'error':
        return 'text-error';
      case 'outline':
      case 'default':
      default:
        return 'text-slate-800 dark:text-slate-200';
    }
  };

  return (
    <View
      className={`px-2.5 py-0.5 rounded-full items-center justify-center self-start ${getBadgeStyle()} ${className}`}
      {...props}
    >
      <Text className={`text-xs font-medium ${getTextStyle()}`}>
        {label}
      </Text>
    </View>
  );
}
