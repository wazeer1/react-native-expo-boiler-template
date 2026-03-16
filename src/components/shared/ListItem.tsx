import React from 'react';
import { View, TouchableOpacity, ViewProps } from 'react-native';
import { Typography } from '../ui/Typography';
import { Icon, IconName } from '../ui/Icon';

export interface ListItemProps extends ViewProps {
  title: string;
  subtitle?: string;
  leftIcon?: IconName;
  leftComponent?: React.ReactNode;
  rightIcon?: IconName;
  rightComponent?: React.ReactNode;
  onPress?: () => void;
  className?: string;
}

export function ListItem({
  title,
  subtitle,
  leftIcon,
  leftComponent,
  rightIcon,
  rightComponent,
  onPress,
  className = '',
  ...props
}: ListItemProps) {
  const Container = onPress ? TouchableOpacity : View;

  return (
    <Container 
      className={`flex-row items-center py-4 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 ${className}`}
      activeOpacity={0.7}
      onPress={onPress}
      {...(props as any)}
    >
      {/* Left section */}
      {leftComponent ? (
        <View className="mr-3">{leftComponent}</View>
      ) : leftIcon ? (
        <View className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 items-center justify-center mr-3">
          <Icon name={leftIcon} size={20} color="#64748b" />
        </View>
      ) : null}

      {/* Middle section */}
      <View className="flex-1 justify-center">
        <Typography variant="body" weight="medium">{title}</Typography>
        {subtitle && (
          <Typography variant="caption" color="muted" className="mt-0.5">
            {subtitle}
          </Typography>
        )}
      </View>

      {/* Right section */}
      {rightComponent ? (
        <View className="ml-3">{rightComponent}</View>
      ) : rightIcon ? (
        <View className="ml-3">
          <Icon name={rightIcon} size={20} color="#94a3b8" />
        </View>
      ) : onPress ? (
        <View className="ml-3">
          <Icon name="ChevronRight" size={20} color="#94a3b8" />
        </View>
      ) : null}
    </Container>
  );
}
