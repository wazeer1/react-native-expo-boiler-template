import React from 'react';
import * as LucideIcons from 'lucide-react-native';
import { ViewStyle, StyleProp } from 'react-native';

export type IconName = keyof typeof LucideIcons;

export interface IconProps {
  name: IconName;
  size?: number;
  color?: string;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

export function Icon({ name, size = 24, color = '#1C1C1E', className, style }: IconProps) {
  const LucideComponent = LucideIcons[name] as React.ElementType | undefined;

  if (!LucideComponent) {
    console.warn(`Icon "${name}" does not exist in lucide-react-native.`);
    return null;
  }

  // To integrate with NativeWind when it doesn't automatically map icons,
  // passing classNames directly often doesn't affect the SVG's fill or stroke seamlessly.
  // Using style prop or mapped color strings is preferred for SVGs.
  
  return (
    <LucideComponent
      size={size}
      color={color}
      className={className}
      style={style}
    />
  );
}
