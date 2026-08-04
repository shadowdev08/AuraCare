import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { colors, toggleTheme, isDark } = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const fillExistingUser = () => {
    setEmail('test@auracare.com');
    setPassword('password123');
    setErrors({});
  };

  const fillNewUser = () => {
    setEmail('newuser@auracare.com');
    setPassword('password123');
    setErrors({});
  };

  const handleLogin = () => {
    let hasError = false;
    const newErrors: { email?: string; password?: string } = {};

    if (!email) {
      newErrors.email = t('login.errorEmpty');
      hasError = true;
    }
    if (!password) {
      newErrors.password = t('login.errorEmpty');
      hasError = true;
    }

    setErrors(newErrors);

    if (!hasError) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        login(email, password);
        navigation.navigate('Dashboard');
      }, 800);
    }
  };

  return (
    <SafeAreaView style={{ backgroundColor: colors.background }} className="flex-1">
      {/* Header Back & Toggles */}
      <View className="flex-row justify-between items-center px-6 py-2 border-b border-slate-100 dark:border-slate-800">
        <TouchableOpacity
          onPress={() => navigation.navigate('Dashboard')}
          activeOpacity={0.7}
          style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          className="w-10 h-10 items-center justify-center rounded-full border shadow-sm"
        >
          <Ionicons name="arrow-back" size={20} color={colors.text} />
        </TouchableOpacity>

        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => setLanguage(language === 'th' ? 'en' : 'th')}
            activeOpacity={0.7}
            style={{ backgroundColor: colors.surface, borderColor: colors.border }}
            className="flex-row items-center px-3.5 py-2 rounded-full border shadow-sm mr-2"
          >
            <Ionicons name="language" size={16} color={colors.primary} />
            <Text style={{ color: colors.text }} className="text-sm font-bold ml-1.5 uppercase">
              {language === 'th' ? 'EN' : 'TH'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={toggleTheme}
            activeOpacity={0.7}
            style={{ backgroundColor: colors.surface, borderColor: colors.border }}
            className="w-10 h-10 items-center justify-center rounded-full border shadow-sm"
          >
            <Ionicons name={isDark ? 'sunny' : 'moon'} size={20} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }} className="px-6 py-4">
        
        {/* Brand / Logo Section */}
        <View className="items-center my-4">
          <View
            style={{ backgroundColor: colors.primaryLight }}
            className="w-20 h-20 rounded-3xl items-center justify-center shadow-sm mb-3"
          >
            <Ionicons name="heart-half-sharp" size={44} color={colors.primary} />
          </View>
          <Text style={{ color: colors.text }} className="text-3xl font-black tracking-tight">
            {t('login.title')}
          </Text>
          <Text style={{ color: colors.textSecondary }} className="text-base font-medium mt-1">
            {t('login.subtitle')}
          </Text>
        </View>

        {/* Form Fields */}
        <View className="flex-1 justify-start">
          
          {/* Quick Auto-Fill Buttons for Testing */}
          <Text style={{ color: colors.textSecondary }} className="text-xs font-bold uppercase mb-2 text-center">
            ⚡ เติมข้อมูลทดสอบอัตโนมัติ (Auto-Fill Helpers)
          </Text>

          <View className="flex-row space-x-2 mb-5">
            <TouchableOpacity
              onPress={fillExistingUser}
              style={{ backgroundColor: colors.primaryLight, borderColor: colors.primary }}
              className="flex-1 py-2.5 rounded-2xl border items-center justify-center mr-1"
            >
              <Text style={{ color: colors.primary }} className="text-xs font-bold text-center">
                🔑 บัญชีเดิม (3 อุปกรณ์)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={fillNewUser}
              style={{ backgroundColor: colors.surface, borderColor: colors.border }}
              className="flex-1 py-2.5 rounded-2xl border items-center justify-center ml-1"
            >
              <Text style={{ color: colors.text }} className="text-xs font-bold text-center">
                ✨ บัญชีใหม่ (0 อุปกรณ์)
              </Text>
            </TouchableOpacity>
          </View>

          <Input
            label={t('login.email')}
            placeholder="example@email.com"
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              if (errors.email) setErrors({ ...errors, email: undefined });
            }}
            error={errors.email}
            keyboardType="email-address"
          />

          <Input
            label={t('login.password')}
            placeholder="••••••••"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              if (errors.password) setErrors({ ...errors, password: undefined });
            }}
            error={errors.password}
            secureTextEntry
          />

          <TouchableOpacity
            onPress={() => Alert.alert(t('login.forgotPassword'), 'Demo functionality')}
            className="items-end mb-6"
          >
            <Text style={{ color: colors.primary }} className="text-sm font-semibold">
              {t('login.forgotPassword')}
            </Text>
          </TouchableOpacity>

          <Button
            title={t('login.loginBtn')}
            onPress={handleLogin}
            loading={loading}
          />
        </View>

        {/* Footer Register Link */}
        <View className="items-center py-4">
          <TouchableOpacity
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={{ color: colors.textSecondary }} className="text-sm font-semibold">
              {t('login.register')}
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};
