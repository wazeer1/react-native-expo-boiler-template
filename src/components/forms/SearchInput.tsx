import React from 'react';
import { TextInput as RNTextInput, View, TouchableOpacity } from 'react-native';
import { Icon } from '../ui/Icon';

export interface SearchInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
  className?: string;
}

export function SearchInput({
  value,
  onChangeText,
  placeholder = 'Search...',
  onClear,
  className = ''
}: SearchInputProps) {
  
  const handleClear = () => {
    onChangeText('');
    if (onClear) onClear();
  };

  return (
    <View 
      className={`flex-row items-center border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 rounded-full px-4 h-11 ${className}`}
    >
      <Icon name="Search" size={18} color="#94a3b8" />
      
      <RNTextInput
        className="flex-1 text-base text-slate-900 dark:text-slate-50 ml-2"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#94a3b8"
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
      
      {value.length > 0 && (
        <TouchableOpacity onPress={handleClear} className="p-1 items-center justify-center bg-slate-300 dark:bg-slate-600 rounded-full">
          <Icon name="X" size={12} color="#ffffff" />
        </TouchableOpacity>
      )}
    </View>
  );
}
