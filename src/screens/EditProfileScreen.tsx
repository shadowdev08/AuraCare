import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Modal, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { goBack } from '../navigation/navigationRef';

const avatarChoices = [
  { icon: 'person', label: 'Default' },
  { icon: 'person-circle', label: 'Circle' },
  { icon: 'fitness', label: 'Health' },
  { icon: 'medical', label: 'Caregiver' },
  { icon: 'heart-circle', label: 'Care' },
  { icon: 'happy', label: 'Happy' },
  { icon: 'shield-checkmark', label: 'Protector' },
  { icon: 'star', label: 'VIP' },
];

export const EditProfileScreen: React.FC = () => {
  const { colors } = useTheme();
  const { t, language } = useLanguage();
  const { user, updateProfile } = useAuth();

  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [avatarIcon, setAvatarIcon] = useState(user?.avatarIcon || 'person');
  const [avatarUri, setAvatarUri] = useState<string | undefined>(user?.avatarUri);
  const [avatarPickerVisible, setAvatarPickerVisible] = useState(false);
  const [saving, setSaving] = useState(false);

  const pickImageFromGallery = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permissionResult.granted) {
        Alert.alert(
          language === 'th' ? 'ต้องการสิทธิ์เข้าถึงคลังภาพ' : 'Permission Required',
          language === 'th' ? 'กรุณาอนุญาตการเข้าถึงคลังรูปภาพในโทรศัพท์ของคุณ' : 'Please allow access to your photo library.'
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setAvatarUri(result.assets[0].uri);
        setAvatarIcon('');
        setAvatarPickerVisible(false);
      }
    } catch (error) {
      console.error('Gallery image pick error:', error);
    }
  };

  const handleSaveProfile = () => {
    if (newPassword || confirmPassword) {
      if (newPassword !== confirmPassword) {
        Alert.alert('Error', t('editProfile.passwordMismatch'));
        return;
      }
    }

    setSaving(true);
    setTimeout(() => {
      updateProfile({
        username,
        email,
        avatarIcon,
        avatarUri,
      });
      setSaving(false);
      Alert.alert('Success 🎉', t('editProfile.successAlert'), [
        { text: 'OK', onPress: () => goBack() },
      ]);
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
          {t('editProfile.title')}
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 pt-6">
        
        {/* Profile Picture / Avatar Preview */}
        <View className="items-center mb-8">
          <TouchableOpacity
            onPress={() => setAvatarPickerVisible(true)}
            activeOpacity={0.8}
            className="relative"
          >
            <View
              style={{ backgroundColor: colors.primaryLight, borderColor: colors.primary }}
              className="w-28 h-28 rounded-full items-center justify-center border-4 shadow-md overflow-hidden"
            >
              {avatarUri ? (
                <Image source={{ uri: avatarUri }} className="w-full h-full" resizeMode="cover" />
              ) : (
                <Ionicons name={(avatarIcon as any) || 'person'} size={60} color={colors.primary} />
              )}
            </View>

            {/* Camera / Edit Badge */}
            <View className="absolute bottom-0 right-0 bg-emerald-500 w-9 h-9 rounded-full items-center justify-center border-2 border-white dark:border-slate-900 shadow-sm">
              <Ionicons name="camera" size={18} color="#FFFFFF" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setAvatarPickerVisible(true)} className="mt-3">
            <Text style={{ color: colors.primary }} className="text-sm font-bold">
              {t('editProfile.changePhoto')}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Profile Details Form */}
        <View
          style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          className="p-6 rounded-3xl border mb-8 shadow-sm"
        >
          <Input
            label={t('editProfile.username')}
            value={username}
            onChangeText={setUsername}
            placeholder="Username"
          />

          <Input
            label={t('editProfile.email')}
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            keyboardType="email-address"
          />

          <Input
            label={t('editProfile.newPassword')}
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="••••••••"
            secureTextEntry
          />

          <Input
            label={t('editProfile.confirmNewPassword')}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="••••••••"
            secureTextEntry
          />
        </View>

        {/* Save Changes Button */}
        <Button
          title={t('editProfile.saveBtn')}
          onPress={handleSaveProfile}
          loading={saving}
          className="mb-10"
        />

      </ScrollView>

      {/* Avatar Picker Modal */}
      <Modal transparent visible={avatarPickerVisible} animationType="fade" onRequestClose={() => setAvatarPickerVisible(false)}>
        <View className="flex-1 bg-black/60 items-center justify-center px-6">
          <View
            style={{ backgroundColor: colors.surface }}
            className="w-full p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800"
          >
            <Text style={{ color: colors.text }} className="text-lg font-black mb-4 text-center">
              {t('editProfile.chooseAvatar')}
            </Text>

            {/* Option 1: Pick from Device Photo Gallery */}
            <TouchableOpacity
              onPress={pickImageFromGallery}
              activeOpacity={0.8}
              className="w-full py-3.5 px-4 rounded-2xl bg-emerald-500 active:bg-emerald-600 flex-row items-center justify-center mb-5 shadow-sm"
            >
              <Ionicons name="images-outline" size={22} color="#FFFFFF" />
              <Text className="text-white font-bold text-sm ml-2">
                {t('editProfile.pickFromGallery')}
              </Text>
            </TouchableOpacity>

            <Text style={{ color: colors.textSecondary }} className="text-xs font-bold mb-3 text-center">
              {t('editProfile.presetAvatars')}
            </Text>

            {/* Option 2: Icon Grid */}
            <View className="flex-row flex-wrap justify-between mb-4">
              {avatarChoices.map((choice) => {
                const isSelected = !avatarUri && avatarIcon === choice.icon;
                return (
                  <TouchableOpacity
                    key={choice.icon}
                    onPress={() => {
                      setAvatarIcon(choice.icon);
                      setAvatarUri(undefined);
                      setAvatarPickerVisible(false);
                    }}
                    activeOpacity={0.7}
                    style={{
                      backgroundColor: isSelected ? colors.primaryLight : colors.background,
                      borderColor: isSelected ? colors.primary : colors.border,
                    }}
                    className="w-20 h-20 rounded-2xl border items-center justify-center mb-3 shadow-xs"
                  >
                    <Ionicons
                      name={choice.icon as any}
                      size={32}
                      color={isSelected ? colors.primary : colors.textSecondary}
                    />
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity
              onPress={() => setAvatarPickerVisible(false)}
              style={{ backgroundColor: colors.background, borderColor: colors.border }}
              className="py-3 rounded-2xl border items-center"
            >
              <Text style={{ color: colors.text }} className="font-bold">
                {t('common.cancel')}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
