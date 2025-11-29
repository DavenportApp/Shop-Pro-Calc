import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import DrillSizesScreen from './src/screens/DrillSizesScreen';
import DrillTypesScreen from './src/screens/DrillTypesScreen';
import ThreadChartsScreen from './src/screens/ThreadChartsScreen';
import CustomThreadScreen from './src/screens/CustomThreadScreen';
import MaterialsScreen from './src/screens/MaterialsScreen';
import CalculationsScreen from './src/screens/CalculationsScreen';
import ToolsScreen from './src/screens/ToolsScreen';
import SettingsScreen from './src/screens/SettingsScreen';

function AppContent() {
  const [activeTab, setActiveTab] = useState('DrillSizes');
  const { theme } = useTheme();

  const renderScreen = () => {
    switch (activeTab) {
      case 'DrillSizes':
        return <DrillSizesScreen />;
      case 'DrillTypes':
        return <DrillTypesScreen />;
      case 'ThreadCharts':
        return <ThreadChartsScreen />;
      case 'CustomThread':
        return <CustomThreadScreen />;
      case 'Materials':
        return <MaterialsScreen />;
      case 'Calculations':
        return <CalculationsScreen />;
      case 'Tools':
        return <ToolsScreen />;
      case 'Settings':
        return <SettingsScreen />;
      default:
        return <DrillSizesScreen />;
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]} edges={['top', 'left', 'right']}>
      <View style={styles.tabBarContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={[styles.tabBar, { backgroundColor: theme.background, borderBottomColor: theme.border }]}
          contentContainerStyle={styles.tabBarContent}
          nestedScrollEnabled={true}
          scrollEnabled={true}
          keyboardShouldPersistTaps="handled"
        >
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'DrillSizes' && { ...styles.activeTab, borderBottomColor: theme.primary }
          ]}
          onPress={() => setActiveTab('DrillSizes')}
        >
          <Text style={[
            styles.tabText,
            { color: theme.textSecondary },
            activeTab === 'DrillSizes' && { ...styles.activeTabText, color: theme.primary }
          ]}>
            Drill Sizes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'DrillTypes' && { ...styles.activeTab, borderBottomColor: theme.primary }
          ]}
          onPress={() => setActiveTab('DrillTypes')}
        >
          <Text style={[
            styles.tabText,
            { color: theme.textSecondary },
            activeTab === 'DrillTypes' && { ...styles.activeTabText, color: theme.primary }
          ]}>
            Drill Types
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'ThreadCharts' && { ...styles.activeTab, borderBottomColor: theme.primary }
          ]}
          onPress={() => setActiveTab('ThreadCharts')}
        >
          <Text style={[
            styles.tabText,
            { color: theme.textSecondary },
            activeTab === 'ThreadCharts' && { ...styles.activeTabText, color: theme.primary }
          ]}>
            Thread Charts
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'CustomThread' && { ...styles.activeTab, borderBottomColor: theme.primary }
          ]}
          onPress={() => setActiveTab('CustomThread')}
        >
          <Text style={[
            styles.tabText,
            { color: theme.textSecondary },
            activeTab === 'CustomThread' && { ...styles.activeTabText, color: theme.primary }
          ]}>
            Custom Thread
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'Materials' && { ...styles.activeTab, borderBottomColor: theme.primary }
          ]}
          onPress={() => setActiveTab('Materials')}
        >
          <Text style={[
            styles.tabText,
            { color: theme.textSecondary },
            activeTab === 'Materials' && { ...styles.activeTabText, color: theme.primary }
          ]}>
            Materials
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'Calculations' && { ...styles.activeTab, borderBottomColor: theme.primary }
          ]}
          onPress={() => setActiveTab('Calculations')}
        >
          <Text style={[
            styles.tabText,
            { color: theme.textSecondary },
            activeTab === 'Calculations' && { ...styles.activeTabText, color: theme.primary }
          ]}>
            Calculations
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'Tools' && { ...styles.activeTab, borderBottomColor: theme.primary }
          ]}
          onPress={() => setActiveTab('Tools')}
        >
          <Text style={[
            styles.tabText,
            { color: theme.textSecondary },
            activeTab === 'Tools' && { ...styles.activeTabText, color: theme.primary }
          ]}>
            Tools
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'Settings' && { ...styles.activeTab, borderBottomColor: theme.primary }
          ]}
          onPress={() => setActiveTab('Settings')}
        >
          <Text style={[
            styles.tabText,
            { color: theme.textSecondary },
            activeTab === 'Settings' && { ...styles.activeTabText, color: theme.primary }
          ]}>
            Settings
          </Text>
        </TouchableOpacity>
      </ScrollView>
      </View>
      <View style={[styles.content, { backgroundColor: theme.background }]}>
        {renderScreen()}
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabBarContainer: {
    zIndex: 1000,
    elevation: 5,
  },
  tabBar: {
    borderBottomWidth: 1,
    paddingTop: 10,
    flexGrow: 0,
  },
  tabBarContent: {
    flexDirection: 'row',
  },
  tab: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
    minWidth: 100,
  },
  activeTab: {
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  activeTabText: {
  },
  content: {
    flex: 1,
  },
});
