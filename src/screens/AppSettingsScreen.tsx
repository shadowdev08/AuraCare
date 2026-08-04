import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/Button';
import { sendSystemNotification } from '../services/notificationService';
import { goBack } from '../navigation/navigationRef';

export const AppSettingsScreen: React.FC = () => {
  const { colors, themeMode, setThemeMode } = useTheme();
  const { t, language, setLanguage } = useLanguage();

  // Dropdown expansion states
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);

  // Notification testing states
  const [notificationEnabled, setNotificationEnabled] = useState(true);
  const [testTextEnabled, setTestTextEnabled] = useState(true);
  const [testSoundEnabled, setTestSoundEnabled] = useState(true);
  const [testing, setTesting] = useState(false);

  const handleRunNotificationTest = async () => {
    if (!notificationEnabled) {
      Alert.alert(
        language === 'th' ? 'การแจ้งเตือนถูกปิดอยู่' : 'Notifications Disabled',
        language === 'th' ? 'กรุณาสไลด์เปิดสวิตช์การแจ้งเตือนก่อนทำการทดสอบ' : 'Please enable notifications switch first.'
      );
      return;
    }

    if (!testTextEnabled && !testSoundEnabled) {
      Alert.alert(
        language === 'th' ? 'กรุณาเลือกรูปแบบ' : 'Please select a test option',
        language === 'th' ? 'กรุณาเลือกอย่างน้อย 1 รายการก่อนกดทดสอบ' : 'Please select at least 1 option before testing.'
      );
      return;
    }

    setTesting(true);
    
    const title = language === 'th' ? '🔔 ทดสอบการแจ้งเตือน Aura Care' : '🔔 Aura Care Notification Test';
    const body = testTextEnabled
      ? (language === 'th' ? 'ระบบแจ้งเตือนทำงานได้ตามปกติ' : 'Notification system is working properly.')
      : (language === 'th' ? 'ทดสอบสัญญาณเสียงแจ้งเตือน' : 'Testing alarm sound siren.');

    await sendSystemNotification(title, body, testSoundEnabled);

    setTimeout(() => {
      setTesting(false);
    }, 600);
  };

  return (
    <SafeAreaView style={{ backgroundColor: colors.background }} className="flex-1">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800">
        <TouchableOpacity
          onPress={() => goBack()}
          activeOpacity={0.7}
          style={{ backgroundColor: colors.surface }}
          className="w-10 h-10 items-center justify-center rounded-full border border-slate-200 dark:border-slate-800"
        >
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>
        <Text style={{ color: colors.text }} className="text-xl font-black">
          {t('appSettings.title')}
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 pt-6">
        
        {/* Section: Language Dropdown */}
        <View
          style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          className="rounded-3xl border p-5 mb-6 shadow-sm z-30"
        >
          <View className="flex-row items-center mb-3">
            <Ionicons name="language" size={20} color={colors.primary} />
            <Text style={{ color: colors.text }} className="text-base font-bold ml-2">
              {t('appSettings.language')}
            </Text>
          </View>
          <Text style={{ color: colors.textSecondary }} className="text-xs mb-4">
            {t('appSettings.languageSubtitle')}
          </Text>

          {/* Dropdown Header Trigger */}
          <TouchableOpacity
            onPress={() => setLangDropdownOpen((prev) => !prev)}
            activeOpacity={0.8}
            style={{ backgroundColor: colors.background, borderColor: colors.border }}
            className="p-4 rounded-2xl border flex-row items-center justify-between"
          >
            <View className="flex-row items-center">
              <Text style={{ color: colors.text }} className="text-sm font-bold">
                {language === 'th' ? t('appSettings.thai') : t('appSettings.english')}
              </Text>
            </View>
            <Ionicons
              name={langDropdownOpen ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.textSecondary}
            />
          </TouchableOpacity>

          {/* Dropdown Options Container */}
          {langDropdownOpen && (
            <View
              style={{ backgroundColor: colors.background, borderColor: colors.border }}
              className="mt-2 rounded-2xl border overflow-hidden"
            >
              {(['th', 'en'] as const).map((lang) => {
                const isSelected = language === lang;
                return (
                  <TouchableOpacity
                    key={lang}
                    onPress={() => {
                      setLanguage(lang);
                      setLangDropdownOpen(false);
                    }}
                    activeOpacity={0.7}
                    style={{
                      backgroundColor: isSelected ? colors.primaryLight : 'transparent',
                    }}
                    className="p-4 flex-row items-center justify-between border-b border-slate-100 dark:border-slate-800"
                  >
                    <Text
                      style={{ color: isSelected ? colors.primary : colors.text }}
                      className="text-sm font-bold"
                    >
                      {lang === 'th' ? t('appSettings.thai') : t('appSettings.english')}
                    </Text>
                    {isSelected && <Ionicons name="checkmark-circle" size={18} color={colors.primary} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

        {/* Section: Notification Testing */}
        <View
          style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          className="rounded-3xl border p-5 mb-6 shadow-sm z-20"
        >
          <View className="flex-row items-center justify-between mb-2">
            <View className="flex-row items-center">
              <Ionicons name="notifications-outline" size={20} color={colors.primary} />
              <Text style={{ color: colors.text }} className="text-base font-bold ml-2">
                {t('appSettings.testNotification')}
              </Text>
            </View>
            <Switch
              value={notificationEnabled}
              onValueChange={setNotificationEnabled}
              trackColor={{ false: '#CBD5E1', true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>

          <Text style={{ color: colors.textSecondary }} className="text-xs mb-4">
            {t('appSettings.testNotificationSubtitle')}
          </Text>

          {/* Selectable Checkboxes */}
          <View className="mb-4">
            {/* Checkbox 1: Text Notification */}
            <TouchableOpacity
              onPress={() => setTestTextEnabled(!testTextEnabled)}
              activeOpacity={0.7}
              style={{
                backgroundColor: testTextEnabled ? colors.primaryLight : colors.background,
                borderColor: testTextEnabled ? colors.primary : colors.border,
              }}
              className="p-3.5 rounded-2xl border flex-row items-center justify-between mb-3"
            >
              <View className="flex-row items-center flex-1 pr-2">
                <Ionicons
                  name="chatbox-ellipses-outline"
                  size={18}
                  color={testTextEnabled ? colors.primary : colors.textSecondary}
                />
                <Text
                  style={{ color: testTextEnabled ? colors.primary : colors.text }}
                  className="text-sm font-bold ml-2.5"
                >
                  {t('appSettings.testText')}
                </Text>
              </View>
              <Ionicons
                name={testTextEnabled ? 'checkbox' : 'square-outline'}
                size={22}
                color={testTextEnabled ? colors.primary : colors.textSecondary}
              />
            </TouchableOpacity>

            {/* Checkbox 2: Sound Notification */}
            <TouchableOpacity
              onPress={() => setTestSoundEnabled(!testSoundEnabled)}
              activeOpacity={0.7}
              style={{
                backgroundColor: testSoundEnabled ? colors.primaryLight : colors.background,
                borderColor: testSoundEnabled ? colors.primary : colors.border,
              }}
              className="p-3.5 rounded-2xl border flex-row items-center justify-between mb-1"
            >
              <View className="flex-row items-center flex-1 pr-2">
                <Ionicons
                  name="volume-high-outline"
                  size={18}
                  color={testSoundEnabled ? colors.primary : colors.textSecondary}
                />
                <Text
                  style={{ color: testSoundEnabled ? colors.primary : colors.text }}
                  className="text-sm font-bold ml-2.5"
                >
                  {t('appSettings.testSound')}
                </Text>
              </View>
              <Ionicons
                name={testSoundEnabled ? 'checkbox' : 'square-outline'}
                size={22}
                color={testSoundEnabled ? colors.primary : colors.textSecondary}
              />
            </TouchableOpacity>
          </View>

          {/* Test Action Button */}
          <Button
            title={t('appSettings.btnTest')}
            onPress={handleRunNotificationTest}
            loading={testing}
          />
        </View>

        {/* Section: System Theme Dropdown */}
        <View
          style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          className="rounded-3xl border p-5 mb-10 shadow-sm z-10"
        >
          <View className="flex-row items-center mb-3">
            <Ionicons name="color-palette-outline" size={20} color={colors.primary} />
            <Text style={{ color: colors.text }} className="text-base font-bold ml-2">
              {t('appSettings.theme')}
            </Text>
          </View>

          {/* Dropdown Header Trigger */}
          <TouchableOpacity
            onPress={() => setThemeDropdownOpen((prev) => !prev)}
            activeOpacity={0.8}
            style={{ backgroundColor: colors.background, borderColor: colors.border }}
            className="p-4 rounded-2xl border flex-row items-center justify-between"
          >
            <Text style={{ color: colors.text }} className="text-sm font-bold">
              {themeMode === 'light'
                ? t('appSettings.themeLight')
                : themeMode === 'dark'
                ? t('appSettings.themeDark')
                : t('appSettings.themeSystem')}
            </Text>
            <Ionicons
              name={themeDropdownOpen ? 'chevron-up' : 'chevron-down'}
              size={20}
              color={colors.textSecondary}
            />
          </TouchableOpacity>

          {/* Dropdown Options Container */}
          {themeDropdownOpen && (
            <View
              style={{ backgroundColor: colors.background, borderColor: colors.border }}
              className="mt-2 rounded-2xl border overflow-hidden"
            >
              {(['light', 'dark', 'system'] as const).map((mode) => {
                const isSelected = themeMode === mode;
                return (
                  <TouchableOpacity
                    key={mode}
                    onPress={() => {
                      setThemeMode(mode);
                      setThemeDropdownOpen(false);
                    }}
                    activeOpacity={0.7}
                    style={{
                      backgroundColor: isSelected ? colors.primaryLight : 'transparent',
                    }}
                    className="p-4 flex-row items-center justify-between border-b border-slate-100 dark:border-slate-800"
                  >
                    <Text
                      style={{ color: isSelected ? colors.primary : colors.text }}
                      className="text-sm font-bold"
                    >
                      {mode === 'light'
                        ? t('appSettings.themeLight')
                        : mode === 'dark'
                        ? t('appSettings.themeDark')
                        : t('appSettings.themeSystem')}
                    </Text>
                    {isSelected && <Ionicons name="checkmark-circle" size={18} color={colors.primary} />}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};
