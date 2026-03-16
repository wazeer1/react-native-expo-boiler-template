import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useThemeColor } from '../../hooks/useThemeColor';

export type TypographyVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body'
  | 'caption'
  | 'button';

export interface TypographyProps extends TextProps {
  variant?: TypographyVariant;
  className?: string;
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  color?: 'primary' | 'secondary' | 'error' | 'success' | 'warning' | 'default' | 'muted';
}

export function Typography({
  variant = 'body',
  weight,
  color = 'default',
  className = '',
  style,
  children,
  ...props
}: TypographyProps) {
  const themeColors = useThemeColor();

  // Map variants to Tailwind classes
  const getVariantStyle = () => {
    switch (variant) {
      case 'display': return 'text-5xl tracking-tighter';
      case 'h1': return 'text-4xl tracking-tight';
      case 'h2': return 'text-3xl tracking-tight';
      case 'h3': return 'text-2xl tracking-tight';
      case 'body': return 'text-base';
      case 'caption': return 'text-sm';
      case 'button': return 'text-base tracking-wide';
      default: return 'text-base';
    }
  };

  const getWeightStyle = () => {
    switch (weight) {
      case 'normal': return 'font-normal';
      case 'medium': return 'font-medium';
      case 'semibold': return 'font-semibold';
      case 'bold': return 'font-bold';
      default: 
        if (variant === 'h1' || variant === 'h2' || variant === 'display') return 'font-bold';
        if (variant === 'h3' || variant === 'button') return 'font-semibold';
        return 'font-normal';
    }
  };

  const getColorValue = () => {
    switch (color) {
      case 'primary': return themeColors.primary;
      case 'secondary': return themeColors.secondary;
      case 'error': return themeColors.error;
      case 'success': return themeColors.success;
      case 'warning': return themeColors.warning;
      case 'muted': return themeColors.textMuted;
      case 'default':
      default: return themeColors.text; // standard text color
    }
  };

  return (
    <Text
      className={` ${getVariantStyle()} ${getWeightStyle()} ${className}`}
      style={[{ color: getColorValue() }, style]}
      {...props}
    >
      {children}
    </Text>
  );
}
