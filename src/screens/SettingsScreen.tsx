import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ToastAndroid, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const SettingsScreen: React.FC<{ route?: any }> = ({ route }) => {
  const navigation = useNavigation<any>();
  const { colors, themeMode, setThemeMode } = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const { isLoggedIn, logout } = useAuth();

  const device = route?.params?.device || {
    id: 'demo',
    name: 'ห้องนอนยาย',
    location: 'ชั้น 1 ฝั่งสวน',
    sensitivity: 'high',
    emergencyContact: '0891234567',
  };

  const onSave = route?.params?.onSave;

  const [name, setName] = useState(device.name);
  const [locationName, setLocationName] = useState(device.location);
  const [sensitivity, setSensitivity] = useState<'high' | 'medium' | 'low'>(device.sensitivity);
  const [contact, setContact] = useState(device.emergencyContact);
  const [loading, setLoading] = useState(false);

  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const updatedDevice = {
        ...device,
        name,
        location: locationName,
        sensitivity,
        emergencyContact: contact,
      };

      if (onSave) {
        onSave(updatedDevice);
      }

      if (Platform.OS === 'android') {
        ToastAndroid.show(t('settings.saveSuccess'), ToastAndroid.SHORT);
      } else {
        Alert.alert(t('settings.saveSuccess'));
      }
      navigation.goBack();
    }, 1000);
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
          {t('settings.title')}
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 pt-6">
        
        {/* Device Customization Section */}
        <View className="mb-6">
          <Text style={{ color: colors.primary }} className="text-xs font-bold uppercase tracking-wider mb-4">
            Device Customization
          </Text>

          <Input
            label={t('settings.deviceName')}
            value={name}
            onChangeText={setName}
            placeholder={t('settings.placeholderDeviceName')}
          />

          <Input
            label={t('settings.location')}
            value={locationName}
            onChangeText={setLocationName}
            placeholder={t('settings.placeholderDeviceName')}
          />
        </View>

        {/* Sensitivity Selector */}
        <View className="mb-6">
          <Text style={{ color: colors.textSecondary }} className="text-sm font-medium mb-2">
            {t('settings.sensorSensitivity')}
          </Text>
          <View
            style={{ backgroundColor: colors.surface, borderColor: colors.border }}
            className="flex-row rounded-xl border p-1"
          >
            {(['low', 'medium', 'high'] as const).map((level) => {
              const isActive = sensitivity === level;
              let activeBg = 'bg-emerald-500';
              if (level === 'high') activeBg = 'bg-emerald-500';
              if (level === 'medium') activeBg = 'bg-amber-500';

              return (
                <TouchableOpacity
                  key={level}
                  onPress={() => setSensitivity(level)}
                  activeOpacity={0.7}
                  className={`flex-1 py-3 rounded-lg items-center justify-center ${
                    isActive ? activeBg : 'bg-transparent'
                  }`}
                >
                  <Text
                    style={{
                      color: isActive ? '#FFFFFF' : colors.textSecondary,
                    }}
                    className="text-sm font-bold capitalize"
                  >
                    {level === 'high'
                      ? t('settings.sensitivityHigh')
                      : level === 'medium'
                      ? t('settings.sensitivityMedium')
                      : t('settings.sensitivityLow')}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Emergency Contact */}
        <View className="mb-8">
          <Input
            label={t('settings.emergencyContact')}
            value={contact}
            onChangeText={setContact}
            placeholder={t('settings.placeholderPhone')}
            keyboardType="phone-pad"
          />
        </View>

        {/* App-Wide System Preferences */}
        <View
          style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          className="rounded-3xl border p-5 mb-8 shadow-sm"
        >
          <Text style={{ color: colors.primary }} className="text-xs font-bold uppercase tracking-wider mb-4">
            System Preferences
          </Text>

          {/* Localization Toggle */}
          <View className="flex-row justify-between items-center mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <View>
              <Text style={{ color: colors.text }} className="text-base font-semibold">
                {t('settings.selectLanguage')}
              </Text>
            </View>
            <View className="flex-row bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              {(['th', 'en'] as const).map((lang) => {
                const isSelected = language === lang;
                return (
                  <TouchableOpacity
                    key={lang}
                    onPress={() => setLanguage(lang)}
                    activeOpacity={0.7}
                    className={`px-3 py-1.5 rounded-lg ${
                      isSelected ? 'bg-emerald-500' : 'bg-transparent'
                    }`}
                  >
                    <Text
                      style={{ color: isSelected ? '#FFFFFF' : colors.textSecondary }}
                      className="text-xs font-bold uppercase"
                    >
                      {lang}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          {/* Theme Selector */}
          <View className="flex-row justify-between items-center">
            <View>
              <Text style={{ color: colors.text }} className="text-base font-semibold">
                {t('settings.theme')}
              </Text>
            </View>
            <View className="flex-row bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
              {(['light', 'dark', 'system'] as const).map((mode) => {
                const isSelected = themeMode === mode;
                return (
                  <TouchableOpacity
                    key={mode}
                    onPress={() => setThemeMode(mode)}
                    activeOpacity={0.7}
                    className={`px-3 py-1.5 rounded-lg ${
                      isSelected ? 'bg-emerald-500' : 'bg-transparent'
                    }`}
                  >
                    <Text
                      style={{ color: isSelected ? '#FFFFFF' : colors.textSecondary }}
                      className="text-xs font-bold capitalize"
                    >
                      {mode === 'light'
                        ? t('settings.themeLight')
                        : mode === 'dark'
                        ? t('settings.themeDark')
                        : t('settings.themeSystem')}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        {/* Save Button */}
        <Button
          title={t('settings.saveBtn')}
          onPress={handleSave}
          loading={loading}
          className="mb-4"
        />

        {/* Logout Button if logged in */}
        {isLoggedIn ? (
          <Button
            title={t('settings.logoutBtn')}
            onPress={() => logout()}
            variant="secondary"
            className="mb-10"
          />
        ) : null}

      </ScrollView>
    </SafeAreaView>
  );
};
