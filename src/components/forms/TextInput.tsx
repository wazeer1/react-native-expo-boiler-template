import React from 'react';
import { View, TextInput as RNTextInput, TextInputProps as RNTextInputProps } from 'react-native';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { Typography } from '../ui/Typography';
import { Icon, IconName } from '../ui/Icon';

export interface TextInputProps<T extends FieldValues> extends RNTextInputProps {
  control?: Control<T>;
  name: Path<T>;
  label?: string;
  helperText?: string;
  leftIcon?: IconName;
  rightIcon?: IconName;
  onRightIconPress?: () => void;
  className?: string; // Container className
}

export function TextInput<T extends FieldValues>({
  control,
  name,
  label,
  helperText,
  leftIcon,
  rightIcon,
  onRightIconPress,
  className = '',
  ...props
}: TextInputProps<T>) {
  
  const InputComponent = (
    value: any,
    onChange: (...event: any[]) => void,
    onBlur: (e?: any) => void,
    error?: string
  ) => (
    <View className={`w-full mb-4 ${className}`}>
      {label && (
        <Typography variant="caption" weight="medium" className="mb-1.5 text-slate-700 dark:text-slate-300">
          {label}
        </Typography>
      )}
      
      <View 
        className={`flex-row items-center border rounded-xl bg-white dark:bg-slate-900 px-3 h-12
        ${error ? 'border-error' : 'border-slate-300 dark:border-slate-700'}`}
      >
        {leftIcon && (
          <View className="mr-2">
            <Icon name={leftIcon} size={20} color="#64748b" />
          </View>
        )}
        
        <RNTextInput
          className="flex-1 text-base h-full text-slate-900 dark:text-slate-50"
          value={value}
          onChangeText={onChange}
          onBlur={onBlur}
          placeholderTextColor="#94a3b8"
          {...props}
        />
        
        {rightIcon && (
          <View className="ml-2" onTouchEnd={onRightIconPress}>
            <Icon name={rightIcon} size={20} color="#64748b" />
          </View>
        )}
      </View>
      
      {(error || helperText) && (
        <Typography 
          variant="caption" 
          className={`mt-1.5 ${error ? 'text-error' : 'text-slate-500'}`}
        >
          {error || helperText}
        </Typography>
      )}
    </View>
  );

  if (control) {
    return (
      <Controller
        control={control}
        name={name}
        render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => 
          InputComponent(value, onChange, onBlur, error?.message)
        }
      />
    );
  }

  // Fallback for uncontrolled usage
  return InputComponent(props.value, props.onChangeText || (() => {}), props.onBlur || (() => {}), undefined);
}
