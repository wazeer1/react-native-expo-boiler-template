import React from 'react';
import { View, ViewProps, TouchableOpacity } from 'react-native';
import { Typography } from '../ui/Typography';

export interface CardProps extends ViewProps {
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
  onPress?: () => void;
  className?: string;
  children?: React.ReactNode;
}

export function Card({
  title,
  subtitle,
  footer,
  onPress,
  className = '',
  children,
  ...props
}: CardProps) {
  const CardComponent = onPress ? TouchableOpacity : View;
  
  return (
    <CardComponent 
      className={`bg-white dark:bg-slate-900 rounded-2xl p-5 shadow-sm border border-slate-100 dark:border-slate-800 ${className}`}
      activeOpacity={onPress ? 0.7 : 1}
      onPress={onPress}
      {...(props as any)}
    >
      {(title || subtitle) && (
        <View className="mb-4">
          {title && <Typography variant="h3">{title}</Typography>}
          {subtitle && <Typography variant="body" color="muted" className="mt-1">{subtitle}</Typography>}
        </View>
      )}
      
      <View>
        {children}
      </View>
      
      {footer && (
        <View className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          {footer}
        </View>
      )}
    </CardComponent>
  );
}
