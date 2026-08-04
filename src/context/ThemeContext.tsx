import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import { colors } from '../theme/colors';

type ThemeType = 'light' | 'dark';

interface ThemeContextType {
  theme: ThemeType;
  colors: typeof colors.light;
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeType | 'system') => void;
  themeMode: ThemeType | 'system';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeType | 'system'>('system');
  
  const getSystemTheme = useCallback((): ThemeType => {
    return systemColorScheme === 'dark' ? 'dark' : 'light';
  }, [systemColorScheme]);

  const [theme, setTheme] = useState<ThemeType>(getSystemTheme());

  useEffect(() => {
    if (themeMode === 'system') {
      setTheme(getSystemTheme());
    } else {
      setTheme(themeMode);
    }
  }, [themeMode, systemColorScheme, getSystemTheme]);

  const toggleTheme = useCallback(() => {
    setThemeModeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const setThemeMode = useCallback((mode: ThemeType | 'system') => {
    setThemeModeState(mode);
    if (mode !== 'system') {
      setTheme(mode);
    } else {
      setTheme(systemColorScheme === 'dark' ? 'dark' : 'light');
    }
  }, [systemColorScheme]);

  const activeColors = colors[theme];
  const isDark = theme === 'dark';

  const contextValue = useMemo(
    () => ({
      theme,
      colors: activeColors,
      isDark,
      toggleTheme,
      setThemeMode,
      themeMode,
    }),
    [theme, activeColors, isDark, toggleTheme, setThemeMode, themeMode]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
