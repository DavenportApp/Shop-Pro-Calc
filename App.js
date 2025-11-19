import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import DrillSizesScreen from './src/screens/DrillSizesScreen';
import DrillTypesScreen from './src/screens/DrillTypesScreen';
import ThreadChartsScreen from './src/screens/ThreadChartsScreen';
import MaterialsScreen from './src/screens/MaterialsScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState('DrillSizes');

  const renderScreen = () => {
    switch (activeTab) {
      case 'DrillSizes':
        return <DrillSizesScreen />;
      case 'DrillTypes':
        return <DrillTypesScreen />;
      case 'ThreadCharts':
        return <ThreadChartsScreen />;
      case 'Materials':
        return <MaterialsScreen />;
      default:
        return <DrillSizesScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'DrillSizes' && styles.activeTab]}
          onPress={() => setActiveTab('DrillSizes')}
        >
          <Text style={[styles.tabText, activeTab === 'DrillSizes' && styles.activeTabText]}>
            Drill Sizes
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'DrillTypes' && styles.activeTab]}
          onPress={() => setActiveTab('DrillTypes')}
        >
          <Text style={[styles.tabText, activeTab === 'DrillTypes' && styles.activeTabText]}>
            Drill Types
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'ThreadCharts' && styles.activeTab]}
          onPress={() => setActiveTab('ThreadCharts')}
        >
          <Text style={[styles.tabText, activeTab === 'ThreadCharts' && styles.activeTabText]}>
            Thread Charts
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Materials' && styles.activeTab]}
          onPress={() => setActiveTab('Materials')}
        >
          <Text style={[styles.tabText, activeTab === 'Materials' && styles.activeTabText]}>
            Materials
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        {renderScreen()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingTop: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#007AFF',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#007AFF',
  },
  content: {
    flex: 1,
  },
});
