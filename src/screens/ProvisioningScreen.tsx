import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const ProvisioningScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { colors } = useTheme();
  const { t } = useLanguage();

  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [provisioned, setProvisioned] = useState(false);

  const handleProvision = () => {
    if (!ssid) {
      Alert.alert('SSID Required', t('provisioning.placeholderSsid'));
      return;
    }

    setLoading(true);
    // Simulate sending data packets to the ESP32 AP WebServer
    setTimeout(() => {
      setLoading(false);
      setProvisioned(true);
      Alert.alert(
        t('provisioning.title'),
        t('provisioning.success'),
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    }, 2500);
  };

  return (
    <SafeAreaView style={{ backgroundColor: colors.background }} className="flex-1">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          activeOpacity={0.7}
          style={{ backgroundColor: colors.surface }}
          className="w-10 h-10 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800"
        >
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ color: colors.text }} className="text-xl font-black">
          Wi-Fi Provisioning
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 pt-6">
        {/* Banner */}
        <View
          style={{ backgroundColor: colors.primaryLight }}
          className="p-5 rounded-3xl mb-6 items-center flex-row"
        >
          <View
            style={{ backgroundColor: '#FFFFFF' }}
            className="w-12 h-12 rounded-2xl items-center justify-center mr-4 shadow-sm"
          >
            <Ionicons name="hardware-chip-outline" size={24} color={colors.primary} />
          </View>
          <View className="flex-1">
            <Text style={{ color: colors.text }} className="text-lg font-bold">
              {t('provisioning.subtitle')}
            </Text>
            <Text style={{ color: colors.textSecondary }} className="text-xs mt-0.5">
              ESP32 / KidBright IoT Board Setup
            </Text>
          </View>
        </View>

        {/* Steps Card */}
        <View
          style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          className="p-5 rounded-3xl border mb-6 shadow-sm"
        >
          <Text style={{ color: colors.text }} className="text-base font-bold mb-4">
            {t('provisioning.stepTitle')}
          </Text>

          <View className="space-y-3.5">
            <Text style={{ color: colors.textSecondary }} className="text-sm font-medium leading-5 mb-3">
              {t('provisioning.step1')}
            </Text>
            <Text style={{ color: colors.textSecondary }} className="text-sm font-medium leading-5 mb-3">
              {t('provisioning.step2')}
            </Text>
            <Text style={{ color: colors.textSecondary }} className="text-sm font-medium leading-5 mb-1">
              {t('provisioning.step3')}
            </Text>
          </View>
        </View>

        {/* Provision Form */}
        <View className="mb-8">
          <Input
            label={t('provisioning.wifiName')}
            value={ssid}
            onChangeText={setSsid}
            placeholder={t('provisioning.placeholderSsid')}
            autoCorrect={false}
          />

          <Input
            label={t('provisioning.wifiPassword')}
            value={password}
            onChangeText={setPassword}
            placeholder={t('provisioning.placeholderPassword')}
            secureTextEntry
            autoCorrect={false}
          />
        </View>

        {/* Action Button */}
        <Button
          title={loading ? t('provisioning.connecting') : t('provisioning.connectBtn')}
          onPress={handleProvision}
          loading={loading}
          disabled={loading || provisioned}
          className="mb-10"
        />
      </ScrollView>
    </SafeAreaView>
  );
};
