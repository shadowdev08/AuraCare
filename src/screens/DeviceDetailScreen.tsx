import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, Modal, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth, Device, DeviceStatus } from '../context/AuthContext';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { sendSystemNotification } from '../services/notificationService';
import { goBack } from '../navigation/navigationRef';

export const DeviceDetailScreen: React.FC<{ route: any }> = ({ route }) => {
  const { colors } = useTheme();
  const { t, language } = useLanguage();
  const { devices, renameDevice, deleteDevice, setDeviceStatus } = useAuth();

  const deviceId = route?.params?.deviceId;
  const currentDevice = devices.find((d) => d.id === deviceId) || route?.params?.device || {
    id: 'dev_1',
    name: 'ห้องนอนคุณยาย',
    location: 'ชั้น 1 ฝั่งสวน',
    status: 'normal',
    fallDuration: 0,
    sensitivity: 'high',
    emergencyContact: '0891234567',
  };

  // Inline rename modal state
  const [renameModalVisible, setRenameModalVisible] = useState(false);
  const [newDeviceName, setNewDeviceName] = useState(currentDevice.name);

  const handleSaveRename = () => {
    if (!newDeviceName.trim()) {
      Alert.alert(
        language === 'th' ? 'กรุณากรอกชื่อ' : 'Required Field',
        language === 'th' ? 'กรุณาระบุชื่ออุปกรณ์ก่อนบันทึก' : 'Please enter a device name before saving.'
      );
      return;
    }
    renameDevice(currentDevice.id, newDeviceName.trim());
    setRenameModalVisible(false);
  };

  const handleDelete = () => {
    Alert.alert(
      language === 'th' ? 'ยืนยันการลบอุปกรณ์' : 'Confirm Device Deletion',
      language === 'th'
        ? `คุณต้องการลบอุปกรณ์ "${currentDevice.name}" ออกจากระบบใช่หรือไม่?`
        : `Are you sure you want to delete "${currentDevice.name}"?`,
      [
        { text: t('common.cancel'), style: 'cancel' },
        {
          text: t('deviceDetail.deleteDevice'),
          style: 'destructive',
          onPress: () => {
            deleteDevice(currentDevice.id);
            goBack();
          },
        },
      ]
    );
  };

  const handleCallEmergency = () => {
    const phoneUrl = `tel:${currentDevice.emergencyContact || '1669'}`;
    Linking.openURL(phoneUrl).catch(() =>
      Alert.alert(
        t('common.callEmergency'),
        `${language === 'th' ? 'เบอร์ฉุกเฉิน:' : 'Emergency Number:'} ${currentDevice.emergencyContact || '1669'}`
      )
    );
  };

  const handleTestStatusChange = async (status: DeviceStatus) => {
    setDeviceStatus(currentDevice.id, status);
    if (status === 'fall_warning' || status === 'fall_emergency') {
      await sendSystemNotification(
        language === 'th' ? '⚠️ แจ้งเตือนฉุกเฉิน! ตรวจพบคนล้ม' : '⚠️ EMERGENCY! Fall Detected',
        language === 'th'
          ? `ตรวจพบการล้มที่ ${currentDevice.name} (${currentDevice.location})`
          : `Fall detected at ${currentDevice.name} (${currentDevice.location})`,
        true
      );
    }
  };

  const isFallWarning = currentDevice.status === 'fall_warning';
  const isFallEmergency = currentDevice.status === 'fall_emergency';
  const isFall = isFallWarning || isFallEmergency;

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
        <Text style={{ color: colors.text }} className="text-lg font-black" numberOfLines={1}>
          {currentDevice.name}
        </Text>
        <View className="w-10" />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 px-6 pt-6">
        
        {/* Device Name Header Card with Edit Icon */}
        <View
          style={{ backgroundColor: colors.surface, borderColor: colors.border }}
          className="p-5 rounded-3xl border mb-6 shadow-sm flex-row items-center justify-between"
        >
          <View className="flex-1 pr-2">
            <Text style={{ color: colors.textSecondary }} className="text-xs font-bold uppercase">
              {t('deviceDetail.deviceName')}
            </Text>
            <Text style={{ color: colors.text }} className="text-xl font-black mt-1">
              {currentDevice.name}
            </Text>
            <Text style={{ color: colors.primary }} className="text-xs font-semibold mt-0.5">
              📍 {currentDevice.location}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => {
              setNewDeviceName(currentDevice.name);
              setRenameModalVisible(true);
            }}
            activeOpacity={0.7}
            style={{ backgroundColor: colors.primaryLight }}
            className="w-12 h-12 rounded-2xl items-center justify-center border border-emerald-300 dark:border-emerald-700"
          >
            <Ionicons name="pencil" size={22} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Real-time Status Card & Big Symbol */}
        <View
          style={{
            backgroundColor: isFallEmergency
              ? '#FEF2F2'
              : isFallWarning
              ? '#FEFCE8'
              : colors.surface,
            borderColor: isFallEmergency
              ? '#EF4444'
              : isFallWarning
              ? '#EAB308'
              : colors.border,
          }}
          className="p-8 rounded-3xl border mb-6 items-center justify-center shadow-md"
        >
          {/* Big Status Icon */}
          <View
            style={{
              backgroundColor: isFallEmergency
                ? '#FEE2E2'
                : isFallWarning
                ? '#FEF08A'
                : currentDevice.status === 'normal'
                ? colors.primaryLight
                : colors.background,
            }}
            className="w-28 h-28 rounded-full items-center justify-center mb-5 border-4 border-white dark:border-slate-800 shadow-sm"
          >
            {currentDevice.status === 'no_person' && (
              <Ionicons name="person-outline" size={54} color="#94A3B8" />
            )}
            {currentDevice.status === 'normal' && (
              <Ionicons name="walk" size={54} color="#10B981" />
            )}
            {isFallWarning && (
              <Ionicons name="warning" size={56} color="#EAB308" />
            )}
            {isFallEmergency && (
              <Ionicons name="alert-circle" size={56} color="#EF4444" />
            )}
          </View>

          {/* Status Text Title */}
          <Text
            style={{
              color: isFallEmergency
                ? '#DC2626'
                : isFallWarning
                ? '#CA8A04'
                : currentDevice.status === 'normal'
                ? '#059669'
                : colors.textSecondary,
            }}
            className="text-2xl font-black text-center"
          >
            {currentDevice.status === 'no_person' && t('dashboard.noPerson')}
            {currentDevice.status === 'normal' && t('dashboard.normal')}
            {isFallWarning && t('dashboard.fallWarning')}
            {isFallEmergency && t('dashboard.fallEmergency')}
          </Text>

          {/* Timer Display */}
          <View className="mt-4 p-3 bg-white/80 dark:bg-slate-900/80 rounded-2xl w-full items-center">
            {isFall ? (
              <View className="items-center">
                <Text className="text-xs font-bold text-slate-500 mb-1">
                  {t('deviceDetail.elapsedTime')}
                </Text>
                <Text
                  style={{ color: isFallEmergency ? '#EF4444' : '#EAB308' }}
                  className="text-3xl font-black tracking-wider"
                >
                  ⏱️ {currentDevice.fallDuration} {t('deviceDetail.seconds')}
                </Text>
              </View>
            ) : (
              <Text style={{ color: colors.primary }} className="text-base font-bold text-center">
                {t('deviceDetail.everythingNormal')}
              </Text>
            )}
          </View>

          {/* Status Simulation Buttons */}
          <View className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-700 w-full">
            <Text style={{ color: colors.textSecondary }} className="text-xs font-bold text-center mb-2">
              {t('deviceDetail.testSensor')}
            </Text>
            <View className="flex-row justify-between">
              <TouchableOpacity
                onPress={() => handleTestStatusChange('no_person')}
                className="bg-slate-200 dark:bg-slate-800 px-2 py-1.5 rounded-lg flex-1 mr-1 items-center"
              >
                <Text className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {t('deviceDetail.noPersonBtn')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleTestStatusChange('normal')}
                className="bg-emerald-500 px-2 py-1.5 rounded-lg flex-1 mx-1 items-center"
              >
                <Text className="text-xs font-bold text-white">
                  {t('deviceDetail.normalBtn')}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleTestStatusChange('fall_warning')}
                className="bg-amber-500 px-2 py-1.5 rounded-lg flex-1 ml-1 items-center"
              >
                <Text className="text-xs font-bold text-white">
                  {t('deviceDetail.testFallBtn')}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Emergency Call Button */}
        {isFallEmergency && (
          <TouchableOpacity
            onPress={handleCallEmergency}
            activeOpacity={0.8}
            className="w-full py-4 rounded-2xl bg-red-600 active:bg-red-700 items-center justify-center flex-row shadow-lg mb-6"
          >
            <Ionicons name="call" size={24} color="#FFFFFF" />
            <Text className="text-white font-black text-lg ml-2">
              {t('deviceDetail.callHelp')} ({currentDevice.emergencyContact || '1669'})
            </Text>
          </TouchableOpacity>
        )}

        {/* Delete Device Button */}
        <TouchableOpacity
          onPress={handleDelete}
          activeOpacity={0.7}
          className="w-full py-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 items-center justify-center flex-row mb-10"
        >
          <Ionicons name="trash-outline" size={20} color="#EF4444" />
          <Text className="text-red-600 dark:text-red-400 font-bold text-base ml-2">
            {t('deviceDetail.deleteDevice')}
          </Text>
        </TouchableOpacity>

      </ScrollView>

      {/* Inline Rename Modal */}
      <Modal transparent visible={renameModalVisible} animationType="fade" onRequestClose={() => setRenameModalVisible(false)}>
        <View className="flex-1 bg-black/60 items-center justify-center px-6">
          <View
            style={{ backgroundColor: colors.surface }}
            className="w-full p-6 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800"
          >
            <Text style={{ color: colors.text }} className="text-lg font-black mb-4">
              {t('deviceDetail.renameTitle')}
            </Text>

            <Input
              label={t('deviceDetail.deviceName')}
              value={newDeviceName}
              onChangeText={setNewDeviceName}
              placeholder="e.g., Grandma's Room"
            />

            <View className="flex-row space-x-3 mt-4">
              <TouchableOpacity
                onPress={() => setRenameModalVisible(false)}
                style={{ backgroundColor: colors.background, borderColor: colors.border }}
                className="flex-1 py-3 rounded-2xl border items-center mr-2"
              >
                <Text style={{ color: colors.text }} className="font-bold">
                  {t('deviceDetail.cancel')}
                </Text>
              </TouchableOpacity>

              <Button
                title={t('deviceDetail.save')}
                onPress={handleSaveRename}
                className="flex-1"
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};
