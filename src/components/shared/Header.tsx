import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Typography } from '../ui/Typography';
import { Icon, IconName } from '../ui/Icon';

export interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBackPress?: () => void;
  rightIcon?: IconName;
  onRightPress?: () => void;
  rightComponent?: React.ReactNode;
  transparent?: boolean;
}

export function Header({
  title,
  showBack = true,
  onBackPress,
  rightIcon,
  onRightPress,
  rightComponent,
  transparent = false
}: HeaderProps) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleBack = () => {
    if (onBackPress) {
      onBackPress();
    } else if (router.canGoBack()) {
      router.back();
    }
  };

  return (
    <View 
      className={`flex-row items-center justify-between px-4 pb-4 border-b ${
        transparent 
          ? 'bg-transparent border-transparent' 
          : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800'
      }`}
      style={{ paddingTop: insets.top + 16 }}
    >
      {/* Left Area (Back Button) */}
      <View className="flex-1 items-start">
        {showBack && (
          <TouchableOpacity 
            onPress={handleBack} 
            className="p-2 -ml-2 rounded-full"
            activeOpacity={0.7}
          >
            <Icon name="ChevronLeft" size={28} color="#007AFF" />
          </TouchableOpacity>
        )}
      </View>

      {/* Center Area (Title) */}
      <View className="flex-[2] items-center justify-center">
        {title && (
          <Typography variant="h3" weight="bold" className="text-center" numberOfLines={1}>
            {title}
          </Typography>
        )}
      </View>

      {/* Right Area (Action) */}
      <View className="flex-1 items-end justify-center">
        {rightComponent ? (
          rightComponent
        ) : rightIcon ? (
          <TouchableOpacity 
            onPress={onRightPress} 
            className="p-2 -mr-2 rounded-full"
            activeOpacity={0.7}
          >
            <Icon name={rightIcon} size={24} color="#007AFF" />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}
