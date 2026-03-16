import React, { useRef, useState, useEffect } from 'react';
import { View, TextInput as RNTextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Typography } from '../ui/Typography';

export interface OtpInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
}

export function OtpInput({
  length = 4,
  value,
  onChange,
  error,
  className = ''
}: OtpInputProps) {
  
  const inputRef = useRef<RNTextInput>(null);
  const [isFocused, setIsFocused] = useState(false);
  const codeArray = new Array(length).fill(0);

  const handlePress = () => {
    inputRef.current?.focus();
  };

  const handleTextChange = (text: string) => {
    // only keep numeric
    const numericText = text.replace(/[^0-9]/g, '');
    if (numericText.length <= length) {
      onChange(numericText);
    }
  };

  return (
    <View className={`w-full items-center ${className}`}>
      <TouchableOpacity 
        activeOpacity={1} 
        onPress={handlePress}
        className="flex-row justify-between w-full"
      >
        {codeArray.map((_, index) => {
          const char = value[index] || '';
          const isCurrentFocus = isFocused && value.length === index;
          const isLastFilled = isFocused && index === length - 1 && value.length === length;
          const isBoxActive = isCurrentFocus || isLastFilled;
          
          return (
            <View 
              key={index}
              className={`w-[22%] aspect-square max-w-[64px] rounded-2xl border-2 items-center justify-center bg-white dark:bg-slate-900
                ${error 
                  ? 'border-error' 
                  : isBoxActive 
                    ? 'border-primary' 
                    : 'border-slate-200 dark:border-slate-800'}`}
            >
              <Typography variant="h2" weight="semibold">
                {char}
              </Typography>
            </View>
          );
        })}
      </TouchableOpacity>
      
      {/* Hidden full-length input for logical handling */}
      <RNTextInput
        ref={inputRef}
        value={value}
        onChangeText={handleTextChange}
        maxLength={length}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="absolute opacity-0 w-full h-full"
        autoFocus
      />
      
      {error && (
        <Typography variant="caption" className="text-error mt-2 text-center">
          {error}
        </Typography>
      )}
    </View>
  );
}
