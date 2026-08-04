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

export const RegisterScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { colors, toggleTheme, isDark } = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const { register } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{ username?: string; email?: string; password?: string; confirmPassword?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    let hasError = false;
    const newErrors: typeof errors = {};

    if (!username.trim()) {
      newErrors.username = t('login.errorEmpty');
      hasError = true;
    }
    if (!email.trim()) {
      newErrors.email = t('login.errorEmpty');
      hasError = true;
    }
    if (!password) {
      newErrors.password = t('login.errorEmpty');
      hasError = true;
    }
    if (!confirmPassword) {
      newErrors.confirmPassword = t('login.errorEmpty');
      hasError = true;
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = t('register.errorPasswordMismatch');
      hasError = true;
    }

    setErrors(newErrors);

    if (!hasError) {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        register(username, email, password);
        Alert.alert(t('register.title'), t('register.success'), [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Dashboard'),
          },
        ]);
      }, 1200);
    }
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
          {t('register.title')}
        </Text>
        
        {/* Quick Language Toggle */}
        <TouchableOpacity
          onPress={() => setLanguage(language === 'th' ? 'en' : 'th')}
          activeOpacity={0.7}
          style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          className="px-2.5 py-1.5 rounded-full border shadow-sm"
        >
          <Text style={{ color: colors.text }} className="text-xs font-bold uppercase">
            {language === 'th' ? 'EN' : 'TH'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="px-6 py-6">
        <Text style={{ color: colors.textSecondary }} className="text-sm font-medium mb-6">
          {t('register.subtitle')}
        </Text>

        <Input
          label={t('register.username')}
          placeholder="เช่น somchai_caregiver"
          value={username}
          onChangeText={(text) => {
            setUsername(text);
            if (errors.username) setErrors({ ...errors, username: undefined });
          }}
          error={errors.username}
        />

        <Input
          label={t('register.email')}
          placeholder="caregiver@email.com"
          value={email}
          onChangeText={(text) => {
            setEmail(text);
            if (errors.email) setErrors({ ...errors, email: undefined });
          }}
          error={errors.email}
          keyboardType="email-address"
        />

        <Input
          label={t('register.password')}
          placeholder="••••••••"
          value={password}
          onChangeText={(text) => {
            setPassword(text);
            if (errors.password) setErrors({ ...errors, password: undefined });
          }}
          error={errors.password}
          secureTextEntry
        />

        <Input
          label={t('register.confirmPassword')}
          placeholder="••••••••"
          value={confirmPassword}
          onChangeText={(text) => {
            setConfirmPassword(text);
            if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: undefined });
          }}
          error={errors.confirmPassword}
          secureTextEntry
        />

        <Button
          title={t('register.submitBtn')}
          onPress={handleRegister}
          loading={loading}
          className="mt-4 mb-6"
        />

        <TouchableOpacity
          onPress={() => navigation.navigate('Login')}
          className="items-center py-2"
        >
          <Text style={{ color: colors.primary }} className="text-sm font-bold">
            {t('register.alreadyHaveAccount')}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};
