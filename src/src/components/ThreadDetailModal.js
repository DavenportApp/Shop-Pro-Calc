import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
// import ThreadGraphic from './ThreadGraphic'; // Temporarily disabled for web
// import ThreadCrossSectionGraphic from './ThreadCrossSectionGraphic'; // Temporarily disabled for web

const ThreadDetailModal = ({ thread, threadType, visible, onClose }) => {
  if (!visible || !thread) return null;

  const getThreadInfo = () => {
    switch (threadType) {
      case 'metric':
        return {
          name: `${thread.size} × ${thread.pitch}`,
          description: 'ISO Metric Thread',
          angle: '60°',
          profile: 'Sharp V-thread with flat root and crest',
          applications: 'General purpose fasteners, machinery',
          standard: 'ISO 68-1'
        };
      case 'unc':
        return {
          name: thread.size,
          description: 'Unified National Coarse',
          angle: '60°',
          profile: 'Modified V-thread with flat root and crest',
          applications: 'General purpose, quick assembly',
          standard: 'ANSI/ASME B1.1'
        };
      case 'unf':
        return {
          name: thread.size,
          description: 'Unified National Fine',
          angle: '60°',
          profile: 'Modified V-thread with flat root and crest',
          applications: 'Precision applications, higher strength',
          standard: 'ANSI/ASME B1.1'
        };
      default:
        return {
          name: thread.size,
          description: 'Thread',
          angle: '60°',
          profile: 'Standard thread profile',
          applications: 'General use',
          standard: 'Various'
        };
    }
  };

  const threadInfo = getThreadInfo();

  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        <ScrollView style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>{threadInfo.name}</Text>
            <TouchableOpacity style={styles.closeButton} onPress={onClose}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.subtitle}>{threadInfo.description}</Text>
          
          {/* Thread Graphics - Temporarily disabled for web compatibility
          <View style={styles.graphicsContainer}>
            <ThreadGraphic 
              threadType={threadType}
              size={thread.size}
              pitch={thread.pitch}
              width={250}
              height={100}
            />
            <ThreadCrossSectionGraphic 
              threadType={threadType}
              pitch={thread.pitch}
              width={200}
              height={150}
            />
          </View>
          */}
          
          {/* Thread Specifications */}
          <View style={styles.specsContainer}>
            <Text style={styles.specsTitle}>Specifications</Text>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>Thread Angle:</Text>
              <Text style={styles.specValue}>{threadInfo.angle}</Text>
            </View>
            
            {thread.pitch && (
              <View style={styles.specRow}>
                <Text style={styles.specLabel}>Pitch:</Text>
                <Text style={styles.specValue}>{thread.pitch}mm</Text>
              </View>
            )}
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>Tap Drill:</Text>
              <Text style={styles.specValue}>{thread.tapDrill}</Text>
            </View>
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>Decimal:</Text>
              <Text style={styles.specValue}>{thread.decimal}"</Text>
            </View>
            
            {thread.mm && (
              <View style={styles.specRow}>
                <Text style={styles.specLabel}>Metric:</Text>
                <Text style={styles.specValue}>{thread.mm}mm</Text>
              </View>
            )}
            
            <View style={styles.specRow}>
              <Text style={styles.specLabel}>Standard:</Text>
              <Text style={styles.specValue}>{threadInfo.standard}</Text>
            </View>
          </View>
          
          {/* Applications */}
          <View style={styles.applicationsContainer}>
            <Text style={styles.applicationsTitle}>Applications</Text>
            <Text style={styles.applicationsText}>{threadInfo.applications}</Text>
          </View>
          
          {/* Thread Profile Description */}
          <View style={styles.profileContainer}>
            <Text style={styles.profileTitle}>Thread Profile</Text>
            <Text style={styles.profileText}>{threadInfo.profile}</Text>
          </View>
          
          {/* Drilling Instructions */}
          <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsTitle}>Drilling Instructions</Text>
            <Text style={styles.instructionsText}>
              1. Drill pilot hole with {thread.tapDrill} drill bit
              {'\n'}2. Apply cutting fluid for best results
              {'\n'}3. Tap slowly with consistent pressure
              {'\n'}4. Back out periodically to clear chips
              {'\n'}5. Check thread engagement with gauge
            </Text>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 12,
    margin: 20,
    maxHeight: '90%',
    width: '90%',
    elevation: 5,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: 'bold',
  },
  graphicsContainer: {
    alignItems: 'center',
    marginBottom: 20,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
  },
  specsContainer: {
    marginBottom: 20,
  },
  specsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  specRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  specLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  specValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: 'bold',
  },
  applicationsContainer: {
    marginBottom: 20,
  },
  applicationsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  applicationsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  profileContainer: {
    marginBottom: 20,
  },
  profileTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  profileText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  instructionsContainer: {
    marginBottom: 20,
  },
  instructionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});

export default ThreadDetailModal;