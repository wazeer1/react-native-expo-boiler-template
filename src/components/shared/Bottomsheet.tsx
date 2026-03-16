import React, { useEffect } from 'react';
import { View, Modal, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withTiming, 
  withSpring,
  Easing
} from 'react-native-reanimated';

export interface BottomsheetProps {
  isVisible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  height?: number | string;
  className?: string; // Container className for the sheet body
}

export function Bottomsheet({
  isVisible,
  onClose,
  children,
  height = '50%',
  className = ''
}: BottomsheetProps) {
  
  const translateY = useSharedValue(Dimensions.get('window').height);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (isVisible) {
      opacity.value = withTiming(1, { duration: 300, easing: Easing.out(Easing.ease) });
      translateY.value = withSpring(0, {
        damping: 20,
        stiffness: 250,
      });
    } else {
      opacity.value = withTiming(0, { duration: 250 });
      translateY.value = withTiming(Dimensions.get('window').height, { duration: 300 });
    }
  }, [isVisible, translateY, opacity]);

  const overlayStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  const sheetStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  // If not visible and animation finished, don't render Modal content
  if (!isVisible && translateY.value >= Dimensions.get('window').height) {
    return null;
  }

  return (
    <Modal
      visible={isVisible || translateY.value < Dimensions.get('window').height}
      transparent
      animationType="none"
      onRequestClose={onClose}
    >
      <View className="flex-1 justify-end">
        {/* Backdrop Overlay */}
        <Animated.View style={[StyleSheet.absoluteFill, overlayStyle]}>
          <TouchableOpacity
            className="flex-1 bg-black/50"
            activeOpacity={1}
            onPress={onClose}
          />
        </Animated.View>

        {/* Bottom Sheet */}
        <Animated.View 
          style={[sheetStyle, { height: height as any }]}
          className={`bg-white dark:bg-slate-900 rounded-t-3xl pt-2 px-4 pb-8 w-full ${className}`}
        >
          {/* Drag Handle */}
          <View className="w-12 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full self-center mb-5" />
          
          <View className="flex-1">
            {children}
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
