import React from 'react';
import { View, Text, TextInput, TextInputProps } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  containerStyle = '',
  ...props
}) => {
  const { colors, isDark } = useTheme();

  return (
    <View className={`w-full mb-4 ${containerStyle}`}>
      {Boolean(label) ? (
        <Text className="text-sm font-medium mb-1.5 text-slate-600 dark:text-slate-400">
          {label}
        </Text>
      ) : null}
      <TextInput
        placeholderTextColor={isDark ? '#6B7280' : '#9CA3AF'}
        style={{
          color: colors.text,
          borderColor: error ? colors.emergency : colors.border,
          backgroundColor: colors.surface,
        }}
        className="w-full h-12 px-4 rounded-xl border text-base font-normal"
        autoCapitalize="none"
        {...props}
      />
      {Boolean(error) ? (
        <Text className="text-xs mt-1 text-red-500 dark:text-red-400">
          {error}
        </Text>
      ) : null}
    </View>
  );
};
