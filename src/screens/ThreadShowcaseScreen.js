import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  SafeAreaView,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const ThreadShowcaseScreen = () => {
  const { theme } = useTheme();
  const threadProfiles = [
    { 
      name: 'UN Thread (55°)',
      image: require('../../assets/thread-images/un-thread@260w.jpg'),
      description: 'Unified National thread with 55° angle'
    },
    { 
      name: 'Buttress Thread (30°)',
      image: require('../../assets/thread-images/buttress-thread@260w.jpg'),
      description: 'Asymmetric 30° buttress thread for high axial loads'
    },
    { 
      name: 'BSPP Thread',
      image: require('../../assets/thread-images/bspp@279w.jpg'),
      description: 'British Standard Pipe Parallel thread'
    },
    { 
      name: 'Trapezoidal Thread (30°)',
      image: require('../../assets/thread-images/trapezoidal-thread@260w.jpg'),
      description: 'Trapezoidal profile with 30° angle for power transmission'
    },
    { 
      name: 'NPT Thread',
      image: require('../../assets/thread-images/pipe-thread-1@260w.jpg'),
      description: 'National Pipe Taper thread for sealing pipe joints'
    },
    { 
      name: 'NPTF Thread',
      image: require('../../assets/thread-images/pipe-thread-2@260w.jpg'),
      description: 'Dryseal pipe thread variant'
    },
    { 
      name: 'Knuckle Thread',
      image: require('../../assets/thread-images/knuckle-thread@260w.jpg'),
      description: 'Rounded profile thread for rough applications'
    },
    { 
      name: 'Cycle Thread',
      image: require('../../assets/thread-images/cycle-thread@260w.jpg'),
      description: 'British cycle thread standard'
    },
    { 
      name: 'Edison Thread',
      image: require('../../assets/thread-images/edison-thread@260w.jpg'),
      description: 'Light bulb and lamp socket thread'
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView style={styles.scrollView}>
        <View style={[styles.header, { backgroundColor: theme.primary }]}>
          <Text style={[styles.title, { color: theme.primaryText }]}>Thread Profile Reference</Text>
          <Text style={[styles.subtitle, { color: theme.primaryText }]}>
            Common thread types and their cross-sectional profiles
          </Text>
        </View>

        <View style={styles.imagesContainer}>
          {threadProfiles.map((profile, index) => (
            <View key={index} style={[styles.imageCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
              <Image 
                source={profile.image} 
                style={styles.threadImage}
                resizeMode="contain"
              />
              <Text style={[styles.threadName, { color: theme.text }]}>{profile.name}</Text>
              <Text style={[styles.threadDesc, { color: theme.textSecondary }]}>{profile.description}</Text>
            </View>
          ))}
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
    backgroundColor: '#007AFF',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  imagesContainer: {
    padding: 16,
  },
  imageCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  threadImage: {
    width: '100%',
    height: 150,
    marginBottom: 12,
  },
  threadName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 4,
  },
  threadDesc: {
    fontSize: 14,
    color: '#6c757d',
    textAlign: 'center',
  },
});

export default ThreadShowcaseScreen;