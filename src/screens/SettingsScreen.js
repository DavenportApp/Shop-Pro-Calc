import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme, themes } from '../contexts/ThemeContext';

const SettingsScreen = () => {
  const { theme, currentTheme, changeTheme, fontSize, changeFontSize, compactMode, toggleCompactMode } = useTheme();

  const ThemeOption = ({ themeName, themeData }) => (
    <TouchableOpacity
      style={[
        styles.themeOption,
        { borderColor: theme.border, backgroundColor: theme.cardBackground },
        currentTheme === themeName && { borderColor: theme.primary, borderWidth: 3 }
      ]}
      onPress={() => changeTheme(themeName)}
    >
      <View style={styles.themePreview}>
        <View style={[styles.previewBar, { backgroundColor: themeData.primary }]} />
        <View style={[styles.previewContent, { backgroundColor: themeData.background }]}>
          <View style={[styles.previewRow, { backgroundColor: themeData.evenRow }]} />
          <View style={[styles.previewRow, { backgroundColor: themeData.oddRow }]} />
        </View>
      </View>
      <Text style={[styles.themeName, { color: theme.text }]}>{themeData.name}</Text>
      {currentTheme === themeName && (
        <Text style={[styles.activeIndicator, { color: theme.primary }]}>✓ Active</Text>
      )}
    </TouchableOpacity>
  );

  const FontSizeOption = ({ size, label }) => (
    <TouchableOpacity
      style={[
        styles.fontSizeOption,
        { borderColor: theme.border, backgroundColor: theme.cardBackground },
        fontSize === size && { borderColor: theme.primary, borderWidth: 2 }
      ]}
      onPress={() => changeFontSize(size)}
    >
      <Text style={[styles.fontSizeLabel, { color: theme.text }]}>{label}</Text>
      {fontSize === size && <Text style={[styles.checkmark, { color: theme.primary }]}>✓</Text>}
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Theme</Text>
          <Text style={[styles.sectionDescription, { color: theme.textSecondary }]}>
            Choose your preferred color theme
          </Text>
          <View style={styles.themeGrid}>
            {Object.keys(themes).map((themeName) => (
              <ThemeOption key={themeName} themeName={themeName} themeData={themes[themeName]} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Font Size</Text>
          <Text style={[styles.sectionDescription, { color: theme.textSecondary }]}>
            Adjust text size for better readability
          </Text>
          <View style={styles.fontSizeContainer}>
            <FontSizeOption size="small" label="Small" />
            <FontSizeOption size="medium" label="Medium" />
            <FontSizeOption size="large" label="Large" />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Display Options</Text>
          <TouchableOpacity
            style={[
              styles.toggleOption,
              { borderColor: theme.border, backgroundColor: theme.cardBackground }
            ]}
            onPress={toggleCompactMode}
          >
            <View style={styles.toggleContent}>
              <Text style={[styles.toggleLabel, { color: theme.text }]}>Compact Mode</Text>
              <Text style={[styles.toggleDescription, { color: theme.textSecondary }]}>
                Reduce spacing for more content on screen
              </Text>
            </View>
            <View style={[
              styles.toggle,
              { backgroundColor: compactMode ? theme.primary : theme.border }
            ]}>
              <Text style={[styles.toggleText, { color: compactMode ? theme.primaryText : theme.text }]}>
                {compactMode ? 'ON' : 'OFF'}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>About</Text>
          <View style={[styles.infoCard, { borderColor: theme.border, backgroundColor: theme.cardBackground }]}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>App Name</Text>
            <Text style={[styles.infoValue, { color: theme.text }]}>Drill Chart Reference</Text>
          </View>
          <View style={[styles.infoCard, { borderColor: theme.border, backgroundColor: theme.cardBackground }]}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Version</Text>
            <Text style={[styles.infoValue, { color: theme.text }]}>1.0.0</Text>
          </View>
          <View style={[styles.infoCard, { borderColor: theme.border, backgroundColor: theme.cardBackground }]}>
            <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>Features</Text>
            <Text style={[styles.infoValue, { color: theme.text }]}>
              • Drill size charts with search{'\n'}
              • Thread charts (Metric, UNC, UNF, NPT, etc.){'\n'}
              • Material cutting speeds{'\n'}
              • Custom thread calculator{'\n'}
              • Favorites & bookmarks{'\n'}
              • Offline data caching
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    padding: 16,
    paddingBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  sectionDescription: {
    fontSize: 14,
    marginBottom: 16,
  },
  themeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  themeOption: {
    width: '47%',
    borderRadius: 12,
    borderWidth: 2,
    padding: 12,
    alignItems: 'center',
  },
  themePreview: {
    width: '100%',
    height: 80,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 8,
  },
  previewBar: {
    height: 20,
  },
  previewContent: {
    flex: 1,
    padding: 4,
  },
  previewRow: {
    height: 14,
    marginBottom: 4,
    borderRadius: 2,
  },
  themeName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  activeIndicator: {
    fontSize: 12,
    fontWeight: '600',
  },
  fontSizeContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  fontSizeOption: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontSizeLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 16,
    marginTop: 4,
  },
  toggleOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
  },
  toggleContent: {
    flex: 1,
  },
  toggleLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  toggleDescription: {
    fontSize: 13,
  },
  toggle: {
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    minWidth: 60,
    alignItems: 'center',
  },
  toggleText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  infoCard: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 12,
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    lineHeight: 20,
  },
});

export default SettingsScreen;
