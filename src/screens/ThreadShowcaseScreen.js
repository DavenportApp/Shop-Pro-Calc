import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import ThreadGraphic from '../components/ThreadGraphic';

const ThreadShowcaseScreen = () => {
  const [selectedType, setSelectedType] = useState(null);

  const threadTypes = [
    { type: 'metric', name: 'Metric Thread', description: '60° ISO metric thread', color: '#007AFF' },
    { type: 'unc', name: 'UNC Thread', description: 'Unified National Coarse', color: '#34C759' },
    { type: 'unf', name: 'UNF Thread', description: 'Unified National Fine', color: '#FF9500' },
    { type: 'bspp', name: 'BSPP Thread', description: 'British Standard Pipe Parallel', color: '#FF6B6B' },
    { type: 'buttress', name: 'Buttress Thread', description: '7°/45° Asymmetric thread', color: '#4ECDC4' },
    { type: 'trapezoidal', name: 'Trapezoidal Thread', description: '29° ACME/Metric Trapezoidal', color: '#45B7D1' },
    { type: 'knuckle', name: 'Knuckle Thread', description: 'Rounded profile thread', color: '#FFA07A' },
    { type: 'square', name: 'Square Thread', description: '90° Square profile', color: '#9B59B6' },
    { type: 'pipe', name: 'Pipe Thread (NPT)', description: 'Tapered pipe thread', color: '#E67E22' },
  ];

  const renderThreadType = (threadInfo) => (
    <TouchableOpacity
      key={threadInfo.type}
      style={[
        styles.threadCard,
        selectedType === threadInfo.type && styles.selectedCard
      ]}
      onPress={() => setSelectedType(selectedType === threadInfo.type ? null : threadInfo.type)}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.threadTitle}>{threadInfo.name}</Text>
        <Text style={styles.threadDescription}>{threadInfo.description}</Text>
      </View>
      
      <View style={styles.graphicContainer}>
        <ThreadGraphic 
          threadType={threadInfo.type}
          width={180}
          height={80}
        />
      </View>
      
      {selectedType === threadInfo.type && (
        <View style={styles.detailsContainer}>
          <Text style={styles.detailsTitle}>Thread Details:</Text>
          <Text style={styles.detailText}>• Type: {threadInfo.name}</Text>
          <Text style={styles.detailText}>• Profile: {threadInfo.description}</Text>
          <Text style={styles.detailText}>• Color: {threadInfo.color}</Text>
          {threadInfo.type === 'metric' && (
            <>
              <Text style={styles.detailText}>• Angle: 60°</Text>
              <Text style={styles.detailText}>• Standard: ISO metric</Text>
              <Text style={styles.detailText}>• Common sizes: M6, M8, M10, M12</Text>
            </>
          )}
          {threadInfo.type === 'unc' && (
            <>
              <Text style={styles.detailText}>• Angle: 60°</Text>
              <Text style={styles.detailText}>• Standard: ANSI/ASME B1.1</Text>
              <Text style={styles.detailText}>• Common sizes: #10-24, 1/4-20, 3/8-16</Text>
            </>
          )}
          {threadInfo.type === 'pipe' && (
            <>
              <Text style={styles.detailText}>• Taper: 1:16 (3/4" per foot)</Text>
              <Text style={styles.detailText}>• Standard: ANSI/ASME B1.20.1</Text>
              <Text style={styles.detailText}>• Applications: Plumbing, gas lines</Text>
            </>
          )}
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Thread Types Reference</Text>
          <Text style={styles.subtitle}>
            Tap to see detailed information about each thread type
          </Text>
        </View>

        <View style={styles.threadsContainer}>
          {threadTypes.map(renderThreadType)}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            All graphics are SVG-based and scalable for any screen size
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  threadsContainer: {
    padding: 10,
  },
  threadCard: {
    backgroundColor: '#ffffff',
    marginVertical: 8,
    marginHorizontal: 10,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedCard: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f8ff',
  },
  cardHeader: {
    marginBottom: 12,
  },
  threadTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  threadDescription: {
    fontSize: 14,
    color: '#666',
  },
  graphicContainer: {
    alignItems: 'center',
    marginVertical: 8,
  },
  detailsContainer: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  detailsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#888',
    fontStyle: 'italic',
  },
});

export default ThreadShowcaseScreen;