import React, { useEffect, useRef } from 'react';
import { Modal, View, Text, StyleSheet, Animated, Linking, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './Button';

interface EmergencyAlertProps {
  visible: boolean;
  type: 'fall' | 'sos' | null;
  deviceName: string;
  timestamp: string;
  emergencyContact: string;
  onDismiss: () => void;
}

export const EmergencyAlert: React.FC<EmergencyAlertProps> = ({
  visible,
  type,
  deviceName,
  timestamp,
  emergencyContact,
  onDismiss,
}) => {
  const { colors } = useTheme();
  const { t } = useLanguage();
  
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.2)).current;

  // Pulsating animation for the alert visual container
  useEffect(() => {
    let animation: Animated.CompositeAnimation | null = null;
    
    if (visible) {
      animation = Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(scaleAnim, {
              toValue: 1.15,
              duration: 800,
              useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
              toValue: 1.0,
              duration: 800,
              useNativeDriver: true,
            }),
          ]),
          Animated.sequence([
            Animated.timing(opacityAnim, {
              toValue: 0.6,
              duration: 800,
              useNativeDriver: true,
            }),
            Animated.timing(opacityAnim, {
              toValue: 0.15,
              duration: 800,
              useNativeDriver: true,
            }),
          ]),
        ])
      );
      animation.start();
    } else {
      scaleAnim.setValue(1);
      opacityAnim.setValue(0.2);
    }

    return () => {
      if (animation) {
        animation.stop();
      }
    };
  }, [visible]);

  if (!visible || !type) return null;

  const handleCall = () => {
    const phoneUrl = `tel:${emergencyContact || '1669'}`;
    Linking.canOpenURL(phoneUrl)
      .then((supported) => {
        if (supported) {
          Linking.openURL(phoneUrl);
        } else {
          console.warn('Phone calls are not supported on this device');
        }
      })
      .catch((err) => console.error('An error occurred calling emergency', err));
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onDismiss}
    >
      <View style={styles.overlay} className="flex-1 items-center justify-center px-6">
        <View 
          style={{ backgroundColor: colors.surface }}
          className="w-full rounded-3xl p-6 items-center shadow-2xl border border-red-100 dark:border-red-950"
        >
          {/* Animated Warning Icon with pulsing background rings */}
          <View className="items-center justify-center w-28 h-28 mb-4 relative">
            <Animated.View
              style={{
                transform: [{ scale: scaleAnim }],
                opacity: opacityAnim,
                backgroundColor: colors.emergency,
              }}
              className="absolute w-24 h-24 rounded-full"
            />
            <View
              style={{ backgroundColor: colors.emergency }}
              className="w-16 h-16 rounded-full items-center justify-center shadow-lg"
            >
              <Ionicons name="warning" size={32} color="#FFFFFF" />
            </View>
          </View>

          {/* Heading */}
          <Text
            style={{ color: colors.emergency }}
            className="text-2xl font-black tracking-wider text-center"
          >
            {t('common.alertTitle')}
          </Text>

          {/* Alert Description */}
          <Text
            style={{ color: colors.text }}
            className="text-base font-semibold text-center mt-3 px-4"
          >
            {type === 'fall' ? t('common.alertFallText') : t('common.alertSosText')}
          </Text>

          {/* Details Box */}
          <View
            style={{ backgroundColor: colors.background }}
            className="w-full rounded-2xl p-4 my-6 border border-slate-100 dark:border-slate-800"
          >
            <View className="flex-row justify-between mb-2">
              <Text style={{ color: colors.textSecondary }} className="text-sm font-medium">
                {t('settings.deviceName')}
              </Text>
              <Text style={{ color: colors.text }} className="text-sm font-bold">
                {deviceName}
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text style={{ color: colors.textSecondary }} className="text-sm font-medium">
                Time
              </Text>
              <Text style={{ color: colors.text }} className="text-sm font-semibold">
                {timestamp}
              </Text>
            </View>
          </View>

          {/* Action Buttons */}
          <Button
            title={`${t('common.callEmergency')} (${emergencyContact || '1669'})`}
            onPress={handleCall}
            variant="danger"
            className="mb-3"
          />

          <Button
            title={t('common.dismiss')}
            onPress={onDismiss}
            variant="secondary"
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
  },
});
