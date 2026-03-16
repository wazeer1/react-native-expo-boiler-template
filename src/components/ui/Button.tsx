import React from 'react';
import {
  TouchableOpacity,
  ActivityIndicator,
  TouchableOpacityProps,
  View,
  StyleSheet,
} from 'react-native';
import { Typography } from './Typography';
import { useThemeColor } from '../../hooks/useThemeColor';

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'icon-only';

export interface ButtonProps extends TouchableOpacityProps {
  title?: string;
  variant?: ButtonVariant;
  loading?: boolean;
  icon?: React.ReactNode;
}

export function Button({
  title,
  variant = 'solid',
  loading = false,
  icon,
  disabled,
  style,
  ...rest
}: ButtonProps) {
  const themeColors = useThemeColor();
  const isDisabled = disabled || loading;

  // ─── Container style per variant ──────────────────────────────────────────
  const getContainerStyle = () => {
    if (isDisabled) {
      return {
        backgroundColor:
          variant === 'outline' || variant === 'ghost'
            ? 'transparent'
            : themeColors.disabled,
        borderWidth: variant === 'outline' ? 1 : 0,
        borderColor: variant === 'outline' ? themeColors.disabled : undefined,
      };
    }

    switch (variant) {
      case 'solid':
        return {
          backgroundColor: themeColors.primary,
          borderWidth: 0,
        };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: themeColors.primary,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          borderWidth: 0,
        };
      case 'icon-only':
        return {
          backgroundColor: themeColors.primary,
          borderWidth: 0,
          paddingHorizontal: 0,      // square — rely on minHeight + borderRadius only
        };
    }
  };

  // ─── Text / icon color per variant ────────────────────────────────────────
  const getForegroundColor = (): string => {
    if (isDisabled) return themeColors.disabledText;

    switch (variant) {
      case 'solid':
      case 'icon-only':
        return themeColors.textOnPrimary;   // always white — never blue-on-blue
      case 'outline':
      case 'ghost':
        return themeColors.primary;
    }
  };

  const foreground = getForegroundColor();

  return (
    <TouchableOpacity
      style={[
        styles.base,
        variant === 'icon-only' && styles.iconOnly,
        getContainerStyle(),
        style,
      ]}
      disabled={isDisabled}
      activeOpacity={0.7}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={foreground} />
      ) : (
        <View style={styles.inner}>
          {icon && (
            <View style={title && variant !== 'icon-only' ? styles.iconGap : undefined}>
              {icon}
            </View>
          )}
          {title && variant !== 'icon-only' && (
            <Typography
              variant="button"
              weight="semibold"
              style={{ color: foreground }}   // single source of truth — no color prop
            >
              {title}
            </Typography>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: 12,           // rounded-xl equivalent
    paddingHorizontal: 24,      // px-6 equivalent
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconOnly: {
    minHeight: 48,
    width: 48,
    paddingHorizontal: 0,
    borderRadius: 9999,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconGap: {
    marginRight: 8,
  },
});