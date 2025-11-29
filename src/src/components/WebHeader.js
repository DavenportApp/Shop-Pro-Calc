import React from 'react';
import { View, Text, StyleSheet, Platform, Dimensions } from 'react-native';

const WebHeader = ({ title, subtitle }) => {
  if (Platform.OS !== 'web') return null;
  
  const { width } = Dimensions.get('window');
  const isDesktop = width >= 1024;
  
  if (!isDesktop) return null;

  return (
    <View style={styles.webHeader}>
      <View style={styles.headerContent}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        <Text style={styles.description}>
          Comprehensive drill and thread reference for machinists and engineers
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  webHeader: {
    backgroundColor: '#2c3e50',
    paddingVertical: 12,
    paddingHorizontal: 40,
    marginBottom: 0,
  },
  headerContent: {
    maxWidth: 1200,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#ecf0f1',
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: '#bdc3c7',
  },
});

export default WebHeader;