import './global.css';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Navigation Ref
import { navigationRef } from './src/navigation/navigationRef';

// Context Providers
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { LanguageProvider } from './src/context/LanguageContext';
import { AuthProvider } from './src/context/AuthContext';
import { DrawerProvider } from './src/context/DrawerContext';

// Components & Screens
import { Sidebar } from './src/components/Sidebar';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { AppSettingsScreen } from './src/screens/AppSettingsScreen';
import { EditProfileScreen } from './src/screens/EditProfileScreen';
import { DeviceDetailScreen } from './src/screens/DeviceDetailScreen';
import { LoginScreen } from './src/screens/LoginScreen';
import { RegisterScreen } from './src/screens/RegisterScreen';

const Stack = createNativeStackNavigator();

function DynamicStatusBar() {
  const { theme } = useTheme();
  return <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <DrawerProvider>
              <NavigationContainer ref={navigationRef}>
                <DynamicStatusBar />
                <Stack.Navigator
                  initialRouteName="Dashboard"
                  screenOptions={{
                    headerShown: false,
                    animation: 'slide_from_right',
                  }}
                >
                  <Stack.Screen name="Dashboard" component={DashboardScreen} />
                  <Stack.Screen name="AppSettings" component={AppSettingsScreen} />
                  <Stack.Screen name="EditProfile" component={EditProfileScreen} />
                  <Stack.Screen name="DeviceDetail" component={DeviceDetailScreen} />
                  <Stack.Screen name="Login" component={LoginScreen} />
                  <Stack.Screen name="Register" component={RegisterScreen} />
                </Stack.Navigator>

                {/* Global Sidebar Drawer */}
                <Sidebar />
              </NavigationContainer>
            </DrawerProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
