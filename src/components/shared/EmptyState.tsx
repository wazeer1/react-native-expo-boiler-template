import React from 'react';
import { View, ViewProps } from 'react-native';
import { Typography } from '../ui/Typography';
import { Icon, IconName } from '../ui/Icon';
import { Button } from '../ui/Button';

export interface EmptyStateProps extends ViewProps {
  title: string;
  description?: string;
  iconName?: IconName;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  title,
  description,
  iconName = 'Inbox',
  actionLabel,
  onAction,
  className = '',
  ...props
}: EmptyStateProps) {
  
  return (
    <View 
      className={`flex-1 items-center justify-center p-6 bg-slate-50 dark:bg-slate-950 ${className}`}
      {...props}
    >
      <View className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-900 items-center justify-center mb-6">
        <Icon name={iconName} size={48} color="#94a3b8" />
      </View>
      
      <Typography variant="h3" className="text-center mb-2">
        {title}
      </Typography>
      
      {description && (
        <Typography variant="body" color="muted" className="text-center mb-8 px-4">
          {description}
        </Typography>
      )}
      
      {actionLabel && onAction && (
        <Button 
          title={actionLabel} 
          onPress={onAction} 
          variant="outline"
          className="min-w-[160px]"
        />
      )}
    </View>
  );
}
