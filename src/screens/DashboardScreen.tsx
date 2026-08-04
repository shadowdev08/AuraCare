import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth, Device } from '../context/AuthContext';
import { useDrawer } from '../context/DrawerContext';
import { AddDeviceModal } from '../components/AddDeviceModal';
import { navigate } from '../navigation/navigationRef';

export const DashboardScreen: React.FC = () => {
  const { openDrawer } = useDrawer();
  const { colors } = useTheme();
  const { t, language } = useLanguage();
  const { isLoggedIn, devices, login, setDeviceStatus } = useAuth();

  const [addDeviceVisible, setAddDeviceVisible] = useState(false);

  const triggerSimulation = (type: 'fall' | 'sos', deviceId: string) => {
    if (!isLoggedIn) {
      login();
    }

    const targetDevice = devices.find((d) => d.id === deviceId) || {
      id: 'dev_1',
      name: 'ห้องนอนคุณยาย',
      location: 'ชั้น 1 ฝั่งสวน',
      status: 'fall_warning',
      fallDuration: 1,
      emergencyContact: '0891234567',
    };

    setDeviceStatus(targetDevice.id, 'fall_warning');
  };

  return (
    <SafeAreaView style={{ backgroundColor: colors.background }} className="flex-1">
      <View className="flex-1 px-6 pt-2">
        
        {/* Clean Top Navigation Bar: Left Hamburger Menu & Centered Title */}
        <View className="flex-row items-center justify-between py-3 mb-3 border-b border-slate-100 dark:border-slate-800">
          
          {/* Hamburger Menu Button (Left) */}
          <TouchableOpacity
            onPress={openDrawer}
            activeOpacity={0.7}
            style={{ backgroundColor: colors.surface, borderColor: colors.border }}
            className="w-11 h-11 items-center justify-center rounded-2xl border shadow-sm"
          >
            <Ionicons name="menu" size={24} color={colors.text} />
          </TouchableOpacity>

          {/* Title */}
          <Text style={{ color: colors.text }} className="text-xl font-black">
            {t('dashboard.title')}
          </Text>

          {/* Placeholder view for symmetry */}
          <View className="w-11" />
        </View>

        {/* Scrollable Main Content */}
        <ScrollView showsVerticalScrollIndicator={false} className="flex-1 mb-2">
          
          {/* Case 1: Logged Out Banner */}
          {!isLoggedIn ? (
            <View
              style={{ backgroundColor: colors.surface, borderColor: colors.border }}
              className="p-6 rounded-3xl border items-center justify-center my-4 shadow-sm"
            >
              <View
                style={{ backgroundColor: colors.primaryLight }}
                className="w-16 h-16 rounded-full items-center justify-center mb-4"
              >
                <Ionicons name="lock-closed" size={32} color={colors.primary} />
              </View>
              <Text style={{ color: colors.text }} className="text-lg font-bold text-center">
                {t('dashboard.loginPrompt')}
              </Text>
              <Text style={{ color: colors.textSecondary }} className="text-xs text-center mt-1 mb-6 px-4">
                {language === 'th'
                  ? 'เข้าสู่ระบบเพื่อดูสถานะเซนเซอร์ IoT หรือลงทะเบียนอุปกรณ์ใหม่'
                  : 'Log in to view IoT sensor status or pair new devices'}
              </Text>
              <View className="flex-row space-x-3 w-full">
                <TouchableOpacity
                  onPress={() => navigate('Login')}
                  className="bg-emerald-500 active:bg-emerald-600 flex-1 py-3 rounded-2xl items-center mr-2"
                >
                  <Text className="text-white font-bold">{t('login.loginBtn')}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => navigate('Register')}
                  style={{ backgroundColor: colors.background, borderColor: colors.border }}
                  className="flex-1 py-3 rounded-2xl items-center border"
                >
                  <Text style={{ color: colors.text }} className="font-bold">{t('login.register')}</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : devices.length > 0 ? (
            /* Case 2: Logged In & Has Devices */
            devices.map((device) => {
              const isFallWarning = device.status === 'fall_warning';
              const isFallEmergency = device.status === 'fall_emergency';

              return (
                <TouchableOpacity
                  key={device.id}
                  onPress={() => navigate('DeviceDetail', { deviceId: device.id, device })}
                  activeOpacity={0.8}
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
                  className="p-5 rounded-3xl border mb-4 shadow-sm"
                >
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center flex-1">
                      {/* Real-time Status Icon */}
                      <View
                        style={{
                          backgroundColor: isFallEmergency
                            ? '#FEE2E2'
                            : isFallWarning
                            ? '#FEF08A'
                            : device.status === 'normal'
                            ? colors.primaryLight
                            : colors.background,
                        }}
                        className="w-14 h-14 rounded-2xl items-center justify-center mr-4 shadow-xs"
                      >
                        {device.status === 'no_person' && (
                          <Ionicons name="person-outline" size={28} color="#94A3B8" />
                        )}
                        {device.status === 'normal' && (
                          <Ionicons name="walk" size={28} color="#10B981" />
                        )}
                        {isFallWarning && (
                          <Ionicons name="warning" size={30} color="#EAB308" />
                        )}
                        {isFallEmergency && (
                          <Ionicons name="alert-circle" size={30} color="#EF4444" />
                        )}
                      </View>

                      {/* Device Title & Location */}
                      <View className="flex-1 pr-2">
                        <Text style={{ color: colors.text }} className="text-lg font-black" numberOfLines={1}>
                          {device.name}
                        </Text>
                        <Text style={{ color: colors.textSecondary }} className="text-xs mt-0.5">
                          📍 {device.location}
                        </Text>

                        {/* Status Message */}
                        <Text
                          style={{
                            color: isFallEmergency
                              ? '#EF4444'
                              : isFallWarning
                              ? '#CA8A04'
                              : device.status === 'normal'
                              ? '#10B981'
                              : colors.textSecondary,
                          }}
                          className="text-xs font-bold mt-1.5"
                        >
                          {device.status === 'no_person' && t('dashboard.noPerson')}
                          {device.status === 'normal' && t('dashboard.normal')}
                          {isFallWarning && `${t('dashboard.fallWarning')} (${device.fallDuration}s)`}
                          {isFallEmergency && `${t('dashboard.fallEmergency')} (${device.fallDuration}s)`}
                        </Text>
                      </View>
                    </View>

                    {/* Chevron Arrow */}
                    <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
                  </View>
                </TouchableOpacity>
              );
            })
          ) : (
            /* Case 3: Logged In & 0 Devices (Empty State) */
            <View
              style={{ backgroundColor: colors.surface, borderColor: colors.border }}
              className="p-8 rounded-3xl border border-dashed items-center justify-center my-4"
            >
              <View
                style={{ backgroundColor: colors.primaryLight }}
                className="w-16 h-16 rounded-full items-center justify-center mb-4"
              >
                <Ionicons name="hardware-chip-outline" size={32} color={colors.primary} />
              </View>
              <Text style={{ color: colors.text }} className="text-lg font-bold text-center">
                {t('dashboard.emptyDevices')}
              </Text>
              <Text style={{ color: colors.textSecondary }} className="text-xs text-center mt-1 mb-6 px-4">
                {t('dashboard.emptySubtitle')}
              </Text>
              <TouchableOpacity
                onPress={() => setAddDeviceVisible(true)}
                className="bg-emerald-500 active:bg-emerald-600 px-6 py-3 rounded-2xl flex-row items-center"
              >
                <Ionicons name="add-circle" size={18} color="#FFFFFF" />
                <Text className="text-white font-bold ml-2">{t('dashboard.addDevice')}</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Add Device Button for existing users */}
          {isLoggedIn && (
            <TouchableOpacity
              onPress={() => setAddDeviceVisible(true)}
              style={{ borderColor: colors.border, borderStyle: 'dashed' }}
              className="w-full py-4 border-2 rounded-2xl items-center justify-center flex-row mb-6 mt-2"
            >
              <Ionicons name="add-circle-outline" size={22} color={colors.primary} />
              <Text style={{ color: colors.primary }} className="text-base font-bold ml-2">
                {t('dashboard.addDevice')}
              </Text>
            </TouchableOpacity>
          )}
        </ScrollView>

        {/* Simulation Control Room */}
        {isLoggedIn && devices.length > 0 ? (
          <View
            style={{ backgroundColor: colors.surface, borderColor: colors.border }}
            className="p-3 rounded-3xl border mb-2 shadow-sm"
          >
            <Text style={{ color: colors.text }} className="text-xs font-bold mb-2 text-center">
              ⚙️ Simulation Control Room ({language === 'th' ? 'ทดสอบการแจ้งเตือนฉุกเฉิน' : 'Emergency Test'})
            </Text>
            <View className="flex-row justify-between">
              <TouchableOpacity
                onPress={() => triggerSimulation('fall', 'dev_1')}
                className="bg-red-500 active:bg-red-600 flex-1 py-2 px-2 rounded-xl flex-row items-center justify-center mr-1"
              >
                <Ionicons name="warning-outline" size={14} color="#FFFFFF" />
                <Text className="text-white text-xs font-bold ml-1">Simulate Fall</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => triggerSimulation('sos', 'dev_3')}
                className="bg-orange-500 active:bg-orange-600 flex-1 py-2 px-2 rounded-xl flex-row items-center justify-center ml-1"
              >
                <Ionicons name="alert-circle-outline" size={14} color="#FFFFFF" />
                <Text className="text-white text-xs font-bold ml-1">Simulate SOS</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}

        {/* Add Device Wizard Modal */}
        <AddDeviceModal
          visible={addDeviceVisible}
          onClose={() => setAddDeviceVisible(false)}
        />
        
      </View>
    </SafeAreaView>
  );
};
