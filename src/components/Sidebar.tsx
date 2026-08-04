import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  StyleSheet,
  TouchableWithoutFeedback,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDrawer } from '../context/DrawerContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { navigate } from '../navigation/navigationRef';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = width * 0.8;

export const Sidebar: React.FC = () => {
  const { isOpen, closeDrawer } = useDrawer();
  const { colors, isDark } = useTheme();
  const { t } = useLanguage();
  const { user, isLoggedIn, logout } = useAuth();

  const [renderDrawer, setRenderDrawer] = useState(isOpen);
  const slideAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isOpen) {
      setRenderDrawer(true);
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: -SIDEBAR_WIDTH,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (finished) {
          setRenderDrawer(false);
        }
      });
    }
  }, [isOpen]);

  if (!renderDrawer) return null;

  const handleNavigate = (screenName: string) => {
    closeDrawer();
    navigate(screenName);
  };

  const handleLogout = () => {
    closeDrawer();
    logout();
  };

  return (
    <View
      style={StyleSheet.absoluteFillObject}
      pointerEvents={isOpen ? 'auto' : 'none'}
      className="z-50 flex-row"
    >
      {/* Backdrop */}
      <TouchableWithoutFeedback onPress={closeDrawer}>
        <Animated.View
          style={[styles.backdrop, { opacity: fadeAnim }]}
          className="absolute inset-0 bg-black/60"
        />
      </TouchableWithoutFeedback>

      {/* Drawer Content */}
      <Animated.View
        style={[
          styles.sidebar,
          {
            transform: [{ translateX: slideAnim }],
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
        className="h-full border-r shadow-2xl pt-12 pb-6 flex-col justify-between"
      >
        <View>
          {/* 1. Large Profile Header */}
          <TouchableOpacity
            onPress={() => isLoggedIn && handleNavigate('EditProfile')}
            activeOpacity={0.8}
            style={{ backgroundColor: colors.background, borderColor: colors.border }}
            className="p-5 mx-4 rounded-3xl border mb-6 shadow-sm flex-row items-center justify-between"
          >
            <View className="flex-row items-center flex-1 pr-2">
              <View
                style={{ backgroundColor: colors.primaryLight }}
                className="w-16 h-16 rounded-full items-center justify-center mr-3.5 border-2 border-emerald-400 dark:border-emerald-600 overflow-hidden"
              >
                {isLoggedIn && user?.avatarUri ? (
                  <Image source={{ uri: user.avatarUri }} className="w-full h-full" resizeMode="cover" />
                ) : (
                  <Ionicons
                    name={(isLoggedIn && user?.avatarIcon ? user.avatarIcon : 'person') as any}
                    size={34}
                    color={colors.primary}
                  />
                )}
              </View>
              <View className="flex-1">
                <Text style={{ color: colors.text }} className="text-lg font-black" numberOfLines={1}>
                  {isLoggedIn && user ? user.username : t('sidebar.generalUser')}
                </Text>
                <Text style={{ color: colors.textSecondary }} className="text-xs mt-0.5" numberOfLines={1}>
                  {isLoggedIn && user ? user.email : t('sidebar.notLoggedIn')}
                </Text>
                {isLoggedIn && (
                  <View className="flex-row items-center mt-1">
                    <Ionicons name="pencil" size={12} color={colors.primary} />
                    <Text style={{ color: colors.primary }} className="text-xs font-bold ml-1">
                      {t('sidebar.editProfile')}
                    </Text>
                  </View>
                )}
              </View>
            </View>

            {isLoggedIn && <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />}
          </TouchableOpacity>

          {/* Menu Items Divider */}
          <View className="px-6 mb-2">
            <Text style={{ color: colors.textSecondary }} className="text-xs font-bold uppercase tracking-wider">
              {t('sidebar.mainNav')}
            </Text>
          </View>

          {/* 2. Item 1: My Devices */}
          <TouchableOpacity
            onPress={() => handleNavigate('Dashboard')}
            activeOpacity={0.7}
            style={{ backgroundColor: isDark ? 'rgba(16, 185, 129, 0.15)' : '#ECFDF5' }}
            className="mx-4 my-1 p-4 rounded-2xl flex-row items-center"
          >
            <View className="w-10 h-10 rounded-xl bg-emerald-500 items-center justify-center mr-3 shadow-sm">
              <Ionicons name="hardware-chip" size={20} color="#FFFFFF" />
            </View>
            <Text style={{ color: colors.primary }} className="text-base font-bold flex-1">
              {t('sidebar.myDevices')}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={colors.primary} />
          </TouchableOpacity>

          {/* 3. Item 2: App Settings */}
          <TouchableOpacity
            onPress={() => handleNavigate('AppSettings')}
            activeOpacity={0.7}
            className="mx-4 my-1 p-4 rounded-2xl flex-row items-center active:bg-slate-100 dark:active:bg-slate-800"
          >
            <View
              style={{ backgroundColor: colors.background }}
              className="w-10 h-10 rounded-xl items-center justify-center mr-3 border border-slate-200 dark:border-slate-800"
            >
              <Ionicons name="options-outline" size={20} color={colors.text} />
            </View>
            <Text style={{ color: colors.text }} className="text-base font-semibold flex-1">
              {t('sidebar.appSettings')}
            </Text>
            <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Footer Item: Login or Logout */}
        <View className="px-4">
          {isLoggedIn ? (
            <TouchableOpacity
              onPress={handleLogout}
              activeOpacity={0.7}
              className="p-4 rounded-2xl flex-row items-center bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900"
            >
              <Ionicons name="log-out-outline" size={20} color="#EF4444" />
              <Text className="text-red-600 dark:text-red-400 font-bold text-base ml-3 flex-1">
                {t('sidebar.logout')}
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => handleNavigate('Login')}
              activeOpacity={0.7}
              className="p-4 rounded-2xl flex-row items-center bg-emerald-500"
            >
              <Ionicons name="log-in-outline" size={20} color="#FFFFFF" />
              <Text className="text-white font-bold text-base ml-3 flex-1">
                {t('sidebar.login')}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    width: '100%',
    height: '100%',
  },
  sidebar: {
    width: SIDEBAR_WIDTH,
  },
});
