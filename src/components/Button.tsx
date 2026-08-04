import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator } from 'react-native';
import { useTheme } from '../context/ThemeContext';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  loading?: boolean;
  disabled?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  loading = false,
  disabled = false,
  className = '',
}) => {
  const { colors } = useTheme();

  // Define styling dynamically based on variants
  let buttonStyle = 'w-full py-4 rounded-2xl flex-row justify-center items-center ';
  let textStyle = 'font-semibold text-base ';

  if (variant === 'primary') {
    buttonStyle += 'bg-emerald-500 active:bg-emerald-600 dark:bg-emerald-600 dark:active:bg-emerald-700 ';
    textStyle += 'text-white ';
  } else if (variant === 'secondary') {
    buttonStyle += 'bg-slate-100 active:bg-slate-250 dark:bg-slate-800 dark:active:bg-slate-700 border border-slate-200 dark:border-slate-700 ';
    textStyle += 'text-slate-800 dark:text-slate-200 ';
  } else if (variant === 'danger') {
    buttonStyle += 'bg-red-500 active:bg-red-600 dark:bg-red-650 dark:active:bg-red-750 ';
    textStyle += 'text-white ';
  } else if (variant === 'ghost') {
    buttonStyle += 'bg-transparent ';
    textStyle += 'text-emerald-500 dark:text-emerald-400 ';
  }

  if (disabled || loading) {
    buttonStyle += 'opacity-50 ';
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      className={`${buttonStyle} ${className}`}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'secondary' ? colors.text : '#FFFFFF'} size="small" />
      ) : (
        <Text className={textStyle}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};
