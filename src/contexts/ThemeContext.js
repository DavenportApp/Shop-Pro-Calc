import React, { createContext, useState, useContext, useEffect } from 'react';
import { PreferencesStorage } from '../utils/preferencesStorage';

const ThemeContext = createContext();

export const themes = {
  light: {
    name: 'Light',
    background: '#ffffff',
    cardBackground: '#ffffff',
    text: '#212529',
    textSecondary: '#6c757d',
    primary: '#007AFF',
    primaryText: '#ffffff',
    border: '#dee2e6',
    headerBackground: '#f8f9fa',
    evenRow: '#ffffff',
    oddRow: '#e7f1ff',
    success: '#28a745',
    warning: '#ffc107',
    inputBackground: '#ffffff',
  },
  dark: {
    name: 'Dark',
    background: '#121212',
    cardBackground: '#1e1e1e',
    text: '#e8e8e8',
    textSecondary: '#b0b0b0',
    primary: '#0a84ff',
    primaryText: '#ffffff',
    border: '#2d2d2d',
    headerBackground: '#1a1a1a',
    evenRow: '#1e1e1e',
    oddRow: '#2a3f5f',
    success: '#30d158',
    warning: '#ffd60a',
    inputBackground: '#2d2d2d',
  },
  blue: {
    name: 'Ocean Blue',
    background: '#f0f8ff',
    cardBackground: '#ffffff',
    text: '#0c2d48',
    textSecondary: '#2e5266',
    primary: '#1e90ff',
    primaryText: '#ffffff',
    border: '#cce5ff',
    headerBackground: '#e3f2fd',
    evenRow: '#ffffff',
    oddRow: '#e8f4ff',
    success: '#20b2aa',
    warning: '#ff9800',
    inputBackground: '#ffffff',
  },
  green: {
    name: 'Forest Green',
    background: '#f1f8f4',
    cardBackground: '#ffffff',
    text: '#1b4332',
    textSecondary: '#2d6a4f',
    primary: '#28a745',
    primaryText: '#ffffff',
    border: '#d8f3dc',
    headerBackground: '#e8f5e9',
    evenRow: '#ffffff',
    oddRow: '#f0f8f4',
    success: '#40c057',
    warning: '#fb8c00',
    inputBackground: '#ffffff',
  },
  amber: {
    name: 'Amber',
    background: '#fffbf5',
    cardBackground: '#ffffff',
    text: '#3e2723',
    textSecondary: '#6d4c41',
    primary: '#ff6f00',
    primaryText: '#ffffff',
    border: '#ffe0b2',
    headerBackground: '#fff3e0',
    evenRow: '#ffffff',
    oddRow: '#fff8e8',
    success: '#66bb6a',
    warning: '#ffa726',
    inputBackground: '#ffffff',
  },
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('light');
  const [fontSize, setFontSize] = useState('medium'); // small, medium, large
  const [compactMode, setCompactMode] = useState(false);

  useEffect(() => {
    loadThemeSettings();
  }, []);

  const loadThemeSettings = async () => {
    const prefs = await PreferencesStorage.getPreferences();
    if (prefs.theme) setCurrentTheme(prefs.theme);
    if (prefs.fontSize) setFontSize(prefs.fontSize);
    if (prefs.compactMode !== undefined) setCompactMode(prefs.compactMode);
  };

  const changeTheme = async (themeName) => {
    setCurrentTheme(themeName);
    await PreferencesStorage.updatePreference('theme', themeName);
  };

  const changeFontSize = async (size) => {
    setFontSize(size);
    await PreferencesStorage.updatePreference('fontSize', size);
  };

  const toggleCompactMode = async () => {
    const newMode = !compactMode;
    setCompactMode(newMode);
    await PreferencesStorage.updatePreference('compactMode', newMode);
  };

  const theme = themes[currentTheme] || themes.light;

  const getFontSize = (baseSize) => {
    const multipliers = { small: 0.9, medium: 1, large: 1.15 };
    return baseSize * (multipliers[fontSize] || 1);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        currentTheme,
        changeTheme,
        fontSize,
        changeFontSize,
        getFontSize,
        compactMode,
        toggleCompactMode,
      }}
    >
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
