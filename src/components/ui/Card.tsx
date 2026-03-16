import React from 'react';
import { View, ViewProps, StyleSheet, Platform } from 'react-native';
import { Palette, Colors } from '../../constants/Colors';
import { useThemeColor } from '../../hooks/useThemeColor';

export interface CardProps extends ViewProps {
  elevation?: number;
  noPadding?: boolean;
}

export function Card({
  children,
  elevation = 2,
  noPadding = false,
  style,
  ...props
}: CardProps) {
  const themeColors = useThemeColor();

  const shadowStyle = Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: elevation / 2 },
      shadowOpacity: 0.15,
      shadowRadius: elevation,
    },
    android: {
      elevation,
    },
  });

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: themeColors.surface,
          padding: noPadding ? 0 : 16,
          ...shadowStyle,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    overflow: 'hidden',
  },
});
