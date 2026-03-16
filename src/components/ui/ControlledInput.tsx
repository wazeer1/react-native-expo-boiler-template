import React from 'react';
import { View, TextInput, Text, TextInputProps, StyleSheet } from 'react-native';
import { Control, Controller, FieldValues, Path } from 'react-hook-form';
import { Palette } from '../../constants/Colors';
import { Typography } from '../../constants/Typography';
import { useThemeColor } from '../../hooks/useThemeColor';

export interface ControlledInputProps<T extends FieldValues> extends TextInputProps {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  error?: string;
}

export function ControlledInput<T extends FieldValues>({
  control,
  name,
  label,
  error,
  style,
  ...textInputProps
}: ControlledInputProps<T>) {
  const themeColors = useThemeColor();

  return (
    <View style={[styles.container, style]}>
      {label && <Text style={[styles.label, { color: themeColors.text }]}>{label}</Text>}
      
      <Controller
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[
              styles.input,
              { 
                color: themeColors.text, 
                backgroundColor: themeColors.inputBackground, 
                borderColor: themeColors.border 
              },
              error ? styles.inputError : null,
            ]}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            placeholderTextColor={themeColors.textMuted}
            {...textInputProps}
          />
        )}
        name={name}
      />
      
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 16,
  },
  label: {
    ...Typography.body,
    fontWeight: Typography.fontWeights.bold,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    ...Typography.body,
  },
  inputError: {
    borderColor: Palette.error,
  },
  errorText: {
    marginTop: 4,
    color: Palette.error,
    fontSize: Typography.fontSizes.small,
  },
});
