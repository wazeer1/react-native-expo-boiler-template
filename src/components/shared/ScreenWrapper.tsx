import React from 'react';
import { 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView, 
  View, 
  ViewProps,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface ScreenWrapperProps extends ViewProps {
  children: React.ReactNode;
  scrollable?: boolean;
  safeArea?: boolean;
  keyboardAvoiding?: boolean;
  className?: string;
  bgClassName?: string;
}

export function ScreenWrapper({
  children,
  scrollable = false,
  safeArea = true,
  keyboardAvoiding = true,
  className = '',
  bgClassName = 'bg-white dark:bg-slate-950',
  ...props
}: ScreenWrapperProps) {
  
  const content = (
    <View className={`flex-1 ${className}`} {...props}>
      {children}
    </View>
  );

  const scrollContent = scrollable ? (
    <ScrollView 
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ flexGrow: 1 }}
    >
      {content}
    </ScrollView>
  ) : (
    content
  );

  const keyboardContent = keyboardAvoiding ? (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        {scrollContent}
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  ) : (
    scrollContent
  );

  if (safeArea) {
    return (
      <SafeAreaView className={`flex-1 ${bgClassName}`} edges={['top', 'bottom', 'left', 'right']}>
        {keyboardContent}
      </SafeAreaView>
    );
  }

  return (
    <View className={`flex-1 ${bgClassName}`}>
      {keyboardContent}
    </View>
  );
}
