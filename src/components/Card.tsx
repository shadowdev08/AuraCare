import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

interface CardProps {
  deviceName: string;
  status: 'normal' | 'emergency';
  location: string;
  emergencyTime?: string;
  onPressSettings?: () => void;
}

export const Card: React.FC<CardProps> = ({
  deviceName,
  status,
  location,
  emergencyTime,
  onPressSettings,
}) => {
  const { colors } = useTheme();
  const { t } = useLanguage();
  const fadeAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    let animation: Animated.CompositeAnimation | null = null;
    
    if (status === 'emergency') {
      animation = Animated.loop(
        Animated.sequence([
          Animated.timing(fadeAnim, {
            toValue: 0.3,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAnim, {
            toValue: 1.0,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      );
      animation.start();
    } else {
      fadeAnim.setValue(1);
    }

    return () => {
      if (animation) {
        animation.stop();
      }
    };
  }, [status]);

  const isEmergency = status === 'emergency';

  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderColor: isEmergency ? colors.emergency : colors.border,
      }}
      className="p-5 rounded-3xl border mb-4 flex-row items-center justify-between shadow-sm"
    >
      <View className="flex-row items-center flex-1">
        {/* Status Icon */}
        <View
          style={{
            backgroundColor: isEmergency ? colors.emergencyLight : colors.primaryLight,
          }}
          className="w-14 h-14 rounded-2xl items-center justify-center mr-4"
        >
          {isEmergency ? (
            <Animated.View style={{ opacity: fadeAnim }}>
              <Ionicons name="alert-circle" size={30} color={colors.emergency} />
            </Animated.View>
          ) : (
            <Ionicons name="person" size={28} color={colors.primary} />
          )}
        </View>

        {/* Device Information */}
        <View className="flex-1 pr-2">
          <Text
            style={{ color: colors.text }}
            className="text-lg font-semibold"
          >
            {deviceName}
          </Text>
          <Text
            style={{ color: colors.textSecondary }}
            className="text-sm mt-0.5"
          >
            {location}
          </Text>
          
          {isEmergency && Boolean(emergencyTime) ? (
            <Text
              style={{ color: colors.emergency }}
              className="text-xs font-semibold mt-1"
            >
              {`${t('dashboard.emergencyTime')}${emergencyTime}`}
            </Text>
          ) : null}
        </View>
      </View>

      {/* Action / Settings Button */}
      <View className="flex-row items-center">
        {/* Status Label badge */}
        <View
          style={{
            backgroundColor: isEmergency ? colors.emergencyLight : 'rgba(16, 185, 129, 0.1)',
          }}
          className="px-3 py-1.5 rounded-full mr-2"
        >
          <Text
            style={{ color: isEmergency ? colors.emergency : colors.primary }}
            className="text-xs font-bold"
          >
            {isEmergency ? t('dashboard.emergencyState') : t('dashboard.normalState')}
          </Text>
        </View>

        {Boolean(onPressSettings) ? (
          <TouchableOpacity
            onPress={onPressSettings}
            activeOpacity={0.6}
            style={{ backgroundColor: colors.background }}
            className="w-10 h-10 rounded-full items-center justify-center border border-slate-200 dark:border-slate-800"
          >
            <Ionicons name="settings-outline" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};
