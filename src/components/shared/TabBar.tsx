import React from 'react';
import { View, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import * as Haptics from 'expo-haptics';
import { Typography } from '../ui/Typography';
import { Icon, IconName } from '../ui/Icon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColor } from '../../hooks/useThemeColor';

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const themeColors = useThemeColor();

  return (
    <View 
      className="flex-row items-center justify-around border-t"
      style={{ 
        backgroundColor: themeColors.surface, 
        borderTopColor: themeColors.border,
        paddingBottom: Math.max(insets.bottom, Platform.OS === 'ios' ? 20 : 16), 
        paddingTop: 12 
      }}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          if (Platform.OS === 'ios') {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          }
          
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          });
        };

        // Determine icon based on route name (Placeholder mapping)
        const getIconName = (name: string): IconName => {
          switch (name.toLowerCase()) {
            case 'index':
            case 'home': return 'Home';
            case 'search': return 'Search';
            case 'profile': return 'User';
            case 'settings': return 'Settings';
            default: return 'Circle';
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={(options as any).tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            className="flex-1 items-center justify-center p-2"
            activeOpacity={0.7}
          >
            <Icon 
              name={typeof options.tabBarIcon === 'function' 
                // @ts-ignore Let expo-router pass icons normally, else fallback
                ? 'Layout' : getIconName(route.name)} 
              size={24} 
              color={isFocused ? themeColors.primary : themeColors.tabIconDefault} 
              className="mb-1"
            />
            <Typography 
              variant="caption" 
              weight={isFocused ? 'medium' : 'normal'}
              color={isFocused ? 'primary' : 'muted'}
              style={{ fontSize: 10 }}
            >
              {label as string}
            </Typography>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
