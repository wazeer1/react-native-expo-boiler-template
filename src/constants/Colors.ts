const tintColorLight = '#007AFF';
const tintColorDark = '#F2F2F7';

export const Palette = {
  // Brand Colors
  primary: '#007AFF',      // Classic iOS Blue
  primaryLight: '#E5F1FF',
  secondary: '#5856D6',    // Deep Purple
  accent: '#FF9500',       // Orange (Great for "Sale" or "New" badges)

  // Semantic
  success: '#34C759',
  warning: '#FFCC00',
  error: '#FF3B30',
  info: '#5AC8FA',

  // Grays (Neutrals) - Essential for borders and text-muted
  gray100: '#F2F2F7',
  gray200: '#E5E5EA',
  gray300: '#D1D1D6',
  gray400: '#C7C7CC',
  gray500: '#8E8E93',
  gray600: '#48484A',
  gray700: '#2C2C2E',
  gray800: '#1C1C1E',
} as const;

export const Colors = {
  light: {
    // Text
    text: '#000000',
    textMuted: '#8E8E93',
    textOnPrimary: '#FFFFFF',

    // Backgrounds
    background: '#FFFFFF',
    surface: '#F9F9F9',      // For cards or secondary sections
    modal: '#FFFFFF',

    // Interactive
    tint: tintColorLight,
    primary: Palette.primary,
    secondary: Palette.secondary,

    // Components
    border: '#E5E5EA',
    inputBackground: '#F2F2F7',
    tabIconDefault: '#C7C7CC',
    tabIconSelected: tintColorLight,
    disabled: Palette.gray300,
    disabledText: Palette.gray500,

    // Semantic States
    success: Palette.success,
    error: Palette.error,
    warning: Palette.warning,
  },
  dark: {
    // Text
    text: '#FFFFFF',
    textMuted: '#8E8E93',
    textOnPrimary: '#FFFFFF',

    // Backgrounds
    background: '#000000',
    surface: '#1C1C1E',
    modal: '#2C2C2E',

    // Interactive
    tint: tintColorDark,
    primary: Palette.primary,
    secondary: Palette.secondary,

    // Components
    border: '#38383A',
    inputBackground: '#1C1C1E',
    tabIconDefault: '#48484A',
    tabIconSelected: tintColorDark,
    disabled: Palette.gray700,
    disabledText: Palette.gray500,

    // Semantic States
    success: Palette.success,
    error: Palette.error,
    warning: Palette.warning,
  },
};

export type ThemeColors = typeof Colors.light;
export default Colors;